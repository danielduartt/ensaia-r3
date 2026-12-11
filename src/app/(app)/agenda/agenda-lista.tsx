"use client";

import { useState } from "react";
import type { Evento, TipoEvento } from "@/lib/types";
import { EventCard } from "@/components/event-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Segmented } from "@/components/ui/segmented";

type Filtro = "todos" | TipoEvento;

export function AgendaLista({ eventos }: { eventos: Evento[] }) {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const visiveis = eventos.filter((e) => filtro === "todos" || e.tipo === filtro);

  return (
    <>
      <div className="mt-3">
        <Segmented
          label="Filtrar por tipo"
          value={filtro}
          onChange={setFiltro}
          options={[
            { value: "todos", label: "Todos" },
            { value: "ensaio", label: "Ensaios" },
            { value: "apresentacao", label: "Apresentações" },
          ]}
        />
      </div>
      <div className="mt-4">
        {visiveis.length === 0 ? (
          <EmptyState>Nada por aqui.</EmptyState>
        ) : (
          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
            {visiveis.map((e) => (
              <EventCard key={e.id} evento={e} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}