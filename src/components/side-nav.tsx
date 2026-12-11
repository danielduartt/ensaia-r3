"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Music } from "lucide-react";
import { navItems } from "@/components/nav-items";

export function SideNav({ pathname = "" }: { pathname?: string }) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-line bg-card p-4 lg:flex">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="grid size-10 place-items-center rounded-xl bg-accent text-on-accent">
          <Music size={20} aria-hidden />
        </div>
        <span className="font-display text-lg font-bold">Ensaia R3</span>
      </div>
      <nav aria-label="Principal" className="flex flex-col gap-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-xl px-3 font-semibold ${
                active ? "bg-accent-soft text-accent" : "text-muted hover:bg-bg"
              }`}
            >
              <Icon size={20} aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export function SideNavAtual() {
  const pathname = usePathname();
  return <SideNav pathname={pathname} />;
}