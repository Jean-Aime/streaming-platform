import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, Users, Film, DollarSign, ArrowUpRight } from "lucide-react";
import { movieData } from "@/lib/movie-data";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

const kpis = [
  { label: "Active Users", value: "24,381", delta: "+12.4%", icon: Users },
  { label: "Titles", value: "1,284", delta: "+8 this week", icon: Film },
  { label: "Watch Hours", value: "98,210", delta: "+18.2%", icon: TrendingUp },
  { label: "MRR", value: "$48,920", delta: "+6.1%", icon: DollarSign },
];

function AdminDashboard() {
  const top = movieData.trending.slice(0, 5);
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl bg-surface p-6 ring-1 ring-border">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">{k.label}</span>
              <k.icon className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-3 text-3xl font-black text-foreground">{k.value}</p>
            <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-primary">
              <ArrowUpRight className="h-3 w-3" />
              {k.delta}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl bg-surface p-6 ring-1 ring-border lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Top Performing Titles</h2>
            <span className="text-xs text-muted-foreground">Last 7 days</span>
          </div>
          <ul className="divide-y divide-border">
            {top.map((m, idx) => (
              <li key={idx} className="flex items-center gap-4 py-3">
                <span className="w-6 text-sm font-bold text-muted-foreground">{idx + 1}</span>
                <img src={m.image} alt={m.title} className="h-12 w-9 rounded object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{m.title}</p>
                  <p className="text-xs text-muted-foreground">by {m.subtitle}</p>
                </div>
                <span className="text-sm font-bold text-primary">{(Math.random() * 100000).toFixed(0)} views</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl bg-surface p-6 ring-1 ring-border">
          <h2 className="mb-4 text-lg font-bold text-foreground">Recent Activity</h2>
          <ul className="space-y-3 text-sm">
            {[
              "New movie published: H.X",
              "User Mungeli upgraded to Premium",
              "Webhook synced from Cloudflare",
              "Series 'Erma' EP58 uploaded",
              "Payout processed: $2,840",
            ].map((line, i) => (
              <li key={i} className="flex items-start gap-3 text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
