-- =====================================================================
-- Ensaia R3 · Etapa 1 · Schema inicial
-- Tabelas, permissões (RLS), regras de negócio e finalização de ensaio
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. Tipos (enums): os únicos valores aceitos em certas colunas
-- ---------------------------------------------------------------------
create type public.papel_membro as enum ('admin', 'moderador', 'membro');
create type public.status_musica as enum ('pendente', 'ensaiada');
create type public.tipo_evento as enum ('ensaio', 'apresentacao');
create type public.resultado_ensaio as enum ('aprovada', 'repetir');


-- ---------------------------------------------------------------------
-- 2. Tabelas
-- ---------------------------------------------------------------------

-- Os ministérios de louvor da igreja (ex.: Louvor Adulto, Louvor Jovem)
create table public.ministerios (
  id         uuid primary key default gen_random_uuid(),
  nome       text not null check (length(trim(nome)) > 0),
  created_at timestamptz not null default now()
);

-- As pessoas. auth_user_id liga a pessoa ao login (fica vazio até ela entrar)
create table public.pessoas (
  id           uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users (id) on delete set null,
  nome         text not null check (length(trim(nome)) > 0),
  email        text unique,
  created_at   timestamptz not null default now()
);

-- Quem participa de qual ministério, com qual papel
create table public.membros_ministerio (
  ministerio_id uuid not null references public.ministerios (id) on delete cascade,
  pessoa_id     uuid not null references public.pessoas (id) on delete cascade,
  papel         public.papel_membro not null default 'membro',
  funcoes       text[] not null default '{}',
  bloqueado     boolean not null default false,
  created_at    timestamptz not null default now(),
  primary key (ministerio_id, pessoa_id)
);

-- O repertório de cada ministério
create table public.musicas (
  id            uuid primary key default gen_random_uuid(),
  ministerio_id uuid not null references public.ministerios (id) on delete cascade,
  titulo        text not null check (length(trim(titulo)) > 0),
  vocalista_id  uuid,
  tom           text,
  bpm           smallint check (bpm between 30 and 300),
  status        public.status_musica not null default 'pendente',
  posicao_fila  integer check (posicao_fila > 0),
  link_youtube  text,
  link_spotify  text,
  link_letra    text,
  link_cifra    text,
  created_at    timestamptz not null default now(),
  -- Só música pendente tem posição na fila
  constraint fila_so_para_pendentes check (status = 'pendente' or posicao_fila is null),
  -- A vocalista precisa ser membro DESTE ministério.
  -- Se ela sair do ministério, a música fica sem vocalista (só essa coluna vira nula).
  constraint vocalista_e_membro_do_ministerio
    foreign key (ministerio_id, vocalista_id)
    references public.membros_ministerio (ministerio_id, pessoa_id)
    on delete set null (vocalista_id)
);

-- Ensaios e apresentações
create table public.eventos (
  id            uuid primary key default gen_random_uuid(),
  ministerio_id uuid not null references public.ministerios (id) on delete cascade,
  tipo          public.tipo_evento not null,
  data          date not null,
  hora          time not null,
  local         text not null default '',
  concluido     boolean not null default false,
  created_at    timestamptz not null default now()
);

-- Quem está escalado em cada evento, e com qual função
create table public.evento_participantes (
  evento_id uuid not null references public.eventos (id) on delete cascade,
  pessoa_id uuid not null references public.pessoas (id) on delete cascade,
  funcao    text not null,
  primary key (evento_id, pessoa_id)
);

-- As músicas de cada evento, em ordem, e o resultado (no ensaio)
create table public.evento_musicas (
  evento_id uuid not null references public.eventos (id) on delete cascade,
  musica_id uuid not null references public.musicas (id) on delete cascade,
  ordem     integer not null check (ordem > 0),
  tom       text,
  resultado public.resultado_ensaio,
  primary key (evento_id, musica_id),
  -- Duas músicas não podem ocupar a mesma posição no mesmo evento.
  -- "deferrable initially deferred": o banco só confere no fim da operação,
  -- o que permite trocar duas músicas de lugar.
  constraint ordem_unica_no_evento unique (evento_id, ordem) deferrable initially deferred
);

-- Índices para as consultas mais comuns
create index on public.membros_ministerio (pessoa_id);
create index on public.musicas (ministerio_id, status, posicao_fila);
create index on public.musicas (ministerio_id, vocalista_id);
create index on public.eventos (ministerio_id, data);
create index on public.evento_participantes (pessoa_id);
create index on public.evento_musicas (musica_id);


-- ---------------------------------------------------------------------
-- 3. Funções auxiliares de permissão
--    security definer: rodam com permissão do dono, para poderem
--    consultar membros_ministerio sem cair no próprio RLS (evita loop)
-- ---------------------------------------------------------------------

-- O id da pessoa logada
create function public.minha_pessoa_id()
returns uuid
language sql stable security definer set search_path = ''
as $$
  select id from public.pessoas where auth_user_id = auth.uid()
$$;

-- Sou membro (não bloqueado) deste ministério?
create function public.is_membro(p_ministerio uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.membros_ministerio mm
    join public.pessoas p on p.id = mm.pessoa_id
    where mm.ministerio_id = p_ministerio
      and p.auth_user_id = auth.uid()
      and not mm.bloqueado
  )
$$;

-- Sou admin ou moderador deste ministério? (cuida de músicas, fila, eventos)
create function public.is_gestor(p_ministerio uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.membros_ministerio mm
    join public.pessoas p on p.id = mm.pessoa_id
    where mm.ministerio_id = p_ministerio
      and p.auth_user_id = auth.uid()
      and not mm.bloqueado
      and mm.papel in ('admin', 'moderador')
  )
$$;

-- Sou admin deste ministério? (cuida de membros, papéis e bloqueios)
create function public.is_admin(p_ministerio uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.membros_ministerio mm
    join public.pessoas p on p.id = mm.pessoa_id
    where mm.ministerio_id = p_ministerio
      and p.auth_user_id = auth.uid()
      and not mm.bloqueado
      and mm.papel = 'admin'
  )
$$;

-- A pessoa informada participa de algum ministério em comum comigo?
create function public.compartilha_ministerio(p_pessoa uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.membros_ministerio dela
    join public.membros_ministerio minha on minha.ministerio_id = dela.ministerio_id
    join public.pessoas eu on eu.id = minha.pessoa_id
    where dela.pessoa_id = p_pessoa
      and eu.auth_user_id = auth.uid()
      and not minha.bloqueado
  )
$$;

-- De qual ministério é este evento?
create function public.ministerio_do_evento(p_evento uuid)
returns uuid
language sql stable security definer set search_path = ''
as $$
  select ministerio_id from public.eventos where id = p_evento
$$;


-- ---------------------------------------------------------------------
-- 4. RLS: quem pode ver e mudar o quê
-- ---------------------------------------------------------------------
alter table public.ministerios          enable row level security;
alter table public.pessoas              enable row level security;
alter table public.membros_ministerio   enable row level security;
alter table public.musicas              enable row level security;
alter table public.eventos              enable row level security;
alter table public.evento_participantes enable row level security;
alter table public.evento_musicas       enable row level security;

-- Ministérios: membro vê; admin renomeia. (Criar ministério: pelo painel da Supabase.)
create policy "membro vê o ministério" on public.ministerios
  for select to authenticated using (public.is_membro(id));
create policy "admin edita o ministério" on public.ministerios
  for update to authenticated using (public.is_admin(id)) with check (public.is_admin(id));

-- Pessoas: vejo a mim e a quem está nos meus ministérios; edito só a mim
create policy "vê a si e aos colegas" on public.pessoas
  for select to authenticated
  using (auth_user_id = (select auth.uid()) or public.compartilha_ministerio(id));
create policy "edita o próprio perfil" on public.pessoas
  for update to authenticated
  using (auth_user_id = (select auth.uid())) with check (auth_user_id = (select auth.uid()));

-- Membros: membro vê a equipe; só admin altera
create policy "membro vê a equipe" on public.membros_ministerio
  for select to authenticated using (public.is_membro(ministerio_id));
create policy "admin adiciona membros" on public.membros_ministerio
  for insert to authenticated with check (public.is_admin(ministerio_id));
create policy "admin altera membros" on public.membros_ministerio
  for update to authenticated using (public.is_admin(ministerio_id)) with check (public.is_admin(ministerio_id));
create policy "admin remove membros" on public.membros_ministerio
  for delete to authenticated using (public.is_admin(ministerio_id));

-- Músicas: membro vê; admin/moderador cadastra, edita e remove
create policy "membro vê o repertório" on public.musicas
  for select to authenticated using (public.is_membro(ministerio_id));
create policy "gestor cadastra música" on public.musicas
  for insert to authenticated with check (public.is_gestor(ministerio_id));
create policy "gestor edita música" on public.musicas
  for update to authenticated using (public.is_gestor(ministerio_id)) with check (public.is_gestor(ministerio_id));
create policy "gestor remove música" on public.musicas
  for delete to authenticated using (public.is_gestor(ministerio_id));

-- Eventos: membro vê; admin/moderador cria, edita e remove
create policy "membro vê a agenda" on public.eventos
  for select to authenticated using (public.is_membro(ministerio_id));
create policy "gestor cria evento" on public.eventos
  for insert to authenticated with check (public.is_gestor(ministerio_id));
create policy "gestor edita evento" on public.eventos
  for update to authenticated using (public.is_gestor(ministerio_id)) with check (public.is_gestor(ministerio_id));
create policy "gestor remove evento" on public.eventos
  for delete to authenticated using (public.is_gestor(ministerio_id));

-- Escala do evento: segue as regras do evento
create policy "membro vê a escala" on public.evento_participantes
  for select to authenticated using (public.is_membro(public.ministerio_do_evento(evento_id)));
create policy "gestor monta a escala" on public.evento_participantes
  for all to authenticated
  using (public.is_gestor(public.ministerio_do_evento(evento_id)))
  with check (public.is_gestor(public.ministerio_do_evento(evento_id)));

-- Músicas do evento: segue as regras do evento
create policy "membro vê as músicas do evento" on public.evento_musicas
  for select to authenticated using (public.is_membro(public.ministerio_do_evento(evento_id)));
create policy "gestor monta o setlist" on public.evento_musicas
  for all to authenticated
  using (public.is_gestor(public.ministerio_do_evento(evento_id)))
  with check (public.is_gestor(public.ministerio_do_evento(evento_id)));


-- ---------------------------------------------------------------------
-- 5. Regras de negócio (triggers)
-- ---------------------------------------------------------------------

-- 5.1 Música nova pendente entra automaticamente no fim da fila
create function public.colocar_no_fim_da_fila()
returns trigger
language plpgsql set search_path = ''
as $$
begin
  if new.status = 'pendente' and new.posicao_fila is null then
    select coalesce(max(posicao_fila), 0) + 1
      into new.posicao_fila
      from public.musicas
     where ministerio_id = new.ministerio_id
       and status = 'pendente';
  end if;
  return new;
end;
$$;

create trigger trg_colocar_no_fim_da_fila
  before insert on public.musicas
  for each row execute function public.colocar_no_fim_da_fila();

-- 5.2 Evento e música precisam ser do mesmo ministério,
--     e apresentação só aceita música ensaiada
create function public.validar_musica_do_evento()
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

  if v_evento.tipo = 'apresentacao' and v_musica.status <> 'ensaiada' then
    raise exception 'A música "%" ainda não foi ensaiada e não pode entrar numa apresentação.', v_musica.titulo;
  end if;

  return new;
end;
$$;

create trigger trg_validar_musica_do_evento
  before insert or update of evento_id, musica_id on public.evento_musicas
  for each row execute function public.validar_musica_do_evento();

-- 5.3 Só membro ativo (não bloqueado) do ministério do evento pode ser escalado
create function public.validar_participante_do_evento()
returns trigger
language plpgsql set search_path = ''
as $$
declare
  v_ministerio uuid;
  v_nome       text;
begin
  select ministerio_id into v_ministerio from public.eventos where id = new.evento_id;

  if not exists (
    select 1
    from public.membros_ministerio
    where ministerio_id = v_ministerio
      and pessoa_id = new.pessoa_id
      and not bloqueado
  ) then
    select nome into v_nome from public.pessoas where id = new.pessoa_id;
    raise exception '% não é membro ativo do ministério deste evento e não pode ser escalado(a).', coalesce(v_nome, 'Esta pessoa');
  end if;

  return new;
end;
$$;

create trigger trg_validar_participante_do_evento
  before insert or update of evento_id, pessoa_id on public.evento_participantes
  for each row execute function public.validar_participante_do_evento();

-- 5.4 Todo ministério precisa de pelo menos um admin ativo
create function public.garantir_um_admin()
returns trigger
language plpgsql set search_path = ''
as $$
declare
  v_outros_admins integer;
begin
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

create trigger trg_garantir_um_admin
  before update or delete on public.membros_ministerio
  for each row execute function public.garantir_um_admin();


-- ---------------------------------------------------------------------
-- 6. Finalizar ensaio
--    Recebe o evento e a lista de músicas aprovadas.
--    Aprovadas: viram "ensaiada" e saem da fila.
--    As demais: continuam pendentes e vão para o topo da fila.
-- ---------------------------------------------------------------------
create function public.finalizar_ensaio(p_evento_id uuid, p_aprovadas uuid[])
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
-- 7. Exposição na Data API (obrigatório em projetos novos da Supabase)
--    Sem estes GRANTs, o app não enxerga as tabelas.
--    Só o papel "authenticated" (usuário logado) recebe acesso;
--    "anon" (visitante sem login) não recebe nada.
--    O GRANT abre a porta; o RLS acima decide quais linhas cada um vê.
-- ---------------------------------------------------------------------
grant select, insert, update, delete on table
  public.ministerios,
  public.pessoas,
  public.membros_ministerio,
  public.musicas,
  public.eventos,
  public.evento_participantes,
  public.evento_musicas
to authenticated;

grant execute on function
  public.minha_pessoa_id(),
  public.is_membro(uuid),
  public.is_gestor(uuid),
  public.is_admin(uuid),
  public.compartilha_ministerio(uuid),
  public.ministerio_do_evento(uuid),
  public.finalizar_ensaio(uuid, uuid[])
to authenticated;