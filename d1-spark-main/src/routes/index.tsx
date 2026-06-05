import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { HeroBanner } from "@/components/HeroBanner";
import { TabNavigation } from "@/components/TabNavigation";
import { ContentRow } from "@/components/ContentRow";
import { movieData, type TabKey } from "@/lib/movie-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Reba - Watch Movies & Series" },
      { name: "description", content: "Discover and stream the best movies and series on Reba. Watch the latest releases, trending content, and timeless classics." },
      { property: "og:title", content: "Reba - Watch Movies & Series" },
      { property: "og:description", content: "Discover and stream the best movies and series on Reba." },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Content Section */}
      <div className="px-6 pb-12 pt-8 md:px-12">
        {/* Tabs */}
        <div className="mb-8">
          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Section Title */}
        <h2 className="mb-6 text-2xl font-bold text-foreground">
          Rangiza Filme cg Serie
        </h2>

        {/* Trending Row */}
        <ContentRow title="Most Popular" items={movieData.trending} />

        {/* New Releases */}
        <ContentRow title="Filme zigezweho" items={movieData.newReleases} />

        {/* Coming Soon */}
        <ContentRow title="Filme zikunzwe" items={movieData.comingSoon} />

        {/* Popular */}
        <ContentRow title="Movies and Series" items={movieData.popular} />
      </div>
    </div>
  );
}
