import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Film } from "lucide-react";
import { useMovies } from "@/hooks/useMovieData";
import { movieData, genreLabels, type Genre } from "@/lib/movie-data";
import { ContentRow } from "@/components/ContentRow";
import { useI18n } from "@/lib/i18n/context";

const genreEnum = z.enum(["all", "action", "drama", "horror", "romance", "comedy", "scifi", "originals", "documentary"]);

const searchSchema = z.object({
  genre: fallback(genreEnum, "all").default("all"),
});

export const Route = createFileRoute("/movies")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Movies — Streaming Platform" },
      { name: "description", content: "Browse the full movie catalog: trending, new releases, and classics." },
    ],
  }),
  component: MoviesPage,
});

const filterChips: { key: "all" | Genre; label: string }[] = [
  { key: "all", label: "All" },
  ...Object.entries(genreLabels).map(([key, label]) => ({ key: key as Genre, label })),
];

function MoviesPage() {
  const { t } = useI18n();
  const { genre } = Route.useSearch();
  const { movies: apiMovies, loading, error } = useMovies();

  // Map API movies to display format — include real ID for deep-linking
  const apiCards = apiMovies.map((m) => ({
    title:       m.title,
    image:       m.posterUrl,
    subtitle:    m.director,
    genre:       (m.genre?.[0]?.name?.toLowerCase() ?? "drama") as Genre,
    contentId:   m.id,
    contentType: "movie" as const,
    badge:       { text: "Movie", variant: "green" as const },
  }));

  // Apply genre filter
  const matches = (g: string) => genre === "all" || genre === g;
  const filtered = genre === "all"
    ? apiCards
    : apiCards.filter((m) => matches(m.genre));

  return (
    <div className="min-h-screen bg-background px-4 pb-12 pt-8 sm:px-6 md:px-12">

      {/* Header */}
      <header className="mb-8">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">{t("nav.movies")}</p>
        <h1 className="mt-2 text-4xl font-black text-foreground md:text-5xl">
          {genre === "all" ? t("nav.movies") : `${genreLabels[genre as Genre] ?? "Movies"} Picks`}
        </h1>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
          Explore blockbusters, indie gems, and exclusive releases curated for you.
        </p>
      </header>

      {/* Genre chips */}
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

      {/* Error — only shown as subtle hint, not blocking red alert */}
      {error && !loading && apiCards.length === 0 && (
        <div className="mb-4 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3">
          <p className="text-xs text-amber-600 dark:text-amber-400">
            Backend unavailable — showing sample content.
          </p>
        </div>
      )}

      {/* Loading skeletons */}
      {loading && (
        <div className="mb-8 space-y-6">
          {Array.from({ length: 3 }).map((_, row) => (
            <div key={row}>
              <div className="mb-3 h-5 w-40 animate-pulse rounded bg-surface" />
              <div className="flex gap-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-64 w-44 flex-shrink-0 animate-pulse rounded-xl bg-surface" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* API rows — show when not loading and we have data */}
      {!loading && apiCards.length > 0 && genre === "all" && (
        <>
          <ContentRow title="All Movies" items={apiCards.slice(0, 20)} />
        </>
      )}

      {/* Genre-filtered API results */}
      {!loading && apiCards.length > 0 && genre !== "all" && filtered.length > 0 && (
        <ContentRow title={`${genreLabels[genre as Genre] ?? genre} Movies`} items={filtered} />
      )}

      {/* Fallback/supplemental curated rows always shown */}
      {genre === "all" && (
        <>
          <ContentRow title="Trending Now" items={movieData.trending} />
          <ContentRow title="New Releases" items={movieData.newReleases} />
          <ContentRow title="Popular Picks" items={movieData.popular} />
        </>
      )}

      {/* Empty state */}
      {!loading && genre !== "all" && filtered.length === 0 && apiCards.length > 0 && (
        <div className="rounded-3xl bg-surface p-16 text-center ring-1 ring-border">
          <Film className="mx-auto h-14 w-14 text-muted-foreground/30" />
          <p className="mt-5 text-sm text-muted-foreground">
            No {genreLabels[genre as Genre] ?? genre} movies found.
          </p>
          <Link
            to="/movies"
            search={{ genre: "all" }}
            className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
          >
            Clear filter
          </Link>
        </div>
      )}
    </div>
  );
}
