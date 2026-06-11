import { createFileRoute } from "@tanstack/react-router";
import { HeroBanner } from "@/components/HeroBanner";
import { TabNavigation } from "@/components/TabNavigation";
import { ContentRow } from "@/components/ContentRow";
import { ResponsiveContainer } from "@/components/ResponsiveContainer";
import { useTrendingMovies, useNewReleases, useMovies } from "@/hooks/useMovieData";
import { movieData, type TabKey, type Genre } from "@/lib/movie-data";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Streaming Platform — Watch Movies & Series" },
      { name: "description", content: "Discover and stream the best movies and series. Watch the latest releases, trending content, and timeless classics." },
      { property: "og:title", content: "Streaming Platform — Watch Movies & Series" },
      { property: "og:description", content: "Discover and stream the best movies and series." },
    ],
  }),
  component: Index,
});

type DisplayItem = {
  title: string;
  image: string;
  subtitle: string;
  genre: Genre;
  badge?: { text: string; variant: "green" | "teal" | "orange" | "red" };
};

function Index() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");

  const { movies: trendingMovies, loading: loadingTrending } = useTrendingMovies();
  const { movies: newMovies, loading: loadingNew } = useNewReleases();
  const { movies: allMovies, loading: loadingAll } = useMovies();

  // Convert backend movie to display format — pass real ID so links work
  const toDisplay = (movies: typeof trendingMovies) =>
    movies.map((m) => ({
      title:       m.title,
      image:       m.posterUrl,
      subtitle:    m.director,
      genre:       (m.genre?.[0]?.name?.toLowerCase() ?? "drama") as Genre,
      contentId:   m.id,
      contentType: "movie" as const,
      badge:       { text: "Movie", variant: "green" as const },
    }));

  // Use API data when available, fall back to mock data while loading
  const trending: DisplayItem[] = !loadingTrending && trendingMovies.length > 0
    ? toDisplay(trendingMovies)
    : movieData.trending;

  const releases: DisplayItem[] = !loadingNew && newMovies.length > 0
    ? toDisplay(newMovies)
    : movieData.newReleases;

  const popular: DisplayItem[] = !loadingAll && allMovies.length > 0
    ? toDisplay(allMovies.slice(0, 10))
    : movieData.popular;

  // Filter content based on active tab
  const filterByTab = (items: DisplayItem[]): DisplayItem[] => {
    if (activeTab === "all") return items;
    // For movies/series tabs, we'd need a type field — for now show all
    return items;
  };

  const isLoading = loadingTrending && loadingNew && loadingAll;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Content Section */}
      <ResponsiveContainer className="pb-12 pt-8 md:pt-12">

        {/* Tabs */}
        <div className="mb-8 overflow-x-auto">
          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Section heading */}
        <h2 className="mb-6 text-xl font-bold text-foreground md:text-2xl lg:text-3xl">
          {isLoading ? (
            <span className="inline-block h-7 w-48 animate-pulse rounded bg-surface" />
          ) : (
            "Featured Content"
          )}
        </h2>

        {/* Content rows */}
        <ContentRow title="Trending Now" items={filterByTab(trending)} />
        <ContentRow title="New Releases" items={filterByTab(releases)} />
        <ContentRow title="Popular" items={filterByTab(popular)} />
        <ContentRow title="Coming Soon" items={movieData.comingSoon} />

      </ResponsiveContainer>
    </div>
  );
}
