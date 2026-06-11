import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Plus, Search, Pencil, Trash2, Eye, EyeOff, RefreshCw,
  Loader2, Film, Tv, CheckCircle2, AlertCircle, TrendingUp, X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { apiClient, seriesApi } from "@/lib/api/client";
import { requireAdminAuth } from "@/lib/auth/admin-guard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/content")({
  beforeLoad: async () => { await requireAdminAuth(); },
  head: () => ({ meta: [{ title: "Content Library — Admin" }] }),
  component: AdminContent,
});

type TabType = "movies" | "series";
type SortType = "date" | "views" | "title";
type StatusFilter = "ALL" | "DRAFT" | "PUBLISHED" | "ARCHIVED" | "COMING_SOON";

interface ContentItem {
  id: string; title: string; posterUrl: string; director: string;
  status: string; views: number; createdAt: string; releaseDate?: string;
  genre?: Array<{ name: string }>; duration?: number;
  _count?: { episodes?: number; seasons?: number };
}

const STATUS_BADGE: Record<string, { bg: string; text: string; label: string }> = {
  PUBLISHED:   { bg: "bg-green-500/15",  text: "text-green-600",  label: "Published" },
  DRAFT:       { bg: "bg-yellow-500/15", text: "text-yellow-600", label: "Draft" },
  ARCHIVED:    { bg: "bg-orange-500/15", text: "text-orange-600", label: "Archived" },
  COMING_SOON: { bg: "bg-blue-500/15",   text: "text-blue-600",   label: "Coming Soon" },
};

function AdminContent() {
  const [tab, setTab]       = useState<TabType>("movies");
  const [movies, setMovies] = useState<ContentItem[]>([]);
  const [series, setSeries] = useState<ContentItem[]>([]);
  const [loading, setLoading]   = useState(true);
  const [q, setQ]               = useState("");
  const [sortBy, setSortBy]     = useState<SortType>("date");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [error, setError]       = useState<string | null>(null);
  const [success, setSuccess]   = useState<string | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    setLoading(true); setError(null);
    try {
      const [mRes, sRes] = await Promise.allSettled([
        apiClient.get<any>("/admin/movies?skip=0&take=200"),
        apiClient.get<any>("/admin/series?skip=0&take=200"),
      ]);
      if (mRes.status === "fulfilled") setMovies(mRes.value?.movies ?? []);
      if (sRes.status === "fulfilled") setSeries(sRes.value?.series ?? []);
    } catch { setError("Failed to load content."); }
    finally { setLoading(false); }
  }

  function flash(msg: string, isErr = false) {
    if (isErr) setError(msg); else setSuccess(msg);
    setTimeout(() => { setError(null); setSuccess(null); }, 3000);
  }

  async function togglePublish(id: string, current: string, type: TabType) {
    setActionId(id);
    try {
      const base = type === "movies" ? `/admin/movies/${id}` : `/admin/series/${id}`;
      if (current === "PUBLISHED") {
        await apiClient.post(`${base}/unpublish`, {});
        const upd = (s: ContentItem) => s.id === id ? { ...s, status: "DRAFT" } : s;
        type === "movies" ? setMovies((p) => p.map(upd)) : setSeries((p) => p.map(upd));
        flash("Unpublished successfully");
      } else {
        await apiClient.post(`${base}/publish`, {});
        const upd = (s: ContentItem) => s.id === id ? { ...s, status: "PUBLISHED" } : s;
        type === "movies" ? setMovies((p) => p.map(upd)) : setSeries((p) => p.map(upd));
        flash("Published successfully");
      }
    } catch { flash("Action failed", true); }
    finally { setActionId(null); }
  }

  async function deleteItem(id: string, type: TabType) {
    if (!window.confirm("Delete this content permanently?")) return;
    setActionId(id);
    try {
      const base = type === "movies" ? `/admin/movies/${id}` : `/admin/series/${id}`;
      await apiClient.delete(base);
      type === "movies" ? setMovies((p) => p.filter((m) => m.id !== id))
                        : setSeries((p) => p.filter((s) => s.id !== id));
      flash("Deleted successfully");
    } catch { flash("Delete failed", true); }
    finally { setActionId(null); }
  }

  const items = (tab === "movies" ? movies : series)
    .filter((i) => {
      const s = q.toLowerCase();
      const matchQ = !q || i.title.toLowerCase().includes(s) || i.director?.toLowerCase().includes(s);
      const matchStatus = statusFilter === "ALL" || i.status === statusFilter;
      return matchQ && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === "views") return b.views - a.views;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const statCards = [
    { label: "Total Movies",  value: movies.length,                                         icon: Film },
    { label: "Total Series",  value: series.length,                                         icon: Tv },
    { label: "Published",     value: [...movies,...series].filter(i=>i.status==="PUBLISHED").length, icon: CheckCircle2 },
    { label: "Total Views",   value: [...movies,...series].reduce((s,i)=>s+i.views,0),      icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground">Content Library</h1>
          <p className="text-sm text-muted-foreground">Manage all movies and series</p>
        </div>
        <div className="flex gap-2">
          <Link to="/admin/content-manager"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" /> Add Movie
          </Link>
          <Link to="/admin/series-manager"
            className="inline-flex items-center gap-2 rounded-xl bg-surface px-4 py-2.5 text-sm font-bold text-foreground ring-1 ring-border hover:bg-accent transition-colors"
          >
            <Plus className="h-4 w-4" /> Add Series
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl bg-surface p-4 ring-1 ring-border">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{label}</p>
              <Icon className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-black text-foreground">{value.toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Alerts */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 p-3">
          <AlertCircle className="h-4 w-4 flex-shrink-0 text-destructive" />
          <p className="text-sm text-destructive flex-1">{error}</p>
          <button onClick={() => setError(null)}><X className="h-4 w-4 text-destructive" /></button>
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 rounded-xl border border-green-500/20 bg-green-500/10 p-3">
          <CheckCircle2 className="h-4 w-4 text-green-500" />
          <p className="text-sm text-green-600">{success}</p>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl bg-surface p-1 ring-1 ring-border w-fit">
        {(["movies","series"] as TabType[]).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={cn("flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors capitalize",
              tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t === "movies" ? <Film className="h-4 w-4" /> : <Tv className="h-4 w-4" />}
            {t} ({(t === "movies" ? movies : series).length})
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-xl bg-surface px-4 py-2.5 ring-1 ring-border focus-within:ring-primary min-w-64">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)}
            placeholder={`Search ${tab}…`}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
          className="rounded-xl bg-surface px-3 py-2.5 text-sm text-foreground ring-1 ring-border hover:bg-accent"
        >
          <option value="ALL">All Status</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
          <option value="ARCHIVED">Archived</option>
          <option value="COMING_SOON">Coming Soon</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortType)}
          className="rounded-xl bg-surface px-3 py-2.5 text-sm text-foreground ring-1 ring-border hover:bg-accent"
        >
          <option value="date">Newest First</option>
          <option value="views">Most Views</option>
          <option value="title">Title A–Z</option>
        </select>
        <button onClick={fetchAll} disabled={loading}
          className="flex items-center gap-2 rounded-xl bg-surface px-3 py-2.5 text-sm text-foreground ring-1 ring-border hover:bg-accent disabled:opacity-50"
        >
          <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-xl bg-surface ring-1 ring-border" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-3xl bg-surface p-16 text-center ring-1 ring-border">
          {tab === "movies" ? <Film className="mx-auto h-12 w-12 text-muted-foreground/30" /> : <Tv className="mx-auto h-12 w-12 text-muted-foreground/30" />}
          <p className="mt-4 font-bold text-foreground">
            {(tab === "movies" ? movies : series).length === 0 ? `No ${tab} yet` : "No matches"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {(tab === "movies" ? movies : series).length === 0
              ? `Add your first ${tab === "movies" ? "movie" : "series"} using the button above`
              : "Try adjusting your search or filters"}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-surface ring-1 ring-border">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-background/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Content</th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground md:table-cell">Genre</th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">Status</th>
                {tab === "series" && (
                  <th className="hidden px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground lg:table-cell">Seasons/Eps</th>
                )}
                <th className="hidden px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground md:table-cell">Views</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {items.map((item) => {
                const badge = STATUS_BADGE[item.status] ?? STATUS_BADGE.DRAFT;
                const isActing = actionId === item.id;
                return (
                  <tr key={item.id} className="hover:bg-background/40 transition-colors">
                    {/* Poster + title */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-8 flex-shrink-0 overflow-hidden rounded bg-accent">
                          {item.posterUrl
                            ? <img src={item.posterUrl} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
                            : <div className="flex h-full w-full items-center justify-center">{tab === "movies" ? <Film className="h-4 w-4 text-muted-foreground" /> : <Tv className="h-4 w-4 text-muted-foreground" />}</div>
                          }
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-foreground">{item.title}</p>
                          <p className="truncate text-xs text-muted-foreground">{item.director}</p>
                        </div>
                      </div>
                    </td>
                    {/* Genre */}
                    <td className="hidden px-4 py-3 text-xs text-muted-foreground md:table-cell">
                      {item.genre?.map((g) => g.name).join(", ") || "—"}
                    </td>
                    {/* Status */}
                    <td className="hidden px-4 py-3 sm:table-cell">
                      <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase", badge.bg, badge.text)}>
                        {badge.label}
                      </span>
                    </td>
                    {/* Seasons/Episodes for series */}
                    {tab === "series" && (
                      <td className="hidden px-4 py-3 text-right text-xs text-muted-foreground lg:table-cell">
                        {item._count?.seasons ?? 0}S / {item._count?.episodes ?? 0}E
                      </td>
                    )}
                    {/* Views */}
                    <td className="hidden px-4 py-3 text-right text-xs text-muted-foreground md:table-cell">
                      {item.views.toLocaleString()}
                    </td>
                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        {/* Publish toggle */}
                        <button onClick={() => togglePublish(item.id, item.status, tab)}
                          disabled={isActing}
                          title={item.status === "PUBLISHED" ? "Unpublish" : "Publish"}
                          className="rounded-lg p-1.5 transition-colors hover:bg-accent disabled:opacity-40"
                        >
                          {isActing ? <Loader2 className="h-4 w-4 animate-spin" />
                            : item.status === "PUBLISHED"
                              ? <EyeOff className="h-4 w-4 text-orange-500" />
                              : <Eye className="h-4 w-4 text-green-500" />}
                        </button>
                        {/* Edit */}
                        {tab === "movies" ? (
                          <Link to="/admin/content-manager" search={{ edit: item.id }}
                            className="rounded-lg p-1.5 text-blue-500 transition-colors hover:bg-accent"
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>
                        ) : (
                          <Link to="/admin/series-manager" search={{ edit: item.id } as any}
                            className="rounded-lg p-1.5 text-blue-500 transition-colors hover:bg-accent"
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>
                        )}
                        {/* Detail */}
                        {tab === "movies" && (
                          <Link to="/admin/movie-detail/$id" params={{ id: item.id }}
                            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                            title="View details"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        )}
                        {/* Delete */}
                        <button onClick={() => deleteItem(item.id, tab)}
                          disabled={isActing}
                          className="rounded-lg p-1.5 text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
