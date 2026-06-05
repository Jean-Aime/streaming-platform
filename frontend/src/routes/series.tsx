import { createFileRoute } from "@tanstack/react-router";
import { ContentRow } from "@/components/ContentRow";
import { movieData } from "@/lib/movie-data";
import { useI18n } from "@/lib/i18n/context";

export const Route = createFileRoute("/series")({
  head: () => ({
    meta: [
      { title: "Series — Reba" },
      { name: "description", content: "Binge-worthy series, ongoing seasons, and exclusive Reba originals." },
      { property: "og:title", content: "Series — Reba" },
      { property: "og:description", content: "Binge-worthy series and exclusive originals on Reba." },
    ],
  }),
  component: SeriesPage,
});

function SeriesPage() {
  const { t } = useI18n();
  const series = movieData.trending.filter((m) => m.badge?.text.toLowerCase().includes("s") || m.badge?.variant === "teal");
  return (
    <div className="min-h-screen bg-background px-6 pb-12 pt-10 md:px-12">
      <header className="mb-10">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">{t('nav.series')}</p>
        <h1 className="mt-2 text-4xl font-black text-foreground md:text-5xl">{t('nav.series')}</h1>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
          Catch the latest episodes and dive into season-long arcs.
        </p>
      </header>

      <ContentRow title="Continue Watching" items={movieData.newReleases} />
      <ContentRow title="New Episodes This Week" items={movieData.comingSoon} />
      <ContentRow title="Trending Series" items={series.length ? series : movieData.trending} />
    </div>
  );
}
