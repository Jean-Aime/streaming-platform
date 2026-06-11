import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Play, Bookmark, Share2, Star, Globe, Tv, Clock,
  ChevronLeft, ChevronDown, ChevronRight, Loader2, AlertCircle, Film,
} from "lucide-react";
import { seriesApi, watchlistApi } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { VideoPlayer } from "@/components/VideoPlayer";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/series/$id")({
  head: () => ({ meta: [{ title: "Series — Streaming Platform" }] }),
  component: SeriesDetailPage,
});

interface Episode {
  id: string; episodeNumber: number; seasonNumber: number;
  title: string; description: string; duration: number;
  releaseDate: string; thumbnailUrl?: string;
  hlsUrl?: string; bunnyStreamUrl?: string; status: string;
}

interface Season {
  id: string; seasonNumber: number; title: string;
  description?: string; releaseDate?: string; posterUrl?: string;
  episodes: Episode[];
}

interface Series {
  id: string; title: string; originalTitle?: string; description: string;
  posterUrl: string; bannerUrl: string; trailerUrl?: string;
  director: string; cast: string[]; releaseDate: string; releaseYear?: number;
  rating: number; averageRating?: number; totalRatings?: number;
  views: number; language: string; country?: string; ageRating?: string;
  seriesStatus?: string;
  genre?: Array<{ id: string; name: string }>;
  seasons?: Season[];
}

function fmtDuration(mins: number) {
  if (!mins) return "—";
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

function SeriesDetailPage() {
  const { id } = Route.useParams();
  const { isAuthenticated } = useAuth();

  const [series, setSeries]           = useState<Series | null>(null);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState<string | null>(null);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [activeSeason, setActiveSeason] = useState(0);
  const [activeEpisode, setActiveEpisode] = useState<Episode | null>(null);
  const [showPlayer, setShowPlayer]   = useState(false);

  useEffect(() => { loadSeries(); }, [id]);

  async function loadSeries() {
    setLoading(true); setError(null);
    try {
      const data = await seriesApi.getById(id) as Series;
      setSeries(data);
      // Set first episode of first season as default
      const firstSeason = data.seasons?.[0];
      const firstEp = firstSeason?.episodes?.[0] ?? null;
      setActiveEpisode(firstEp);

      if (isAuthenticated) {
        watchlistApi.check(id).then((r: any) => setInWatchlist(r?.inWatchlist ?? false)).catch(() => {});
      }
    } catch { setError("This series could not be loaded."); }
    finally { setLoading(false); }
  }

  async function toggleWatchlist() {
    if (!isAuthenticated) return;
    try {
      if (inWatchlist) { await watchlistApi.remove(id); setInWatchlist(false); }
      else { await watchlistApi.add(id); setInWatchlist(true); }
    } catch {}
  }

  if (loading) return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );

  if (error || !series) return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <AlertCircle className="h-12 w-12 text-destructive" />
      <p className="font-bold text-foreground">{error ?? "Series not found"}</p>
      <Link to="/" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">Go Home</Link>
    </div>
  );

  const seasons = series.seasons ?? [];
  const currentSeason = seasons[activeSeason];
  const displayRating = series.averageRating ?? series.rating;
  const videoSrc = activeEpisode?.hlsUrl || activeEpisode?.bunnyStreamUrl || series.trailerUrl || "";

  return (
    <div className="min-h-screen bg-background">

      {/* Hero */}
      <div className="relative h-64 w-full overflow-hidden sm:h-80 md:h-96">
        {series.bannerUrl
          ? <img src={series.bannerUrl} alt={series.title} className="h-full w-full object-cover" />
          : <div className="h-full w-full bg-surface" />
        }
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        <Link to="/series" className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur hover:bg-black/70 sm:left-6">
          <ChevronLeft className="h-4 w-4" /> Series
        </Link>

        <div className="absolute bottom-6 left-4 right-4 sm:left-8">
          <div className="flex items-end gap-4">
            <div className="hidden h-36 w-24 flex-shrink-0 overflow-hidden rounded-xl ring-2 ring-white/20 shadow-2xl sm:block">
              {series.posterUrl
                ? <img src={series.posterUrl} alt={series.title} className="h-full w-full object-cover" />
                : <div className="flex h-full w-full items-center justify-center bg-surface"><Tv className="h-8 w-8 text-muted-foreground" /></div>
              }
            </div>
            <div>
              {series.ageRating && (
                <span className="mb-2 inline-block rounded border border-white/40 px-2 py-0.5 text-[10px] font-bold text-white/80">{series.ageRating}</span>
              )}
              <h1 className="text-3xl font-black text-white drop-shadow md:text-5xl">{series.title}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-white/70">
                {displayRating > 0 && (
                  <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                    <Star className="h-4 w-4 fill-current" /> {displayRating.toFixed(1)}
                  </span>
                )}
                <span>{series.releaseYear ?? new Date(series.releaseDate).getFullYear()}</span>
                {series.seriesStatus && <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold uppercase">{series.seriesStatus}</span>}
                {series.genre && series.genre.length > 0 && (
                  <span>{series.genre.map((g) => g.name).join(", ")}</span>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => { setShowPlayer(true); }}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary/90 shadow-lg"
                >
                  <Play className="h-4 w-4 fill-white" />
                  {activeEpisode ? `S${activeEpisode.seasonNumber}E${activeEpisode.episodeNumber}` : "Watch"}
                </button>
                {isAuthenticated && (
                  <button onClick={toggleWatchlist}
                    className={cn("inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold",
                      inWatchlist ? "bg-white/20 text-white" : "bg-white/10 text-white hover:bg-white/20"
                    )}
                  >
                    <Bookmark className={cn("h-4 w-4", inWatchlist && "fill-white")} />
                    {inWatchlist ? "Saved" : "Save"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="px-4 pb-16 pt-6 sm:px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-3">

            {/* Left */}
            <div className="space-y-8 lg:col-span-2">

              {/* Description */}
              <section>
                <h2 className="mb-2 text-lg font-bold text-foreground">About</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{series.description}</p>
              </section>

              {/* Player */}
              {showPlayer && videoSrc && (
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-foreground">
                      {activeEpisode ? `S${activeEpisode.seasonNumber}E${activeEpisode.episodeNumber} — ${activeEpisode.title}` : "Trailer"}
                    </h2>
                    <button onClick={() => setShowPlayer(false)} className="text-xs text-muted-foreground hover:text-foreground">Hide</button>
                  </div>
                  <VideoPlayer src={videoSrc} poster={activeEpisode?.thumbnailUrl || series.bannerUrl} title={activeEpisode?.title || series.title} />
                </section>
              )}

              {/* Seasons & Episodes */}
              {seasons.length > 0 ? (
                <section>
                  <h2 className="mb-4 text-lg font-bold text-foreground">Seasons & Episodes</h2>

                  {/* Season tabs */}
                  <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
                    {seasons.map((s, idx) => (
                      <button key={s.id} onClick={() => setActiveSeason(idx)}
                        className={cn("flex-shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                          activeSeason === idx ? "bg-primary text-primary-foreground" : "bg-surface text-muted-foreground ring-1 ring-border hover:text-foreground"
                        )}
                      >
                        {s.title ?? `Season ${s.seasonNumber}`}
                      </button>
                    ))}
                  </div>

                  {/* Episodes list */}
                  {currentSeason ? (
                    <div className="space-y-2">
                      {currentSeason.description && (
                        <p className="mb-4 text-sm text-muted-foreground">{currentSeason.description}</p>
                      )}
                      {currentSeason.episodes.map((ep) => (
                        <button key={ep.id} onClick={() => { setActiveEpisode(ep); setShowPlayer(true); }}
                          className={cn(
                            "flex w-full items-center gap-4 rounded-2xl p-3 text-left ring-1 transition-colors",
                            activeEpisode?.id === ep.id ? "bg-primary/10 ring-primary/40" : "bg-surface ring-border hover:bg-accent/40"
                          )}
                        >
                          {/* Thumbnail */}
                          <div className="relative h-16 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-accent">
                            {ep.thumbnailUrl
                              ? <img src={ep.thumbnailUrl} alt={ep.title} className="h-full w-full object-cover" />
                              : <div className="flex h-full w-full items-center justify-center"><Film className="h-6 w-6 text-muted-foreground/30" /></div>
                            }
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                              <Play className={cn("h-5 w-5 fill-white text-white", activeEpisode?.id === ep.id && "fill-primary text-primary")} />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-bold text-primary">E{ep.episodeNumber}</span>
                              <p className="truncate text-sm font-bold text-foreground">{ep.title}</p>
                            </div>
                            <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{ep.description}</p>
                            {ep.duration > 0 && (
                              <p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                                <Clock className="h-3 w-3" /> {fmtDuration(ep.duration)}
                              </p>
                            )}
                          </div>
                          <span className="flex-shrink-0 text-[10px] text-muted-foreground">
                            {ep.releaseDate ? new Date(ep.releaseDate).getFullYear() : ""}
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No episodes in this season yet.</p>
                  )}
                </section>
              ) : (
                <div className="rounded-2xl bg-surface p-8 text-center ring-1 ring-border">
                  <Tv className="mx-auto h-10 w-10 text-muted-foreground/30" />
                  <p className="mt-3 text-sm text-muted-foreground">Episodes coming soon.</p>
                </div>
              )}

              {/* Cast */}
              {series.cast && series.cast.length > 0 && (
                <section>
                  <h2 className="mb-3 text-lg font-bold text-foreground">Cast</h2>
                  <div className="flex flex-wrap gap-2">
                    {series.cast.map((name) => (
                      <span key={name} className="rounded-xl bg-surface px-3 py-1.5 text-xs font-medium text-foreground ring-1 ring-border">{name}</span>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-4">
              <div className="rounded-2xl bg-surface p-5 ring-1 ring-border">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Details</h3>
                <dl className="space-y-3 text-sm">
                  {[
                    ["Director", series.director],
                    ["Language", series.language?.toUpperCase()],
                    ["Country", series.country],
                    ["Seasons", `${seasons.length}`],
                    ["Episodes", `${seasons.reduce((t, s) => t + (s.episodes?.length ?? 0), 0)}`],
                    ["Status", series.seriesStatus],
                  ].filter(([, v]) => v).map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-2">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="font-semibold text-foreground text-right capitalize">{value?.toLowerCase()}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {series.genre && series.genre.length > 0 && (
                <div className="rounded-2xl bg-surface p-5 ring-1 ring-border">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {series.genre.map((g) => (
                      <span key={g.id} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{g.name}</span>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
