"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { Musica } from "@/lib/types";
import { SongRow } from "@/components/song-row";
import { StatusChip } from "@/components/ui/chips";
import { EmptyState } from "@/components/ui/empty-state";
import { Segmented } from "@/components/ui/segmented";
import { formatarBpm } from "@/lib/format";

type Filtro = "todas" | "pendente" | "ensaiada";

interface Props {
  musicas: Musica[];
  nomes: Record<string, string>;
}

export function RepertorioLista({ musicas, nomes }: Props) {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todas");

  const termo = busca.trim().toLowerCase();
  const visiveis = musicas.filter((m) => {
    const passaFiltro = filtro === "todas" || m.status === filtro;
    const passaBusca =
      !termo || m.titulo.toLowerCase().includes(termo) || (nomes[m.vocalistaId] ?? "").toLowerCase().includes(termo);
    return passaFiltro && passaBusca;
  });

  return (
    <>
      <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative block lg:w-80">
          <span className="sr-only">Buscar música</span>
          <Search size={18} aria-hidden className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por título ou vocalista"
            className="min-h-12 w-full rounded-xl border border-line bg-card pr-3 pl-10"
          />
        </label>
        <Segmented
          label="Filtrar por status"
          value={filtro}
          onChange={setFiltro}
          options={[
            { value: "todas", label: "Todas" },
            { value: "pendente", label: "Pendentes" },
            { value: "ensaiada", label: "Ensaiadas" },
          ]}
        />
      </div>

      <div className="mt-4">
        {visiveis.length === 0 ? (
          <EmptyState>Nenhuma música encontrada.</EmptyState>
        ) : (
          <>
            {/* Celular: lista de cartões */}
            <div className="flex flex-col gap-2.5 lg:hidden">
              {visiveis.map((m) => (
                <SongRow key={m.id} musica={m} vocalista={nomes[m.vocalistaId] ?? "—"} />
              ))}
            </div>

            {/* PC: tabela */}
            <div className="hidden overflow-hidden rounded-2xl border border-line bg-card lg:block">
              <table className="w-full text-left">
                <thead className="border-b border-line text-[13px] text-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Música</th>
                    <th className="px-4 py-3 font-semibold">Vocalista</th>
                    <th className="px-4 py-3 font-semibold">Tom</th>
                    <th className="px-4 py-3 font-semibold">BPM</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {visiveis.map((m) => (
                    <tr key={m.id} className="border-b border-line last:border-0 hover:bg-bg">
                      <td className="px-4 py-3">
                        <Link href={`/repertorio/${m.id}`} className="font-semibold hover:text-accent">
                          {m.titulo}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-muted">{nomes[m.vocalistaId] ?? "—"}</td>
                      <td className="px-4 py-3 text-muted">{m.tom}</td>
                      <td className={`px-4 py-3 text-muted ${m.bpm ? "" : "italic opacity-70"}`}>{formatarBpm(m.bpm)}</td>
                      <td className="px-4 py-3">
                        <StatusChip status={m.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </>
  );
}