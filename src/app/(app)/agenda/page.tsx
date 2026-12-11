import { getEventos } from "@/lib/data";
import { AgendaLista } from "./agenda-lista";

export default async function AgendaPage() {
  const eventos = await getEventos();

  return (
    <>
      <h1 className="mt-2 font-display text-2xl font-bold">Agenda</h1>
      <p className="text-muted">Ensaios e apresentações do ministério.</p>
      <AgendaLista eventos={eventos} />
    </>
  );
}