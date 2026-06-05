import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/analytics")({
  component: AdminAnalytics,
});

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const series = [42, 58, 71, 65, 82, 98];
const max = Math.max(...series);

function AdminAnalytics() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-black text-foreground">Analytics</h2>
        <p className="text-sm text-muted-foreground">Watch time and growth across the platform</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl bg-surface p-6 ring-1 ring-border lg:col-span-2">
          <div className="mb-6 flex items-baseline justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Watch Hours</p>
              <p className="mt-1 text-3xl font-black text-foreground">98,210</p>
            </div>
            <span className="text-xs font-semibold text-primary">+18.2% vs last month</span>
          </div>
          <div className="flex h-56 items-end gap-3">
            {series.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-primary/30 to-primary transition-all"
                  style={{ height: `${(v / max) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground">{months[i]}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-surface p-6 ring-1 ring-border">
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-muted-foreground">By Region</h3>
          <ul className="space-y-4">
            {[
              { name: "Rwanda", pct: 42 },
              { name: "Uganda", pct: 18 },
              { name: "Kenya", pct: 14 },
              { name: "DRC", pct: 11 },
              { name: "Tanzania", pct: 9 },
              { name: "Other", pct: 6 },
            ].map((r) => (
              <li key={r.name}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-foreground">{r.name}</span>
                  <span className="text-muted-foreground">{r.pct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-background">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${r.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
