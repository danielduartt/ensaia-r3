export default function Loading() {
  return (
    <div className="mx-auto flex h-full max-w-md flex-col px-6 pt-6 pb-6" aria-busy="true" aria-label="Carregando">
      <div className="h-11" />
      <h1 className="mt-2 font-display text-3xl font-bold">Escolha o ministério</h1>
      <p className="mt-1 text-muted">Você participa de mais de um. Dá para trocar depois, pelo topo da tela.</p>

      <div className="mt-6 flex animate-pulse flex-col gap-2.5">
        <div className="h-16 rounded-2xl bg-line" />
        <div className="h-16 rounded-2xl bg-line" />
      </div>
    </div>
  );
}
