import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";

interface PublicLayoutProps {
  children: ReactNode;
}

export function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-14 sm:ml-16 overflow-x-hidden p-0 min-h-screen bg-background w-full">
        {children}
      </main>
    </div>
  );
}
