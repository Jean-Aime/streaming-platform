import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { movieData } from "@/lib/movie-data";

export const Route = createFileRoute("/admin/content")({
  component: AdminContent,
});

function AdminContent() {
  const [q, setQ] = useState("");
  const all = useMemo(
    () => [...movieData.trending, ...movieData.newReleases, ...movieData.popular].map((m, idx) => ({
      ...m,
      id: idx + 1,
      type: m.badge?.text.toLowerCase().includes("s") ? "Series" : "Movie",
      status: idx % 4 === 0 ? "Draft" : "Published",
      views: Math.floor(Math.random() * 90000),
    })),
    []
  );
  const filtered = all.filter((m) => m.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-foreground">Content Library</h2>
          <p className="text-sm text-muted-foreground">{filtered.length} titles total</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Add Title
        </button>
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3 ring-1 ring-border focus-within:ring-primary">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          placeholder="Search titles…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-2xl bg-surface ring-1 ring-border">
        <table className="w-full text-sm">
          <thead className="bg-background/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Title</th>
              <th className="px-4 py-3 text-left font-semibold">Type</th>
              <th className="px-4 py-3 text-left font-semibold">Status</th>
              <th className="px-4 py-3 text-right font-semibold">Views</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.slice(0, 12).map((m) => (
              <tr key={m.id} className="hover:bg-background/40">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={m.image} alt={m.title} className="h-10 w-7 rounded object-cover" />
                    <div>
                      <p className="font-semibold text-foreground">{m.title}</p>
                      <p className="text-xs text-muted-foreground">{m.subtitle}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{m.type}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      m.status === "Published"
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {m.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-mono text-foreground">{m.views.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/20 hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
