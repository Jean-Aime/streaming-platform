import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { AlertCircle, CheckCircle, Users, Film, Star, TrendingUp, RefreshCw } from "lucide-react";
import { apiClient } from "@/lib/api/client";
import { requireAdminAuth } from "@/lib/auth/admin-guard";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const Route = createFileRoute("/admin/dashboard")({
  beforeLoad: async () => {
    await requireAdminAuth();
  },
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Streaming Platform" },
      { name: "description", content: "Admin dashboard with system status and platform metrics" },
    ],
  }),
  component: AdminDashboard,
});

interface SystemStatus {
  api: boolean;
  database: boolean;
  auth: boolean;
}

interface Stats {
  totalUsers: number;
  totalMovies: number;
  totalReviews: number;
  totalRevenue: number;
  activeSubscriptions: number;
}

function AdminDashboard() {
  const [systemStatus, setSystemStatus] = useState<SystemStatus>({ api: false, database: false, auth: false });
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkSystemStatus();
    fetchStats();
  }, []);

  const checkSystemStatus = async () => {
    setStatusLoading(true);
    const apiOk = await fetch(`${API_BASE}/api/health`).then(() => true).catch(() => false);
    const authOk = await apiClient.get<any>("/auth/me").then(() => true).catch(() => false);
    const dbOk = await apiClient.get<any>("/admin/stats").then(() => true).catch(() => false);
    setSystemStatus({ api: apiOk, database: dbOk, auth: authOk });
    setStatusLoading(false);
  };

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.get<Stats>("/admin/stats");
      setStats(data);
    } catch {
      setError("Could not load stats. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-foreground">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">Platform overview and system status</p>
        </div>
        <button
          onClick={() => { checkSystemStatus(); fetchStats(); }}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* System Status */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-foreground">System Status</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "API Server", key: "api" as const },
            { label: "Database", key: "database" as const },
            { label: "Authentication", key: "auth" as const },
          ].map(({ label, key }) => (
            <div key={key} className="flex items-center justify-between rounded-xl bg-surface p-4 ring-1 ring-border">
              <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className={`mt-1 text-sm font-bold ${systemStatus[key] ? "text-green-500" : "text-destructive"}`}>
                  {statusLoading ? "Checking…" : systemStatus[key] ? "Online" : "Offline"}
                </p>
              </div>
              {statusLoading ? (
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              ) : systemStatus[key] ? (
                <CheckCircle className="h-6 w-6 text-green-500" />
              ) : (
                <AlertCircle className="h-6 w-6 text-destructive" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-foreground">Platform Metrics</h2>
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 animate-pulse rounded-xl bg-surface ring-1 ring-border" />
            ))}
          </div>
        ) : stats ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={Users} label="Total Users" value={stats.totalUsers.toLocaleString()} color="text-blue-500" />
            <StatCard icon={Film} label="Total Movies" value={stats.totalMovies.toLocaleString()} color="text-purple-500" />
            <StatCard icon={Star} label="Total Reviews" value={stats.totalReviews.toLocaleString()} color="text-yellow-500" />
            <StatCard icon={TrendingUp} label="Active Subscriptions" value={stats.activeSubscriptions.toLocaleString()} color="text-green-500" />
          </div>
        ) : (
          <div className="rounded-xl bg-surface p-8 text-center ring-1 ring-border">
            <p className="text-sm text-muted-foreground">No stats available. Connect the backend to see live data.</p>
          </div>
        )}
      </section>

      {/* Quick Links */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-foreground">Quick Actions</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/admin/content-manager", label: "Manage Content", desc: "Add, edit, or remove movies" },
            { href: "/admin/users", label: "Manage Users", desc: "View and moderate user accounts" },
            { href: "/admin/analytics", label: "View Analytics", desc: "Watch time and growth charts" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl bg-surface p-5 ring-1 ring-border hover:ring-primary transition-all group"
            >
              <p className="font-bold text-foreground group-hover:text-primary transition-colors">{link.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{link.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* API Reference */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-foreground">API Reference</h2>
        <div className="rounded-xl bg-surface p-6 ring-1 ring-border">
          <div className="grid gap-2 text-xs font-mono sm:grid-cols-2">
            {[
              ["GET", "/api/admin/stats"],
              ["GET", "/api/admin/users"],
              ["GET", "/api/movies?skip=0&take=20"],
              ["GET", "/api/movies/trending"],
              ["POST", "/api/auth/login"],
              ["GET", "/api/auth/me"],
              ["POST", "/api/auth/refresh"],
              ["GET", "/api/streaming/playback/:movieId"],
            ].map(([method, path]) => (
              <p key={path} className="flex items-center gap-2">
                <span className={`font-bold ${method === "GET" ? "text-blue-400" : "text-green-400"}`}>{method}</span>
                <span className="text-muted-foreground">{path}</span>
              </p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div className="rounded-xl bg-surface p-6 ring-1 ring-border">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-black text-foreground">{value}</p>
        </div>
        <Icon className={`h-7 w-7 ${color}`} />
      </div>
    </div>
  );
}
