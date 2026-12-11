import { Suspense } from "react";
import { BottomNav, BottomNavAtual } from "@/components/bottom-nav";
import { SideNav, SideNavAtual } from "@/components/side-nav";
import { TopBar, TopBarCarregando } from "@/components/top-bar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full">
      <Suspense fallback={<SideNav />}>
        <SideNavAtual />
      </Suspense>
      <div className="mx-auto flex h-full w-full max-w-md flex-col lg:max-w-4xl">
        <Suspense fallback={<TopBarCarregando />}>
          <TopBar />
        </Suspense>
        <main className="flex-1 overflow-y-auto px-4 pb-7 [scrollbar-width:thin] lg:px-8">{children}</main>
        <Suspense fallback={<BottomNav />}>
          <BottomNavAtual />
        </Suspense>
      </div>
    </div>
  );
}