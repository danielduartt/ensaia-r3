import { BottomNav } from "@/components/bottom-nav";
import { TopBar } from "@/components/top-bar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex h-full max-w-md flex-col">
      <TopBar />
      <main className="flex-1 overflow-y-auto px-4 pb-7">{children}</main>
      <BottomNav />
    </div>
  );
}