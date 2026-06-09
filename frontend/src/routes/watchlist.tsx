import { createFileRoute } from "@tanstack/react-router";
import { MovieCard } from "@/components/MovieCard";
import { useWatchlistItems } from "@/lib/api/adapt";
import { Bookmark } from "lucide-react";

export const Route = createFileRoute("/watchlist")({
  head: () => ({
    meta: [
      { title: "Watchlist — Reba" },
      { name: "description", content: "Your saved movies and series to watch later." },
    ],
  }),
  component: WatchlistPage,
});

function WatchlistPage() {
  const { items, loading } = useWatchlistItems();
  return (
    <div className="min-h-screen bg-background px-6 pb-12 pt-10 md:px-12">
      <header className="mb-10 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Bookmark className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-4xl font-black text-foreground">My Watchlist</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {loading ? "Loading…" : `${items.length} titles saved for later`}
          </p>
        </div>
      </header>

      <div className="flex flex-wrap gap-4">
        {items.map((item, idx) => (
          <MovieCard key={`${item.title}-${idx}`} {...item} />
        ))}
        {!loading && items.length === 0 && (
          <p className="text-sm text-muted-foreground">Your watchlist is empty.</p>
        )}
      </div>
    </div>
  );
}
