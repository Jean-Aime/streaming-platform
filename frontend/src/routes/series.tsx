import { createFileRoute } from "@tanstack/react-router";
import { ContentRow } from "@/components/ContentRow";
import { useSeriesCatalog } from "@/lib/api/adapt";
import { useI18n } from "@/lib/i18n/context";

export const Route = createFileRoute("/series")({
  head: () => ({
    meta: [
      { title: "Series — Reba" },
      {
        name: "description",
        content: "Binge-worthy series, ongoing seasons, and exclusive Reba originals.",
      },
      { property: "og:title", content: "Series — Reba" },
      {
        property: "og:description",
        content: "Binge-worthy series and exclusive originals on Reba.",
      },
    ],
  }),
  component: SeriesPage,
});

function SeriesPage() {
  const { t } = useI18n();
  const { series, loading } = useSeriesCatalog();
  const continueWatching = series.slice(0, 8);
  const newEpisodes = series.slice(0, 8);
  return (
    <div className="min-h-screen bg-background px-6 pb-12 pt-10 md:px-12">
      <header className="mb-10">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
          {t("nav.series")}
        </p>
        <h1 className="mt-2 text-4xl font-black text-foreground md:text-5xl">{t("nav.series")}</h1>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
          Catch the latest episodes and dive into season-long arcs.
        </p>
      </header>

      {loading && series.length === 0 ? (
        <p className="text-sm text-muted-foreground">Loading series…</p>
      ) : (
        <>
          <ContentRow title="Continue Watching" items={continueWatching} />
          <ContentRow title="New Episodes This Week" items={newEpisodes} />
          <ContentRow title="Trending Series" items={series} />
        </>
      )}
    </div>
  );
}
