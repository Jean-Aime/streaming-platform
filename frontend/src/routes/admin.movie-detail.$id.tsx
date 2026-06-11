import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowLeft, Edit2, Trash2, Eye, EyeOff, Play, Film,
  Calendar, Clock, Globe, Star, Users, BarChart3,
  BookMarked, MessageSquare, Loader2, AlertCircle, CheckCircle2,
} from "lucide-react";
import { apiClient } from "@/lib/api/client";
import { requireAdminAuth } from "@/lib/auth/admin-guard";
import { VideoPlayer } from "@/components/VideoPlayer";

export const Route = createFileRoute("/admin/movie-detail/$id")({
  beforeLoad: async () => { await requireAdminAuth(); },
  head: () => ({ meta: [{ title: "Movie Details — Admin" }] }),
  component: AdminMovieDetail,
});

// ─── Types ────────────────────────────────────────────────────────────────
interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  bannerUrl: string;
  trailerUrl?: string;
  hlsUrl?: string;
  bunnyStreamUrl?: string;
  director: string;
  cast: string[];
  duration: number;
  releaseDate: string;
  rating: number;
  views: number;
  language: string;
  subtitles: string[];
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED" | "COMING_SOON";
  createdAt: string;
  updatedAt: string;
  genre?: Array<{ id: string; name: string }>;
  averageRating?: number;
  totalRatings?: number;
  comments?: Array<{ id: string; content: string; user: { username: string } }>;
}

// ─── Helpers ──────────────────────────────────────────────────────────────
function fmtDuration(mins: number) {
  if (!mins) return "—";
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}
function fmtDate(d: string) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
function statusColor(s: string) {
  return {
    PUBLISHED:   "bg-green-500/15 text-green-500",
    DRAFT:       "bg-muted text-muted-foreground",
    ARCHIVED:    "bg-orange-500/15 text-orange-500",
    COMING_SOON: "bg-blue-500/15 text-blue-500",
  }[s] ?? "bg-muted text-muted-foreground";
}

// ─── Component ────────────────────────────────────────────────────────────
function AdminMovieDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();

  const [movie, setMovie]           = useState<Movie | null>(null);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState<string | null>(null);
  const [actionMsg, setActionMsg]   = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [toggling, setToggling]     = useState(false);
  const [deleting, setDeleting]     = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => { loadMovie(); }, [id]);

  async function loadMovie() {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get<Movie>(`/movies/${id}`);
      setMovie(data);
    } catch {
      setError("Movie not found or could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  async function togglePublish() {
    if (!movie) return;
    setToggling(true);
    setActionMsg(null);
    try {
      const endpoint = movie.status === "PUBLISHED"
        ? `/admin/movies/${id}/unpublish`
        : `/admin/movies/${id}/publish`;
      await apiClient.post(endpoint, {});
      const newStatus = movie.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
      setMovie({ ...movie, status: newStatus });
      setActionMsg({
        type: "success",
        text: newStatus === "PUBLISHED" ? "Movie published — visible to viewers." : "Movie unpublished — now Draft.",
      });
    } catch (e: any) {
      setActionMsg({ type: "error", text: e?.message ?? "Action failed." });
    } finally {
      setToggling(false);
    }
  }

  async function deleteMovie() {
    if (!window.confirm(`Delete "${movie?.title}"? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      await apiClient.delete(`/admin/movies/${id}`);
      navigate({ to: "/admin/content" });
    } catch (e: any) {
      setActionMsg({ type: "error", text: e?.message ?? "Delete failed." });
      setDeleting(false);
    }
  }

  // ── Loading ──
  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // ── Error ──
  if (error || !movie) {
    return (
      <div className="flex flex-col items-center gap-4 py-32 text-center">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <p className="font-bold text-foreground">{error ?? "Movie not found"}</p>
        <Link to="/admin/content"
          className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
        >
          Back to Content Library
        </Link>
      </div>
    );
  }

  const videoSrc = movie.hlsUrl || movie.bunnyStreamUrl || movie.trailerUrl || "";

  return (
    <div className="space-y-6 pb-12">

      {/* ── Top bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to="/admin/content"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-muted-foreground ring-1 ring-border hover:bg-accent hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <p className="text-xs text-muted-foreground">Admin / Content</p>
            <h1 className="text-xl font-black text-foreground leading-tight">{movie.title}</h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* View on site */}
          <Link
            to="/watch/$id"
            params={{ id: movie.id }}
            className="inline-flex items-center gap-2 rounded-xl bg-surface px-3 py-2 text-xs font-semibold text-foreground ring-1 ring-border hover:ring-primary transition-all"
            target="_blank"
          >
            <Eye className="h-3.5 w-3.5" /> View on site
          </Link>

          {/* Edit */}
          <Link
            to="/admin/content-manager"
            search={{ edit: movie.id }}
            className="inline-flex items-center gap-2 rounded-xl bg-surface px-3 py-2 text-xs font-semibold text-foreground ring-1 ring-border hover:ring-primary transition-all"
          >
            <Edit2 className="h-3.5 w-3.5" /> Edit
          </Link>

          {/* Publish/Unpublish */}
          <button
            onClick={togglePublish}
            disabled={toggling}
            className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition-all disabled:opacity-50 ${
              movie.status === "PUBLISHED"
                ? "bg-orange-500/15 text-orange-500 hover:bg-orange-500/25"
                : "bg-green-500/15 text-green-500 hover:bg-green-500/25"
            }`}
          >
            {toggling ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
              : movie.status === "PUBLISHED" ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {movie.status === "PUBLISHED" ? "Unpublish" : "Publish"}
          </button>

          {/* Delete */}
          <button
            onClick={deleteMovie}
            disabled={deleting}
            className="inline-flex items-center gap-2 rounded-xl bg-destructive/10 px-3 py-2 text-xs font-bold text-destructive hover:bg-destructive/20 transition-all disabled:opacity-50"
          >
            {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
            Delete
          </button>
        </div>
      </div>

      {/* ── Action feedback ── */}
      {actionMsg && (
        <div className={`flex items-center gap-2 rounded-xl border p-3 ${
          actionMsg.type === "success"
            ? "border-green-500/20 bg-green-500/10 text-green-600 dark:text-green-400"
            : "border-destructive/20 bg-destructive/10 text-destructive"
        }`}>
          {actionMsg.type === "success"
            ? <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            : <AlertCircle className="h-4 w-4 flex-shrink-0" />}
          <p className="text-sm font-medium">{actionMsg.text}</p>
        </div>
      )}

      {/* ── Hero section ── */}
      <div className="relative overflow-hidden rounded-3xl bg-black">
        {/* Banner */}
        {movie.bannerUrl && (
          <img
            src={movie.bannerUrl}
            alt={movie.title}
            className="h-64 w-full object-cover opacity-60 sm:h-80"
          />
        )}

        {/* Overlay info */}
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6">
          <div className="flex items-end gap-5">
            {/* Poster */}
            <div className="hidden h-40 w-28 flex-shrink-0 overflow-hidden rounded-xl ring-2 ring-white/20 sm:block">
              {movie.posterUrl ? (
                <img src={movie.posterUrl} alt={movie.title} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-surface">
                  <Film className="h-8 w-8 text-muted-foreground" />
                </div>
              )}
            </div>

            <div>
              <span className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusColor(movie.status)}`}>
                {movie.status}
              </span>
              <h2 className="text-3xl font-black text-white">{movie.title}</h2>
              <p className="mt-1 text-sm text-white/60">{movie.director}</p>
              {movie.genre && movie.genre.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {movie.genre.map((g) => (
                    <span key={g.id} className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white">
                      {g.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { icon: Eye,       label: "Views",        value: movie.views.toLocaleString() },
          { icon: Star,      label: "Rating",       value: movie.averageRating ? `${movie.averageRating.toFixed(1)} / 10` : `${movie.rating.toFixed(1)} / 10` },
          { icon: Users,     label: "Reviews",      value: String(movie.totalRatings ?? 0) },
          { icon: BarChart3, label: "Status",       value: movie.status },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-2xl bg-surface p-4 ring-1 ring-border">
            <div className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-primary" />
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
            <p className="mt-2 text-xl font-black text-foreground">{value}</p>
          </div>
        ))}
      </div>

      {/* ── Main content ── */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* Left — details */}
        <div className="space-y-6 lg:col-span-2">

          {/* Description */}
          <section className="rounded-2xl bg-surface p-6 ring-1 ring-border">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-muted-foreground">Synopsis</h3>
            <p className="text-sm leading-relaxed text-foreground">{movie.description}</p>
          </section>

          {/* Video Player */}
          {videoSrc && (
            <section className="rounded-2xl bg-surface p-6 ring-1 ring-border">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Preview</h3>
                <button
                  onClick={() => setShowPlayer((s) => !s)}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  {showPlayer ? "Hide player" : "Show player"}
                </button>
              </div>
              {showPlayer ? (
                <VideoPlayer src={videoSrc} poster={movie.bannerUrl || movie.posterUrl} title={movie.title} />
              ) : (
                <button
                  onClick={() => setShowPlayer(true)}
                  className="flex w-full items-center justify-center gap-3 rounded-2xl bg-black/60 py-12 text-white hover:bg-black/70 transition-colors"
                  style={{ backgroundImage: movie.bannerUrl ? `url(${movie.bannerUrl})` : undefined, backgroundSize: "cover", backgroundPosition: "center" }}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/90 shadow-2xl">
                    <Play className="h-7 w-7 fill-white text-white" />
                  </span>
                </button>
              )}
            </section>
          )}

          {/* Cast */}
          {movie.cast && movie.cast.length > 0 && (
            <section className="rounded-2xl bg-surface p-6 ring-1 ring-border">
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-muted-foreground">Cast</h3>
              <div className="flex flex-wrap gap-2">
                {movie.cast.map((name) => (
                  <span key={name} className="rounded-lg bg-background px-3 py-1.5 text-xs font-medium text-foreground ring-1 ring-border">
                    {name}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Comments preview */}
          {movie.comments && movie.comments.length > 0 && (
            <section className="rounded-2xl bg-surface p-6 ring-1 ring-border">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">
                <MessageSquare className="h-4 w-4" /> Recent Comments
              </h3>
              <ul className="space-y-3">
                {movie.comments.slice(0, 5).map((c) => (
                  <li key={c.id} className="rounded-xl bg-background p-3 ring-1 ring-border">
                    <p className="text-xs font-semibold text-primary">@{c.user.username}</p>
                    <p className="mt-1 text-sm text-foreground">{c.content}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Right — metadata sidebar */}
        <aside className="space-y-4">

          {/* Details */}
          <section className="rounded-2xl bg-surface p-5 ring-1 ring-border">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Details</h3>
            <dl className="space-y-3 text-sm">
              {[
                { icon: Clock,    label: "Duration",     value: fmtDuration(movie.duration) },
                { icon: Calendar, label: "Release",      value: fmtDate(movie.releaseDate) },
                { icon: Globe,    label: "Language",     value: movie.language?.toUpperCase() ?? "—" },
                { icon: Film,     label: "Director",     value: movie.director },
                { icon: BookMarked, label: "Watchlisted", value: "—" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Icon className="h-3.5 w-3.5" /> {label}
                  </dt>
                  <dd className="font-semibold text-foreground text-right max-w-[55%] break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Media URLs */}
          <section className="rounded-2xl bg-surface p-5 ring-1 ring-border">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Media Files</h3>
            <div className="space-y-3">
              {[
                { label: "Poster",  url: movie.posterUrl },
                { label: "Banner",  url: movie.bannerUrl },
                { label: "Trailer", url: movie.trailerUrl },
                { label: "Video",   url: movie.hlsUrl || movie.bunnyStreamUrl },
              ].filter((m) => m.url).map(({ label, url }) => (
                <div key={label}>
                  <p className="mb-1 text-[10px] font-semibold uppercase text-muted-foreground">{label}</p>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block truncate rounded-lg bg-background px-3 py-2 text-xs text-primary ring-1 ring-border hover:ring-primary transition-all"
                  >
                    {url}
                  </a>
                </div>
              ))}
              {!movie.posterUrl && !movie.bannerUrl && !movie.hlsUrl && (
                <p className="text-xs text-muted-foreground">No media files attached.</p>
              )}
            </div>
          </section>

          {/* Timestamps */}
          <section className="rounded-2xl bg-surface p-5 ring-1 ring-border">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">Timestamps</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created</span>
                <span className="font-semibold text-foreground">{fmtDate(movie.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last updated</span>
                <span className="font-semibold text-foreground">{fmtDate(movie.updatedAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Movie ID</span>
                <span className="font-mono text-[10px] text-muted-foreground">{movie.id.slice(0, 12)}…</span>
              </div>
            </div>
          </section>

          {/* Quick actions */}
          <section className="rounded-2xl bg-surface p-5 ring-1 ring-border">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">Quick Actions</h3>
            <div className="space-y-2">
              <Link
                to="/admin/content-manager"
                search={{ edit: movie.id }}
                className="flex w-full items-center gap-2 rounded-xl bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/20 transition-colors"
              >
                <Edit2 className="h-4 w-4" /> Edit Movie Details
              </Link>
              <button
                onClick={togglePublish}
                disabled={toggling}
                className={`flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-50 ${
                  movie.status === "PUBLISHED"
                    ? "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20"
                    : "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                }`}
              >
                {toggling ? <Loader2 className="h-4 w-4 animate-spin" />
                  : movie.status === "PUBLISHED" ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {movie.status === "PUBLISHED" ? "Unpublish Movie" : "Publish Movie"}
              </button>
              <button
                onClick={deleteMovie}
                disabled={deleting}
                className="flex w-full items-center gap-2 rounded-xl bg-destructive/10 px-4 py-2.5 text-sm font-semibold text-destructive hover:bg-destructive/20 transition-colors disabled:opacity-50"
              >
                {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                Delete Movie
              </button>
            </div>
          </section>

        </aside>
      </div>
    </div>
  );
}
