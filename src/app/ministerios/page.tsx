import { Check, ChevronRight } from "lucide-react";
import { escolherMinisterio } from "@/app/actions/ministerio";
import { ThemeToggle } from "@/components/theme-toggle";
import { getMeusMinisterios } from "@/lib/data";
import type { Papel } from "@/lib/types";

const nomeDoPapel: Record<Papel, string> = {
  admin: "Você é admin",
  moderador: "Você é moderador(a)",
  membro: "Você é membro",
};

export default async function MinisteriosPage() {
  const meus = await getMeusMinisterios();

  return (
    <div className="mx-auto flex h-full max-w-md flex-col px-6 pt-6 pb-6">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <h1 className="mt-2 font-display text-3xl font-bold">Escolha o ministério</h1>
      <p className="mt-1 text-muted">Você participa de mais de um. Dá para trocar depois, pelo topo da tela.</p>

      <div className="mt-6 flex flex-col gap-2.5">
        {meus.map(({ ministerio, papel, atual }) => (
          <form key={ministerio.id} action={escolherMinisterio}>
            <input type="hidden" name="ministerioId" value={ministerio.id} />
            <button
              type="submit"
              className={`flex min-h-16 w-full items-center gap-3 rounded-2xl border bg-card px-4 py-3 text-left hover:border-accent ${
                atual ? "border-accent" : "border-line"
              }`}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft font-bold text-accent">
                {ministerio.nome.charAt(0)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{ministerio.nome}</span>
                <span className="block text-[13px] text-muted">{nomeDoPapel[papel]}</span>
              </span>
              {atual ? (
                <Check size={20} className="text-accent" aria-label="Ministério atual" />
              ) : (
                <ChevronRight size={20} className="text-muted" aria-hidden />
              )}
            </button>
          </form>
        ))}
      </div>
    </div>
  );
}