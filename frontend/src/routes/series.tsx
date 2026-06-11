import { createFileRoute, Link } from "@tanstack/react-router";
import { Film } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { useSeries } from "@/hooks/useMovieData";
import { movieData } from "@/lib/movie-data";
import { ContentRow } from "@/components/ContentRow";

export const Route = createFileRoute("/series")({
  head: () => ({
    meta: [
      { title: "Series — Streaming Platform" },
      { name: "description", content: "Binge-worthy series, ongoing seasons, and exclusive originals." },
      { property: "og:title", content: "Series — Streaming Platform" },
    ],
  }),
  component: SeriesPage,
});

function SeriesPage() {
  const { t } = useI18n();
  const { series, loading, error } = useSeries();

  // Convert API series to display format — include real ID for deep-linking
  const apiSeriesCards = series.map((s) => ({
    title:       s.title,
    image:       s.posterUrl,
    subtitle:    "",
    genre:       (s.genre?.[0]?.name ?? "drama") as any,
    contentId:   s.id,
    contentType: "series" as const,
    badge:       { text: "Series", variant: "teal" as const },
  }));

  // Fallback to mock data while loading or on error
  const displaySeries = loading || error || apiSeriesCards.length === 0
    ? movieData.trending.filter((m) => m.badge?.variant === "teal" || m.badge?.text.toLowerCase().includes("s"))
    : apiSeriesCards;

  return (
    <div className="min-h-screen bg-background px-4 pb-12 pt-8 sm:px-6 md:px-12">

      {/* Header */}
      <header className="mb-10">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">{t("nav.series")}</p>
        <h1 className="mt-2 text-4xl font-black text-foreground md:text-5xl">{t("nav.series")}</h1>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
          Catch the latest episodes and dive into season-long arcs.
        </p>
      </header>

      {/* Loading state */}
      {loading && (
        <div className="mb-8 space-y-6">
          <div className="h-5 w-32 animate-pulse rounded bg-surface" />
          <div className="flex gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-64 w-44 flex-shrink-0 animate-pulse rounded-xl bg-surface" />
            ))}
          </div>
        </div>
      )}

      {/* Error banner — only shown if backend returned error AND no API data loaded */}
      {error && !loading && apiSeriesCards.length === 0 && (
        <div className="mb-4 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3">
          <p className="text-xs text-amber-600 dark:text-amber-400">
            Backend unavailable — showing sample content. Start the backend to see live data.
          </p>
        </div>
      )}

      {/* API content */}
      {!loading && apiSeriesCards.length > 0 && (
        <>
          <ContentRow title="All Series" items={apiSeriesCards} />
        </>
      )}

      {/* Always-present curated rows */}
      <ContentRow title="Continue Watching" items={movieData.newReleases} />
      <ContentRow title="New Episodes This Week" items={movieData.comingSoon} />
      <ContentRow
        title="Trending Series"
        items={displaySeries.length > 0 ? displaySeries : movieData.trending}
      />

      {/* Empty state when no API data and no loading */}
      {!loading && !error && apiSeriesCards.length === 0 && (
        <div className="mt-8 rounded-3xl bg-surface p-16 text-center ring-1 ring-border">
          <Film className="mx-auto h-14 w-14 text-muted-foreground/30" />
          <h2 className="mt-5 text-xl font-black text-foreground">No series yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">Series will appear here once they are added by an admin.</p>
        </div>
      )}
    </div>
  );
}
