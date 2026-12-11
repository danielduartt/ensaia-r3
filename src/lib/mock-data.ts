import type { Evento, Membro, Ministerio, Musica, Pessoa } from "@/lib/types";

function daquiA(dias: number): string {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return d.toISOString().slice(0, 10);
}

export const ministerios: Ministerio[] = [
  { id: "m1", nome: "Acordes Celestes" },
  { id: "m2", nome: "Geração R3" },
];

export const pessoas: Pessoa[] = [
  { id: "p1", nome: "Cristiano" },
  { id: "p2", nome: "Joseline" },
  { id: "p3", nome: "Daniel" },
  { id: "p4", nome: "Gabriel" },
  { id: "p5", nome: "Jadiel" },
  { id: "p6", nome: "Joaquim" },
  { id: "p7", nome: "Josivaldo" },
  { id: "p8", nome: "Reagiane" },
];

// Quem está "logado" enquanto não temos login de verdade (Etapa 2)
export const usuarioAtualId = "p3";

export const membros: Membro[] = [
  // Acordes Celestes
  { ministerioId: "m1", pessoaId: "p3", papel: "admin", funcoes: ["Violão", "Baixo"], bloqueado: false },
  { ministerioId: "m1", pessoaId: "p2", papel: "moderador", funcoes: ["Vocal"], bloqueado: false },
  { ministerioId: "m1", pessoaId: "p1", papel: "moderador", funcoes: ["Baixo"], bloqueado: false },
  { ministerioId: "m1", pessoaId: "p4", papel: "membro", funcoes: ["Violão", "Vocal", "Guitarra", "Bateria", "Baixo", "Teclado"], bloqueado: false },
  { ministerioId: "m1", pessoaId: "p5", papel: "membro", funcoes: ["Teclado"], bloqueado: false },
  { ministerioId: "m1", pessoaId: "p6", papel: "membro", funcoes: ["Guitarra", "Violão"], bloqueado: false },
  { ministerioId: "m1", pessoaId: "p7", papel: "membro", funcoes: ["Guitarra"], bloqueado: false },
  { ministerioId: "m1", pessoaId: "p8", papel: "membro", funcoes: ["Vocal"], bloqueado: false },
  // Geração R3
  { ministerioId: "m2", pessoaId: "p4", papel: "admin", funcoes: ["Violão", "Vocal"], bloqueado: false },
  { ministerioId: "m2", pessoaId: "p3", papel: "membro", funcoes: ["Violão"], bloqueado: false },
];

export const musicas: Musica[] = [
  { id: "s1", ministerioId: "m1", titulo: "Bondade de Deus", vocalistaId: "p2", tom: "G", bpm: 72, status: "ensaiada", posicaoFila: null, arquivadaEm: null, links: { youtube: "#", spotify: "#", letra: "#", cifra: "#" } },
  { id: "s2", ministerioId: "m1", titulo: "Grande é o Senhor", vocalistaId: "p8", tom: "D", bpm: 76, status: "ensaiada", posicaoFila: null, arquivadaEm: null, links: { youtube: "#", letra: "#" } },
  { id: "s3", ministerioId: "m1", titulo: "Ousado Amor", vocalistaId: "p2", tom: "A", bpm: null, status: "pendente", posicaoFila: 1, arquivadaEm: null, links: { youtube: "#", spotify: "#", letra: "#" } },
  { id: "s4", ministerioId: "m1", titulo: "Tua Graça Me Basta", vocalistaId: "p8", tom: "E", bpm: 68, status: "ensaiada", posicaoFila: null, arquivadaEm: null, links: { youtube: "#", spotify: "#", cifra: "#" } },
  { id: "s5", ministerioId: "m1", titulo: "Deus de Promessas", vocalistaId: "p4", tom: "C", bpm: 130, status: "pendente", posicaoFila: 2, arquivadaEm: null, links: { youtube: "#", letra: "#" } },
  { id: "s6", ministerioId: "m1", titulo: "Oceanos", vocalistaId: "p2", tom: "D", bpm: null, status: "pendente", posicaoFila: 3, arquivadaEm: null, links: { youtube: "#", spotify: "#", letra: "#", cifra: "#" } },
  { id: "s7", ministerioId: "m1", titulo: "Lugar Secreto", vocalistaId: "p8", tom: "G", bpm: 64, status: "ensaiada", posicaoFila: null, arquivadaEm: null, links: { spotify: "#", letra: "#" } },
  { id: "s8", ministerioId: "m1", titulo: "Rendido Estou", vocalistaId: "p4", tom: "B", bpm: null, status: "pendente", posicaoFila: 4, arquivadaEm: null, links: { youtube: "#" } },
];

export const eventos: Evento[] = [
  {
    id: "e1", ministerioId: "m1", tipo: "ensaio", data: daquiA(3), hora: "17:00", local: "Salão principal", concluido: false,
    participantes: [
      { membroId: "p2", funcao: "Vocal" }, { membroId: "p8", funcao: "Vocal" }, { membroId: "p3", funcao: "Violão" },
      { membroId: "p5", funcao: "Teclado" }, { membroId: "p4", funcao: "Bateria" },
    ],
    musicaIds: ["s3", "s5"],
  },
  {
    id: "e2", ministerioId: "m1", tipo: "ensaio", data: daquiA(7), hora: "19:30", local: "Salão principal", concluido: false,
    participantes: [{ membroId: "p2", funcao: "Vocal" }, { membroId: "p1", funcao: "Baixo" }, { membroId: "p6", funcao: "Guitarra" }],
    musicaIds: ["s6"],
  },
  {
    id: "e3", ministerioId: "m1", tipo: "apresentacao", data: daquiA(10), hora: "18:30", local: "Culto de domingo", concluido: false,
    participantes: [
      { membroId: "p2", funcao: "Vocal" }, { membroId: "p8", funcao: "Vocal" }, { membroId: "p3", funcao: "Violão" },
      { membroId: "p5", funcao: "Teclado" }, { membroId: "p4", funcao: "Bateria" }, { membroId: "p1", funcao: "Baixo" },
      { membroId: "p7", funcao: "Guitarra" },
    ],
    musicaIds: ["s1", "s4", "s7"],
  },
  {
    id: "e4", ministerioId: "m1", tipo: "apresentacao", data: daquiA(17), hora: "18:30", local: "Culto de domingo", concluido: false,
    participantes: [{ membroId: "p8", funcao: "Vocal" }, { membroId: "p6", funcao: "Violão" }],
    musicaIds: ["s2"],
  },
];