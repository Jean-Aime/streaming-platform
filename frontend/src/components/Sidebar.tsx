import { cn } from "@/lib/utils";
import { Search, Home, User, Bookmark, Film, Tv, LogOut, LayoutGrid, Bell, Globe } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n/context";
import { useState } from "react";

const navItemsConfig = [
  { icon: Home, labelKey: "nav.home", to: "/" },
  { icon: Search, labelKey: "nav.search", to: "/search" },
  { icon: Film, labelKey: "nav.movies", to: "/movies" },
  { icon: Tv, labelKey: "nav.series", to: "/series" },
  { icon: LayoutGrid, labelKey: "nav.genres", to: "/genres" },
  { icon: Bookmark, labelKey: "nav.watchlist", to: "/watchlist" },
  { icon: Bell, labelKey: "nav.alerts", to: "/notifications" },
  { icon: User, labelKey: "nav.profile", to: "/profile" },
];

const bottomItemsConfig = [
  { icon: LogOut, labelKey: "nav.signout", to: "/auth" },
];

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { t, language, setLanguage, languages } = useI18n();
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const renderItem = (item: { icon: typeof Home; labelKey: string; to: string }) => {
    const Icon = item.icon;
    const isActive = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
    const label = t(item.labelKey);
    
    return (
      <Link
        key={item.labelKey}
        to={item.to}
        className={cn(
          "group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200",
          isActive
            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        )}
        title={label}
      >
        <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
        {isActive && (
          <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary" />
        )}
        <span className="pointer-events-none absolute left-12 z-50 whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
          {label}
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
            <span className="text-xs font-bold text-primary-foreground">S</span>
          </div>
          <span className="text-[10px] font-semibold text-sidebar-primary">stream</span>
        </Link>

        {navItemsConfig.map(renderItem)}
      </div>

      <div className="flex flex-col items-center gap-1 border-t border-sidebar-border pt-3">
        {bottomItemsConfig.map(renderItem)}

        {/* Language Switcher */}
        <div className="relative mt-4 pt-4 border-t border-sidebar-border">
          <button
            onClick={() => setLangMenuOpen(!langMenuOpen)}
            className="group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            title={`Language: ${languages[language].name}`}
          >
            <Globe className="h-[18px] w-[18px]" strokeWidth={2} />
            <span className="pointer-events-none absolute left-12 z-50 whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
              {languages[language].flag}
            </span>
          </button>

          {/* Language Dropdown Menu - Responsive */}
          {langMenuOpen && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setLangMenuOpen(false)}
              />

              {/* Dropdown - Position above on mobile, right on desktop */}
              <div className="fixed bottom-20 left-1/2 -translate-x-1/2 md:absolute md:bottom-auto md:left-full md:translate-x-0 md:top-0 md:ml-2 z-50 bg-background border border-border rounded-lg shadow-2xl overflow-hidden w-48 md:w-auto md:min-w-[180px]">
                {Object.entries(languages).map(([lang, { name, flag }]) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang as any);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors text-sm font-medium ${
                      language === lang
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent text-foreground'
                    }`}
                  >
                    <span className="text-xl">{flag}</span>
                    <span className="flex-1">{name}</span>
                    {language === lang && (
                      <span className="text-xs font-bold">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
