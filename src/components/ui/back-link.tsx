import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="-ml-1 inline-flex min-h-11 items-center gap-1 font-semibold text-accent">
      <ChevronLeft size={18} aria-hidden />
      {children}
    </Link>
  );
}