import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import { Search as SearchIcon, Film } from "lucide-react";
import { movieApi } from "@/lib/api/client";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n/context";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — Streaming Platform" },
      { name: "description", content: "Search the catalog for movies, series, and creators." },
    ],
  }),
  component: SearchPage,
});

interface SearchResult {
  id: string;
  title: string;
  posterUrl: string;
  rating: number;
  director: string;
  releaseDate: string;
  genre?: Array<{ name: string }>;
}

function SearchPage() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);

  const doSearch = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      setTotal(0);
      setHasSearched(false);
      return;
    }
    setLoading(true);
    setHasSearched(true);
    try {
      const data = await movieApi.search(q.trim(), 0, 30);
      const res = (data as any);
      setResults(res.movies ?? []);
      setTotal(res.total ?? 0);
    } catch {
      setResults([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => doSearch(query), 400);
    return () => clearTimeout(timer);
  }, [query, doSearch]);

  return (
    <div className="min-h-screen bg-background px-4 pb-12 pt-8 sm:px-6 md:px-12">

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-black text-foreground sm:text-4xl">{t("nav.search")}</h1>

        {/* Search input */}
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-surface px-5 py-4 ring-1 ring-border focus-within:ring-primary transition-all">
          <SearchIcon className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("common.search") + " movies, directors, genres…"}
            className="flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          {loading && (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent flex-shrink-0" />
          )}
        </div>

        {hasSearched && !loading && (
          <p className="mt-3 text-xs text-muted-foreground">
            {total} result{total !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
          </p>
        )}
      </header>

      {/* Empty / no-query state */}
      {!hasSearched && !loading && (
        <div className="rounded-3xl bg-surface p-16 text-center ring-1 ring-border">
          <SearchIcon className="mx-auto h-14 w-14 text-muted-foreground/30" />
          <p className="mt-4 text-sm text-muted-foreground">Start typing to search the catalog</p>
        </div>
      )}

      {/* No results */}
      {hasSearched && !loading && results.length === 0 && (
        <div className="rounded-3xl bg-surface p-16 text-center ring-1 ring-border">
          <Film className="mx-auto h-14 w-14 text-muted-foreground/30" />
          <p className="mt-4 font-bold text-foreground">No results found</p>
          <p className="mt-1 text-sm text-muted-foreground">Try a different keyword or check for typos.</p>
        </div>
      )}

      {/* Results grid */}
      {results.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {results.map((movie) => (
            <Link
              key={movie.id}
              to="/watch/$id"
              params={{ id: movie.id }}
              className="group overflow-hidden rounded-2xl bg-surface ring-1 ring-border hover:ring-primary transition-all"
            >
              {/* Poster */}
              <div className="relative aspect-[2/3] overflow-hidden bg-accent">
                {movie.posterUrl ? (
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Film className="h-10 w-10 text-muted-foreground/30" />
                  </div>
                )}
                {movie.rating > 0 && (
                  <span className="absolute left-2 top-2 rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                    ★ {movie.rating.toFixed(1)}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-3">
                <p className="truncate text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                  {movie.title}
                </p>
                {movie.director && (
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">{movie.director}</p>
                )}
                {movie.genre && movie.genre.length > 0 && (
                  <p className="mt-1 truncate text-[10px] text-muted-foreground/70">
                    {movie.genre.map((g) => g.name).join(" · ")}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
