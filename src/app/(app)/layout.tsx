import { BottomNav } from "@/components/bottom-nav";
import { SideNav } from "@/components/side-nav";
import { TopBar } from "@/components/top-bar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full">
      <SideNav />
      <div className="mx-auto flex h-full w-full max-w-md flex-col lg:max-w-4xl">
        <TopBar />
        <main className="flex-1 overflow-y-auto px-4 pb-7 [scrollbar-width:thin] lg:px-8">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}