import { createFileRoute } from "@tanstack/react-router";
import { HeroBanner } from "@/components/HeroBanner";
import { TabNavigation } from "@/components/TabNavigation";
import { ContentRow } from "@/components/ContentRow";
import { ResponsiveContainer } from "@/components/ResponsiveContainer";
import { useTrendingMovies, useNewReleases, useMovies } from "@/hooks/useMovieData";
import { movieData, type TabKey } from "@/lib/movie-data";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Streaming Platform - Watch Movies & Series" },
      { name: "description", content: "Discover and stream the best movies and series. Watch the latest releases, trending content, and timeless classics." },
      { property: "og:title", content: "Streaming Platform - Watch Movies & Series" },
      { property: "og:description", content: "Discover and stream the best movies and series." },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const { movies: trendingMovies, loading: loadingTrending } = useTrendingMovies();
  const { movies: newReleases, loading: loadingNew } = useNewReleases();
  const { movies: allMovies, loading: loadingAll } = useMovies();

  // Convert API movies to display format
  const convertToDisplayFormat = (movies: any[]) => {
    return movies.map(movie => ({
      title: movie.title,
      image: movie.posterUrl,
      genre: movie.genre?.map((g: any) => g.name).join(', ') || 'Unknown',
      subtitle: movie.director,
    }));
  };

  const trending = loadingTrending ? movieData.trending : convertToDisplayFormat(trendingMovies);
  const releases = loadingNew ? movieData.newReleases : convertToDisplayFormat(newReleases);
  const popular = loadingAll ? movieData.popular : convertToDisplayFormat(allMovies.slice(0, 10));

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

        {/* Section Title */}
        <h2 className="mb-6 text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
          {loadingTrending || loadingNew || loadingAll ? 'Loading...' : 'Featured Content'}
        </h2>

        {/* Trending Row */}
        <ContentRow title="Most Popular" items={trending} />

        {/* New Releases */}
        <ContentRow title="New Releases" items={releases} />

        {/* Popular */}
        <ContentRow title="Movies and Series" items={popular} />

        {/* Coming Soon - use mock data */}
        <ContentRow title="Coming Soon" items={movieData.comingSoon} />
      </ResponsiveContainer>
    </div>
  );
}
