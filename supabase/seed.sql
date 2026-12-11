-- =====================================================================
-- Ensaia R3 · Dados iniciais (Rua 3)
-- =====================================================================

-- Ministérios
insert into public.ministerios (nome) values ('Acordes Celestes'), ('Geração R3');

-- Pessoas (sem login ainda; auth_user_id é ligado quando a pessoa entrar)
insert into public.pessoas (nome) values
  ('Cristiano'), ('Joseline'), ('Daniel'), ('Gabriel'), ('Jadiel'), ('Joaquim'), ('Josivaldo'), ('Reagiane');

-- Membros do Acordes Celestes
insert into public.membros_ministerio (ministerio_id, pessoa_id, papel, funcoes)
select m.id, p.id, v.papel::public.papel_membro, v.funcoes
from (values
  ('Daniel',    'admin',     array['Violão', 'Baixo']),
  ('Joseline',  'moderador', array['Vocal']),
  ('Cristiano', 'moderador', array['Baixo']),
  ('Gabriel',   'membro',    array['Violão', 'Vocal', 'Guitarra', 'Bateria', 'Baixo', 'Teclado']),
  ('Jadiel',    'membro',    array['Teclado']),
  ('Joaquim',   'membro',    array['Guitarra', 'Violão']),
  ('Josivaldo', 'membro',    array['Guitarra']),
  ('Reagiane',  'membro',    array['Vocal'])
) as v(nome, papel, funcoes)
join public.pessoas p on p.nome = v.nome
cross join (select id from public.ministerios where nome = 'Acordes Celestes') m;

-- Membros do Geração R3 (exemplo para testar a troca de ministério: ajuste à realidade)
insert into public.membros_ministerio (ministerio_id, pessoa_id, papel, funcoes)
select m.id, p.id, v.papel::public.papel_membro, v.funcoes
from (values
  ('Gabriel', 'admin',  array['Violão', 'Vocal']),
  ('Daniel',  'membro', array['Violão'])
) as v(nome, papel, funcoes)
join public.pessoas p on p.nome = v.nome
cross join (select id from public.ministerios where nome = 'Geração R3') m;

-- Repertório do Acordes Celestes
-- (as pendentes entram na fila na ordem em que são inseridas, pelo trigger)
insert into public.musicas (ministerio_id, titulo, vocalista_id, tom, bpm, status, link_youtube, link_spotify, link_letra, link_cifra)
select m.id, v.titulo, p.id, v.tom, v.bpm, v.status::public.status_musica, v.yt, v.sp, v.letra, v.cifra
from (values
  (1, 'Bondade de Deus',    'Joseline', 'G', 72,   'ensaiada', '#', '#',  '#',  '#'),
  (2, 'Grande é o Senhor',  'Reagiane', 'D', 76,   'ensaiada', '#', null, '#',  null),
  (3, 'Ousado Amor',        'Joseline', 'A', null, 'pendente', '#', '#',  '#',  null),
  (4, 'Tua Graça Me Basta', 'Reagiane', 'E', 68,   'ensaiada', '#', '#',  null, '#'),
  (5, 'Deus de Promessas',  'Gabriel',  'C', 130,  'pendente', '#', null, '#',  null),
  (6, 'Oceanos',            'Joseline', 'D', null, 'pendente', '#', '#',  '#',  '#'),
  (7, 'Lugar Secreto',      'Reagiane', 'G', 64,   'ensaiada', null, '#', '#',  null),
  (8, 'Rendido Estou',      'Gabriel',  'B', null, 'pendente', '#', null, null, null)
) as v(ordem, titulo, vocal, tom, bpm, status, yt, sp, letra, cifra)
join public.pessoas p on p.nome = v.vocal
cross join (select id from public.ministerios where nome = 'Acordes Celestes') m
order by v.ordem;

-- Eventos do Acordes Celestes (datas relativas a hoje)
insert into public.eventos (ministerio_id, tipo, data, hora, local)
select m.id, v.tipo::public.tipo_evento, current_date + v.dias, v.hora::time, v.local
from (values
  ('ensaio',       3,  '17:00', 'Salão principal'),
  ('ensaio',       7,  '19:30', 'Salão principal'),
  ('apresentacao', 10, '18:30', 'Culto de domingo'),
  ('apresentacao', 17, '18:30', 'Culto de domingo')
) as v(tipo, dias, hora, local)
cross join (select id from public.ministerios where nome = 'Acordes Celestes') m;

-- Escalas
insert into public.evento_participantes (evento_id, pessoa_id, funcao)
select e.id, p.id, v.funcao
from (values
  (3,  'Joseline', 'Vocal'), (3, 'Reagiane', 'Vocal'), (3, 'Daniel', 'Violão'), (3, 'Jadiel', 'Teclado'), (3, 'Gabriel', 'Bateria'),
  (7,  'Joseline', 'Vocal'), (7, 'Cristiano', 'Baixo'), (7, 'Joaquim', 'Guitarra'),
  (10, 'Joseline', 'Vocal'), (10, 'Reagiane', 'Vocal'), (10, 'Daniel', 'Violão'), (10, 'Jadiel', 'Teclado'),
  (10, 'Gabriel', 'Bateria'), (10, 'Cristiano', 'Baixo'), (10, 'Josivaldo', 'Guitarra'),
  (17, 'Reagiane', 'Vocal'), (17, 'Joaquim', 'Violão')
) as v(dias, nome, funcao)
join public.eventos e on e.data = current_date + v.dias
join public.pessoas p on p.nome = v.nome;

-- Músicas de cada evento
insert into public.evento_musicas (evento_id, musica_id, ordem)
select e.id, mu.id, v.ordem
from (values
  (3,  'Ousado Amor', 1), (3, 'Deus de Promessas', 2),
  (7,  'Oceanos', 1),
  (10, 'Bondade de Deus', 1), (10, 'Tua Graça Me Basta', 2), (10, 'Lugar Secreto', 3),
  (17, 'Grande é o Senhor', 1)
) as v(dias, titulo, ordem)
join public.eventos e on e.data = current_date + v.dias
join public.musicas mu on mu.titulo = v.titulo;

-- Conferência: se algum nome foi digitado errado, o join acima descarta a
-- linha sem avisar. Este bloco falha com uma mensagem clara nesse caso.
do $$
declare
  v_membros    integer := (select count(*) from public.membros_ministerio);
  v_musicas    integer := (select count(*) from public.musicas);
  v_eventos    integer := (select count(*) from public.eventos);
  v_escalas    integer := (select count(*) from public.evento_participantes);
  v_ev_musicas integer := (select count(*) from public.evento_musicas);
begin
  if v_membros <> 10 or v_musicas <> 8 or v_eventos <> 4 or v_escalas <> 17 or v_ev_musicas <> 7 then
    raise exception 'Seed incompleto: membros=% (esperado 10), músicas=% (8), eventos=% (4), escalas=% (17), músicas em eventos=% (7). Confira se os nomes estão escritos igual em todas as seções.',
      v_membros, v_musicas, v_eventos, v_escalas, v_ev_musicas;
  end if;
  raise notice 'Seed OK: % membros, % músicas, % eventos, % escalas, % músicas em eventos.',
    v_membros, v_musicas, v_eventos, v_escalas, v_ev_musicas;
end;
$$;