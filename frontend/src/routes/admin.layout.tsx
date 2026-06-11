import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Film, Tv, Users, BarChart3, Settings, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAuth } from "@/lib/auth/auth-context";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/layout")({
  head: () => ({
    meta: [
      { title: "Admin Panel — Reba" },
      { name: "description", content: "Reba streaming platform admin control center" },
    ],
  }),
  component: AdminLayoutWrapper,
});

const adminNavItems = [
  { to: "/admin/dashboard",       label: "Dashboard",    icon: LayoutDashboard },
  { to: "/admin/content",         label: "Library",      icon: Film },
  { to: "/admin/content-manager", label: "Add Movie",    icon: Film },
  { to: "/admin/series-manager",  label: "Add Series",   icon: Tv },
  { to: "/admin/users",           label: "Users",        icon: Users },
  { to: "/admin/analytics",       label: "Analytics",    icon: BarChart3 },
  { to: "/admin/settings",        label: "Settings",     icon: Settings },
];

function AdminLayoutWrapper() {
  return <AdminLayout />;
}

export function AdminLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { logout, user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen w-64 border-r border-border bg-surface transition-transform duration-300 z-40",
          !sidebarOpen && "-translate-x-full md:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="border-b border-border p-6">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-black text-primary-foreground">R</span>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Admin</p>
              <p className="text-sm font-bold text-foreground">Reba</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="space-y-2 p-4">
          {adminNavItems.map((item) => {
            const active = pathname === item.to || pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="mx-4 my-4 border-t border-border" />

        {/* Quick Links */}
        <nav className="space-y-2 p-4">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          >
            <span className="h-5 w-5">🌐</span>
            View Site
          </Link>
        </nav>

        {/* User Info */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-border p-4">
          <div className="mb-4 rounded-lg bg-accent/50 p-3">
            <p className="text-xs text-muted-foreground">Logged in as</p>
            <p className="text-sm font-semibold text-foreground truncate">{user?.name || user?.email}</p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
          <button
            onClick={() => logout()}
            className="flex w-full items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:ml-64">
        {/* Top Header */}
        <header className="sticky top-0 z-30 border-b border-border bg-surface/80 backdrop-blur">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 hover:bg-accent rounded-lg transition-colors"
              >
                {sidebarOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">Control Center</p>
                <h1 className="text-2xl font-black text-foreground">Reba Admin</h1>
              </div>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <span className="rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-500">
                ● Live
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 md:p-10">
          <Outlet />
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
