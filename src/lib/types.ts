export type StatusMusica = "pendente" | "ensaiada";
export type TipoEvento = "ensaio" | "apresentacao";
export type Papel = "admin" | "moderador" | "membro";

export interface Ministerio {
  id: string;
  nome: string;
}

export interface Musica {
  id: string;
  titulo: string;
  vocalistaId: string;
  tom: string;
  bpm: number | null;
  status: StatusMusica;
  posicaoFila: number | null;
  links: {
    youtube?: string;
    spotify?: string;
    letra?: string;
    cifra?: string;
  };
}

export interface Membro {
  id: string;
  nome: string;
  funcoes: string[];
  papel: Papel;
  bloqueado: boolean;
}

export interface Participante {
  membroId: string;
  funcao: string;
}

export interface Evento {
  id: string;
  tipo: TipoEvento;
  data: string;
  hora: string;
  local: string;
  concluido: boolean;
  participantes: Participante[];
  musicaIds: string[];
}