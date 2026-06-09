import { createFileRoute, Link } from "@tanstack/react-router";
import { Film, Sparkles, Ghost, Heart, Sword, Laugh, Rocket, Drama } from "lucide-react";
import type { Genre } from "@/lib/movie-data";
import { useGenresCatalog } from "@/lib/api/adapt";

export const Route = createFileRoute("/genres")({
  head: () => ({
    meta: [
      { title: "Genres — Reba" },
      {
        name: "description",
        content:
          "Browse Reba content by genre: action, drama, horror, comedy, sci-fi, romance and more.",
      },
    ],
  }),
  component: GenresPage,
});

const genreStyles: Record<Genre, { icon: typeof Film; hue: string }> = {
  action: { icon: Sword, hue: "from-orange-500/30 to-red-500/30" },
  drama: { icon: Drama, hue: "from-purple-500/30 to-indigo-500/30" },
  horror: { icon: Ghost, hue: "from-slate-500/30 to-zinc-500/30" },
  romance: { icon: Heart, hue: "from-pink-500/30 to-rose-500/30" },
  comedy: { icon: Laugh, hue: "from-yellow-500/30 to-amber-500/30" },
  scifi: { icon: Rocket, hue: "from-cyan-500/30 to-blue-500/30" },
  originals: { icon: Sparkles, hue: "from-amber-500/30 to-orange-500/30" },
  documentary: { icon: Film, hue: "from-emerald-500/30 to-teal-500/30" },
};

const fallbackGenres: { key: Genre; name: string }[] = [
  { key: "action", name: "Action" },
  { key: "drama", name: "Drama" },
  { key: "horror", name: "Horror" },
  { key: "romance", name: "Romance" },
  { key: "comedy", name: "Comedy" },
  { key: "scifi", name: "Sci-Fi" },
  { key: "originals", name: "Originals" },
  { key: "documentary", name: "Documentary" },
];

function GenresPage() {
  const { genres: apiGenres, source } = useGenresCatalog();

  const tiles =
    source === "api" && apiGenres.length
      ? apiGenres.map((g, idx) => ({ id: `${g.slug}-${idx}`, key: g.genre, name: g.name }))
      : fallbackGenres.map((g) => ({ id: g.key, key: g.key, name: g.name }));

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
        {tiles.map((g) => {
          const style = genreStyles[g.key] ?? genreStyles.drama;
          const Icon = style.icon;
          return (
            <Link
              key={g.id}
              to="/movies"
              search={{ genre: g.key }}
              className={`group relative flex h-40 items-end overflow-hidden rounded-2xl bg-gradient-to-br ${style.hue} p-5 ring-1 ring-border transition-transform hover:-translate-y-1`}
            >
              <Icon className="absolute right-4 top-4 h-10 w-10 text-foreground/20 transition-colors group-hover:text-foreground/40" />
              <div>
                <h3 className="text-2xl font-black text-foreground">{g.name}</h3>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
