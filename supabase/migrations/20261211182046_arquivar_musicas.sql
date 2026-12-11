-- =====================================================================
-- Ensaia R3 · Migration 2 · Arquivar músicas
-- - Coluna arquivada_em (vazia = ativa)
-- - Arquivar tira da fila; desarquivar devolve ao fim da fila
-- - A fila se reorganiza sozinha quando uma música sai dela
-- - Música já usada em eventos não pode ser excluída (só arquivada)
-- - Música arquivada não entra em eventos novos
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. Nova coluna
-- ---------------------------------------------------------------------
alter table public.musicas
  add column arquivada_em timestamptz;

-- Música arquivada não tem posição na fila
alter table public.musicas
  add constraint arquivada_fora_da_fila
  check (arquivada_em is null or posicao_fila is null);


-- ---------------------------------------------------------------------
-- 2. Arquivar e desarquivar ajustam a fila automaticamente
--    (o app só precisa preencher ou limpar arquivada_em)
-- ---------------------------------------------------------------------
create function public.ajustar_fila_ao_arquivar()
returns trigger
language plpgsql set search_path = ''
as $$
begin
  -- Arquivou: sai da fila
  if old.arquivada_em is null and new.arquivada_em is not null then
    new.posicao_fila := null;
  end if;

  -- Desarquivou uma pendente: volta para o fim da fila
  if old.arquivada_em is not null and new.arquivada_em is null
     and new.status = 'pendente' and new.posicao_fila is null then
    select coalesce(max(posicao_fila), 0) + 1
      into new.posicao_fila
      from public.musicas
     where ministerio_id = new.ministerio_id
       and status = 'pendente'
       and arquivada_em is null;
  end if;

  return new;
end;
$$;

create trigger trg_ajustar_fila_ao_arquivar
  before update of arquivada_em on public.musicas
  for each row execute function public.ajustar_fila_ao_arquivar();


-- ---------------------------------------------------------------------
-- 3. Fila sem buracos: quando uma música sai da fila
--    (arquivada, ensaiada ou excluída), as de trás sobem uma posição
-- ---------------------------------------------------------------------
create function public.fechar_buraco_da_fila()
returns trigger
language plpgsql set search_path = ''
as $$
begin
  -- Só age se a música ESTAVA na fila e SAIU dela
  if old.posicao_fila is not null
     and (tg_op = 'DELETE' or new.posicao_fila is null) then
    update public.musicas
       set posicao_fila = posicao_fila - 1
     where ministerio_id = old.ministerio_id
       and posicao_fila > old.posicao_fila;
  end if;

  return null; -- trigger "after": o valor de retorno é ignorado
end;
$$;

-- Sem "of posicao_fila" de propósito: ao arquivar, quem zera a posição é
-- outro trigger, e "update of coluna" só dispara para colunas do SET do comando.
create trigger trg_fechar_buraco_da_fila
  after update or delete on public.musicas
  for each row execute function public.fechar_buraco_da_fila();


-- ---------------------------------------------------------------------
-- 4. Proteger o histórico: música já usada em eventos não pode ser
--    excluída. (Exclusões em cascata, como apagar o ministério inteiro,
--    continuam permitidas.)
-- ---------------------------------------------------------------------
create function public.impedir_excluir_musica_com_historico()
returns trigger
language plpgsql set search_path = ''
as $$
begin
  -- pg_trigger_depth() = 1: exclusão feita diretamente na tabela musicas.
  -- Maior que 1: exclusão em cascata (vinda de outra tabela), que é permitida.
  if pg_trigger_depth() = 1
     and exists (select 1 from public.evento_musicas where musica_id = old.id) then
    raise exception 'A música "%" já foi usada em eventos. Arquive em vez de excluir, para manter o histórico.', old.titulo;
  end if;

  return old;
end;
$$;

create trigger trg_impedir_excluir_musica_com_historico
  before delete on public.musicas
  for each row execute function public.impedir_excluir_musica_com_historico();


-- ---------------------------------------------------------------------
-- 5. Atualiza a validação das músicas do evento:
--    agora também recusa música arquivada
-- ---------------------------------------------------------------------
create or replace function public.validar_musica_do_evento()
returns trigger
language plpgsql set search_path = ''
as $$
declare
  v_evento public.eventos%rowtype;
  v_musica public.musicas%rowtype;
begin
  select * into v_evento from public.eventos where id = new.evento_id;
  select * into v_musica from public.musicas where id = new.musica_id;

  if v_evento.ministerio_id <> v_musica.ministerio_id then
    raise exception 'A música "%" não pertence ao ministério deste evento.', v_musica.titulo;
  end if;

  if v_musica.arquivada_em is not null then
    raise exception 'A música "%" está arquivada. Desarquive antes de usá-la num evento.', v_musica.titulo;
  end if;

  if v_evento.tipo = 'apresentacao' and v_musica.status <> 'ensaiada' then
    raise exception 'A música "%" ainda não foi ensaiada e não pode entrar numa apresentação.', v_musica.titulo;
  end if;

  return new;
end;
$$;


-- ---------------------------------------------------------------------
-- 6. Atualiza finalizar_ensaio: a renumeração da fila ignora arquivadas
-- ---------------------------------------------------------------------
create or replace function public.finalizar_ensaio(p_evento_id uuid, p_aprovadas uuid[])
returns void
language plpgsql set search_path = ''
as $$
declare
  v_evento public.eventos%rowtype;
begin
  select * into v_evento from public.eventos where id = p_evento_id;

  if not found then
    raise exception 'Ensaio não encontrado.';
  end if;
  if v_evento.tipo <> 'ensaio' then
    raise exception 'Só ensaios podem ser finalizados.';
  end if;
  if v_evento.concluido then
    raise exception 'Este ensaio já foi finalizado.';
  end if;
  if not public.is_gestor(v_evento.ministerio_id) then
    raise exception 'Só admin ou moderador pode finalizar o ensaio.';
  end if;

  -- 1. Registra o resultado de cada música do ensaio
  update public.evento_musicas
     set resultado = case when musica_id = any (p_aprovadas) then 'aprovada'::public.resultado_ensaio
                          else 'repetir'::public.resultado_ensaio end
   where evento_id = p_evento_id;

  -- 2. Aprovadas viram "ensaiada" e saem da fila
  update public.musicas
     set status = 'ensaiada', posicao_fila = null
   where id in (select musica_id from public.evento_musicas
                 where evento_id = p_evento_id and resultado = 'aprovada');

  -- 3. Renumera a fila: as que vão repetir primeiro, depois o resto (na ordem atual)
  with nova_fila as (
    select m.id,
           row_number() over (
             order by (em.resultado = 'repetir') is true desc, m.posicao_fila, m.created_at
           ) as posicao
      from public.musicas m
      left join public.evento_musicas em
        on em.musica_id = m.id and em.evento_id = p_evento_id
     where m.ministerio_id = v_evento.ministerio_id
       and m.status = 'pendente'
       and m.arquivada_em is null
  )
  update public.musicas m
     set posicao_fila = nova_fila.posicao
    from nova_fila
   where m.id = nova_fila.id;

  -- 4. Marca o ensaio como concluído
  update public.eventos set concluido = true where id = p_evento_id;
end;
$$;


-- ---------------------------------------------------------------------
-- 7. Índice para listar rapidamente as músicas ativas de um ministério
-- ---------------------------------------------------------------------
create index on public.musicas (ministerio_id) where arquivada_em is null;


-- ---------------------------------------------------------------------
-- 8. Correção da migration 1: "precisa de pelo menos um admin" impedia
--    apagar um ministério inteiro (a cascata remove todos os membros,
--    inclusive o último admin). Agora a regra só vale quando o membro é
--    alterado ou removido diretamente, e não numa exclusão em cascata.
-- ---------------------------------------------------------------------
create or replace function public.garantir_um_admin()
returns trigger
language plpgsql set search_path = ''
as $$
declare
  v_outros_admins integer;
begin
  -- Exclusão em cascata (o ministério inteiro está sendo apagado): permitida
  if tg_op = 'DELETE' and pg_trigger_depth() > 1 then
    return old;
  end if;

  -- Só interessa quando quem está sendo alterado/removido é um admin ativo
  if old.papel <> 'admin' or old.bloqueado then
    return coalesce(new, old);
  end if;

  -- Na alteração: continua admin ativo? Então está tudo certo
  if tg_op = 'UPDATE' and new.papel = 'admin' and not new.bloqueado then
    return new;
  end if;

  select count(*) into v_outros_admins
    from public.membros_ministerio
   where ministerio_id = old.ministerio_id
     and papel = 'admin'
     and not bloqueado
     and pessoa_id <> old.pessoa_id;

  if v_outros_admins = 0 then
    raise exception 'O ministério precisa de pelo menos um admin ativo.';
  end if;

  return coalesce(new, old);
end;
$$;