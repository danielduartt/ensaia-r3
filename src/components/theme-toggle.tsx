"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Alternar tema claro/escuro"
      className="grid size-11 place-items-center rounded-full border border-line bg-card"
    >
      <Moon size={18} className="dark:hidden" aria-hidden />
      <Sun size={18} className="hidden dark:block" aria-hidden />
    </button>
  );
}