import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Link2 } from "lucide-react";
import { EventCard } from "@/components/event-card";
import { BackLink } from "@/components/ui/back-link";
import { StatusChip } from "@/components/ui/chips";
import { EmptyState } from "@/components/ui/empty-state";
import { PageSkeleton } from "@/components/ui/page-skeleton";
import { SectionTitle } from "@/components/ui/section-title";
import { getEventosDaMusica, getPessoa, getMusica } from "@/lib/data";
import { formatarBpm } from "@/lib/format";

const nomesDosLinks = [
  { chave: "youtube", rotulo: "YouTube" },
  { chave: "spotify", rotulo: "Spotify" },
  { chave: "letra", rotulo: "Letra" },
  { chave: "cifra", rotulo: "Cifra" },
] as const;

type Params = PageProps<"/repertorio/[id]">["params"];

// A página não espera `params`: o link de voltar fica no shell pré-carregado
// e só o detalhe (que depende do id na URL) chega por streaming.
export default function MusicaPage({ params }: PageProps<"/repertorio/[id]">) {
  return (
    <>
      <BackLink href="/repertorio">Repertório</BackLink>
      <Suspense fallback={<PageSkeleton />}>
        <MusicaDetalhe params={params} />
      </Suspense>
    </>
  );
}

async function MusicaDetalhe({ params }: { params: Params }) {
  const { id } = await params;
  const musica = await getMusica(id);
  if (!musica) notFound();

  const [vocalista, eventos] = await Promise.all([getPessoa(musica.vocalistaId), getEventosDaMusica(musica.id)]);

  return (
    <>
      <h1 className="font-display text-2xl font-bold">{musica.titulo}</h1>
      <div className="mt-2 flex items-center gap-2">
        <StatusChip status={musica.status} />
        {musica.posicaoFila !== null && <span className="text-[13px] text-muted">na fila, posição {musica.posicaoFila}</span>}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-card p-4 lg:grid-cols-3">
        <div>
          <span className="text-[13px] text-muted">Vocalista principal</span>
          <p className="font-semibold">{vocalista?.nome ?? "—"}</p>
        </div>
        <div>
          <span className="text-[13px] text-muted">Tom</span>
          <p className="font-semibold">{musica.tom}</p>
        </div>
        <div>
          <span className="text-[13px] text-muted">Andamento</span>
          <p className={musica.bpm ? "font-semibold" : "font-semibold text-muted italic"}>{formatarBpm(musica.bpm)}</p>
        </div>
      </div>

      <SectionTitle>Links</SectionTitle>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {nomesDosLinks.map(({ chave, rotulo }) => {
          const url = musica.links[chave];
          const classes = "flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-card font-semibold";
          return url ? (
            <a key={chave} href={url} target="_blank" rel="noopener noreferrer" className={`${classes} hover:border-accent`}>
              <Link2 size={16} aria-hidden />
              {rotulo}
            </a>
          ) : (
            <span key={chave} className={`${classes} text-muted opacity-50`} aria-disabled="true">
              <Link2 size={16} aria-hidden />
              {rotulo}
            </span>
          );
        })}
      </div>
      <p className="mt-2 text-[13px] text-muted">Links apagados ainda não foram cadastrados.</p>

      <SectionTitle>Aparece em</SectionTitle>
      {eventos.length > 0 ? (
        <div className="flex flex-col gap-2.5">
          {eventos.map((e) => (
            <EventCard key={e.id} evento={e} />
          ))}
        </div>
      ) : (
        <EmptyState>Ainda não está em nenhum evento.</EmptyState>
      )}
    </>
  );
}