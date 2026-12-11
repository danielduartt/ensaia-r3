import { getFila, getMusicas, getNomesDosMembros } from "@/lib/data";
import { RepertorioLista } from "./repertorio-lista";

export default async function RepertorioPage() {
  const [musicas, nomes, fila] = await Promise.all([getMusicas(), getNomesDosMembros(), getFila()]);

  return (
    <>
      <h1 className="mt-2 font-display text-2xl font-bold">Repertório</h1>
      <p className="text-muted">
        {musicas.length} músicas · {fila.length} pendentes
      </p>
      <RepertorioLista musicas={musicas} nomes={nomes} />
    </>
  );
}