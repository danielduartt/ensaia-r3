import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SongRow } from "@/components/song-row";
import { BackLink } from "@/components/ui/back-link";
import { TipoChip } from "@/components/ui/chips";
import { EmptyState } from "@/components/ui/empty-state";
import { PageSkeleton } from "@/components/ui/page-skeleton";
import { SectionTitle } from "@/components/ui/section-title";
import { getEvento, getMusica, getNomesDosMembros } from "@/lib/data";
import { dataCurta } from "@/lib/format";
import type { Musica } from "@/lib/types";

type Params = PageProps<"/agenda/[id]">["params"];

// A página não espera `params`: o link de voltar fica no shell pré-carregado
// e só o detalhe (que depende do id na URL) chega por streaming.
export default function EventoPage({ params }: PageProps<"/agenda/[id]">) {
  return (
    <>
      <BackLink href="/agenda">Agenda</BackLink>
      <Suspense fallback={<PageSkeleton />}>
        <EventoDetalhe params={params} />
      </Suspense>
    </>
  );
}

async function EventoDetalhe({ params }: { params: Params }) {
  const { id } = await params;
  const evento = await getEvento(id);
  if (!evento) notFound();

  const [nomes, musicasOuNada] = await Promise.all([
    getNomesDosMembros(),
    Promise.all(evento.musicaIds.map((musicaId) => getMusica(musicaId))),
  ]);
  const musicas = musicasOuNada.filter((m): m is Musica => m !== undefined);
  const ehEnsaio = evento.tipo === "ensaio";

  return (
    <>
      <div className="flex items-center gap-2">
        <TipoChip tipo={evento.tipo} />
        {evento.concluido && <span className="text-[13px] text-muted">Concluído</span>}
      </div>
      <h1 className="mt-1 font-display text-2xl font-bold capitalize">
        {dataCurta(evento.data)} · {evento.hora}
      </h1>
      <p className="text-muted">{evento.local}</p>

      <div className="grid grid-cols-1 gap-x-6 lg:grid-cols-2">
        <section>
          <SectionTitle>Escalados ({evento.participantes.length})</SectionTitle>
          {evento.participantes.length > 0 ? (
            <ul className="flex flex-col gap-2.5">
              {evento.participantes.map((p) => {
                const nome = nomes[p.membroId] ?? "—";
                return (
                  <li key={p.membroId} className="flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-card px-3.5 py-2.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft font-bold text-accent">
                      {nome.charAt(0)}
                    </span>
                    <div>
                      <span className="block font-semibold">{nome}</span>
                      <span className="block text-[13px] text-muted">{p.funcao}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <EmptyState>Ninguém escalado ainda.</EmptyState>
          )}
        </section>

        <section>
          <SectionTitle>
            {ehEnsaio ? "Músicas para ensaiar" : "Setlist"} ({musicas.length})
          </SectionTitle>
          {musicas.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {musicas.map((m, i) => (
                <SongRow key={m.id} musica={m} vocalista={nomes[m.vocalistaId] ?? "—"} posicao={i + 1} />
              ))}
            </div>
          ) : (
            <EmptyState>Nenhuma música ainda.</EmptyState>
          )}
        </section>
      </div>
    </>
  );
}