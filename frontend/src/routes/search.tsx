import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { useSearchResults } from "@/lib/api/adapt";
import { MovieCard } from "@/components/MovieCard";
import { useI18n } from "@/lib/i18n/context";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — Reba" },
      { name: "description", content: "Search the Reba catalog for movies, series, and creators." },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const { results, loading } = useSearchResults(query);

  return (
    <div className="min-h-screen bg-background px-6 pb-12 pt-10 md:px-12">
      <header className="mb-8">
        <h1 className="text-4xl font-black text-foreground">{t("nav.search")}</h1>
        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-surface px-5 py-4 ring-1 ring-border focus-within:ring-primary">
          <SearchIcon className="h-5 w-5 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("common.search")}
            className="flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {loading ? "Searching…" : `${results.length} results`}
        </p>
      </header>

      <div className="flex flex-wrap gap-4">
        {results.map((item, idx) => (
          <MovieCard key={`${item.title}-${idx}`} {...item} />
        ))}
        {!loading && results.length === 0 && (
          <p className="text-sm text-muted-foreground">No matches. Try another keyword.</p>
        )}
      </div>
    </div>
  );
}
