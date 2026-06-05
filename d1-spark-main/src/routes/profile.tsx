import { createFileRoute } from "@tanstack/react-router";
import { Settings, Crown, Heart, Clock, Tv } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Reba" },
      { name: "description", content: "Manage your Reba account, subscription, and viewing preferences." },
    ],
  }),
  component: ProfilePage,
});

const stats = [
  { icon: Tv, label: "Watched", value: "127" },
  { icon: Heart, label: "Liked", value: "43" },
  { icon: Clock, label: "Hours", value: "284" },
];

function ProfilePage() {
  return (
    <div className="min-h-screen bg-background px-6 pb-12 pt-10 md:px-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-surface p-8 md:flex-row md:items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 text-3xl font-black text-primary-foreground">
            B
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-black text-foreground">BARIHUJE Jean Aimé</h1>
              <Crown className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">jean@reba.app · Premium member</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent">
            <Settings className="h-4 w-4" />
            Settings
          </button>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-surface p-6">
              <s.icon className="h-5 w-5 text-primary" />
              <p className="mt-4 text-3xl font-black text-foreground">{s.value}</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold text-foreground">Subscription</h2>
          <div className="flex items-center justify-between rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-6 ring-1 ring-primary/30">
            <div>
              <p className="text-xs uppercase tracking-wider text-primary">Premium Plan</p>
              <p className="mt-1 text-2xl font-black text-foreground">$12.99 / month</p>
              <p className="mt-1 text-xs text-muted-foreground">Renews on July 3, 2026</p>
            </div>
            <button className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">
              Manage
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
