import Link from "next/link";
import type { Evento } from "@/lib/types";
import { diaDoMes, mesCurto, nomeDoTipo } from "@/lib/format";
import { TipoChip } from "@/components/ui/chips";

export function EventCard({ evento }: { evento: Evento }) {
  return (
    <Link
      href={`/agenda/${evento.id}`}
      className="flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-card p-3 hover:border-accent"
    >
      <div className="w-13 shrink-0 rounded-xl border border-line bg-bg py-1.5 text-center">
        <span className="block font-display text-xl leading-tight font-bold">{diaDoMes(evento.data)}</span>
        <span className="text-xs text-muted uppercase">{mesCurto(evento.data)}</span>
      </div>
      <div className="min-w-0 flex-1">
        <span className="block font-semibold">
          {nomeDoTipo(evento.tipo)} · {evento.hora}
        </span>
        <span className="block truncate text-[13px] text-muted">
          {evento.local} · {evento.participantes.length} pessoas · {evento.musicaIds.length} músicas
        </span>
      </div>
      <TipoChip tipo={evento.tipo} />
    </Link>
  );
}