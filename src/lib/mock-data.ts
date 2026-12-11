import type { Evento, Membro, Ministerio, Musica } from "@/lib/types";

// Gera datas relativas a hoje, para os exemplos nunca ficarem "no passado"
function daquiA(dias: number): string {
  const d = new Date();
  d.setDate(d.getDate() + dias);
  return d.toISOString().slice(0, 10);
}

export const ministerio: Ministerio = { id: "m1", nome: "Louvor Adulto" };

export const usuarioAtualId = "p1";

export const membros: Membro[] = [
  { id: "p1", nome: "Ana", funcoes: ["Vocal"], papel: "admin", bloqueado: false },
  { id: "p2", nome: "Bruno", funcoes: ["Vocal", "Violão"], papel: "moderador", bloqueado: false },
  { id: "p3", nome: "Carla", funcoes: ["Vocal"], papel: "membro", bloqueado: false },
  { id: "p4", nome: "Davi", funcoes: ["Violão", "Vocal"], papel: "membro", bloqueado: false },
  { id: "p5", nome: "Elisa", funcoes: ["Vocal"], papel: "membro", bloqueado: false },
  { id: "p6", nome: "Felipe", funcoes: ["Teclado"], papel: "membro", bloqueado: false },
  { id: "p7", nome: "Gabi", funcoes: ["Bateria"], papel: "membro", bloqueado: false },
  { id: "p8", nome: "Heitor", funcoes: ["Baixo"], papel: "membro", bloqueado: false },
];

export const musicas: Musica[] = [
  { id: "s1", titulo: "Bondade de Deus", vocalistaId: "p1", tom: "G", bpm: 72, status: "ensaiada", posicaoFila: null, links: { youtube: "#", spotify: "#", letra: "#", cifra: "#" } },
  { id: "s2", titulo: "Grande é o Senhor", vocalistaId: "p2", tom: "D", bpm: 76, status: "ensaiada", posicaoFila: null, links: { youtube: "#", letra: "#" } },
  { id: "s3", titulo: "Ousado Amor", vocalistaId: "p3", tom: "A", bpm: null, status: "pendente", posicaoFila: 1, links: { youtube: "#", spotify: "#", letra: "#" } },
  { id: "s4", titulo: "Tua Graça Me Basta", vocalistaId: "p1", tom: "E", bpm: 68, status: "ensaiada", posicaoFila: null, links: { youtube: "#", spotify: "#", cifra: "#" } },
  { id: "s5", titulo: "Deus de Promessas", vocalistaId: "p4", tom: "C", bpm: 130, status: "pendente", posicaoFila: 2, links: { youtube: "#", letra: "#" } },
  { id: "s6", titulo: "Oceanos", vocalistaId: "p3", tom: "D", bpm: null, status: "pendente", posicaoFila: 3, links: { youtube: "#", spotify: "#", letra: "#", cifra: "#" } },
  { id: "s7", titulo: "Lugar Secreto", vocalistaId: "p5", tom: "G", bpm: 64, status: "ensaiada", posicaoFila: null, links: { spotify: "#", letra: "#" } },
  { id: "s8", titulo: "Rendido Estou", vocalistaId: "p2", tom: "B", bpm: null, status: "pendente", posicaoFila: 4, links: { youtube: "#" } },
];

export const eventos: Evento[] = [
  {
    id: "e1", tipo: "ensaio", data: daquiA(3), hora: "17:00", local: "Salão principal", concluido: false,
    participantes: [
      { membroId: "p1", funcao: "Vocal" }, { membroId: "p3", funcao: "Vocal" }, { membroId: "p4", funcao: "Violão" },
      { membroId: "p6", funcao: "Teclado" }, { membroId: "p7", funcao: "Bateria" },
    ],
    musicaIds: ["s3", "s5"],
  },
  {
    id: "e2", tipo: "ensaio", data: daquiA(7), hora: "19:30", local: "Salão principal", concluido: false,
    participantes: [{ membroId: "p2", funcao: "Vocal" }, { membroId: "p3", funcao: "Vocal" }, { membroId: "p8", funcao: "Baixo" }],
    musicaIds: ["s6"],
  },
  {
    id: "e3", tipo: "apresentacao", data: daquiA(10), hora: "18:30", local: "Culto de domingo", concluido: false,
    participantes: [
      { membroId: "p1", funcao: "Vocal" }, { membroId: "p2", funcao: "Vocal" }, { membroId: "p4", funcao: "Violão" },
      { membroId: "p6", funcao: "Teclado" }, { membroId: "p7", funcao: "Bateria" }, { membroId: "p8", funcao: "Baixo" },
    ],
    musicaIds: ["s1", "s4", "s7"],
  },
  {
    id: "e4", tipo: "apresentacao", data: daquiA(17), hora: "18:30", local: "Culto de domingo", concluido: false,
    participantes: [{ membroId: "p5", funcao: "Vocal" }, { membroId: "p2", funcao: "Violão" }],
    musicaIds: ["s2"],
  },
];