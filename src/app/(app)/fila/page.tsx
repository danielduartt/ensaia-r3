import { SongRow } from "@/components/song-row";
import { EmptyState } from "@/components/ui/empty-state";
import { getFila, getNomesDosMembros } from "@/lib/data";

export default async function FilaPage() {
  const [fila, nomes] = await Promise.all([getFila(), getNomesDosMembros()]);

  return (
    <>
      <h1 className="mt-2 font-display text-2xl font-bold">Fila de ensaio</h1>
      <p className="text-muted">Músicas pendentes, por prioridade. As primeiras entram no próximo ensaio.</p>

      <div className="mt-4">
        {fila.length === 0 ? (
          <EmptyState>Tudo ensaiado. Cadastre novas músicas no repertório.</EmptyState>
        ) : (
          <div className="flex flex-col gap-2.5">
            {fila.map((m, i) => (
              <SongRow key={m.id} musica={m} vocalista={nomes[m.vocalistaId] ?? "—"} posicao={i + 1} mostrarStatus={false} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}