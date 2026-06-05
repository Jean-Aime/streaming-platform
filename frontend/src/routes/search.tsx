import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search as SearchIcon } from "lucide-react";
import { movieData } from "@/lib/movie-data";
import { MovieCard } from "@/components/MovieCard";
import { useI18n } from "@/lib/i18n/context";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — Reba" },
      { name: "description", content: "Search the Reba catalog for movies, series, and creators." },
    ],
  }),
  component: SearchPage,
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

  return (
    <div className="min-h-screen bg-background px-6 pb-12 pt-10 md:px-12">
      <header className="mb-8">
        <h1 className="text-4xl font-black text-foreground">{t('nav.search')}</h1>
        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-surface px-5 py-4 ring-1 ring-border focus-within:ring-primary">
          <SearchIcon className="h-5 w-5 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('common.search')}
            className="flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{results.length} results</p>
      </header>

      <div className="flex flex-wrap gap-4">
        {results.map((item, idx) => (
          <MovieCard key={idx} {...item} />
        ))}
        {results.length === 0 && (
          <p className="text-sm text-muted-foreground">No matches. Try another keyword.</p>
        )}
      </div>
    </div>
  );
}
