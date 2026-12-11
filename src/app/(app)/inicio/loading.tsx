export default function Loading() {
  return (
    <div className="mt-2 animate-pulse" aria-busy="true" aria-label="Carregando">
      <div className="h-8 w-40 rounded-lg bg-line" />
      <div className="mt-2 h-4 w-56 rounded bg-line" />
      <div className="mt-8 h-20 rounded-2xl bg-line" />
      <div className="mt-6 h-20 rounded-2xl bg-line" />
    </div>
  );
}