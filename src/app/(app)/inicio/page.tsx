import Link from "next/link";
import { connection } from "next/server";
import { EventCard } from "@/components/event-card";
import { SongRow } from "@/components/song-row";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionTitle } from "@/components/ui/section-title";
import {
  getEscalasDoMembro,
  getFila,
  getMembro,
  getProximoEvento,
  getUsuarioAtual,
} from "@/lib/data";
import { dataCurta, dataPorExtenso, nomeDoTipo } from "@/lib/format";

export default async function InicioPage() {
  await connection();

  const usuario = await getUsuarioAtual();
  const [proximoEnsaio, proximaApresentacao, fila, minhasEscalas] = await Promise.all([
    getProximoEvento("ensaio"),
    getProximoEvento("apresentacao"),
    getFila(),
    getEscalasDoMembro(usuario.id),
  ]);

  const topoDaFila = await Promise.all(
    fila.slice(0, 3).map(async (musica) => ({
      musica,
      vocalista: (await getMembro(musica.vocalistaId))?.nome ?? "—",
    })),
  );

  return (
    <>
      <h1 className="mt-2 font-display text-2xl font-bold">Olá, {usuario.nome}</h1>
      <p className="text-muted">{dataPorExtenso(new Date())}</p>

      <div className="grid grid-cols-1 gap-x-6 lg:grid-cols-2">
        <section>
          <SectionTitle>Próximo ensaio</SectionTitle>
          {proximoEnsaio ? <EventCard evento={proximoEnsaio} /> : <EmptyState>Nenhum ensaio marcado.</EmptyState>}
        </section>
        <section>
          <SectionTitle>Próxima apresentação</SectionTitle>
          {proximaApresentacao ? (
            <EventCard evento={proximaApresentacao} />
          ) : (
            <EmptyState>Nenhuma apresentação marcada.</EmptyState>
          )}
        </section>
      </div>

      <div className="grid grid-cols-1 gap-x-6 lg:grid-cols-2">
        <section>
          <SectionTitle>Topo da fila de ensaio</SectionTitle>
          {topoDaFila.length > 0 ? (
            <>
              <div className="flex flex-col gap-2.5">
                {topoDaFila.map(({ musica, vocalista }, i) => (
                  <SongRow key={musica.id} musica={musica} vocalista={vocalista} posicao={i + 1} mostrarStatus={false} />
                ))}
              </div>
              <Link href="/fila" className="mt-1 inline-flex min-h-11 items-center font-semibold text-accent">
                Ver fila completa ({fila.length})
              </Link>
            </>
          ) : (
            <EmptyState>Fila vazia. Todas as músicas já foram ensaiadas.</EmptyState>
          )}
        </section>

        <section>
          <SectionTitle>Suas escalas</SectionTitle>
          {minhasEscalas.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {minhasEscalas.map((evento) => {
                const funcao = evento.participantes.find((p) => p.membroId === usuario.id)?.funcao;
                return (
                  <Link
                    key={evento.id}
                    href={`/agenda/${evento.id}`}
                    className="flex min-h-14 flex-col justify-center rounded-2xl border border-line bg-card px-3.5 py-3 hover:border-accent"
                  >
                    <span className="font-semibold">
                      {nomeDoTipo(evento.tipo)} · {dataCurta(evento.data)} · {evento.hora}
                    </span>
                    <span className="text-[13px] text-muted">Você: {funcao}</span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState>Você não está escalado nos próximos eventos.</EmptyState>
          )}
        </section>
      </div>
    </>
  );
}