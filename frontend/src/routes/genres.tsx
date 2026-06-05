import { createFileRoute, Link } from "@tanstack/react-router";
import { Film, Sparkles, Ghost, Heart, Sword, Laugh, Rocket, Drama } from "lucide-react";
import type { Genre } from "@/lib/movie-data";

export const Route = createFileRoute("/genres")({
  head: () => ({
    meta: [
      { title: "Genres — Reba" },
      { name: "description", content: "Browse Reba content by genre: action, drama, horror, comedy, sci-fi, romance and more." },
    ],
  }),
  component: GenresPage,
});

const genres: { key: Genre; name: string; icon: typeof Film; hue: string; count: number }[] = [
  { key: "action", name: "Action", icon: Sword, hue: "from-orange-500/30 to-red-500/30", count: 184 },
  { key: "drama", name: "Drama", icon: Drama, hue: "from-purple-500/30 to-indigo-500/30", count: 312 },
  { key: "horror", name: "Horror", icon: Ghost, hue: "from-slate-500/30 to-zinc-500/30", count: 96 },
  { key: "romance", name: "Romance", icon: Heart, hue: "from-pink-500/30 to-rose-500/30", count: 142 },
  { key: "comedy", name: "Comedy", icon: Laugh, hue: "from-yellow-500/30 to-amber-500/30", count: 208 },
  { key: "scifi", name: "Sci-Fi", icon: Rocket, hue: "from-cyan-500/30 to-blue-500/30", count: 78 },
  { key: "originals", name: "Originals", icon: Sparkles, hue: "from-amber-500/30 to-orange-500/30", count: 24 },
  { key: "documentary", name: "Documentary", icon: Film, hue: "from-emerald-500/30 to-teal-500/30", count: 64 },
];

function GenresPage() {
  return (
    <div className="min-h-screen bg-background px-6 pb-12 pt-10 md:px-12">
      <header className="mb-10">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Browse</p>
        <h1 className="mt-2 text-4xl font-black text-foreground md:text-5xl">Explore Genres</h1>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
          Pick a vibe — we'll filter the catalog for you.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {genres.map((g) => (
          <Link
            key={g.key}
            to="/movies"
            search={{ genre: g.key }}
            className={`group relative flex h-40 items-end overflow-hidden rounded-2xl bg-gradient-to-br ${g.hue} p-5 ring-1 ring-border transition-transform hover:-translate-y-1`}
          >
            <g.icon className="absolute right-4 top-4 h-10 w-10 text-foreground/20 transition-colors group-hover:text-foreground/40" />
            <div>
              <h3 className="text-2xl font-black text-foreground">{g.name}</h3>
              <p className="text-xs text-muted-foreground">{g.count} titles</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
