import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { ContentRow } from "@/components/ContentRow";
import { MovieCard } from "@/components/MovieCard";
import { genreLabels, type Genre } from "@/lib/movie-data";
import { useMoviesCatalog } from "@/lib/api/adapt";
import { useI18n } from "@/lib/i18n/context";

const genreEnum = z.enum([
  "all",
  "action",
  "drama",
  "horror",
  "romance",
  "comedy",
  "scifi",
  "originals",
  "documentary",
]);

const searchSchema = z.object({
  genre: fallback(genreEnum, "all").default("all"),
});

export const Route = createFileRoute("/movies")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Movies — Reba" },
      {
        name: "description",
        content:
          "Browse the full Reba movie catalog: trending, new releases, and timeless classics.",
      },
      { property: "og:title", content: "Movies — Reba" },
      { property: "og:description", content: "Browse the full Reba movie catalog." },
    ],
  }),
  component: MoviesPage,
});

const filterChips: { key: "all" | Genre; label: string }[] = [
  { key: "all", label: "All" },
  ...(Object.entries(genreLabels) as [Genre, string][]).map(([key, label]) => ({ key, label })),
];

function MoviesPage() {
  const { t } = useI18n();
  const { genre } = Route.useSearch();
  const { trending, newReleases, popular, all, loading } = useMoviesCatalog();

  const matches = (g: Genre) => genre === "all" || genre === g;
  const filterRow = <T extends { genre: Genre }>(arr: T[]) => arr.filter((m) => matches(m.genre));

  const filtered = filterRow(all);

  return (
    <div className="min-h-screen bg-background px-6 pb-12 pt-10 md:px-12">
      <header className="mb-8">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
          {t("nav.movies")}
        </p>
        <h1 className="mt-2 text-4xl font-black text-foreground md:text-5xl">
          {genre === "all" ? t("nav.movies") : `${genreLabels[genre as Genre]} Picks`}
        </h1>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
          Explore blockbusters, indie gems, and exclusive releases curated for you.
        </p>
      </header>

      {/* Genre filter chips */}
      <div className="scrollbar-hide mb-10 flex gap-2 overflow-x-auto pb-2">
        {filterChips.map((c) => {
          const active = c.key === genre;
          return (
            <Link
              key={c.key}
              to="/movies"
              search={{ genre: c.key }}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface text-muted-foreground ring-1 ring-border hover:text-foreground"
              }`}
            >
              {c.label}
            </Link>
          );
        })}
      </div>

      {genre === "all" ? (
        <>
          <ContentRow title="Trending Now" items={trending} />
          <ContentRow title="New Releases" items={newReleases} />
          <ContentRow title="Popular" items={popular} />
        </>
      ) : (
        <>
          {filterRow(trending).length > 0 && (
            <ContentRow
              title={`Trending ${genreLabels[genre as Genre]}`}
              items={filterRow(trending)}
            />
          )}
          {filterRow(newReleases).length > 0 && (
            <ContentRow title="New Releases" items={filterRow(newReleases)} />
          )}
        </>
      )}

      <h2 className="mb-6 mt-10 text-2xl font-bold text-foreground">
        {filtered.length} {genre === "all" ? "Total" : genreLabels[genre as Genre]} Titles
      </h2>

      {loading && filtered.length === 0 ? (
        <div className="rounded-2xl bg-surface p-12 text-center ring-1 ring-border">
          <p className="text-sm text-muted-foreground">Loading titles…</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-surface p-12 text-center ring-1 ring-border">
          <p className="text-sm text-muted-foreground">No titles match this genre yet.</p>
          <Link
            to="/movies"
            search={{ genre: "all" }}
            className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
          >
            Clear filter
          </Link>
        </div>
      ) : (
        <div className="flex flex-wrap gap-4">
          {filtered.map((item, idx) => (
            <MovieCard key={`${item.title}-${idx}`} {...item} />
          ))}
        </div>
      )}
    </div>
  );
}
