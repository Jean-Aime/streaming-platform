import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { HeroBanner } from "@/components/HeroBanner";
import { TabNavigation } from "@/components/TabNavigation";
import { ContentRow } from "@/components/ContentRow";
import { ResponsiveContainer } from "@/components/ResponsiveContainer";
import { movieData, type TabKey } from "@/lib/movie-data";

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
          Featured Content
        </h2>

        {/* Trending Row */}
        <ContentRow title="Most Popular" items={movieData.trending} />

        {/* New Releases */}
        <ContentRow title="New Releases" items={movieData.newReleases} />

        {/* Coming Soon */}
        <ContentRow title="Coming Soon" items={movieData.comingSoon} />

        {/* Popular */}
        <ContentRow title="Movies and Series" items={movieData.popular} />
      </ResponsiveContainer>
    </div>
  );
}
