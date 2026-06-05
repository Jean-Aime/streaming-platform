import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { useRouterState, Link, createRootRouteWithContext, useRouter, Outlet, HeadContent, Scripts, createFileRoute, createRouter } from "@tanstack/react-router";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState, useEffect, createContext, useContext, useRef, useMemo } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Home, Search, Film, Tv, LayoutGrid, Bookmark, Bell, User, LogOut, Globe, Plus, ChevronRight, Crown, Settings, Heart, Clock, Check, Send, Sword, Drama, Ghost, Laugh, Rocket, Sparkles, Mail, Lock, LayoutDashboard, Users, BarChart3, Play, TrendingUp, DollarSign, ArrowUpRight, SkipBack, Pause, SkipForward, VolumeX, Volume2, Maximize, ChevronLeft, ThumbsUp, Share2, UserPlus, Shield, Pencil, Trash2, MoreHorizontal } from "lucide-react";
import { createPortal } from "react-dom";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
const appCss = "/assets/styles-CDEkraw-.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const languages = {
  en: { name: "English", flag: "🇬🇧" },
  rw: { name: "Kinyarwanda", flag: "🇷🇼" },
  fr: { name: "Français", flag: "🇫🇷" },
  sw: { name: "Kiswahili", flag: "🇹🇿" }
};
const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.search": "Search",
    "nav.movies": "Movies",
    "nav.series": "Series",
    "nav.genres": "Genres",
    "nav.watchlist": "Watchlist",
    "nav.alerts": "Alerts",
    "nav.profile": "Profile",
    "nav.signout": "Sign Out",
    // Hero Banner
    "hero.director": "Lee Cronin's",
    "hero.title": "THE MUMMY",
    "hero.genre": "Horror",
    "hero.year": "2026",
    "hero.label": "Siniya",
    "hero.description": "The young daughter of a journalist disappears into the desert without a trace. Eight years later, the broken family is shocked when she is returned to them, as what should be a joyful reunion turns into a living nightmare.",
    "hero.play": "Play",
    "hero.addWatchlist": "Add to Watchlist",
    // Tabs
    "tab.all": "All",
    "tab.movies": "Movies Only",
    "tab.series": "Series Only",
    // Content Sections
    "content.featured": "Featured Content",
    "content.mostPopular": "Most Popular",
    "content.newReleases": "New Releases",
    "content.comingSoon": "Coming Soon",
    "content.moviesAndSeries": "Movies and Series",
    "content.topRated": "Top Rated",
    "content.trending": "Trending Now",
    // Buttons
    "btn.watchNow": "Watch Now",
    "btn.addToWatchlist": "Add to Watchlist",
    "btn.removeFromWatchlist": "Remove from Watchlist",
    "btn.play": "Play",
    "btn.pause": "Pause",
    "btn.mute": "Mute",
    "btn.unmute": "Unmute",
    "btn.fullscreen": "Fullscreen",
    "btn.exitFullscreen": "Exit Fullscreen",
    // Common
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.success": "Success",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.close": "Close",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.sort": "Sort",
    "common.episode": "Episode",
    // Movie Details
    "movie.duration": "Duration",
    "movie.rating": "Rating",
    "movie.releaseDate": "Release Date",
    "movie.director": "Director",
    "movie.cast": "Cast",
    "movie.genre": "Genre",
    "movie.language": "Language",
    "movie.subtitles": "Subtitles",
    "movie.synopsis": "Synopsis",
    "movie.reviews": "Reviews",
    "movie.comments": "Comments",
    // User
    "user.profile": "Profile",
    "user.settings": "Settings",
    "user.logout": "Logout",
    "user.login": "Login",
    "user.register": "Register",
    "user.email": "Email",
    "user.password": "Password",
    "user.username": "Username",
    "user.firstName": "First Name",
    "user.lastName": "Last Name",
    // Errors
    "error.notFound": "Page not found",
    "error.unauthorized": "Unauthorized",
    "error.serverError": "Server error",
    "error.tryAgain": "Try again",
    "error.goHome": "Go home"
  },
  rw: {
    // Navigation
    "nav.home": "Ahabanza",
    "nav.search": "Gushaka",
    "nav.movies": "Filime",
    "nav.series": "Urukurikirane",
    "nav.genres": "Ubwoko",
    "nav.watchlist": "Urutonde rw'uko reba",
    "nav.alerts": "Iyifuzo",
    "nav.profile": "Profil",
    "nav.signout": "Sohoka",
    // Hero Banner
    "hero.director": "Lee Cronin's",
    "hero.title": "THE MUMMY",
    "hero.genre": "Ubwoba",
    "hero.year": "2026",
    "hero.label": "Siniya",
    "hero.description": "Umwana w'umujurnaliste ariko mu mahoro nta gishya. Imyaka 8 nyuma, abo muryango bakunze bakanguka iyo yari yaje kugaruka, icyo cyari kigomba kuba icyifuzo cyiza cyabaye ibyago.",
    "hero.play": "Reba",
    "hero.addWatchlist": "Ongereza ku rutonde",
    // Tabs
    "tab.all": "Zose",
    "tab.movies": "Filime Gusa",
    "tab.series": "Serie Gusa",
    // Content Sections
    "content.featured": "Ibikubiye",
    "content.mostPopular": "Ikinini cyane",
    "content.newReleases": "Ibya Vuba",
    "content.comingSoon": "Bizaza",
    "content.moviesAndSeries": "Filime n'Urukurikirane",
    "content.topRated": "Ikinini cyane",
    "content.trending": "Ibigenda",
    // Buttons
    "btn.watchNow": "Reba Noneho",
    "btn.addToWatchlist": "Ongereza ku rutonde",
    "btn.removeFromWatchlist": "Gusiba mu rutonde",
    "btn.play": "Reba",
    "btn.pause": "Hagarika",
    "btn.mute": "Kuvimba",
    "btn.unmute": "Kubika",
    "btn.fullscreen": "Kuzuza Igenamigambi",
    "btn.exitFullscreen": "Gusiba Kuzuza",
    // Common
    "common.loading": "Irateguye...",
    "common.error": "Ikosa",
    "common.success": "Byagenze neza",
    "common.cancel": "Guhagarika",
    "common.save": "Kubika",
    "common.delete": "Gusiba",
    "common.edit": "Guhindura",
    "common.close": "Gufunga",
    "common.search": "Gushaka",
    "common.filter": "Gucakanya",
    "common.sort": "Gutondeka",
    "common.episode": "Igice",
    // Movie Details
    "movie.duration": "Igihe",
    "movie.rating": "Igipimo",
    "movie.releaseDate": "Itariki y'Iyoherezwa",
    "movie.director": "Umuyobozi",
    "movie.cast": "Abakozi",
    "movie.genre": "Ubwoko",
    "movie.language": "Ururimi",
    "movie.subtitles": "Ibisobanuro",
    "movie.synopsis": "Ibisobanuro",
    "movie.reviews": "Ibitekerezo",
    "movie.comments": "Ibitekerezo",
    // User
    "user.profile": "Profil",
    "user.settings": "Igenamigambi",
    "user.logout": "Sohoka",
    "user.login": "Injira",
    "user.register": "Kwiyandikisha",
    "user.email": "Email",
    "user.password": "Ijambo ry'ibanga",
    "user.username": "Izina ry'umukoresha",
    "user.firstName": "Izina Ryambere",
    "user.lastName": "Izina Ryanyuma",
    // Errors
    "error.notFound": "Paji ntabwo yaboneka",
    "error.unauthorized": "Nta mahirwe",
    "error.serverError": "Ikosa ry'apareta",
    "error.tryAgain": "Gerageza noneho",
    "error.goHome": "Gezeyo ahabanza"
  },
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.search": "Rechercher",
    "nav.movies": "Films",
    "nav.series": "Séries",
    "nav.genres": "Genres",
    "nav.watchlist": "Ma liste",
    "nav.alerts": "Alertes",
    "nav.profile": "Profil",
    "nav.signout": "Déconnexion",
    // Hero Banner
    "hero.director": "De Lee Cronin",
    "hero.title": "THE MUMMY",
    "hero.genre": "Horreur",
    "hero.year": "2026",
    "hero.label": "Siniya",
    "hero.description": "La jeune fille d'un journaliste disparaît dans le désert sans laisser de trace. Huit ans plus tard, la famille brisée est choquée de la voir revenir, car ce qui devrait être une joyeuse réunion se transforme en cauchemar vivant.",
    "hero.play": "Regarder",
    "hero.addWatchlist": "Ajouter à ma liste",
    // Tabs
    "tab.all": "Tous",
    "tab.movies": "Films Seulement",
    "tab.series": "Séries Seulement",
    // Content Sections
    "content.featured": "Contenu en vedette",
    "content.mostPopular": "Les plus populaires",
    "content.newReleases": "Nouvelles sorties",
    "content.comingSoon": "À venir",
    "content.moviesAndSeries": "Films et séries",
    "content.topRated": "Les mieux notés",
    "content.trending": "Tendances",
    // Buttons
    "btn.watchNow": "Regarder maintenant",
    "btn.addToWatchlist": "Ajouter à ma liste",
    "btn.removeFromWatchlist": "Retirer de ma liste",
    "btn.play": "Lecture",
    "btn.pause": "Pause",
    "btn.mute": "Muet",
    "btn.unmute": "Son",
    "btn.fullscreen": "Plein écran",
    "btn.exitFullscreen": "Quitter le plein écran",
    // Common
    "common.loading": "Chargement...",
    "common.error": "Erreur",
    "common.success": "Succès",
    "common.cancel": "Annuler",
    "common.save": "Enregistrer",
    "common.delete": "Supprimer",
    "common.edit": "Modifier",
    "common.close": "Fermer",
    "common.search": "Rechercher",
    "common.filter": "Filtrer",
    "common.sort": "Trier",
    "common.episode": "Épisode",
    // Movie Details
    "movie.duration": "Durée",
    "movie.rating": "Note",
    "movie.releaseDate": "Date de sortie",
    "movie.director": "Réalisateur",
    "movie.cast": "Distribution",
    "movie.genre": "Genre",
    "movie.language": "Langue",
    "movie.subtitles": "Sous-titres",
    "movie.synopsis": "Synopsis",
    "movie.reviews": "Avis",
    "movie.comments": "Commentaires",
    // User
    "user.profile": "Profil",
    "user.settings": "Paramètres",
    "user.logout": "Déconnexion",
    "user.login": "Connexion",
    "user.register": "S'inscrire",
    "user.email": "E-mail",
    "user.password": "Mot de passe",
    "user.username": "Nom d'utilisateur",
    "user.firstName": "Prénom",
    "user.lastName": "Nom",
    // Errors
    "error.notFound": "Page non trouvée",
    "error.unauthorized": "Non autorisé",
    "error.serverError": "Erreur serveur",
    "error.tryAgain": "Réessayer",
    "error.goHome": "Aller à l'accueil"
  },
  sw: {
    // Navigation
    "nav.home": "Nyumbani",
    "nav.search": "Tafuta",
    "nav.movies": "Filamu",
    "nav.series": "Mfululizo",
    "nav.genres": "Aina",
    "nav.watchlist": "Orodha ya Kutazama",
    "nav.alerts": "Arifa",
    "nav.profile": "Wasifu",
    "nav.signout": "Toka",
    // Hero Banner
    "hero.director": "Lee Cronin's",
    "hero.title": "THE MUMMY",
    "hero.genre": "Hofu",
    "hero.year": "2026",
    "hero.label": "Siniya",
    "hero.description": "Binti wa mwandishi wa habari hufa katika jangwa bila kuacha alama. Miaka 8 baadaye, familia iliyovunjika inashangilia kumkuta, lakini kile kinachokuwa kuwa furaha inakuwa ndoto mbaya.",
    "hero.play": "Tazama",
    "hero.addWatchlist": "Ongeza kwenye Orodha",
    // Tabs
    "tab.all": "Zote",
    "tab.movies": "Filamu Tu",
    "tab.series": "Mfululizo Tu",
    // Content Sections
    "content.featured": "Maudhui Yaliyochaguliwa",
    "content.mostPopular": "Maadhimisho Zaidi",
    "content.newReleases": "Kutolewa Mpya",
    "content.comingSoon": "Inakuja",
    "content.moviesAndSeries": "Filamu na Mfululizo",
    "content.topRated": "Yenye Kiwango Cha Juu",
    "content.trending": "Inayokamatia",
    // Buttons
    "btn.watchNow": "Tazama Sasa",
    "btn.addToWatchlist": "Ongeza kwenye Orodha",
    "btn.removeFromWatchlist": "Ondoa Kwenye Orodha",
    "btn.play": "Cheza",
    "btn.pause": "Simama",
    "btn.mute": "Zima Sauti",
    "btn.unmute": "Washa Sauti",
    "btn.fullscreen": "Skrini Kamili",
    "btn.exitFullscreen": "Toka Skrini Kamili",
    // Common
    "common.loading": "Inapakia...",
    "common.error": "Hitilafu",
    "common.success": "Imefanikiwa",
    "common.cancel": "Ghairi",
    "common.save": "Hifadhi",
    "common.delete": "Futa",
    "common.edit": "Hariri",
    "common.close": "Funga",
    "common.search": "Tafuta",
    "common.filter": "Chuja",
    "common.sort": "Panga",
    "common.episode": "Sehemu",
    // Movie Details
    "movie.duration": "Muda",
    "movie.rating": "Kiwango",
    "movie.releaseDate": "Tarehe ya Kutolewa",
    "movie.director": "Mkurugenzi",
    "movie.cast": "Waigizaji",
    "movie.genre": "Aina",
    "movie.language": "Lugha",
    "movie.subtitles": "Manukuu",
    "movie.synopsis": "Muhtasari",
    "movie.reviews": "Maoni",
    "movie.comments": "Maoni",
    // User
    "user.profile": "Wasifu",
    "user.settings": "Mipangilio",
    "user.logout": "Toka",
    "user.login": "Ingia",
    "user.register": "Jisajili",
    "user.email": "Barua Pepe",
    "user.password": "Neno la Siri",
    "user.username": "Jina la Mtumiaji",
    "user.firstName": "Jina la Kwanza",
    "user.lastName": "Jina la Mwisho",
    // Errors
    "error.notFound": "Ukurasa haupatikani",
    "error.unauthorized": "Haukuruhusu",
    "error.serverError": "Hitilafu ya Seva",
    "error.tryAgain": "Jaribu Tena",
    "error.goHome": "Rudi Nyumbani"
  }
};
const I18nContext = createContext(void 0);
function I18nProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("language");
      return stored || "en";
    }
    return "en";
  });
  const setLanguage = (lang) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("language", lang);
    }
  };
  const t = (key, defaultValue) => {
    const value = translations[language]?.[key];
    return value || defaultValue || key;
  };
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
    }
  }, [language]);
  return /* @__PURE__ */ jsx(I18nContext.Provider, { value: { language, setLanguage, t, languages }, children });
}
function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}
const navItemsConfig = [
  { icon: Home, labelKey: "nav.home", to: "/" },
  { icon: Search, labelKey: "nav.search", to: "/search" },
  { icon: Film, labelKey: "nav.movies", to: "/movies" },
  { icon: Tv, labelKey: "nav.series", to: "/series" },
  { icon: LayoutGrid, labelKey: "nav.genres", to: "/genres" },
  { icon: Bookmark, labelKey: "nav.watchlist", to: "/watchlist" },
  { icon: Bell, labelKey: "nav.alerts", to: "/notifications" },
  { icon: User, labelKey: "nav.profile", to: "/profile" }
];
const bottomItemsConfig = [
  { icon: LogOut, labelKey: "nav.signout", to: "/auth" }
];
function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { t, language, setLanguage, languages: languages2 } = useI18n();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 768 : false);
  const renderItem = (item) => {
    const Icon = item.icon;
    const isActive = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
    const label = t(item.labelKey);
    return /* @__PURE__ */ jsxs(
      Link,
      {
        to: item.to,
        className: cn(
          "group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200",
          isActive ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        ),
        title: label,
        children: [
          /* @__PURE__ */ jsx(Icon, { className: "h-[18px] w-[18px]", strokeWidth: 2 }),
          isActive && /* @__PURE__ */ jsx("span", { className: "absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary" }),
          /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute left-12 z-50 whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100", children: label })
        ]
      },
      item.labelKey
    );
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("aside", { className: "fixed left-0 top-0 z-50 flex h-screen w-14 sm:w-16 flex-col items-center justify-between bg-sidebar py-4 sm:py-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-1", children: [
        /* @__PURE__ */ jsxs(Link, { to: "/", className: "mb-4 sm:mb-6 flex flex-col items-center gap-0.5", children: [
          /* @__PURE__ */ jsx("div", { className: "flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-primary", children: /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-primary-foreground", children: "S" }) }),
          /* @__PURE__ */ jsx("span", { className: "text-[9px] sm:text-[10px] font-semibold text-sidebar-primary", children: "stream" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex flex-col items-center gap-0.5 sm:gap-1", children: navItemsConfig.map(renderItem) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-0.5 sm:gap-1 border-t border-sidebar-border pt-2 sm:pt-3", children: [
        bottomItemsConfig.map(renderItem),
        /* @__PURE__ */ jsx("div", { className: "relative mt-2 sm:mt-4 pt-2 sm:pt-4 border-t border-sidebar-border", children: /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => setLangMenuOpen(!langMenuOpen),
            className: "group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-all duration-200 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            title: `Language: ${languages2[language].name}`,
            children: [
              /* @__PURE__ */ jsx(Globe, { className: "h-4 w-4 sm:h-[18px] sm:w-[18px]", strokeWidth: 2 }),
              /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute left-12 z-50 whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100", children: languages2[language].flag })
            ]
          }
        ) })
      ] })
    ] }),
    langMenuOpen && createPortal(
      /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "fixed inset-0 z-[9998] bg-black/70 backdrop-blur-sm",
            onClick: () => setLangMenuOpen(false)
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-[9999] flex items-center justify-center p-4", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-md bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-700 rounded-xl shadow-2xl overflow-hidden", children: [
          /* @__PURE__ */ jsxs("div", { className: "px-6 py-8 text-center border-b border-slate-700", children: [
            /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold text-primary mb-2", children: "Language / Ururimi" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-slate-400", children: "Choose your language" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "px-6 py-6 space-y-3", children: Object.entries(languages2).map(([lang, { name, flag }]) => /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => {
                setLanguage(lang);
                setLangMenuOpen(false);
              },
              className: `w-full flex items-center gap-3 px-4 py-3 rounded-lg border-2 transition-all font-semibold text-base ${language === lang ? "border-primary bg-primary/10 text-primary" : "border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-600 hover:bg-slate-800"}`,
              children: [
                /* @__PURE__ */ jsx("span", { className: "text-2xl", children: flag }),
                /* @__PURE__ */ jsx("span", { className: "flex-1 text-left", children: name }),
                /* @__PURE__ */ jsx("div", { className: `w-5 h-5 rounded-full border-2 flex items-center justify-center ${language === lang ? "border-primary bg-primary" : "border-slate-600"}`, children: language === lang && /* @__PURE__ */ jsx("span", { className: "text-white text-xs font-bold", children: "✓" }) })
              ]
            },
            lang
          )) }),
          /* @__PURE__ */ jsx("div", { className: "px-6 py-4 border-t border-slate-700", children: /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setLangMenuOpen(false),
              className: "w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg transition-all",
              children: "Continue"
            }
          ) })
        ] }) })
      ] }),
      document.body
    )
  ] });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4 pl-20", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4 pl-20", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$h = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" },
      { httpEquiv: "X-UA-Compatible", content: "IE=edge" },
      { title: "Streaming Platform - Watch Movies & Series" },
      { name: "description", content: "Professional streaming platform. Watch your favorite movies and series. Stream the latest releases, classics, and exclusive content." },
      { name: "author", content: "Streaming Platform" },
      { name: "theme-color", content: "#000000" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Streaming" },
      { property: "og:title", content: "Streaming Platform - Watch Movies & Series" },
      { property: "og:description", content: "Professional streaming platform with thousands of movies and series." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@StreamingPlatform" },
      { name: "format-detection", content: "telephone=no" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      },
      {
        rel: "icon",
        href: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>▶</text></svg>"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$h.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(I18nProvider, { children: /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Sidebar, {}),
    /* @__PURE__ */ jsx("main", { className: "flex-1 ml-14 sm:ml-16 overflow-x-hidden p-0 min-h-screen bg-background w-full", children: /* @__PURE__ */ jsx(Outlet, {}) })
  ] }) }) });
}
const badgeStyles = {
  green: "bg-badge-green text-primary-foreground",
  teal: "bg-badge-teal text-background",
  orange: "bg-badge-orange text-background",
  red: "bg-badge-red text-primary-foreground"
};
function MovieCard({ image, title, subtitle, badge }) {
  const [hovered, setHovered] = useState(false);
  return /* @__PURE__ */ jsx(
    Link,
    {
      to: "/watch/$id",
      params: { id: title },
      className: "group relative flex-shrink-0 cursor-pointer",
      style: { width: "200px" },
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      children: /* @__PURE__ */ jsxs("div", { className: "relative aspect-[2/3] overflow-hidden rounded-xl bg-card", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: image,
            alt: title,
            loading: "lazy",
            className: cn(
              "h-full w-full object-cover transition-transform duration-500",
              hovered && "scale-110"
            )
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 card-gradient" }),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: cn(
              "absolute inset-0 flex items-center justify-center bg-overlay transition-opacity duration-300",
              hovered ? "opacity-100" : "opacity-0"
            ),
            children: /* @__PURE__ */ jsx("button", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-foreground backdrop-blur-sm transition-all hover:scale-110 hover:bg-white/30", children: /* @__PURE__ */ jsx(Plus, { className: "h-5 w-5" }) })
          }
        ),
        badge && /* @__PURE__ */ jsx(
          "span",
          {
            className: cn(
              "absolute left-2.5 top-2.5 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wide",
              badgeStyles[badge.variant]
            ),
            children: badge.text
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-3", children: [
          /* @__PURE__ */ jsx("h3", { className: "truncate text-sm font-bold text-white drop-shadow-md", children: title }),
          /* @__PURE__ */ jsx("p", { className: "truncate text-xs text-white/70", children: subtitle })
        ] })
      ] })
    }
  );
}
const poster1 = "/assets/poster-1-B9sA9Wwn.jpg";
const poster2 = "/assets/poster-2-CZcg4mY0.jpg";
const poster3 = "/assets/poster-3-DDiG9t7M.jpg";
const poster4 = "/assets/poster-4-C36rfj6T.jpg";
const poster5 = "/assets/poster-5-BWhIaCdg.jpg";
const poster6 = "/assets/poster-6-DEk9wpAp.jpg";
const genreLabels = {
  action: "Action",
  drama: "Drama",
  horror: "Horror",
  romance: "Romance",
  comedy: "Comedy",
  scifi: "Sci-Fi",
  originals: "Originals",
  documentary: "Documentary"
};
const movieData = {
  trending: [
    { image: poster1, title: "XO, Kitty", subtitle: "Jovi", genre: "romance", badge: { text: "S1 EP1", variant: "green" }, translationId: "xo-kitty" },
    { image: poster2, title: "Tom Clancy's Jack Ryan", subtitle: "Sikov", genre: "action", badge: { text: "Filme", variant: "green" }, translationId: "jack-ryan" },
    { image: poster3, title: "My Strange Hero", subtitle: "Savimbi", genre: "comedy", badge: { text: "Series", variant: "teal" }, translationId: "my-strange-hero" },
    { image: poster4, title: "The Price of Confession", subtitle: "Mungeli", genre: "drama", badge: { text: "Series", variant: "teal" }, translationId: "price-of-confession" },
    { image: poster5, title: "Golden Scenery of Tomorrow", subtitle: "B.Man", genre: "drama", badge: { text: "Series", variant: "teal" }, translationId: "golden-scenery" },
    { image: poster6, title: "Brothers Under the Sun", subtitle: "Siniya", genre: "drama", badge: { text: "Filme", variant: "green" }, translationId: "brothers-sun" },
    { image: poster1, title: "An Empress and I", subtitle: "Vj Tcr", genre: "romance", badge: { text: "Filme", variant: "green" }, translationId: "empress-and-i" },
    { image: poster2, title: "My Dearest", subtitle: "Siniya", genre: "romance", badge: { text: "Filme", variant: "green" }, translationId: "my-dearest" }
  ],
  newReleases: [
    { image: poster3, title: "My Strange Hero S1", subtitle: "Savimbi", genre: "comedy", badge: { text: "S1 EP6", variant: "green" } },
    { image: poster4, title: "Confession Files", subtitle: "Mungeli", genre: "drama", badge: { text: "S1 EP5", variant: "green" } },
    { image: poster5, title: "Golden Scenery", subtitle: "B.Man", genre: "drama", badge: { text: "S1 EP6", variant: "green" } },
    { image: poster6, title: "Brothers Sun", subtitle: "Siniya", genre: "action", badge: { text: "Filme", variant: "green" } },
    { image: poster1, title: "An Empress II", subtitle: "Vj Tcr", genre: "romance", badge: { text: "Filme", variant: "green" } },
    { image: poster2, title: "Dearest Returns", subtitle: "Siniya", genre: "romance", badge: { text: "Filme", variant: "green" } },
    { image: poster3, title: "Jack Ryan S5", subtitle: "Sikov", genre: "action", badge: { text: "Filme", variant: "green" } },
    { image: poster4, title: "The Mummy", subtitle: "Siniya", genre: "horror", badge: { text: "Filme", variant: "green" } }
  ],
  comingSoon: [
    { image: poster5, title: "Prisoner", subtitle: "Jovi", genre: "drama", badge: { text: "S2 EP8F", variant: "green" } },
    { image: poster6, title: "Addicted", subtitle: "Savimbi", genre: "drama", badge: { text: "Filme", variant: "green" } },
    { image: poster1, title: "House of David", subtitle: "Mungeli", genre: "drama", badge: { text: "S1 EP82F", variant: "green" } },
    { image: poster2, title: "Yabani", subtitle: "B.Man", genre: "drama", badge: { text: "S2 EP8F", variant: "green" } },
    { image: poster3, title: "Erma", subtitle: "Siniya", genre: "horror", badge: { text: "S1 EP57", variant: "green" } },
    { image: poster4, title: "Tuhog", subtitle: "Vj Tcr", genre: "comedy", badge: { text: "Filme", variant: "green" } },
    { image: poster5, title: "Golden Sky", subtitle: "Siniya", genre: "scifi", badge: { text: "Filme", variant: "green" } },
    { image: poster6, title: "Dearest Two", subtitle: "Siniya", genre: "romance", badge: { text: "Filme", variant: "green" } }
  ],
  popular: [
    { image: poster1, title: "My Dearest Assassin", subtitle: "Jovi", genre: "action", badge: { text: "Filme", variant: "green" } },
    { image: poster2, title: "Jack Ryan Origins", subtitle: "Sikov", genre: "action", badge: { text: "Filme", variant: "green" } },
    { image: poster3, title: "Lee Cronin's Mummy", subtitle: "Siniya", genre: "horror", badge: { text: "Filme", variant: "green" } },
    { image: poster4, title: "X-Men: Dark Phoenix", subtitle: "Mungeli", genre: "scifi", badge: { text: "Filme", variant: "green" } },
    { image: poster5, title: "Share The Dignity", subtitle: "B.Man", genre: "documentary", badge: { text: "Filme", variant: "green" } },
    { image: poster6, title: "H.X", subtitle: "Siniya", genre: "scifi", badge: { text: "Filme", variant: "green" } },
    { image: poster1, title: "Camp's Grands", subtitle: "Vj Tcr", genre: "comedy", badge: { text: "Filme", variant: "green" } },
    { image: poster2, title: "Vengeance", subtitle: "Siniya", genre: "action", badge: { text: "Filme", variant: "green" } }
  ]
};
const allItems = [
  ...movieData.trending,
  ...movieData.newReleases,
  ...movieData.comingSoon,
  ...movieData.popular
];
const Route$g = createFileRoute("/watchlist")({
  head: () => ({
    meta: [
      { title: "Watchlist — Reba" },
      { name: "description", content: "Your saved movies and series to watch later." }
    ]
  }),
  component: WatchlistPage
});
function WatchlistPage() {
  const items2 = movieData.popular.slice(0, 6);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background px-6 pb-12 pt-10 md:px-12", children: [
    /* @__PURE__ */ jsxs("header", { className: "mb-10 flex items-center gap-4", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary", children: /* @__PURE__ */ jsx(Bookmark, { className: "h-6 w-6" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-4xl font-black text-foreground", children: "My Watchlist" }),
        /* @__PURE__ */ jsxs("p", { className: "mt-1 text-sm text-muted-foreground", children: [
          items2.length,
          " titles saved for later"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-4", children: items2.map((item, idx) => /* @__PURE__ */ jsx(MovieCard, { ...item }, idx)) })
  ] });
}
function ContentRow({ title, items: items2 }) {
  const scrollRef = useRef(null);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 600;
    scrollRef.current.scrollBy({
      left: scrollAmount,
      behavior: "smooth"
    });
  };
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };
  return /* @__PURE__ */ jsxs("section", { className: "relative mb-8", children: [
    /* @__PURE__ */ jsx("div", { className: "mb-4 flex items-center justify-between px-2", children: /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold text-foreground", children: title }) }),
    /* @__PURE__ */ jsxs("div", { className: "group relative", children: [
      /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-background to-transparent" }),
      /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-background to-transparent" }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => scroll(),
          className: cn(
            "absolute right-0 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-surface text-foreground opacity-0 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-muted group-hover:opacity-100",
            !canScrollRight && "hidden"
          ),
          children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          ref: scrollRef,
          onScroll: handleScroll,
          className: "scrollbar-hide flex gap-4 overflow-x-auto px-2 pb-2",
          children: items2.map((item, idx) => /* @__PURE__ */ jsx(
            MovieCard,
            {
              image: item.image,
              title: item.title,
              subtitle: item.subtitle,
              badge: item.badge
            },
            `${title}-${idx}`
          ))
        }
      )
    ] })
  ] });
}
const Route$f = createFileRoute("/series")({
  head: () => ({
    meta: [
      { title: "Series — Reba" },
      { name: "description", content: "Binge-worthy series, ongoing seasons, and exclusive Reba originals." },
      { property: "og:title", content: "Series — Reba" },
      { property: "og:description", content: "Binge-worthy series and exclusive originals on Reba." }
    ]
  }),
  component: SeriesPage
});
function SeriesPage() {
  const { t } = useI18n();
  const series2 = movieData.trending.filter((m) => m.badge?.text.toLowerCase().includes("s") || m.badge?.variant === "teal");
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background px-6 pb-12 pt-10 md:px-12", children: [
    /* @__PURE__ */ jsxs("header", { className: "mb-10", children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs font-medium uppercase tracking-[0.3em] text-primary", children: t("nav.series") }),
      /* @__PURE__ */ jsx("h1", { className: "mt-2 text-4xl font-black text-foreground md:text-5xl", children: t("nav.series") }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-xl text-sm text-muted-foreground", children: "Catch the latest episodes and dive into season-long arcs." })
    ] }),
    /* @__PURE__ */ jsx(ContentRow, { title: "Continue Watching", items: movieData.newReleases }),
    /* @__PURE__ */ jsx(ContentRow, { title: "New Episodes This Week", items: movieData.comingSoon }),
    /* @__PURE__ */ jsx(ContentRow, { title: "Trending Series", items: series2.length ? series2 : movieData.trending })
  ] });
}
const Route$e = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — Reba" },
      { name: "description", content: "Search the Reba catalog for movies, series, and creators." }
    ]
  }),
  component: SearchPage
});
function SearchPage() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const all = useMemo(
    () => [...movieData.trending, ...movieData.newReleases, ...movieData.comingSoon, ...movieData.popular],
    []
  );
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 12);
    return all.filter((m) => m.title.toLowerCase().includes(q) || m.subtitle.toLowerCase().includes(q));
  }, [query, all]);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background px-6 pb-12 pt-10 md:px-12", children: [
    /* @__PURE__ */ jsxs("header", { className: "mb-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-4xl font-black text-foreground", children: t("nav.search") }),
      /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center gap-3 rounded-2xl bg-surface px-5 py-4 ring-1 ring-border focus-within:ring-primary", children: [
        /* @__PURE__ */ jsx(Search, { className: "h-5 w-5 text-muted-foreground" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            autoFocus: true,
            value: query,
            onChange: (e) => setQuery(e.target.value),
            placeholder: t("common.search"),
            className: "flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "mt-3 text-xs text-muted-foreground", children: [
        results.length,
        " results"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-4", children: [
      results.map((item, idx) => /* @__PURE__ */ jsx(MovieCard, { ...item }, idx)),
      results.length === 0 && /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "No matches. Try another keyword." })
    ] })
  ] });
}
const Route$d = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Reba" },
      { name: "description", content: "Manage your Reba account, subscription, and viewing preferences." }
    ]
  }),
  component: ProfilePage
});
const stats = [
  { icon: Tv, label: "Watched", value: "127" },
  { icon: Heart, label: "Liked", value: "43" },
  { icon: Clock, label: "Hours", value: "284" }
];
function ProfilePage() {
  return /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-background px-6 pb-12 pt-10 md:px-12", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-4xl", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-start gap-6 rounded-3xl bg-surface p-8 md:flex-row md:items-center", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 text-3xl font-black text-primary-foreground", children: "B" }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-black text-foreground", children: "BARIHUJE Jean Aimé" }),
          /* @__PURE__ */ jsx(Crown, { className: "h-5 w-5 text-primary" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "jean@reba.app · Premium member" })
      ] }),
      /* @__PURE__ */ jsxs("button", { className: "inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent", children: [
        /* @__PURE__ */ jsx(Settings, { className: "h-4 w-4" }),
        "Settings"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-8 grid grid-cols-3 gap-4", children: stats.map((s) => /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-surface p-6", children: [
      /* @__PURE__ */ jsx(s.icon, { className: "h-5 w-5 text-primary" }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-3xl font-black text-foreground", children: s.value }),
      /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: s.label })
    ] }, s.label)) }),
    /* @__PURE__ */ jsxs("section", { className: "mt-10", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-4 text-xl font-bold text-foreground", children: "Subscription" }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-6 ring-1 ring-primary/30", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-wider text-primary", children: "Premium Plan" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-2xl font-black text-foreground", children: "$12.99 / month" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Renews on July 3, 2026" })
        ] }),
        /* @__PURE__ */ jsx("button", { className: "rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90", children: "Manage" })
      ] })
    ] })
  ] }) });
}
const Route$c = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — Reba" },
      { name: "description", content: "New releases, subscription updates, and activity from your circle." }
    ]
  }),
  component: NotificationsPage
});
const items = [
  { title: "New episode available", body: "Erma · Episode 58 just dropped", time: "5m ago", unread: true },
  { title: "Friend recommendation", body: "Jovi recommended House of David", time: "2h ago", unread: true },
  { title: "Subscription renewed", body: "Premium plan · $12.99", time: "Yesterday", unread: false },
  { title: "New series added", body: "The Price of Confession is now streaming", time: "2d ago", unread: false },
  { title: "Welcome to Reba", body: "Start by saving your first watchlist", time: "1w ago", unread: false }
];
function NotificationsPage() {
  return /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-background px-6 pb-12 pt-10 md:px-12", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl", children: [
    /* @__PURE__ */ jsxs("header", { className: "mb-8 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary", children: /* @__PURE__ */ jsx(Bell, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-black text-foreground", children: "Notifications" }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
            items.filter((i) => i.unread).length,
            " unread"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("button", { className: "inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent", children: [
        /* @__PURE__ */ jsx(Check, { className: "h-3.5 w-3.5" }),
        " Mark all read"
      ] })
    ] }),
    /* @__PURE__ */ jsx("ul", { className: "space-y-2", children: items.map((n, i) => /* @__PURE__ */ jsxs(
      "li",
      {
        className: `flex gap-4 rounded-2xl p-4 ring-1 transition-colors ${n.unread ? "bg-primary/5 ring-primary/30" : "bg-surface ring-border"}`,
        children: [
          /* @__PURE__ */ jsx("span", { className: `mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${n.unread ? "bg-primary" : "bg-transparent"}` }),
          /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-foreground", children: n.title }),
            /* @__PURE__ */ jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: n.body })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "text-[11px] text-muted-foreground", children: n.time })
        ]
      },
      i
    )) })
  ] }) });
}
const genreEnum = z.enum(["all", "action", "drama", "horror", "romance", "comedy", "scifi", "originals", "documentary"]);
const searchSchema = z.object({
  genre: fallback(genreEnum, "all").default("all")
});
const Route$b = createFileRoute("/movies")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Movies — Reba" },
      { name: "description", content: "Browse the full Reba movie catalog: trending, new releases, and timeless classics." },
      { property: "og:title", content: "Movies — Reba" },
      { property: "og:description", content: "Browse the full Reba movie catalog." }
    ]
  }),
  component: MoviesPage
});
const filterChips = [
  { key: "all", label: "All" },
  ...Object.entries(genreLabels).map(([key, label]) => ({ key, label }))
];
function MoviesPage() {
  const { t } = useI18n();
  const { genre } = Route$b.useSearch();
  const matches = (g) => genre === "all" || genre === g;
  const filterRow = (arr) => arr.filter((m) => matches(m.genre));
  const filtered = filterRow(allItems);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background px-6 pb-12 pt-10 md:px-12", children: [
    /* @__PURE__ */ jsxs("header", { className: "mb-8", children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs font-medium uppercase tracking-[0.3em] text-primary", children: t("nav.movies") }),
      /* @__PURE__ */ jsx("h1", { className: "mt-2 text-4xl font-black text-foreground md:text-5xl", children: genre === "all" ? t("nav.movies") : `${genreLabels[genre]} Picks` }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-xl text-sm text-muted-foreground", children: "Explore blockbusters, indie gems, and exclusive releases curated for you." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "scrollbar-hide mb-10 flex gap-2 overflow-x-auto pb-2", children: filterChips.map((c) => {
      const active = c.key === genre;
      return /* @__PURE__ */ jsx(
        Link,
        {
          to: "/movies",
          search: { genre: c.key },
          className: `whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active ? "bg-primary text-primary-foreground" : "bg-surface text-muted-foreground ring-1 ring-border hover:text-foreground"}`,
          children: c.label
        },
        c.key
      );
    }) }),
    genre === "all" ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(ContentRow, { title: "Trending Now", items: movieData.trending }),
      /* @__PURE__ */ jsx(ContentRow, { title: "New Releases", items: movieData.newReleases }),
      /* @__PURE__ */ jsx(ContentRow, { title: "Popular", items: movieData.popular })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      filterRow(movieData.trending).length > 0 && /* @__PURE__ */ jsx(ContentRow, { title: `Trending ${genreLabels[genre]}`, items: filterRow(movieData.trending) }),
      filterRow(movieData.newReleases).length > 0 && /* @__PURE__ */ jsx(ContentRow, { title: "New Releases", items: filterRow(movieData.newReleases) })
    ] }),
    /* @__PURE__ */ jsxs("h2", { className: "mb-6 mt-10 text-2xl font-bold text-foreground", children: [
      filtered.length,
      " ",
      genre === "all" ? "Total" : genreLabels[genre],
      " Titles"
    ] }),
    filtered.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-surface p-12 text-center ring-1 ring-border", children: [
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "No titles match this genre yet." }),
      /* @__PURE__ */ jsx(Link, { to: "/movies", search: { genre: "all" }, className: "mt-3 inline-block text-sm font-semibold text-primary hover:underline", children: "Clear filter" })
    ] }) : /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-4", children: filtered.map((item, idx) => /* @__PURE__ */ jsx(MovieCard, { ...item }, `${item.title}-${idx}`)) })
  ] });
}
const Route$a = createFileRoute("/messages")({
  head: () => ({
    meta: [
      { title: "Messages — Reba" },
      { name: "description", content: "Chat with friends about what to watch next." }
    ]
  }),
  component: MessagesPage
});
const conversations = [
  { name: "Jovi", last: "Watch House of David tonight?", time: "2m", unread: 2 },
  { name: "Savimbi", last: "The Mummy was insane 🔥", time: "1h", unread: 0 },
  { name: "Mungeli", last: "Sent you Erma episode link", time: "3h", unread: 1 },
  { name: "B.Man", last: "Series gusa wabona?", time: "1d", unread: 0 }
];
function MessagesPage() {
  const [active, setActive] = useState(0);
  return /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxs("aside", { className: "w-80 border-r border-border bg-surface px-4 py-6", children: [
      /* @__PURE__ */ jsx("h1", { className: "mb-6 px-2 text-2xl font-black text-foreground", children: "Messages" }),
      /* @__PURE__ */ jsx("div", { className: "space-y-1", children: conversations.map((c, idx) => /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActive(idx),
          className: `flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${idx === active ? "bg-primary/15" : "hover:bg-accent"}`,
          children: [
            /* @__PURE__ */ jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 text-sm font-bold text-primary-foreground", children: c.name[0] }),
            /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsx("p", { className: "truncate text-sm font-semibold text-foreground", children: c.name }),
                /* @__PURE__ */ jsx("span", { className: "text-[10px] text-muted-foreground", children: c.time })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "truncate text-xs text-muted-foreground", children: c.last })
            ] }),
            c.unread > 0 && /* @__PURE__ */ jsx("span", { className: "rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground", children: c.unread })
          ]
        },
        c.name
      )) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col", children: [
      /* @__PURE__ */ jsxs("header", { className: "flex items-center gap-3 border-b border-border px-6 py-4", children: [
        /* @__PURE__ */ jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground", children: conversations[active].name[0] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-foreground", children: conversations[active].name }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "Online" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1 space-y-4 overflow-y-auto p-6", children: [
        /* @__PURE__ */ jsx(Bubble, { from: "them", children: "Yo, watched The Mummy?" }),
        /* @__PURE__ */ jsx(Bubble, { from: "me", children: "Just finished. Insane ending." }),
        /* @__PURE__ */ jsx(Bubble, { from: "them", children: conversations[active].last })
      ] }),
      /* @__PURE__ */ jsxs("form", { className: "flex items-center gap-3 border-t border-border p-4", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            placeholder: "Write a message…",
            className: "flex-1 rounded-xl bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          }
        ),
        /* @__PURE__ */ jsx("button", { type: "button", className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground hover:bg-primary/90", children: /* @__PURE__ */ jsx(Send, { className: "h-4 w-4" }) })
      ] })
    ] })
  ] });
}
function Bubble({ from, children }) {
  return /* @__PURE__ */ jsx("div", { className: `flex ${from === "me" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ jsx(
    "div",
    {
      className: `max-w-md rounded-2xl px-4 py-2.5 text-sm ${from === "me" ? "bg-primary text-primary-foreground" : "bg-surface text-foreground"}`,
      children
    }
  ) });
}
const Route$9 = createFileRoute("/genres")({
  head: () => ({
    meta: [
      { title: "Genres — Reba" },
      { name: "description", content: "Browse Reba content by genre: action, drama, horror, comedy, sci-fi, romance and more." }
    ]
  }),
  component: GenresPage
});
const genres = [
  { key: "action", name: "Action", icon: Sword, hue: "from-orange-500/30 to-red-500/30", count: 184 },
  { key: "drama", name: "Drama", icon: Drama, hue: "from-purple-500/30 to-indigo-500/30", count: 312 },
  { key: "horror", name: "Horror", icon: Ghost, hue: "from-slate-500/30 to-zinc-500/30", count: 96 },
  { key: "romance", name: "Romance", icon: Heart, hue: "from-pink-500/30 to-rose-500/30", count: 142 },
  { key: "comedy", name: "Comedy", icon: Laugh, hue: "from-yellow-500/30 to-amber-500/30", count: 208 },
  { key: "scifi", name: "Sci-Fi", icon: Rocket, hue: "from-cyan-500/30 to-blue-500/30", count: 78 },
  { key: "originals", name: "Originals", icon: Sparkles, hue: "from-amber-500/30 to-orange-500/30", count: 24 },
  { key: "documentary", name: "Documentary", icon: Film, hue: "from-emerald-500/30 to-teal-500/30", count: 64 }
];
function GenresPage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background px-6 pb-12 pt-10 md:px-12", children: [
    /* @__PURE__ */ jsxs("header", { className: "mb-10", children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs font-medium uppercase tracking-[0.3em] text-primary", children: "Browse" }),
      /* @__PURE__ */ jsx("h1", { className: "mt-2 text-4xl font-black text-foreground md:text-5xl", children: "Explore Genres" }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-xl text-sm text-muted-foreground", children: "Pick a vibe — we'll filter the catalog for you." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4", children: genres.map((g) => /* @__PURE__ */ jsxs(
      Link,
      {
        to: "/movies",
        search: { genre: g.key },
        className: `group relative flex h-40 items-end overflow-hidden rounded-2xl bg-gradient-to-br ${g.hue} p-5 ring-1 ring-border transition-transform hover:-translate-y-1`,
        children: [
          /* @__PURE__ */ jsx(g.icon, { className: "absolute right-4 top-4 h-10 w-10 text-foreground/20 transition-colors group-hover:text-foreground/40" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "text-2xl font-black text-foreground", children: g.name }),
            /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
              g.count,
              " titles"
            ] })
          ] })
        ]
      },
      g.key
    )) })
  ] });
}
const Route$8 = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In — Reba" },
      { name: "description", content: "Sign in or create your Reba account to start streaming." }
    ]
  }),
  component: AuthPage
});
function AuthPage() {
  const [mode, setMode] = useState("signin");
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4 py-12", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-md rounded-3xl bg-surface p-8 ring-1 ring-border", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-8 text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-lg font-black text-primary-foreground", children: "R" }),
      /* @__PURE__ */ jsx("h1", { className: "mt-4 text-2xl font-black text-foreground", children: mode === "signin" ? "Welcome back" : "Create your account" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: mode === "signin" ? "Sign in to keep streaming" : "Join Reba in seconds" })
    ] }),
    /* @__PURE__ */ jsxs("form", { className: "space-y-3", children: [
      mode === "signup" && /* @__PURE__ */ jsx(Field$1, { icon: User, placeholder: "Full name", type: "text" }),
      /* @__PURE__ */ jsx(Field$1, { icon: Mail, placeholder: "Email", type: "email" }),
      /* @__PURE__ */ jsx(Field$1, { icon: Lock, placeholder: "Password", type: "password" }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "mt-2 w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90", children: mode === "signin" ? "Sign In" : "Create Account" })
    ] }),
    /* @__PURE__ */ jsxs("p", { className: "mt-6 text-center text-xs text-muted-foreground", children: [
      mode === "signin" ? "Don't have an account? " : "Already have one? ",
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setMode(mode === "signin" ? "signup" : "signin"),
          className: "font-semibold text-primary hover:underline",
          children: mode === "signin" ? "Sign up" : "Sign in"
        }
      )
    ] })
  ] }) });
}
function Field$1({ icon: Icon, ...props }) {
  return /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-xl bg-background px-4 py-3 ring-1 ring-border focus-within:ring-primary", children: [
    /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4 text-muted-foreground" }),
    /* @__PURE__ */ jsx("input", { ...props, className: "flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" })
  ] });
}
const Route$7 = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Reba" },
      { name: "description", content: "Reba admin panel: manage content, users, and analytics." }
    ]
  }),
  component: AdminLayout
});
const tabs = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/content", label: "Content", icon: Film },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/settings", label: "Settings", icon: Settings }
];
function AdminLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxs("header", { className: "border-b border-border bg-surface/60 backdrop-blur", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between px-6 py-4 md:px-10", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.3em] text-primary", children: "Admin" }),
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-black text-foreground", children: "Reba Control Center" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "hidden items-center gap-3 md:flex", children: /* @__PURE__ */ jsx("span", { className: "rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary", children: "Live · Cloudflare" }) })
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "flex gap-1 overflow-x-auto border-t border-border px-6 md:px-10", children: tabs.map((t) => {
        const active = t.exact ? pathname === t.to : pathname.startsWith(t.to);
        return /* @__PURE__ */ jsxs(
          Link,
          {
            to: t.to,
            className: cn(
              "flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
              active ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
            ),
            children: [
              /* @__PURE__ */ jsx(t.icon, { className: "h-4 w-4" }),
              t.label
            ]
          },
          t.to
        );
      }) })
    ] }),
    /* @__PURE__ */ jsx("main", { className: "px-6 py-8 md:px-10", children: /* @__PURE__ */ jsx(Outlet, {}) })
  ] });
}
const heroBanner = "/assets/hero-banner-RH2MX49T.jpg";
function HeroBanner() {
  const { t } = useI18n();
  return /* @__PURE__ */ jsxs("section", { className: "relative w-full h-[35vh] sm:h-[45vh] md:h-[55vh] lg:h-[65vh] min-h-[280px] overflow-hidden bg-background", children: [
    /* @__PURE__ */ jsx(
      "img",
      {
        src: heroBanner,
        alt: t("hero.title"),
        className: "absolute inset-0 h-full w-full object-cover"
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-transparent" }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-start", children: /* @__PURE__ */ jsx("div", { className: "w-full sm:w-4/5 md:w-1/2 px-2 sm:px-4 md:px-8 lg:px-12 ml-0 max-w-2xl", children: /* @__PURE__ */ jsxs("div", { className: "space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-5", children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-xs md:text-sm font-medium tracking-[0.3em] text-primary/90 uppercase", children: t("hero.director") }),
      /* @__PURE__ */ jsx(
        "h1",
        {
          className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white",
          style: { fontFamily: "'Times New Roman', Georgia, serif" },
          children: t("hero.title")
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs sm:text-sm", children: [
        /* @__PURE__ */ jsx("span", { className: "text-white/90 font-medium", children: "02:21:33" }),
        /* @__PURE__ */ jsx("span", { className: "text-white/50", children: "|" }),
        /* @__PURE__ */ jsx("span", { className: "rounded border border-white/30 px-2 py-0.5 text-xs font-medium text-white/90", children: t("hero.genre") }),
        /* @__PURE__ */ jsx("span", { className: "text-white/50", children: "|" }),
        /* @__PURE__ */ jsx("span", { className: "text-white/90 font-medium", children: t("hero.year") }),
        /* @__PURE__ */ jsx("span", { className: "rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-white", children: t("hero.label") })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm leading-relaxed text-white/80 max-w-md", children: t("hero.description") }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-2 sm:gap-3 pt-2", children: [
        /* @__PURE__ */ jsxs("button", { className: "inline-flex items-center gap-2 rounded-lg bg-primary px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/40 active:scale-95", children: [
          /* @__PURE__ */ jsx(Play, { className: "h-3.5 w-3.5 sm:h-4 sm:w-4 fill-current" }),
          t("hero.play")
        ] }),
        /* @__PURE__ */ jsxs("button", { className: "inline-flex items-center gap-2 rounded-lg bg-white/20 px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/30 active:scale-95", children: [
          /* @__PURE__ */ jsx(Plus, { className: "h-3.5 w-3.5 sm:h-4 sm:w-4" }),
          t("hero.addWatchlist")
        ] })
      ] })
    ] }) }) })
  ] });
}
const tabConfig = [
  { key: "all", labelKey: "tab.all" },
  { key: "movies", labelKey: "tab.movies" },
  { key: "series", labelKey: "tab.series" }
];
function TabNavigation({ activeTab, onTabChange }) {
  const { t } = useI18n();
  return /* @__PURE__ */ jsx("div", { className: "flex items-center gap-8 border-b border-border px-2", children: tabConfig.map((tab) => /* @__PURE__ */ jsxs(
    "button",
    {
      onClick: () => onTabChange(tab.key),
      className: cn(
        "relative pb-3 text-sm font-medium transition-colors",
        activeTab === tab.key ? "text-foreground" : "text-muted-foreground hover:text-foreground"
      ),
      children: [
        t(tab.labelKey),
        activeTab === tab.key && /* @__PURE__ */ jsx("span", { className: "absolute bottom-0 left-0 h-0.5 w-full bg-primary" })
      ]
    },
    tab.key
  )) });
}
const maxWidthClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  full: "max-w-full"
};
function ResponsiveContainer({
  children,
  className = "",
  maxWidth = "full"
}) {
  return /* @__PURE__ */ jsx("div", { className: `w-full px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8 2xl:px-12 mx-auto ${maxWidthClasses[maxWidth]} ${className}`, children });
}
const Route$6 = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Streaming Platform - Watch Movies & Series" },
      { name: "description", content: "Discover and stream the best movies and series. Watch the latest releases, trending content, and timeless classics." },
      { property: "og:title", content: "Streaming Platform - Watch Movies & Series" },
      { property: "og:description", content: "Discover and stream the best movies and series." }
    ]
  }),
  component: Index
});
function Index() {
  const [activeTab, setActiveTab] = useState("all");
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(HeroBanner, {}),
    /* @__PURE__ */ jsxs(ResponsiveContainer, { className: "pb-12 pt-8 md:pt-12", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8 overflow-x-auto", children: /* @__PURE__ */ jsx(TabNavigation, { activeTab, onTabChange: setActiveTab }) }),
      /* @__PURE__ */ jsx("h2", { className: "mb-6 text-xl md:text-2xl lg:text-3xl font-bold text-foreground", children: "Featured Content" }),
      /* @__PURE__ */ jsx(ContentRow, { title: "Most Popular", items: movieData.trending }),
      /* @__PURE__ */ jsx(ContentRow, { title: "New Releases", items: movieData.newReleases }),
      /* @__PURE__ */ jsx(ContentRow, { title: "Coming Soon", items: movieData.comingSoon }),
      /* @__PURE__ */ jsx(ContentRow, { title: "Movies and Series", items: movieData.popular })
    ] })
  ] });
}
const Route$5 = createFileRoute("/admin/")({
  component: AdminDashboard
});
const kpis = [
  { label: "Active Users", value: "24,381", delta: "+12.4%", icon: Users },
  { label: "Titles", value: "1,284", delta: "+8 this week", icon: Film },
  { label: "Watch Hours", value: "98,210", delta: "+18.2%", icon: TrendingUp },
  { label: "MRR", value: "$48,920", delta: "+6.1%", icon: DollarSign }
];
function AdminDashboard() {
  const top = movieData.trending.slice(0, 5);
  return /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: kpis.map((k) => /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-surface p-6 ring-1 ring-border", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: k.label }),
        /* @__PURE__ */ jsx(k.icon, { className: "h-4 w-4 text-primary" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 text-3xl font-black text-foreground", children: k.value }),
      /* @__PURE__ */ jsxs("p", { className: "mt-1 flex items-center gap-1 text-xs font-semibold text-primary", children: [
        /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-3 w-3" }),
        k.delta
      ] })
    ] }, k.label)) }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxs("section", { className: "rounded-2xl bg-surface p-6 ring-1 ring-border lg:col-span-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-5 flex items-center justify-between", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-lg font-bold text-foreground", children: "Top Performing Titles" }),
          /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: "Last 7 days" })
        ] }),
        /* @__PURE__ */ jsx("ul", { className: "divide-y divide-border", children: top.map((m, idx) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-4 py-3", children: [
          /* @__PURE__ */ jsx("span", { className: "w-6 text-sm font-bold text-muted-foreground", children: idx + 1 }),
          /* @__PURE__ */ jsx("img", { src: m.image, alt: m.title, className: "h-12 w-9 rounded object-cover" }),
          /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold text-foreground", children: m.title }),
            /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "by ",
              m.subtitle
            ] })
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "text-sm font-bold text-primary", children: [
            (Math.random() * 1e5).toFixed(0),
            " views"
          ] })
        ] }, idx)) })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "rounded-2xl bg-surface p-6 ring-1 ring-border", children: [
        /* @__PURE__ */ jsx("h2", { className: "mb-4 text-lg font-bold text-foreground", children: "Recent Activity" }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-3 text-sm", children: [
          "New movie published: H.X",
          "User Mungeli upgraded to Premium",
          "Webhook synced from Cloudflare",
          "Series 'Erma' EP58 uploaded",
          "Payout processed: $2,840"
        ].map((line, i) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-3 text-muted-foreground", children: [
          /* @__PURE__ */ jsx("span", { className: "mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" }),
          /* @__PURE__ */ jsx("span", { children: line })
        ] }, i)) })
      ] })
    ] })
  ] });
}
function fmt(secs) {
  if (!isFinite(secs)) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}
function VideoPlayer({ src, poster, title }) {
  const videoRef = useRef(null);
  const wrapperRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setCurrent(v.currentTime);
    const onMeta = () => setDuration(v.duration);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, []);
  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };
  const seek = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const t = Number(e.target.value) / 100 * duration;
    v.currentTime = t;
    setCurrent(t);
  };
  const skip = (delta) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.max(0, Math.min(duration, v.currentTime + delta));
  };
  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };
  const changeVolume = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const val = Number(e.target.value) / 100;
    v.volume = val;
    setVolume(val);
    if (val > 0 && v.muted) {
      v.muted = false;
      setMuted(false);
    }
  };
  const fullscreen = () => {
    const el = wrapperRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen();
  };
  const progress = duration ? current / duration * 100 : 0;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: wrapperRef,
      onMouseMove: () => setShowControls(true),
      onMouseLeave: () => playing && setShowControls(false),
      className: "group relative aspect-video w-full overflow-hidden rounded-2xl bg-black ring-1 ring-border",
      children: [
        /* @__PURE__ */ jsx(
          "video",
          {
            ref: videoRef,
            src,
            poster,
            className: "h-full w-full",
            onClick: toggle,
            playsInline: true
          }
        ),
        !playing && /* @__PURE__ */ jsx(
          "button",
          {
            onClick: toggle,
            className: "absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity",
            "aria-label": "Play",
            children: /* @__PURE__ */ jsx("span", { className: "flex h-20 w-20 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-2xl transition-transform hover:scale-110", children: /* @__PURE__ */ jsx(Play, { className: "h-8 w-8 fill-current" }) })
          }
        ),
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: cn(
              "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-3 pt-12 transition-opacity duration-300",
              showControls || !playing ? "opacity-100" : "opacity-0"
            ),
            children: [
              title && /* @__PURE__ */ jsx("div", { className: "mb-2 truncate text-sm font-semibold text-white", children: title }),
              /* @__PURE__ */ jsxs("div", { className: "mb-2 flex items-center gap-2 text-[11px] font-mono text-white/90", children: [
                /* @__PURE__ */ jsx("span", { children: fmt(current) }),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "range",
                    min: 0,
                    max: 100,
                    step: 0.1,
                    value: progress,
                    onChange: seek,
                    className: "reba-range flex-1",
                    style: { background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${progress}%, rgba(255,255,255,0.2) ${progress}%, rgba(255,255,255,0.2) 100%)` }
                  }
                ),
                /* @__PURE__ */ jsx("span", { children: fmt(duration) })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsx(ControlBtn, { onClick: () => skip(-10), label: "Rewind 10s", children: /* @__PURE__ */ jsx(SkipBack, { className: "h-4 w-4" }) }),
                  /* @__PURE__ */ jsx(ControlBtn, { onClick: toggle, label: playing ? "Pause" : "Play", children: playing ? /* @__PURE__ */ jsx(Pause, { className: "h-5 w-5 fill-current" }) : /* @__PURE__ */ jsx(Play, { className: "h-5 w-5 fill-current" }) }),
                  /* @__PURE__ */ jsx(ControlBtn, { onClick: () => skip(10), label: "Forward 10s", children: /* @__PURE__ */ jsx(SkipForward, { className: "h-4 w-4" }) }),
                  /* @__PURE__ */ jsxs("div", { className: "ml-2 flex items-center gap-2", children: [
                    /* @__PURE__ */ jsx(ControlBtn, { onClick: toggleMute, label: muted ? "Unmute" : "Mute", children: muted || volume === 0 ? /* @__PURE__ */ jsx(VolumeX, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(Volume2, { className: "h-4 w-4" }) }),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 100,
                        value: muted ? 0 : volume * 100,
                        onChange: changeVolume,
                        className: "reba-range w-20",
                        "aria-label": "Volume"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsx(ControlBtn, { label: "Settings", children: /* @__PURE__ */ jsx(Settings, { className: "h-4 w-4" }) }),
                  /* @__PURE__ */ jsx(ControlBtn, { onClick: fullscreen, label: "Fullscreen", children: /* @__PURE__ */ jsx(Maximize, { className: "h-4 w-4" }) })
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function ControlBtn({ children, onClick, label }) {
  return /* @__PURE__ */ jsx(
    "button",
    {
      onClick,
      "aria-label": label,
      title: label,
      className: "flex h-9 w-9 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/10 hover:text-white",
      children
    }
  );
}
const movieTranslations = {
  // XO, Kitty
  "xo-kitty": {
    en: {
      title: "XO, Kitty",
      subtitle: "Jovi",
      description: "Kitty Song Covey is a confident, high-spirited senior who loves to help her friends with their love lives despite her own lack of dating experience. When she gets a chance to turn things around for a new friend group at a new school, she jumps at the opportunity, but her meddling in their affairs leads to a love triangle that she never expected."
    },
    rw: {
      title: "XO, Kitty",
      subtitle: "Jovi",
      description: "Kitty Song Covey ni umwigire w'umwanya wa kabiri w'ishuri ushobora guha inzira z'urwendo kandi akunda gufasha inzira z'abayobozi be mu mahoro ye. Iyo akakira inzira yo gusobanuza inzira z'itsinda ry'abayobozi bashya mu ishuri rishya, akakira inzira, ariko gufasha nabi mu mahoro yabo bikamutwara mu mahoro y'urwendo atari yabigishe."
    },
    fr: {
      title: "XO, Kitty",
      subtitle: "Jovi",
      description: "Kitty Song Covey est une lycéenne confiante et enthousiaste qui adore aider ses amis dans leurs histoires d'amour malgré son propre manque d'expérience en matière de rencontres. Quand elle a la chance de changer les choses pour un nouveau groupe d'amis dans une nouvelle école, elle saute sur l'occasion, mais son ingérence dans leurs affaires la conduit à un triangle amoureux auquel elle ne s'attendait pas."
    },
    sw: {
      title: "XO, Kitty",
      subtitle: "Jovi",
      description: "Kitty Song Covey ni mwanafunzi wa juu ambaye ana ujasiri na upendo wa kusaidia marafiki zake katika masuala ya upendo licha ya ukosefu wa uzoefu wake mwenyewe. Wakati akakuta fursa ya kubadilisha mambo kwa kundi jipya la marafiki katika shule mpya, anakubali haraka, lakini kuingilia kwa matatizo yao kumfanya akumbane na pembetatu ya upendo ambayo hakutaka."
    }
  },
  // Tom Clancy's Jack Ryan
  "jack-ryan": {
    en: {
      title: "Tom Clancy's Jack Ryan",
      subtitle: "Sikov",
      description: "Jack Ryan, an intelligent and principled CIA analyst, is thrust into a dangerous world of international espionage when he uncovers a financial conspiracy that could threaten global security. As he digs deeper, he must navigate treacherous political waters while protecting his family and uncovering the truth."
    },
    rw: {
      title: "Tom Clancy's Jack Ryan",
      subtitle: "Sikov",
      description: "Jack Ryan, umwigire w'ubwenge n'ubwenge bwa CIA, arafutwa mu mahoro y'ubwiyunge bw'amahoro iyo akakiza icyifuzo cy'amafaranga cyakora inzira y'amahoro. Iyo akakira inzira, agomba gukora inzira z'ubwiyunge bw'amahoro habimenyerera abo muryango be n'akakiza uko byari."
    },
    fr: {
      title: "Tom Clancy's Jack Ryan",
      subtitle: "Sikov",
      description: "Jack Ryan, un analyste de la CIA intelligent et de principe, est plongé dans un monde dangereux d'espionnage international quand il découvre un complot financier qui pourrait menacer la sécurité mondiale. En approfondissant ses recherches, il doit naviguer dans des eaux politiques dangereuses tout en protégeant sa famille et en découvrant la vérité."
    },
    sw: {
      title: "Tom Clancy's Jack Ryan",
      subtitle: "Sikov",
      description: "Jack Ryan, mchanganuzi wa CIA akiwa na akili na kanuni, anakabiliwa na dunia hatari ya ujasusi wa kimataifa wakati akagundua njama ya fedha inayoweza kuhatarisha usalama wa ulimwengu. Akiwa akiendelea, lazima anavigeti maji ya kisiasa hatari wakati akinalinda familia yake na kugundua ukweli."
    }
  },
  // My Strange Hero
  "my-strange-hero": {
    en: {
      title: "My Strange Hero",
      subtitle: "Savimbi",
      description: "A man with a troubled past returns to his hometown to find that his former classmates have become successful. Determined to prove himself, he enrolls in the same high school as a teacher, leading to unexpected friendships and revelations about their shared past."
    },
    rw: {
      title: "My Strange Hero",
      subtitle: "Savimbi",
      description: "Umuntu w'inzira y'inzira agaruka mu mahoro ye akakiza ko abayobozi be b'amashuri bakunze. Akiyemeza kugaragaza ubwenge bwe, akiyandikisha mu ishuri rimwe nk'umwigisha, bikamutwara mu mahoro y'ubwiyunge n'ubwiyunge bw'amashuri."
    },
    fr: {
      title: "My Strange Hero",
      subtitle: "Savimbi",
      description: "Un homme au passé troublé retourne dans sa ville natale pour découvrir que ses anciens camarades de classe sont devenus prospères. Déterminé à se prouver, il s'inscrit dans le même lycée en tant qu'enseignant, ce qui mène à des amitiés inattendues et des révélations sur leur passé commun."
    },
    sw: {
      title: "My Strange Hero",
      subtitle: "Savimbi",
      description: "Mtu mwenye historia ngumu ya zamani anarudi kwenye kijiji chake akakuta kwamba wenzake wa zamani wamekuwa na mafanikio. Akiwa na azimio la kujithibitisha, anajisajili katika shule sawa kama mwalimu, ambayo inasababisha ushirikiano usiojatarajiwa na kufichua ukweli wa zamani yao."
    }
  },
  // The Price of Confession
  "price-of-confession": {
    en: {
      title: "The Price of Confession",
      subtitle: "Mungeli",
      description: "A gripping drama about a woman who must confront her past when a dark secret threatens to destroy her carefully built life. As she navigates through lies and betrayals, she discovers the true cost of keeping secrets."
    },
    rw: {
      title: "The Price of Confession",
      subtitle: "Mungeli",
      description: "Igihembe cy'umugore ugomba kubwira uko byari iyo icyibanga cy'ubwoba cyakora inzira y'ubwiyunge bw'ubwiyunge. Akikora inzira z'ubwiyunge n'ubwiyunge, akakiza igiciro cy'ubwiyunge bw'icyibanga."
    },
    fr: {
      title: "The Price of Confession",
      subtitle: "Mungeli",
      description: "Un drame captivant sur une femme qui doit affronter son passé quand un secret sombre menace de détruire sa vie soigneusement construite. Alors qu'elle navigue à travers les mensonges et les trahisons, elle découvre le vrai prix de garder les secrets."
    },
    sw: {
      title: "The Price of Confession",
      subtitle: "Mungeli",
      description: "Hadithi ya kusisimua kuhusu mwanamke ambaye lazima akabili historia yake wakati siri nyingi zinataka kuanguka maisha yake. Akiwa akinavigeti uongo na ufala, akagundua bei ya kweli ya kusimama kwa siri."
    }
  },
  // Golden Scenery of Tomorrow
  "golden-scenery": {
    en: {
      title: "Golden Scenery of Tomorrow",
      subtitle: "B.Man",
      description: "An inspiring story about a young artist who pursues her dreams despite overwhelming obstacles. Through determination and passion, she transforms her vision into reality and inspires those around her."
    },
    rw: {
      title: "Golden Scenery of Tomorrow",
      subtitle: "B.Man",
      description: "Igihembe cy'umwigire w'ubwenge ushobora gukora inzira ye mu mahoro y'ubwiyunge. Mu mahoro y'ubwiyunge n'ubwiyunge, akakiza ubwiyunge bwe n'akafasha abo muryango be."
    },
    fr: {
      title: "Golden Scenery of Tomorrow",
      subtitle: "B.Man",
      description: "Une histoire inspirante sur une jeune artiste qui poursuit ses rêves malgré des obstacles écrasants. Grâce à la détermination et à la passion, elle transforme sa vision en réalité et inspire ceux qui l'entourent."
    },
    sw: {
      title: "Golden Scenery of Tomorrow",
      subtitle: "B.Man",
      description: "Hadithi ya kuinspire kuhusu msanii mchanga anayefuata ndoto zake licha ya vikwazo vikubwa. Kupitia azimio na shauku, anabadilisha mawazo yake kuwa kweli na kuinspire wale wanayomzunguka."
    }
  },
  // Brothers Under the Sun
  "brothers-sun": {
    en: {
      title: "Brothers Under the Sun",
      subtitle: "Siniya",
      description: "An epic tale of brotherhood, loyalty, and redemption. Two brothers separated by fate must overcome their differences and face a common enemy to save their family and honor."
    },
    rw: {
      title: "Brothers Under the Sun",
      subtitle: "Siniya",
      description: "Igihembe cy'ubwiyunge, ubwiyunge, n'ubwiyunge. Abakozi babiri bahagaritswe n'ubwiyunge bagomba gukora inzira n'ubwiyunge kugira ngo babone abo muryango be n'ubwiyunge."
    },
    fr: {
      title: "Brothers Under the Sun",
      subtitle: "Siniya",
      description: "Un conte épique de fraternité, de loyauté et de rédemption. Deux frères séparés par le destin doivent surmonter leurs différences et affronter un ennemi commun pour sauver leur famille et leur honneur."
    },
    sw: {
      title: "Brothers Under the Sun",
      subtitle: "Siniya",
      description: "Hadithi ya kuvutia ya ndugu, uaminifu, na ufufuo. Ndugu wawili waliojitenga na bahati lazima kushinda tofauti zao na kukabili adui wa kawaida kuokoa familia yao."
    }
  },
  // An Empress and I
  "empress-and-i": {
    en: {
      title: "An Empress and I",
      subtitle: "Vj Tcr",
      description: "A romantic drama about a commoner who falls in love with an empress. Their forbidden love must overcome political intrigue, family opposition, and the demands of duty."
    },
    rw: {
      title: "An Empress and I",
      subtitle: "Vj Tcr",
      description: "Igihembe cy'urwendo cy'umuntu w'ubwiyunge ushobora gukundanya n'umwigisha w'ubwiyunge. Urwendo rwabo rw'ubwiyunge rugomba gukora inzira z'ubwiyunge, ubwiyunge bw'abo muryango, n'ubwiyunge bw'ubwiyunge."
    },
    fr: {
      title: "An Empress and I",
      subtitle: "Vj Tcr",
      description: "Un drame romantique sur un roturier qui tombe amoureux d'une impératrice. Leur amour interdit doit surmonter les intrigues politiques, l'opposition familiale et les exigences du devoir."
    },
    sw: {
      title: "An Empress and I",
      subtitle: "Vj Tcr",
      description: "Hadithi ya upendo kuhusu mtu wa kawaida anayejatia upendo malkia. Upendo wao unaozuiwa lazima kushinda njama za kisiasa, upinzani wa familia, na mahitaji ya wajibu."
    }
  },
  // My Dearest
  "my-dearest": {
    en: {
      title: "My Dearest",
      subtitle: "Siniya",
      description: "A sweeping historical romance set during a time of war and political upheaval. Two souls from opposing sides find love amidst chaos and must choose between duty and their hearts."
    },
    rw: {
      title: "My Dearest",
      subtitle: "Siniya",
      description: "Igihembe cy'urwendo rw'amashuri mu gihe cy'intambara n'ubwiyunge bw'ubwiyunge. Amahoro abiri bakakarana urwendo mu mahoro y'ubwiyunge n'bagomba guhitamo hagati y'ubwiyunge n'ubwiyunge."
    },
    fr: {
      title: "My Dearest",
      subtitle: "Siniya",
      description: "Une romance historique grandiose se déroulant pendant une période de guerre et de bouleversements politiques. Deux âmes de côtés opposés trouvent l'amour au milieu du chaos et doivent choisir entre le devoir et leurs cœurs."
    },
    sw: {
      title: "My Dearest",
      subtitle: "Siniya",
      description: "Hadithi ya upendo wa kihistoria inayotokea wakati wa vita na mabadiliko ya kisiasa. Roho mbili kutoka pande tofauti hupata upendo katikati ya machafuko na lazima kuchagua kati ya wajibu na mioyo yao."
    }
  }
};
function getMovieTranslation(movieId, language) {
  const movie = movieTranslations[movieId];
  if (!movie) return null;
  return movie[language] || movie["en"];
}
const SAMPLE_VIDEO = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
const Route$4 = createFileRoute("/watch/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `Watch ${decodeURIComponent(params.id)} — Reba` },
      { name: "description", content: `Stream ${decodeURIComponent(params.id)} on Reba.` }
    ]
  }),
  component: WatchPage
});
function WatchPage() {
  const { t, language } = useI18n();
  const { id } = Route$4.useParams();
  const title = decodeURIComponent(id);
  const item = allItems.find((m) => m.title === title) ?? allItems[0];
  const isSeries = !!item.badge?.text.match(/^S\d/i);
  const related = allItems.filter((m) => m.title !== item.title).slice(0, 10);
  const movieTranslation = item.translationId ? getMovieTranslation(item.translationId, language) : null;
  const displayTitle = movieTranslation?.title || item.title;
  const displaySubtitle = movieTranslation?.subtitle || item.subtitle;
  const displayDescription = movieTranslation?.description || item.title;
  const episodes = Array.from({ length: isSeries ? 8 : 1 }).map((_, i) => ({
    n: i + 1,
    title: isSeries ? `${t("common.episode")} ${i + 1}` : displayTitle,
    duration: ["42 min", "38 min", "45 min", "40 min"][i % 4]
  }));
  const [activeEp, setActiveEp] = useState(0);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx("div", { className: "bg-black px-0 pt-0 md:px-6 md:pt-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxs(
        Link,
        {
          to: "/",
          className: "ml-3 mt-3 inline-flex items-center gap-2 rounded-full bg-background/60 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur hover:bg-background/80 md:ml-0 md:mt-0 md:mb-4",
          children: [
            /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" }),
            " Back"
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        VideoPlayer,
        {
          src: SAMPLE_VIDEO,
          poster: item.image,
          title: isSeries ? `${item.title} · ${episodes[activeEp].title}` : item.title
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "px-6 pb-12 pt-8 md:px-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 lg:grid-cols-3", children: [
        /* @__PURE__ */ jsxs("section", { className: "lg:col-span-2", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-medium uppercase tracking-[0.3em] text-primary", children: item.badge?.text ?? "Featured" }),
          /* @__PURE__ */ jsx("h1", { className: "mt-2 text-4xl font-black tracking-tight text-foreground md:text-5xl", children: displayTitle }),
          /* @__PURE__ */ jsxs("p", { className: "mt-2 text-sm text-muted-foreground", children: [
            "Directed by ",
            displaySubtitle,
            " · 2026 · 2h 18m · HD · ",
            item.genre
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground", children: displayDescription }),
          /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxs("button", { className: "inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-bold text-foreground hover:bg-white/15", children: [
              /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
              " Watchlist"
            ] }),
            /* @__PURE__ */ jsx("button", { className: "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-foreground hover:bg-white/15", children: /* @__PURE__ */ jsx(ThumbsUp, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ jsx("button", { className: "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-foreground hover:bg-white/15", children: /* @__PURE__ */ jsx(Share2, { className: "h-4 w-4" }) })
          ] }),
          isSeries && /* @__PURE__ */ jsxs("div", { className: "mt-10", children: [
            /* @__PURE__ */ jsx("h2", { className: "mb-4 text-xl font-bold text-foreground", children: "Episodes" }),
            /* @__PURE__ */ jsx("ul", { className: "space-y-2", children: episodes.map((ep, idx) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => setActiveEp(idx),
                className: cn(
                  "flex w-full items-center gap-4 rounded-xl p-3 text-left ring-1 transition-colors",
                  idx === activeEp ? "bg-primary/10 ring-primary/40" : "bg-surface ring-border hover:bg-accent/40"
                ),
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "relative h-20 w-32 flex-shrink-0 overflow-hidden rounded-lg", children: [
                    /* @__PURE__ */ jsx("img", { src: item.image, alt: "", className: "h-full w-full object-cover" }),
                    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/40", children: /* @__PURE__ */ jsx(Play, { className: "h-6 w-6 fill-white text-white" }) })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
                    /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-foreground", children: ep.title }),
                    /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      ep.duration,
                      " · HD"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    "EP ",
                    ep.n
                  ] })
                ]
              }
            ) }, ep.n)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("aside", { className: "space-y-3", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold text-foreground", children: "Details" }),
          [
            ["Director", item.subtitle],
            ["Genre", item.genre],
            ["Type", isSeries ? "Series" : "Movie"],
            ["Release", "2026"],
            ["Rating", "9.1 / 10"],
            ["Languages", "EN, FR, KIN"]
          ].map(([k, v]) => /* @__PURE__ */ jsxs("div", { className: "flex justify-between border-b border-border pb-2 text-sm capitalize", children: [
            /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: k }),
            /* @__PURE__ */ jsx("span", { className: "font-semibold text-foreground", children: v })
          ] }, k))
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mx-auto mt-12 max-w-7xl", children: [
        /* @__PURE__ */ jsx(ContentRow, { title: "More Like This", items: related }),
        /* @__PURE__ */ jsx(ContentRow, { title: "Continue Browsing", items: movieData.popular })
      ] })
    ] })
  ] });
}
const Route$3 = createFileRoute("/admin/users")({
  component: AdminUsers
});
const seedUsers = [
  { name: "BARIHUJE Jean Aimé", email: "jean@reba.app", plan: "Premium", role: "Owner", status: "Active" },
  { name: "Jovi", email: "jovi@reba.app", plan: "Premium", role: "Admin", status: "Active" },
  { name: "Sikov", email: "sikov@reba.app", plan: "Basic", role: "Member", status: "Active" },
  { name: "Savimbi", email: "savimbi@reba.app", plan: "Premium", role: "Member", status: "Suspended" },
  { name: "Mungeli", email: "mungeli@reba.app", plan: "Basic", role: "Member", status: "Active" },
  { name: "B.Man", email: "bman@reba.app", plan: "Free", role: "Member", status: "Active" },
  { name: "Siniya", email: "siniya@reba.app", plan: "Premium", role: "Editor", status: "Active" },
  { name: "Vj Tcr", email: "vjtcr@reba.app", plan: "Basic", role: "Member", status: "Pending" }
];
function AdminUsers() {
  const [q, setQ] = useState("");
  const filtered = seedUsers.filter(
    (u) => u.name.toLowerCase().includes(q.toLowerCase()) || u.email.includes(q.toLowerCase())
  );
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black text-foreground", children: "Users" }),
        /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
          filtered.length,
          " accounts"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("button", { className: "inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90", children: [
        /* @__PURE__ */ jsx(UserPlus, { className: "h-4 w-4" }),
        "Invite User"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-xl bg-surface px-4 py-3 ring-1 ring-border focus-within:ring-primary", children: [
      /* @__PURE__ */ jsx(Search, { className: "h-4 w-4 text-muted-foreground" }),
      /* @__PURE__ */ jsx(
        "input",
        {
          placeholder: "Search by name or email…",
          value: q,
          onChange: (e) => setQ(e.target.value),
          className: "flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-2xl bg-surface ring-1 ring-border", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsx("thead", { className: "bg-background/50 text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-left font-semibold", children: "User" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-left font-semibold", children: "Plan" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-left font-semibold", children: "Role" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-left font-semibold", children: "Status" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-right font-semibold", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-border", children: filtered.map((u) => /* @__PURE__ */ jsxs("tr", { className: "hover:bg-background/40", children: [
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 text-xs font-bold text-primary-foreground", children: u.name[0] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-semibold text-foreground", children: u.name }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: u.email })
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-muted-foreground", children: u.plan }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1 text-foreground", children: [
          (u.role === "Owner" || u.role === "Admin") && /* @__PURE__ */ jsx(Shield, { className: "h-3 w-3 text-primary" }),
          u.role
        ] }) }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsx(
          "span",
          {
            className: `rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${u.status === "Active" ? "bg-primary/15 text-primary" : u.status === "Suspended" ? "bg-destructive/15 text-destructive" : "bg-muted text-muted-foreground"}`,
            children: u.status
          }
        ) }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsx("button", { className: "text-xs font-semibold text-primary hover:underline", children: "Manage" }) })
      ] }, u.email)) })
    ] }) })
  ] });
}
const Route$2 = createFileRoute("/admin/settings")({
  component: AdminSettings
});
function AdminSettings() {
  return /* @__PURE__ */ jsxs("div", { className: "max-w-3xl space-y-8", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black text-foreground", children: "Settings" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Platform configuration and integrations" })
    ] }),
    /* @__PURE__ */ jsxs(Card, { title: "General", children: [
      /* @__PURE__ */ jsx(Field, { label: "Platform name", defaultValue: "Reba" }),
      /* @__PURE__ */ jsx(Field, { label: "Support email", defaultValue: "support@reba.app" })
    ] }),
    /* @__PURE__ */ jsxs(Card, { title: "Cloudflare Integration", children: [
      /* @__PURE__ */ jsx(Field, { label: "Account ID", defaultValue: "fyt-cf-2026-prod" }),
      /* @__PURE__ */ jsx(Field, { label: "Workers route", defaultValue: "api.reba.app/*" }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between rounded-xl bg-background px-4 py-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold text-foreground", children: "Edge cache" }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "Cache video manifests on Cloudflare edge" })
        ] }),
        /* @__PURE__ */ jsx(Toggle, { defaultChecked: true })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Card, { title: "Notifications", children: /* @__PURE__ */ jsx("div", { className: "space-y-3", children: ["New signups", "Subscription events", "Content reports", "Weekly summary"].map((l) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between rounded-xl bg-background px-4 py-3", children: [
      /* @__PURE__ */ jsx("p", { className: "text-sm text-foreground", children: l }),
      /* @__PURE__ */ jsx(Toggle, { defaultChecked: l !== "Content reports" })
    ] }, l)) }) }),
    /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-3", children: [
      /* @__PURE__ */ jsx("button", { className: "rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent", children: "Cancel" }),
      /* @__PURE__ */ jsx("button", { className: "rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90", children: "Save changes" })
    ] })
  ] });
}
function Card({ title, children }) {
  return /* @__PURE__ */ jsxs("section", { className: "rounded-2xl bg-surface p-6 ring-1 ring-border", children: [
    /* @__PURE__ */ jsx("h3", { className: "mb-4 text-sm font-bold uppercase tracking-wider text-muted-foreground", children: title }),
    /* @__PURE__ */ jsx("div", { className: "space-y-3", children })
  ] });
}
function Field({ label, defaultValue }) {
  return /* @__PURE__ */ jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsx("span", { className: "mb-1.5 block text-xs font-semibold text-muted-foreground", children: label }),
    /* @__PURE__ */ jsx(
      "input",
      {
        defaultValue,
        className: "w-full rounded-xl bg-background px-4 py-2.5 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
      }
    )
  ] });
}
function Toggle({ defaultChecked }) {
  return /* @__PURE__ */ jsxs("label", { className: "relative inline-flex cursor-pointer items-center", children: [
    /* @__PURE__ */ jsx("input", { type: "checkbox", defaultChecked, className: "peer sr-only" }),
    /* @__PURE__ */ jsx("div", { className: "h-6 w-11 rounded-full bg-muted transition-colors peer-checked:bg-primary" }),
    /* @__PURE__ */ jsx("div", { className: "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform peer-checked:translate-x-5" })
  ] });
}
const Route$1 = createFileRoute("/admin/content")({
  component: AdminContent
});
function AdminContent() {
  const [q, setQ] = useState("");
  const all = useMemo(
    () => [...movieData.trending, ...movieData.newReleases, ...movieData.popular].map((m, idx) => ({
      ...m,
      id: idx + 1,
      type: m.badge?.text.toLowerCase().includes("s") ? "Series" : "Movie",
      status: idx % 4 === 0 ? "Draft" : "Published",
      views: Math.floor(Math.random() * 9e4)
    })),
    []
  );
  const filtered = all.filter((m) => m.title.toLowerCase().includes(q.toLowerCase()));
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black text-foreground", children: "Content Library" }),
        /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
          filtered.length,
          " titles total"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("button", { className: "inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90", children: [
        /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
        "Add Title"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-xl bg-surface px-4 py-3 ring-1 ring-border focus-within:ring-primary", children: [
      /* @__PURE__ */ jsx(Search, { className: "h-4 w-4 text-muted-foreground" }),
      /* @__PURE__ */ jsx(
        "input",
        {
          placeholder: "Search titles…",
          value: q,
          onChange: (e) => setQ(e.target.value),
          className: "flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-2xl bg-surface ring-1 ring-border", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsx("thead", { className: "bg-background/50 text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-left font-semibold", children: "Title" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-left font-semibold", children: "Type" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-left font-semibold", children: "Status" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-right font-semibold", children: "Views" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-right font-semibold", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-border", children: filtered.slice(0, 12).map((m) => /* @__PURE__ */ jsxs("tr", { className: "hover:bg-background/40", children: [
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("img", { src: m.image, alt: m.title, className: "h-10 w-7 rounded object-cover" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-semibold text-foreground", children: m.title }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: m.subtitle })
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-muted-foreground", children: m.type }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsx(
          "span",
          {
            className: `rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${m.status === "Published" ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"}`,
            children: m.status
          }
        ) }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-right font-mono text-foreground", children: m.views.toLocaleString() }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-1", children: [
          /* @__PURE__ */ jsx("button", { className: "rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground", children: /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsx("button", { className: "rounded-md p-1.5 text-muted-foreground hover:bg-destructive/20 hover:text-destructive", children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsx("button", { className: "rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground", children: /* @__PURE__ */ jsx(MoreHorizontal, { className: "h-4 w-4" }) })
        ] }) })
      ] }, m.id)) })
    ] }) })
  ] });
}
const Route = createFileRoute("/admin/analytics")({
  component: AdminAnalytics
});
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const series = [42, 58, 71, 65, 82, 98];
const max = Math.max(...series);
function AdminAnalytics() {
  return /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black text-foreground", children: "Analytics" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Watch time and growth across the platform" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxs("section", { className: "rounded-2xl bg-surface p-6 ring-1 ring-border lg:col-span-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-6 flex items-baseline justify-between", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: "Watch Hours" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-3xl font-black text-foreground", children: "98,210" })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold text-primary", children: "+18.2% vs last month" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex h-56 items-end gap-3", children: series.map((v, i) => /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col items-center gap-2", children: [
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "w-full rounded-t-lg bg-gradient-to-t from-primary/30 to-primary transition-all",
              style: { height: `${v / max * 100}%` }
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: months[i] })
        ] }, i)) })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "rounded-2xl bg-surface p-6 ring-1 ring-border", children: [
        /* @__PURE__ */ jsx("h3", { className: "mb-5 text-sm font-bold uppercase tracking-wider text-muted-foreground", children: "By Region" }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-4", children: [
          { name: "Rwanda", pct: 42 },
          { name: "Uganda", pct: 18 },
          { name: "Kenya", pct: 14 },
          { name: "DRC", pct: 11 },
          { name: "Tanzania", pct: 9 },
          { name: "Other", pct: 6 }
        ].map((r) => /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsxs("div", { className: "mb-1 flex justify-between text-xs", children: [
            /* @__PURE__ */ jsx("span", { className: "text-foreground", children: r.name }),
            /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground", children: [
              r.pct,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "h-2 overflow-hidden rounded-full bg-background", children: /* @__PURE__ */ jsx("div", { className: "h-full rounded-full bg-primary", style: { width: `${r.pct}%` } }) })
        ] }, r.name)) })
      ] })
    ] })
  ] });
}
const WatchlistRoute = Route$g.update({
  id: "/watchlist",
  path: "/watchlist",
  getParentRoute: () => Route$h
});
const SeriesRoute = Route$f.update({
  id: "/series",
  path: "/series",
  getParentRoute: () => Route$h
});
const SearchRoute = Route$e.update({
  id: "/search",
  path: "/search",
  getParentRoute: () => Route$h
});
const ProfileRoute = Route$d.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => Route$h
});
const NotificationsRoute = Route$c.update({
  id: "/notifications",
  path: "/notifications",
  getParentRoute: () => Route$h
});
const MoviesRoute = Route$b.update({
  id: "/movies",
  path: "/movies",
  getParentRoute: () => Route$h
});
const MessagesRoute = Route$a.update({
  id: "/messages",
  path: "/messages",
  getParentRoute: () => Route$h
});
const GenresRoute = Route$9.update({
  id: "/genres",
  path: "/genres",
  getParentRoute: () => Route$h
});
const AuthRoute = Route$8.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$h
});
const AdminRoute = Route$7.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$h
});
const IndexRoute = Route$6.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$h
});
const AdminIndexRoute = Route$5.update({
  id: "/",
  path: "/",
  getParentRoute: () => AdminRoute
});
const WatchIdRoute = Route$4.update({
  id: "/watch/$id",
  path: "/watch/$id",
  getParentRoute: () => Route$h
});
const AdminUsersRoute = Route$3.update({
  id: "/users",
  path: "/users",
  getParentRoute: () => AdminRoute
});
const AdminSettingsRoute = Route$2.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => AdminRoute
});
const AdminContentRoute = Route$1.update({
  id: "/content",
  path: "/content",
  getParentRoute: () => AdminRoute
});
const AdminAnalyticsRoute = Route.update({
  id: "/analytics",
  path: "/analytics",
  getParentRoute: () => AdminRoute
});
const AdminRouteChildren = {
  AdminAnalyticsRoute,
  AdminContentRoute,
  AdminSettingsRoute,
  AdminUsersRoute,
  AdminIndexRoute
};
const AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  AdminRoute: AdminRouteWithChildren,
  AuthRoute,
  GenresRoute,
  MessagesRoute,
  MoviesRoute,
  NotificationsRoute,
  ProfileRoute,
  SearchRoute,
  SeriesRoute,
  WatchlistRoute,
  WatchIdRoute
};
const routeTree = Route$h._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
