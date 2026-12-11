export function PageSkeleton() {
  return (
    <div className="mt-2 animate-pulse" aria-busy="true" aria-label="Carregando">
      <div className="h-8 w-48 rounded-lg bg-line" />
      <div className="mt-2 h-4 w-64 rounded bg-line" />
      <div className="mt-8 flex flex-col gap-2.5">
        <div className="h-16 rounded-2xl bg-line" />
        <div className="h-16 rounded-2xl bg-line" />
        <div className="h-16 rounded-2xl bg-line" />
      </div>
    </div>
  );
}
