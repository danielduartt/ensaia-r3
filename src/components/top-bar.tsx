import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { getMinisterioAtual } from "@/lib/data";

function Moldura({ children }: { children: React.ReactNode }) {
  return (
    <header className="flex items-center justify-between gap-2 px-4 pt-3 pb-2">
      {children}
      <ThemeToggle />
    </header>
  );
}

/** Versão mostrada enquanto o cookie é lido (sem o nome do ministério) */
export function TopBarCarregando() {
  return (
    <Moldura>
      <span className="h-11 w-40 animate-pulse rounded-full bg-line" aria-hidden />
    </Moldura>
  );
}

export async function TopBar() {
  const ministerio = await getMinisterioAtual();

  return (
    <Moldura>
      <Link
        href="/ministerios"
        aria-label={`Ministério atual: ${ministerio.nome}. Trocar de ministério`}
        className="flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-card px-3 font-semibold"
      >
        {ministerio.nome}
        <ChevronDown size={16} aria-hidden />
      </Link>
    </Moldura>
  );
}