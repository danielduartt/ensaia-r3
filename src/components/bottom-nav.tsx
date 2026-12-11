"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, House, ListOrdered, Music, Users } from "lucide-react";

const tabs = [
  { href: "/inicio", label: "Início", icon: House },
  { href: "/repertorio", label: "Repertório", icon: Music },
  { href: "/fila", label: "Fila", icon: ListOrdered },
  { href: "/agenda", label: "Agenda", icon: CalendarDays },
  { href: "/membros", label: "Membros", icon: Users },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Principal" className="grid grid-cols-5 border-t border-line bg-card px-1 pt-1 pb-2">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-13 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
              active ? "text-accent" : "text-muted"
            }`}
          >
            <Icon size={20} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}