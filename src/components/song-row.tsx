import Link from "next/link";
import type { Musica } from "@/lib/types";
import { StatusChip } from "@/components/ui/chips";

interface SongRowProps {
  musica: Musica;
  vocalista: string;
  posicao?: number;
  mostrarStatus?: boolean;
}

export function SongRow({ musica, vocalista, posicao, mostrarStatus = true }: SongRowProps) {
  return (
    <Link
      href={`/repertorio/${musica.id}`}
      className="flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-card px-3.5 py-3 hover:border-accent"
    >
      {posicao !== undefined && (
        <span className="grid size-7.5 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-bold text-accent">
          {posicao}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{musica.titulo}</span>
        <span className="block text-[13px] text-muted">
          Vocal: {vocalista} · Tom {musica.tom}
          {musica.bpm && ` · ${musica.bpm} BPM`}
        </span>
      </div>
      {mostrarStatus && <StatusChip status={musica.status} />}
    </Link>
  );
}