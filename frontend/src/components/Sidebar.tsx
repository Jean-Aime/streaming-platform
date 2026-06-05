import { cn } from "@/lib/utils";
import { Search, Home, User, MessageCircle, Bookmark, Film, Tv, Shield, LogOut, LayoutGrid, Bell } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

const navItems = [
  { icon: Home, label: "Home", to: "/" },
  { icon: Search, label: "Search", to: "/search" },
  { icon: Film, label: "Movies", to: "/movies" },
  { icon: Tv, label: "Series", to: "/series" },
  { icon: LayoutGrid, label: "Genres", to: "/genres" },
  { icon: Bookmark, label: "Watchlist", to: "/watchlist" },
  { icon: Bell, label: "Alerts", to: "/notifications" },
  { icon: MessageCircle, label: "Messages", to: "/messages" },
  { icon: User, label: "Profile", to: "/profile" },
];

const bottomItems = [
  { icon: Shield, label: "Admin", to: "/admin" },
  { icon: LogOut, label: "Sign Out", to: "/auth" },
];

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const renderItem = (item: { icon: typeof Home; label: string; to: string }) => {
    const Icon = item.icon;
    const isActive = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
    return (
      <Link
        key={item.label}
        to={item.to}
        className={cn(
          "group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200",
          isActive
            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        )}
        title={item.label}
      >
        <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
        {isActive && (
          <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary" />
        )}
        <span className="pointer-events-none absolute left-12 z-50 whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
          {item.label}
        </span>
      </Link>
    );
  };

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-16 flex-col items-center justify-between bg-sidebar py-6">
      <div className="flex flex-col items-center gap-1">
        {/* Logo */}
        <Link to="/" className="mb-6 flex flex-col items-center gap-0.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-xs font-bold text-primary-foreground">R</span>
          </div>
          <span className="text-[10px] font-semibold text-sidebar-primary">reba</span>
        </Link>

        {navItems.map(renderItem)}
      </div>

      <div className="flex flex-col items-center gap-1 border-t border-sidebar-border pt-3">
        {bottomItems.map(renderItem)}
      </div>
    </aside>
  );
}
