import Link from "next/link";
import { Music } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function LoginPage() {
  return (
    <div className="mx-auto flex h-full max-w-md flex-col px-6 pt-6 pb-6">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <div className="mt-4 mb-5 grid size-14 place-items-center rounded-2xl bg-accent text-on-accent">
        <Music size={28} aria-hidden />
      </div>
      <h1 className="font-display text-3xl font-bold">Ensaia R3</h1>
      <p className="mt-1 font-semibold text-accent">Do ensaio ao altar.</p>
      <p className="mt-1 text-muted">Repertório, ensaios e escalas dos ministérios de louvor da Rua 3.</p>

      <label htmlFor="email" className="mt-6 mb-1 block text-sm font-semibold">E-mail</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        placeholder="voce@exemplo.com"
        className="min-h-12 w-full rounded-xl border border-line bg-card px-3"
      />
      <Link
        href="/ministerios"
        className="mt-3 flex min-h-12 items-center justify-center rounded-xl bg-accent font-semibold text-on-accent"
      >
        Receber código por e-mail
      </Link>
      <p className="my-3 text-center text-sm text-muted">ou</p>
      <Link
        href="/ministerios"
        className="flex min-h-12 items-center justify-center rounded-xl border border-line bg-card font-semibold"
      >
        Entrar com Google
      </Link>
      <p className="mt-4 text-sm text-muted">Só entra quem foi convidado pelo admin do ministério.</p>
    </div>
  );
}