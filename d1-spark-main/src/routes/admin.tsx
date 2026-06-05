import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Film, Users, BarChart3, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Reba" },
      { name: "description", content: "Reba admin panel: manage content, users, and analytics." },
    ],
  }),
  component: AdminLayout,
});

const tabs = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/content", label: "Content", icon: Film },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

function AdminLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-surface/60 backdrop-blur">
        <div className="flex items-center justify-between px-6 py-4 md:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Admin</p>
            <h1 className="text-2xl font-black text-foreground">Reba Control Center</h1>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
              Live · Cloudflare
            </span>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto border-t border-border px-6 md:px-10">
          {tabs.map((t) => {
            const active = t.exact ? pathname === t.to : pathname.startsWith(t.to);
            return (
              <Link
                key={t.to}
                to={t.to}
                className={cn(
                  "flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
                  active
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="px-6 py-8 md:px-10">
        <Outlet />
      </main>
    </div>
  );
}
