import { eventos, membros, ministerios, musicas, pessoas, usuarioAtualId } from "@/lib/mock-data";
import type { TipoEvento } from "@/lib/types";

// Provisório: no próximo passo, o ministério atual vem de um cookie
const MINISTERIO_PADRAO = "m1";

function hoje(): string {
  return new Date().toISOString().slice(0, 10);
}

async function ministerioAtualId(): Promise<string> {
  return MINISTERIO_PADRAO;
}

// ---------- Usuário e ministérios ----------

export async function getUsuarioAtual() {
  return pessoas.find((p) => p.id === usuarioAtualId)!;
}

export async function getMinisterioAtual() {
  const id = await ministerioAtualId();
  return ministerios.find((m) => m.id === id)!;
}

/** Ministérios em que o usuário está (e não bloqueado), com o papel dele em cada um */
export async function getMeusMinisterios() {
  return membros
    .filter((m) => m.pessoaId === usuarioAtualId && !m.bloqueado)
    .map((m) => ({
      ministerio: ministerios.find((min) => min.id === m.ministerioId)!,
      papel: m.papel,
    }));
}

/** Papel do usuário no ministério atual */
export async function getMeuPapel() {
  const id = await ministerioAtualId();
  return membros.find((m) => m.ministerioId === id && m.pessoaId === usuarioAtualId)?.papel ?? "membro";
}

// ---------- Pessoas e membros ----------

export async function getPessoa(id: string) {
  return pessoas.find((p) => p.id === id);
}

export async function getNomesDosMembros() {
  return Object.fromEntries(pessoas.map((p) => [p.id, p.nome])) as Record<string, string>;
}

/** Membros do ministério atual, com o nome de cada um */
export async function getPessoas() {
  const id = await ministerioAtualId();
  return membros
    .filter((m) => m.ministerioId === id)
    .map((m) => ({ ...m, nome: pessoas.find((p) => p.id === m.pessoaId)?.nome ?? "—" }))
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}

// ---------- Músicas ----------

export async function getMusica(id: string) {
  const ministerio = await ministerioAtualId();
  return musicas.find((m) => m.id === id && m.ministerioId === ministerio);
}

/** Músicas ativas (não arquivadas) do ministério atual */
export async function getMusicas() {
  const ministerio = await ministerioAtualId();
  return musicas
    .filter((m) => m.ministerioId === ministerio && m.arquivadaEm === null)
    .sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
}

export async function getFila() {
  const ministerio = await ministerioAtualId();
  return musicas
    .filter((m) => m.ministerioId === ministerio && m.status === "pendente" && m.arquivadaEm === null)
    .sort((a, b) => (a.posicaoFila ?? 0) - (b.posicaoFila ?? 0));
}

// ---------- Eventos ----------

export async function getEventos() {
  const ministerio = await ministerioAtualId();
  return eventos
    .filter((e) => e.ministerioId === ministerio)
    .sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
}

export async function getEvento(id: string) {
  const ministerio = await ministerioAtualId();
  return eventos.find((e) => e.id === id && e.ministerioId === ministerio);
}

export async function getEventosDaMusica(musicaId: string) {
  const todos = await getEventos();
  return todos.filter((e) => e.musicaIds.includes(musicaId));
}

export async function getProximosEventos() {
  const todos = await getEventos();
  return todos.filter((e) => !e.concluido && e.data >= hoje());
}

export async function getProximoEvento(tipo: TipoEvento) {
  const proximos = await getProximosEventos();
  return proximos.find((e) => e.tipo === tipo);
}

export async function getEscalasDoMembro(pessoaId: string) {
  const proximos = await getProximosEventos();
  return proximos.filter((e) => e.participantes.some((p) => p.membroId === pessoaId));
}