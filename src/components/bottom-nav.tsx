"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/components/nav-items";

export function BottomNav({ pathname = "" }: { pathname?: string }) {
  return (
    <nav aria-label="Principal" className="grid grid-cols-5 border-t border-line bg-card px-1 pt-1 pb-2 lg:hidden">
      {navItems.map(({ href, label, icon: Icon }) => {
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

export function BottomNavAtual() {
  const pathname = usePathname();
  return <BottomNav pathname={pathname} />;
}