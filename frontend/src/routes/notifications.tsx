import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Bell, Check, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/auth-context";
import { notificationApi } from "@/lib/api/client";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — Streaming Platform" },
      { name: "description", content: "Your activity alerts and new release notifications." },
    ],
  }),
  component: NotificationsPage,
});

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

function NotificationsPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [markingAll, setMarkingAll] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/auth", search: { redirect: "/notifications" } });
      return;
    }
    fetchNotifications();
  }, [isAuthenticated]);

  const fetchNotifications = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await notificationApi.getAll(0, 30);
      // Backend returns a plain array (no wrapper object)
      const list = Array.isArray(data) ? data : (data as any)?.notifications ?? [];
      setNotifications(list);
    } catch {
      setError("Could not load notifications.");
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await notificationApi.markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    } catch {
      // silent fail
    }
  };

  const markAllRead = async () => {
    setMarkingAll(true);
    try {
      await notificationApi.markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch {
      // silent fail
    } finally {
      setMarkingAll(false);
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const typeIcon: Record<string, string> = {
    NEW_RELEASE: "🎬",
    WATCHLIST_UPDATE: "📌",
    COMMENT_REPLY: "💬",
    RATING_ALERT: "⭐",
    SYSTEM: "🔔",
  };

  return (
    <div className="min-h-screen bg-background px-4 pb-12 pt-8 sm:px-6 md:px-12">
      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <header className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-foreground">Notifications</h1>
              <p className="text-xs text-muted-foreground">
                {loading ? "Loading…" : `${unreadCount} unread`}
              </p>
            </div>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              disabled={markingAll}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent transition-colors disabled:opacity-50"
            >
              {markingAll ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Check className="h-3.5 w-3.5" />
              )}
              Mark all read
            </button>
          )}
        </header>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-destructive/20 bg-destructive/10 p-4">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-2xl bg-surface ring-1 ring-border" />
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && notifications.length === 0 && !error && (
          <div className="rounded-3xl bg-surface p-16 text-center ring-1 ring-border">
            <Bell className="mx-auto h-14 w-14 text-muted-foreground/30" />
            <h2 className="mt-5 text-lg font-black text-foreground">All caught up</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              You have no notifications right now. New releases and activity will appear here.
            </p>
          </div>
        )}

        {/* Notifications list */}
        {!loading && notifications.length > 0 && (
          <ul className="space-y-2">
            {notifications.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => !n.isRead && markAsRead(n.id)}
                  className={`flex w-full items-start gap-4 rounded-2xl p-4 ring-1 text-left transition-colors ${
                    n.isRead
                      ? "bg-surface ring-border hover:bg-accent/30"
                      : "bg-primary/5 ring-primary/25 hover:bg-primary/10"
                  }`}
                >
                  {/* Type icon + unread dot */}
                  <div className="relative flex-shrink-0 mt-0.5">
                    <span className="text-xl">{typeIcon[n.type] ?? "🔔"}</span>
                    {!n.isRead && (
                      <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-background" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-foreground">{n.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">{n.message}</p>
                  </div>

                  <span className="flex-shrink-0 text-[11px] text-muted-foreground">
                    {timeAgo(n.createdAt)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

      </div>
    </div>
  );
}
