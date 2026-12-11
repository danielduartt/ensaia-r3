import { ChevronDown } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function TopBar() {
  return (
    <header className="flex items-center justify-between gap-2 px-4 pt-3 pb-2">
      <button
        type="button"
        className="flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-card px-3 font-semibold"
      >
        Louvor Adulto
        <ChevronDown size={16} aria-hidden />
      </button>
      <ThemeToggle />
    </header>
  );
}