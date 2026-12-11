import type { StatusMusica, TipoEvento } from "@/lib/types";
import { nomeDoTipo } from "@/lib/format";

const base = "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold";

export function StatusChip({ status }: { status: StatusMusica }) {
  return status === "ensaiada" ? (
    <span className={`${base} bg-ok-soft text-ok`}>Ensaiada</span>
  ) : (
    <span className={`${base} bg-warn-soft text-warn`}>Pendente</span>
  );
}

export function TipoChip({ tipo }: { tipo: TipoEvento }) {
  const cores = tipo === "ensaio" ? "bg-info-soft text-info" : "bg-accent-soft text-accent";
  return <span className={`${base} ${cores}`}>{nomeDoTipo(tipo)}</span>;
}