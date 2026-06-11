import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Settings, Tv, Heart, Clock, LogOut, Film, Star, BookMarked } from "lucide-react";
import { useAuth } from "@/lib/auth/auth-context";
import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api/client";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Streaming Platform" },
      { name: "description", content: "Manage your account and viewing preferences." },
    ],
  }),
  component: ProfilePage,
});

interface UserStats {
  watchlistCount: number;
  watchHistoryCount: number;
  ratingsCount: number;
  totalWatchTimeMinutes: number;
}

interface WatchHistoryItem {
  id: string;
  title: string;
  posterUrl: string;
  progress: number;
  watchedAt: string;
}

function ProfilePage() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [recentHistory, setRecentHistory] = useState<WatchHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth", search: { redirect: "/profile" } });
      return;
    }
    fetchProfileData();
  }, [isAuthenticated]);

  const fetchProfileData = async () => {
    setLoading(true);
    try {
      const [statsData, historyData] = await Promise.allSettled([
        apiClient.get<UserStats>("/users/statistics"),
        apiClient.get<{ history: WatchHistoryItem[]; total: number }>("/watch-history?skip=0&take=6"),
      ]);

      if (statsData.status === "fulfilled") {
        // Backend returns { user, watchlistCount, watchHistoryCount, ratingsCount, totalWatchTimeMinutes }
        const d = statsData.value as any;
        setStats({
          watchlistCount: d.watchlistCount ?? 0,
          watchHistoryCount: d.watchHistoryCount ?? 0,
          ratingsCount: d.ratingsCount ?? 0,
          totalWatchTimeMinutes: d.totalWatchTimeMinutes ?? 0,
        });
      }
      if (historyData.status === "fulfilled") {
        setRecentHistory((historyData.value as any).history ?? []);
      }
    } catch {
      // stats stay null — handled in UI
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "U";

  const formatHours = (minutes: number) => {
    if (minutes < 60) return `${Math.round(minutes)}m`;
    return `${Math.round(minutes / 60)}h`;
  };

  return (
    <div className="min-h-screen bg-background px-4 pb-12 pt-8 sm:px-6 md:px-12">
      <div className="mx-auto max-w-4xl space-y-8">

        {/* Profile Card */}
        <div className="flex flex-col items-start gap-5 rounded-3xl bg-surface p-6 ring-1 ring-border sm:flex-row sm:items-center sm:p-8">
          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/50 text-2xl font-black text-primary-foreground">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="truncate text-2xl font-black text-foreground sm:text-3xl">
              {user?.name || "Guest"}
            </h1>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">{user?.email}</p>
            <span className="mt-2 inline-block rounded-full bg-primary/15 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-primary">
              {user?.role === "admin" ? "Administrator" : "Free Member"}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 self-start sm:self-auto">
            {user?.role === "admin" && (
              <Link
                to="/admin/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Admin Panel
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-accent transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-2xl bg-surface ring-1 ring-border" />
            ))
          ) : (
            <>
              <StatCard icon={Tv} label="Watched" value={stats?.watchHistoryCount ?? 0} />
              <StatCard icon={BookMarked} label="Watchlist" value={stats?.watchlistCount ?? 0} />
              <StatCard icon={Star} label="Rated" value={stats?.ratingsCount ?? 0} />
              <StatCard
                icon={Clock}
                label="Watch Time"
                value={formatHours(stats?.totalWatchTimeMinutes ?? 0)}
                isString
              />
            </>
          )}
        </div>

        {/* Continue Watching */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground">Continue Watching</h2>
            <Link to="/watchlist" className="text-xs font-semibold text-primary hover:underline">
              See all
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-3 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-28 animate-pulse rounded-xl bg-surface ring-1 ring-border" />
              ))}
            </div>
          ) : recentHistory.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-3">
              {recentHistory.map((item) => (
                <Link
                  key={item.id}
                  to="/watch/$id"
                  params={{ id: item.id }}
                  className="flex items-center gap-3 rounded-xl bg-surface p-3 ring-1 ring-border hover:ring-primary transition-all group"
                >
                  {item.posterUrl ? (
                    <img
                      src={item.posterUrl}
                      alt={item.title}
                      className="h-16 w-12 flex-shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-accent">
                      <Film className="h-5 w-5 text-muted-foreground" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </p>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-background">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${Math.min(item.progress, 100)}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">{Math.round(item.progress)}% watched</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-surface p-8 text-center ring-1 ring-border">
              <Film className="mx-auto h-10 w-10 text-muted-foreground/40" />
              <p className="mt-3 text-sm font-semibold text-foreground">Nothing in your history yet</p>
              <p className="mt-1 text-xs text-muted-foreground">Start watching to track your progress</p>
              <Link
                to="/"
                className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground hover:bg-primary/90"
              >
                Browse Content
              </Link>
            </div>
          )}
        </section>

        {/* Account Actions */}
        <section>
          <h2 className="mb-4 text-xl font-bold text-foreground">Account</h2>
          <div className="rounded-2xl bg-surface ring-1 ring-border overflow-hidden divide-y divide-border">
            {[
              { icon: Settings, label: "Account Settings", desc: "Update your name and email", action: () => {} },
              { icon: Heart, label: "My Watchlist", desc: "Manage saved titles", action: () => navigate({ to: "/watchlist" }) },
              { icon: Clock, label: "Watch History", desc: "See everything you've watched", action: () => {} },
            ].map(({ icon: Icon, label, desc, action }) => (
              <button
                key={label}
                onClick={action}
                className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-accent/50 transition-colors"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  isString = false,
}: {
  icon: React.ElementType;
  label: string;
  value: number | string;
  isString?: boolean;
}) {
  return (
    <div className="rounded-2xl bg-surface p-4 ring-1 ring-border sm:p-6">
      <Icon className="h-5 w-5 text-primary" />
      <p className="mt-3 text-2xl font-black text-foreground sm:text-3xl">{value}</p>
      <p className="mt-0.5 text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}
