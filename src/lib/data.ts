import { eventos, membros, ministerio, musicas, usuarioAtualId } from "@/lib/mock-data";
import type { TipoEvento } from "@/lib/types";

function hoje(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function getMinisterioAtual() {
  return ministerio;
}

export async function getUsuarioAtual() {
  return membros.find((m) => m.id === usuarioAtualId)!;
}

export async function getMembro(id: string) {
  return membros.find((m) => m.id === id);
}

export async function getMusica(id: string) {
  return musicas.find((m) => m.id === id);
}

export async function getFila() {
  return musicas
    .filter((m) => m.status === "pendente")
    .sort((a, b) => (a.posicaoFila ?? 0) - (b.posicaoFila ?? 0));
}

export async function getProximosEventos() {
  return eventos
    .filter((e) => !e.concluido && e.data >= hoje())
    .sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
}

export async function getProximoEvento(tipo: TipoEvento) {
  const proximos = await getProximosEventos();
  return proximos.find((e) => e.tipo === tipo);
}

export async function getEscalasDoMembro(membroId: string) {
  const proximos = await getProximosEventos();
  return proximos.filter((e) => e.participantes.some((p) => p.membroId === membroId));
}

export async function getMusicas() {
  return [...musicas].sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
}

export async function getMembros() {
  return membros;
}

export async function getNomesDosMembros() {
  return Object.fromEntries(membros.map((m) => [m.id, m.nome])) as Record<string, string>;
}

export async function getEventos() {
  return [...eventos].sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
}

export async function getEvento(id: string) {
  return eventos.find((e) => e.id === id);
}

export async function getEventosDaMusica(musicaId: string) {
  const todos = await getEventos();
  return todos.filter((e) => e.musicaIds.includes(musicaId));
}