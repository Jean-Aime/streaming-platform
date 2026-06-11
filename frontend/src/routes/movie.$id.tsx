import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Play, Plus, Bookmark, Share2, Star, Clock, Globe, Film,
  Calendar, Users, ChevronLeft, Loader2, AlertCircle, ThumbsUp,
} from "lucide-react";
import { movieApi, watchlistApi, ratingApi } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { VideoPlayer } from "@/components/VideoPlayer";
import { ContentRow } from "@/components/ContentRow";
import { movieData } from "@/lib/movie-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/movie/$id")({
  head: () => ({ meta: [{ title: "Movie — Streaming Platform" }] }),
  component: MovieDetailPage,
});

interface Movie {
  id: string; title: string; originalTitle?: string; description: string;
  posterUrl: string; bannerUrl: string; trailerUrl?: string;
  hlsUrl?: string; bunnyStreamUrl?: string; director: string;
  cast: string[]; duration: number; releaseDate: string; releaseYear?: number;
  rating: number; averageRating?: number; totalRatings?: number; views: number;
  language: string; country?: string; ageRating?: string;
  genre?: Array<{ id: string; name: string }>;
  comments?: Array<{ id: string; content: string; user: { username: string; avatar?: string } }>;
}

function fmtDuration(mins: number) {
  if (!mins) return "—";
  const h = Math.floor(mins / 60); const m = mins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}
function fmtDate(d: string) { return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }); }

function MovieDetailPage() {
  const { id } = Route.useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [showPlayer, setShowPlayer] = useState(false);
  const [ratingLoading, setRatingLoading] = useState(false);

  // Check if it's a cuid/uuid (real ID) vs title slug
  const isRealId = /^[a-z0-9]{20,}$/i.test(id);

  useEffect(() => { loadContent(); }, [id]);

  async function loadContent() {
    setLoading(true); setError(null);
    try {
      if (!isRealId) {
        // Legacy title-based route — redirect to watch page
        navigate({ to: "/watch/$id", params: { id } });
        return;
      }
      const data = await movieApi.getById(id) as Movie;
      setMovie(data);

      if (isAuthenticated) {
        const [wl, ur] = await Promise.allSettled([
          watchlistApi.check(id),
          ratingApi.getUserRating(id),
        ]);
        if (wl.status === "fulfilled") setInWatchlist((wl.value as any)?.inWatchlist ?? false);
        if (ur.status === "fulfilled") setUserRating((ur.value as any)?.rating ?? 0);
      }
    } catch { setError("This movie could not be loaded."); }
    finally { setLoading(false); }
  }

  async function toggleWatchlist() {
    if (!isAuthenticated) { navigate({ to: "/auth", search: { redirect: `/movie/${id}` } }); return; }
    try {
      if (inWatchlist) { await watchlistApi.remove(id); setInWatchlist(false); }
      else { await watchlistApi.add(id); setInWatchlist(true); }
    } catch {}
  }

  async function submitRating(r: number) {
    if (!isAuthenticated) { navigate({ to: "/auth", search: { redirect: `/movie/${id}` } }); return; }
    setRatingLoading(true);
    try {
      await ratingApi.rate(id, r); setUserRating(r);
    } catch {} finally { setRatingLoading(false); }
  }

  if (loading) return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );

  if (error || !movie) return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <AlertCircle className="h-12 w-12 text-destructive" />
      <p className="font-bold text-foreground">{error ?? "Movie not found"}</p>
      <Link to="/" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">Go Home</Link>
    </div>
  );

  const videoSrc = movie.hlsUrl || movie.bunnyStreamUrl || "";
  const displayRating = movie.averageRating ?? movie.rating;

  return (
    <div className="min-h-screen bg-background">

      {/* Hero Banner */}
      <div className="relative h-64 w-full overflow-hidden sm:h-80 md:h-96 lg:h-[500px]">
        {movie.bannerUrl
          ? <img src={movie.bannerUrl} alt={movie.title} className="h-full w-full object-cover" />
          : <div className="h-full w-full bg-surface" />
        }
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        {/* Back */}
        <Link to="/" className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur hover:bg-black/70 sm:left-6 sm:top-6">
          <ChevronLeft className="h-4 w-4" /> Back
        </Link>

        {/* Hero content */}
        <div className="absolute bottom-6 left-4 right-4 sm:left-8">
          <div className="flex items-end gap-4">
            {/* Poster */}
            <div className="hidden h-36 w-24 flex-shrink-0 overflow-hidden rounded-xl ring-2 ring-white/20 shadow-2xl sm:block">
              {movie.posterUrl
                ? <img src={movie.posterUrl} alt={movie.title} className="h-full w-full object-cover" />
                : <div className="flex h-full w-full items-center justify-center bg-surface"><Film className="h-8 w-8 text-muted-foreground" /></div>
              }
            </div>
            <div>
              {movie.ageRating && (
                <span className="mb-2 inline-block rounded border border-white/40 px-2 py-0.5 text-[10px] font-bold text-white/80">{movie.ageRating}</span>
              )}
              <h1 className="text-3xl font-black text-white drop-shadow md:text-5xl">{movie.title}</h1>
              {movie.originalTitle && movie.originalTitle !== movie.title && (
                <p className="mt-1 text-sm text-white/60">{movie.originalTitle}</p>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-white/70">
                {displayRating > 0 && (
                  <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                    <Star className="h-4 w-4 fill-current" /> {displayRating.toFixed(1)}
                    {movie.totalRatings ? <span className="text-white/50 font-normal">({movie.totalRatings})</span> : null}
                  </span>
                )}
                <span>{movie.releaseYear ?? new Date(movie.releaseDate).getFullYear()}</span>
                <span>·</span>
                <span>{fmtDuration(movie.duration)}</span>
                {movie.genre && movie.genre.length > 0 && (
                  <><span>·</span><span>{movie.genre.map((g) => g.name).join(", ")}</span></>
                )}
              </div>
              {/* Action buttons */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => setShowPlayer(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary/90 shadow-lg"
                >
                  <Play className="h-4 w-4 fill-white" /> Watch Now
                </button>
                <button onClick={toggleWatchlist}
                  className={cn("inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors",
                    inWatchlist ? "bg-white/20 text-white hover:bg-white/30" : "bg-white/10 text-white hover:bg-white/20"
                  )}
                >
                  <Bookmark className={cn("h-4 w-4", inWatchlist && "fill-white")} />
                  {inWatchlist ? "Saved" : "Save"}
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href).catch(() => {})}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="px-4 pb-16 pt-6 sm:px-6 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-3">

            {/* Left: description, player, cast, reviews */}
            <div className="space-y-8 lg:col-span-2">

              {/* Description */}
              <section>
                <h2 className="mb-3 text-lg font-bold text-foreground">Synopsis</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{movie.description}</p>
              </section>

              {/* Video Player */}
              {(videoSrc || movie.trailerUrl) && (
                <section>
                  <h2 className="mb-3 text-lg font-bold text-foreground">
                    {showPlayer ? "Now Playing" : "Watch"}
                  </h2>
                  {showPlayer ? (
                    <VideoPlayer src={videoSrc || movie.trailerUrl || ""} poster={movie.bannerUrl || movie.posterUrl} title={movie.title} />
                  ) : (
                    <button onClick={() => setShowPlayer(true)}
                      className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-black sm:h-64"
                      style={{ backgroundImage: movie.bannerUrl ? `url(${movie.bannerUrl})` : undefined, backgroundSize: "cover", backgroundPosition: "center" }}
                    >
                      <div className="absolute inset-0 bg-black/50" />
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary/90 shadow-2xl">
                        <Play className="h-8 w-8 fill-white text-white" />
                      </span>
                    </button>
                  )}
                </section>
              )}

              {/* Cast */}
              {movie.cast && movie.cast.length > 0 && (
                <section>
                  <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-foreground">
                    <Users className="h-5 w-5 text-primary" /> Cast
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {movie.cast.map((name) => (
                      <span key={name} className="rounded-xl bg-surface px-3 py-1.5 text-xs font-medium text-foreground ring-1 ring-border">
                        {name}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* User Rating */}
              {isAuthenticated && (
                <section>
                  <h2 className="mb-3 text-lg font-bold text-foreground">Your Rating</h2>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 10 }).map((_, i) => {
                      const val = i + 1;
                      return (
                        <button key={val} disabled={ratingLoading}
                          onMouseEnter={() => setHoveredStar(val)}
                          onMouseLeave={() => setHoveredStar(0)}
                          onClick={() => submitRating(val)}
                          className="transition-transform hover:scale-125"
                        >
                          <Star className={cn("h-6 w-6", (hoveredStar || userRating) >= val ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30")} />
                        </button>
                      );
                    })}
                    {userRating > 0 && <span className="ml-2 text-sm font-bold text-foreground">{userRating}/10</span>}
                  </div>
                </section>
              )}

              {/* Comments */}
              {movie.comments && movie.comments.length > 0 && (
                <section>
                  <h2 className="mb-3 text-lg font-bold text-foreground">Comments</h2>
                  <div className="space-y-3">
                    {movie.comments.slice(0, 6).map((c) => (
                      <div key={c.id} className="rounded-2xl bg-surface p-4 ring-1 ring-border">
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                            {c.user.username[0]?.toUpperCase()}
                          </div>
                          <p className="text-xs font-semibold text-foreground">@{c.user.username}</p>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">{c.content}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right: metadata */}
            <aside className="space-y-6">
              <div className="rounded-2xl bg-surface p-5 ring-1 ring-border">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Details</h3>
                <dl className="space-y-3 text-sm">
                  {[
                    [<Clock className="h-3.5 w-3.5" />, "Duration", fmtDuration(movie.duration)],
                    [<Calendar className="h-3.5 w-3.5" />, "Release", fmtDate(movie.releaseDate)],
                    [<Globe className="h-3.5 w-3.5" />, "Language", movie.language?.toUpperCase()],
                    [<Film className="h-3.5 w-3.5" />, "Director", movie.director],
                    ...(movie.country ? [[<Globe className="h-3.5 w-3.5" />, "Country", movie.country]] : []),
                  ].map(([icon, label, value]: any) => (
                    <div key={label} className="flex items-start justify-between gap-2">
                      <dt className="flex items-center gap-1.5 text-muted-foreground flex-shrink-0">{icon} {label}</dt>
                      <dd className="font-semibold text-foreground text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {movie.genre && movie.genre.length > 0 && (
                <div className="rounded-2xl bg-surface p-5 ring-1 ring-border">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {movie.genre.map((g) => (
                      <Link key={g.id} to="/movies" search={{ genre: g.name.toLowerCase() as any }}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary hover:bg-primary/20"
                      >
                        {g.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          {/* More like this */}
          <div className="mt-12">
            <ContentRow title="More Like This" items={movieData.popular.slice(0, 8)} />
          </div>
        </div>
      </div>
    </div>
  );
}
