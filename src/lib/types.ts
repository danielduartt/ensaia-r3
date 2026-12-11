export type StatusMusica = "pendente" | "ensaiada";
export type TipoEvento = "ensaio" | "apresentacao";
export type Papel = "admin" | "moderador" | "membro";

export interface Ministerio {
  id: string;
  nome: string;
}

export interface Pessoa {
  id: string;
  nome: string;
}

export interface Membro {
  ministerioId: string;
  pessoaId: string;
  papel: Papel;
  funcoes: string[];
  bloqueado: boolean;
}

export interface Musica {
  id: string;
  ministerioId: string;
  titulo: string;
  vocalistaId: string;
  tom: string;
  bpm: number | null;
  status: StatusMusica;
  posicaoFila: number | null;
  arquivadaEm: string | null;
  links: {
    youtube?: string;
    spotify?: string;
    letra?: string;
    cifra?: string;
  };
}

export interface Participante {
  membroId: string;
  funcao: string;
}

export interface Evento {
  id: string;
  ministerioId: string;
  tipo: TipoEvento;
  data: string;
  hora: string;
  local: string;
  concluido: boolean;
  participantes: Participante[];
  musicaIds: string[];
}