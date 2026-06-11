import { createFileRoute, Link } from "@tanstack/react-router";
import { TrendingUp, Users, Film, Eye, ArrowRight, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api/client";
import { requireAdminAuth } from "@/lib/auth/admin-guard";

export const Route = createFileRoute("/admin/")({
  beforeLoad: async () => {
    await requireAdminAuth();
  },
  head: () => ({
    meta: [{ title: "Admin Overview — Streaming Platform" }],
  }),
  component: AdminOverview,
});

interface Stats {
  totalUsers: number;
  totalMovies: number;
  totalViews: number;
  activeUsers24h: number;
}

interface TopMovie {
  id: string;
  title: string;
  posterUrl: string;
  views: number;
}

function AdminOverview() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [topMovies, setTopMovies] = useState<TopMovie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const [statsRes, topRes] = await Promise.allSettled([
        apiClient.get<any>("/admin/dashboard"),
        apiClient.get<any>("/analytics/top-movies?limit=5"),
      ]);
      if (statsRes.status === "fulfilled") setStats(statsRes.value);
      if (topRes.status === "fulfilled") {
        const data = topRes.value;
        setTopMovies(Array.isArray(data) ? data.slice(0, 5) : (data?.movies ?? []).slice(0, 5));
      }
    } catch {
      // silent — empty state handled in UI
    } finally {
      setLoading(false);
    }
  };

  const kpis = stats
    ? [
        { label: "Total Users", value: stats.totalUsers.toLocaleString(), icon: Users, color: "text-blue-500" },
        { label: "Total Movies", value: stats.totalMovies.toLocaleString(), icon: Film, color: "text-purple-500" },
        { label: "Total Views", value: stats.totalViews.toLocaleString(), icon: Eye, color: "text-green-500" },
        { label: "Active (24h)", value: stats.activeUsers24h.toLocaleString(), icon: TrendingUp, color: "text-orange-500" },
      ]
    : null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-foreground">Overview</h1>
          <p className="mt-1 text-sm text-muted-foreground">Your platform at a glance</p>
        </div>
        <button
          onClick={load}
          className="inline-flex items-center gap-2 rounded-xl bg-surface px-4 py-2 text-sm font-semibold text-foreground ring-1 ring-border hover:bg-accent transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>

      {/* KPI Cards */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-surface ring-1 ring-border" />
          ))}
        </div>
      ) : kpis ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-2xl bg-surface p-6 ring-1 ring-border">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">{k.label}</span>
                <k.icon className={`h-4 w-4 ${k.color}`} />
              </div>
              <p className="mt-3 text-3xl font-black text-foreground">{k.value}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-surface p-8 text-center ring-1 ring-border">
          <p className="text-sm text-muted-foreground">No stats available — connect the backend to see live data.</p>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Top Movies */}
        <section className="rounded-2xl bg-surface p-6 ring-1 ring-border lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Top Performing Titles</h2>
            <Link
              to="/admin/analytics"
              className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-12 animate-pulse rounded-xl bg-background" />
              ))}
            </div>
          ) : topMovies.length > 0 ? (
            <ul className="divide-y divide-border">
              {topMovies.map((movie, idx) => (
                <li key={movie.id} className="flex items-center gap-4 py-3">
                  <span className="w-5 text-sm font-bold text-muted-foreground">{idx + 1}</span>
                  <div className="h-12 w-9 flex-shrink-0 overflow-hidden rounded bg-accent">
                    {movie.posterUrl ? (
                      <img src={movie.posterUrl} alt={movie.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Film className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <p className="flex-1 truncate text-sm font-semibold text-foreground">{movie.title}</p>
                  <span className="flex-shrink-0 text-sm font-bold text-primary">
                    {movie.views.toLocaleString()} views
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-8 text-center">
              <p className="text-sm text-muted-foreground">No movies yet. Add content to see performance data.</p>
              <Link
                to="/admin/content-manager"
                className="mt-3 inline-block text-xs font-semibold text-primary hover:underline"
              >
                Add first movie →
              </Link>
            </div>
          )}
        </section>

        {/* Quick Links */}
        <section className="rounded-2xl bg-surface p-6 ring-1 ring-border">
          <h2 className="mb-4 text-lg font-bold text-foreground">Quick Actions</h2>
          <div className="space-y-2">
            {[
              { to: "/admin/content-manager", label: "Add New Movie", desc: "Upload content" },
              { to: "/admin/content", label: "Content Library", desc: "Browse & manage titles" },
              { to: "/admin/users", label: "Manage Users", desc: "View all accounts" },
              { to: "/admin/analytics", label: "Analytics", desc: "View detailed stats" },
              { to: "/admin/settings", label: "Settings", desc: "Platform config" },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-left hover:bg-accent transition-colors group"
              >
                <div>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {link.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{link.desc}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
