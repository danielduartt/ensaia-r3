export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-card px-4 py-7 text-center text-muted">{children}</div>
  );
}