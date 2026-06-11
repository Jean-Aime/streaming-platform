import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Share2, ThumbsUp, ChevronLeft, Play, Film, Star, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { movieApi, watchlistApi, watchHistoryApi } from "@/lib/api/client";
import { movieData, allItems } from "@/lib/movie-data";
import { ContentRow } from "@/components/ContentRow";
import { VideoPlayer } from "@/components/VideoPlayer";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n/context";
import { useAuth } from "@/lib/auth/auth-context";

const SAMPLE_VIDEO = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export const Route = createFileRoute("/watch/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `Watch — Streaming Platform` },
      { name: "description", content: `Stream content on Streaming Platform.` },
    ],
  }),
  component: WatchPage,
});

interface MovieDetail {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  bannerUrl: string;
  duration: number;
  releaseDate: string;
  rating: number;
  director: string;
  cast: string[];
  language: string;
  hlsUrl?: string;
  bunnyStreamUrl?: string;
  genre?: Array<{ id: string; name: string }>;
  averageRating?: number;
  totalRatings?: number;
}

function formatDuration(minutes: number): string {
  if (!minutes) return "—";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function WatchPage() {
  const { t } = useI18n();
  const { isAuthenticated } = useAuth();
  const { id } = Route.useParams();

  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [activeEp, setActiveEp] = useState(0);

  // Try to find mock item by title (legacy) or load from API by ID
  const mockItem = allItems.find((m) => m.title === decodeURIComponent(id)) ?? null;
  const isLegacyTitleId = !!mockItem;

  useEffect(() => {
    if (isLegacyTitleId) {
      setLoading(false);
      return;
    }
    loadMovie();
  }, [id]);

  const loadMovie = async () => {
    setLoading(true);
    try {
      const data = await movieApi.getById(id) as MovieDetail;
      setMovie(data);
      // Check watchlist status if authenticated
      if (isAuthenticated) {
        const check = await watchlistApi.check(id).catch(() => ({ inWatchlist: false }));
        setInWatchlist((check as any)?.inWatchlist ?? false);
      }
    } catch {
      setMovie(null);
    } finally {
      setLoading(false);
    }
  };

  const toggleWatchlist = async () => {
    if (!isAuthenticated) return;
    try {
      if (inWatchlist) {
        await watchlistApi.remove(id);
        setInWatchlist(false);
      } else {
        await watchlistApi.add(id);
        setInWatchlist(true);
      }
    } catch {
      // silent fail
    }
  };

  const recordProgress = async (progress: number) => {
    if (!isAuthenticated || isLegacyTitleId) return;
    await watchHistoryApi.add({ movieId: id, progress, duration: movie?.duration ?? 0 }).catch(() => {});
  };

  // ── Loading ──
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  // ── Legacy mock-data path (title-based URL) ──
  if (isLegacyTitleId && mockItem) {
    const isSeries = !!mockItem.badge?.text.match(/^S\d/i);
    const related = allItems.filter((m) => m.title !== mockItem.title).slice(0, 10);
    const episodes = Array.from({ length: isSeries ? 8 : 1 }).map((_, i) => ({
      n: i + 1,
      title: isSeries ? `${t("common.episode")} ${i + 1}` : mockItem.title,
      duration: ["42 min", "38 min", "45 min", "40 min"][i % 4],
    }));

    return (
      <div className="min-h-screen bg-background">
        <div className="bg-black px-0 pt-0 md:px-6 md:pt-6">
          <div className="mx-auto max-w-7xl">
            <Link to="/" className="ml-3 mt-3 inline-flex items-center gap-2 rounded-full bg-background/60 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur hover:bg-background/80 md:ml-0 md:mt-0 md:mb-4">
              <ChevronLeft className="h-4 w-4" /> Back
            </Link>
            <VideoPlayer src={SAMPLE_VIDEO} poster={mockItem.image} title={mockItem.title} />
          </div>
        </div>
        <div className="px-4 pb-12 pt-8 md:px-12">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3">
            <section className="lg:col-span-2">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
                {mockItem.badge?.text ?? "Featured"}
              </p>
              <h1 className="mt-2 text-4xl font-black tracking-tight text-foreground md:text-5xl">
                {mockItem.title}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Directed by {mockItem.subtitle} · 2026 · HD · {mockItem.genre}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={toggleWatchlist}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-bold text-foreground hover:bg-white/15 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  {inWatchlist ? "In Watchlist" : "Add to Watchlist"}
                </button>
                <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-foreground hover:bg-white/15">
                  <ThumbsUp className="h-4 w-4" />
                </button>
                <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-foreground hover:bg-white/15">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
              {isSeries && (
                <EpisodeList episodes={episodes} activeEp={activeEp} onSelect={setActiveEp} poster={mockItem.image} />
              )}
            </section>
            <MovieDetailsSidebar
              director={mockItem.subtitle}
              genre={mockItem.genre}
              type={isSeries ? "Series" : "Movie"}
              release="2026"
              rating="—"
              language="EN"
            />
          </div>
          <div className="mx-auto mt-12 max-w-7xl">
            <ContentRow title="More Like This" items={related} />
            <ContentRow title="Continue Browsing" items={movieData.popular} />
          </div>
        </div>
      </div>
    );
  }

  // ── Not found ──
  if (!movie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4">
        <Film className="h-16 w-16 text-muted-foreground/30" />
        <h1 className="text-2xl font-black text-foreground">Content not found</h1>
        <p className="text-sm text-muted-foreground">This movie or episode may not be available.</p>
        <Link to="/" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">
          Go home
        </Link>
      </div>
    );
  }

  // ── Real movie from API ──
  const videoSrc = movie.hlsUrl || movie.bunnyStreamUrl || SAMPLE_VIDEO;
  const relatedMock = allItems.slice(0, 10);

  return (
    <div className="min-h-screen bg-background">
      {/* Player */}
      <div className="bg-black px-0 pt-0 md:px-6 md:pt-6">
        <div className="mx-auto max-w-7xl">
          <Link to="/" className="ml-3 mt-3 inline-flex items-center gap-2 rounded-full bg-background/60 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur hover:bg-background/80 md:ml-0 md:mt-0 md:mb-4">
            <ChevronLeft className="h-4 w-4" /> Back
          </Link>
          <VideoPlayer
            src={videoSrc}
            poster={movie.bannerUrl || movie.posterUrl}
            title={movie.title}
            onProgress={recordProgress}
          />
        </div>
      </div>

      {/* Details */}
      <div className="px-4 pb-12 pt-8 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3">
          <section className="lg:col-span-2">
            <h1 className="mt-2 text-4xl font-black tracking-tight text-foreground md:text-5xl">
              {movie.title}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span>Directed by {movie.director}</span>
              <span>·</span>
              <span>{new Date(movie.releaseDate).getFullYear()}</span>
              <span>·</span>
              <span>{formatDuration(movie.duration)}</span>
              {movie.averageRating && movie.averageRating > 0 && (
                <>
                  <span>·</span>
                  <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {movie.averageRating.toFixed(1)}
                    {movie.totalRatings ? ` (${movie.totalRatings})` : ""}
                  </span>
                </>
              )}
            </div>

            {movie.genre && movie.genre.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {movie.genre.map((g) => (
                  <span key={g.id} className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {movie.description}
            </p>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={toggleWatchlist}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors",
                  inWatchlist
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-white/10 text-foreground hover:bg-white/15"
                )}
              >
                <Plus className="h-4 w-4" />
                {inWatchlist ? "In Watchlist" : "Add to Watchlist"}
              </button>
              <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-foreground hover:bg-white/15">
                <ThumbsUp className="h-4 w-4" />
              </button>
              <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-foreground hover:bg-white/15">
                <Share2 className="h-4 w-4" />
              </button>
            </div>

            {/* Cast */}
            {movie.cast && movie.cast.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-3 text-lg font-bold text-foreground">Cast</h2>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map((name) => (
                    <span key={name} className="rounded-lg bg-surface px-3 py-1 text-xs font-medium text-foreground ring-1 ring-border">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>

          <MovieDetailsSidebar
            director={movie.director}
            genre={movie.genre?.map((g) => g.name).join(", ") ?? "—"}
            type="Movie"
            release={new Date(movie.releaseDate).getFullYear().toString()}
            rating={movie.averageRating?.toFixed(1) ?? "—"}
            language={movie.language?.toUpperCase() ?? "EN"}
          />
        </div>

        <div className="mx-auto mt-12 max-w-7xl">
          <ContentRow title="You May Also Like" items={relatedMock} />
        </div>
      </div>
    </div>
  );
}

function MovieDetailsSidebar({
  director, genre, type, release, rating, language,
}: {
  director: string; genre: string; type: string; release: string; rating: string; language: string;
}) {
  const rows = [
    ["Director", director],
    ["Genre", genre],
    ["Type", type],
    ["Release", release],
    ["Rating", rating + (rating !== "—" ? " / 10" : "")],
    ["Language", language],
  ];
  return (
    <aside className="space-y-3">
      <h2 className="text-xl font-bold text-foreground">Details</h2>
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between border-b border-border pb-2 text-sm">
          <span className="text-muted-foreground">{k}</span>
          <span className="font-semibold text-foreground">{v}</span>
        </div>
      ))}
    </aside>
  );
}

function EpisodeList({
  episodes, activeEp, onSelect, poster,
}: {
  episodes: { n: number; title: string; duration: string }[];
  activeEp: number;
  onSelect: (i: number) => void;
  poster: string;
}) {
  return (
    <div className="mt-10">
      <h2 className="mb-4 text-xl font-bold text-foreground">Episodes</h2>
      <ul className="space-y-2">
        {episodes.map((ep, idx) => (
          <li key={ep.n}>
            <button
              onClick={() => onSelect(idx)}
              className={cn(
                "flex w-full items-center gap-4 rounded-xl p-3 text-left ring-1 transition-colors",
                idx === activeEp ? "bg-primary/10 ring-primary/40" : "bg-surface ring-border hover:bg-accent/40"
              )}
            >
              <div className="relative h-20 w-32 flex-shrink-0 overflow-hidden rounded-lg">
                <img src={poster} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <Play className="h-6 w-6 fill-white text-white" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-foreground">{ep.title}</p>
                <p className="text-xs text-muted-foreground">{ep.duration} · HD</p>
              </div>
              <span className="text-xs text-muted-foreground">EP {ep.n}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
