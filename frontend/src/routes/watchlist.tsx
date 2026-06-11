import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Bookmark, Film, Trash2, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/auth-context";
import { watchlistApi } from "@/lib/api/client";

export const Route = createFileRoute("/watchlist")({
  head: () => ({
    meta: [
      { title: "My Watchlist — Streaming Platform" },
      { name: "description", content: "Your saved movies and series to watch later." },
    ],
  }),
  component: WatchlistPage,
});

interface WatchlistMovie {
  id: string;
  title: string;
  posterUrl: string;
  rating: number;
  genre?: Array<{ name: string }>;
}

function WatchlistPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState<WatchlistMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth", search: { redirect: "/watchlist" } });
      return;
    }
    fetchWatchlist();
  }, [isAuthenticated]);

  const fetchWatchlist = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await watchlistApi.getAll(0, 50);
      // backend returns watchlist items — each has a nested movie object
      const movies = (data as any)?.watchlist ?? (Array.isArray(data) ? data : []);
      setItems(movies.filter(Boolean));
    } catch {
      setError("Failed to load watchlist. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (movieId: string) => {
    setRemoving(movieId);
    try {
      await watchlistApi.remove(movieId);
      setItems((prev) => prev.filter((m) => m.id !== movieId));
    } catch {
      // silently fail — item stays in list
    } finally {
      setRemoving(null);
    }
  };

  return (
    <div className="min-h-screen bg-background px-4 pb-12 pt-8 sm:px-6 md:px-12">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <Bookmark className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-foreground sm:text-4xl">My Watchlist</h1>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {loading ? "Loading…" : `${items.length} title${items.length !== 1 ? "s" : ""} saved`}
            </p>
          </div>
        </header>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-destructive/20 bg-destructive/10 p-4">
            <p className="text-sm text-destructive">{error}</p>
            <button onClick={fetchWatchlist} className="mt-2 text-xs font-semibold text-destructive underline">
              Try again
            </button>
          </div>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-36 animate-pulse rounded-2xl bg-surface ring-1 ring-border" />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && items.length === 0 && !error && (
          <div className="rounded-3xl bg-surface p-16 text-center ring-1 ring-border">
            <Bookmark className="mx-auto h-14 w-14 text-muted-foreground/30" />
            <h2 className="mt-5 text-xl font-black text-foreground">Nothing saved yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Browse movies and series, then tap the bookmark icon to add them here.
            </p>
            <Link
              to="/"
              className="mt-6 inline-block rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Browse Content
            </Link>
          </div>
        )}

        {/* Watchlist grid */}
        {!loading && items.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((movie) => (
              <div
                key={movie.id}
                className="group relative flex items-center gap-4 rounded-2xl bg-surface p-4 ring-1 ring-border hover:ring-primary transition-all"
              >
                {/* Poster */}
                <div className="relative h-20 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-accent">
                  {movie.posterUrl ? (
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Film className="h-5 w-5 text-muted-foreground" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-foreground">{movie.title}</p>
                  {movie.genre && movie.genre.length > 0 && (
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {movie.genre.map((g) => g.name).join(", ")}
                    </p>
                  )}
                  {movie.rating > 0 && (
                    <p className="mt-1 text-xs font-semibold text-primary">★ {movie.rating.toFixed(1)}</p>
                  )}
                  <div className="mt-2 flex gap-2">
                    <Link
                      to="/watch/$id"
                      params={{ id: movie.id }}
                      className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1 text-xs font-bold text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <Play className="h-3 w-3 fill-current" /> Watch
                    </Link>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => handleRemove(movie.id)}
                  disabled={removing === movie.id}
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground opacity-0 transition-all hover:bg-destructive/15 hover:text-destructive group-hover:opacity-100 disabled:opacity-50"
                  aria-label="Remove from watchlist"
                >
                  {removing === movie.id ? (
                    <div className="h-3 w-3 animate-spin rounded-full border border-current border-t-transparent" />
                  ) : (
                    <Trash2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
