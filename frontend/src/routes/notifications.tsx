import { createFileRoute } from "@tanstack/react-router";
import { Bell, Check } from "lucide-react";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — Reba" },
      { name: "description", content: "New releases, subscription updates, and activity from your circle." },
    ],
  }),
  component: NotificationsPage,
});

const items = [
  { title: "New episode available", body: "Erma · Episode 58 just dropped", time: "5m ago", unread: true },
  { title: "Friend recommendation", body: "Jovi recommended House of David", time: "2h ago", unread: true },
  { title: "Subscription renewed", body: "Premium plan · $12.99", time: "Yesterday", unread: false },
  { title: "New series added", body: "The Price of Confession is now streaming", time: "2d ago", unread: false },
  { title: "Welcome to Reba", body: "Start by saving your first watchlist", time: "1w ago", unread: false },
];

function NotificationsPage() {
  return (
    <div className="min-h-screen bg-background px-6 pb-12 pt-10 md:px-12">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-foreground">Notifications</h1>
              <p className="text-xs text-muted-foreground">
                {items.filter((i) => i.unread).length} unread
              </p>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent">
            <Check className="h-3.5 w-3.5" /> Mark all read
          </button>
        </header>

        <ul className="space-y-2">
          {items.map((n, i) => (
            <li
              key={i}
              className={`flex gap-4 rounded-2xl p-4 ring-1 transition-colors ${
                n.unread ? "bg-primary/5 ring-primary/30" : "bg-surface ring-border"
              }`}
            >
              <span className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${n.unread ? "bg-primary" : "bg-transparent"}`} />
              <div className="flex-1">
                <p className="text-sm font-bold text-foreground">{n.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{n.body}</p>
              </div>
              <span className="text-[11px] text-muted-foreground">{n.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
