import { cn } from "@/lib/utils";
import { Search, Home, User, Bookmark, Film, Tv, LogOut, LayoutGrid, Bell, Globe } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n/context";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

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

  // Properly reactive mobile detection with resize listener
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
    <>
      {/* Sidebar - Responsive width: mobile 14 (56px), tablet 16 (64px), desktop 16 (64px) */}
      <aside className="fixed left-0 top-0 z-50 flex h-screen w-14 sm:w-16 flex-col items-center justify-between bg-sidebar py-4 sm:py-6">
        <div className="flex flex-col items-center gap-1">
          {/* Logo - Responsive sizing */}
          <Link to="/" className="mb-4 sm:mb-6 flex flex-col items-center gap-0.5">
            <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-xs font-bold text-primary-foreground">S</span>
            </div>
            <span className="text-[9px] sm:text-[10px] font-semibold text-sidebar-primary">stream</span>
          </Link>

          {/* Navigation items - Responsive spacing */}
          <div className="flex flex-col items-center gap-0.5 sm:gap-1">
            {navItemsConfig.map(renderItem)}
          </div>
        </div>

        {/* Bottom section - Sign out + Language */}
        <div className="flex flex-col items-center gap-0.5 sm:gap-1 border-t border-sidebar-border pt-2 sm:pt-3">
          {bottomItemsConfig.map(renderItem)}

          {/* Language Switcher - Responsive */}
          <div className="relative mt-2 sm:mt-4 pt-2 sm:pt-4 border-t border-sidebar-border">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-all duration-200 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              title={`Language: ${languages[language].name}`}
            >
              <Globe className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={2} />
              <span className="pointer-events-none absolute left-12 z-50 whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                {languages[language].flag}
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* Language Modal - Professional centered dialog */}
      {langMenuOpen && createPortal(
        <>
          {/* Backdrop - Dark overlay */}
          <div
            className="fixed inset-0 z-[9998] bg-black/70 backdrop-blur-sm"
            onClick={() => setLangMenuOpen(false)}
          />

          {/* Modal Dialog - Centered */}
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="px-6 py-8 text-center border-b border-slate-700">
                <h2 className="text-2xl font-bold text-primary mb-2">Language / Ururimi</h2>
                <p className="text-sm text-slate-400">Choose your language</p>
              </div>

              {/* Language Options */}
              <div className="px-6 py-6 space-y-3">
                {Object.entries(languages).map(([lang, { name, flag }]) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang as any);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border-2 transition-all font-semibold text-base ${
                      language === lang
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-600 hover:bg-slate-800'
                    }`}
                  >
                    <span className="text-2xl">{flag}</span>
                    <span className="flex-1 text-left">{name}</span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      language === lang
                        ? 'border-primary bg-primary'
                        : 'border-slate-600'
                    }`}>
                      {language === lang && (
                        <span className="text-white text-xs font-bold">✓</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-slate-700">
                <button
                  onClick={() => setLangMenuOpen(false)}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg transition-all"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        </>,
        document.body
      )}
    </>
  );
}
