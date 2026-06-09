import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Share2, ThumbsUp, ChevronLeft, Play } from "lucide-react";
import { useState } from "react";
import { useWatchItem } from "@/lib/api/adapt";
import { ContentRow } from "@/components/ContentRow";
import { VideoPlayer } from "@/components/VideoPlayer";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n/context";
import { getMovieTranslation } from "@/lib/i18n/movie-translations";

const SAMPLE_VIDEO =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export const Route = createFileRoute("/watch/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `Watch ${decodeURIComponent(params.id)} — Reba` },
      { name: "description", content: `Stream ${decodeURIComponent(params.id)} on Reba.` },
    ],
  }),
  component: WatchPage,
});

function WatchPage() {
  const { t, language } = useI18n();
  const { id } = Route.useParams();
  const title = decodeURIComponent(id);
  const { item, related, loading } = useWatchItem(title);
  const [activeEp, setActiveEp] = useState(0);

  if (!item) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">{loading ? "Loading…" : "Title not found."}</p>
      </div>
    );
  }

  const isSeries = item.badge?.variant === "teal" || !!item.badge?.text.match(/^S\d/i);

  // Get translated movie title and description
  const movieTranslation = item.translationId
    ? getMovieTranslation(item.translationId, language)
    : null;
  const displayTitle = movieTranslation?.title || item.title;
  const displaySubtitle = movieTranslation?.subtitle || item.subtitle;
  const displayDescription = movieTranslation?.description || item.title;

  const episodes = Array.from({ length: isSeries ? 8 : 1 }).map((_, i) => ({
    n: i + 1,
    title: isSeries ? `${t("common.episode")} ${i + 1}` : displayTitle,
    duration: ["42 min", "38 min", "45 min", "40 min"][i % 4],
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Player section */}
      <div className="bg-black px-0 pt-0 md:px-6 md:pt-6">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/"
            className="ml-3 mt-3 inline-flex items-center gap-2 rounded-full bg-background/60 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur hover:bg-background/80 md:ml-0 md:mt-0 md:mb-4"
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </Link>
          <VideoPlayer
            src={SAMPLE_VIDEO}
            poster={item.image}
            title={isSeries ? `${item.title} · ${episodes[activeEp].title}` : item.title}
          />
        </div>
      </div>

      {/* Details */}
      <div className="px-6 pb-12 pt-8 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3">
          <section className="lg:col-span-2">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
              {item.badge?.text ?? "Featured"}
            </p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-foreground md:text-5xl">
              {displayTitle}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Directed by {displaySubtitle} · 2026 · 2h 18m · HD · {item.genre}
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {displayDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-bold text-foreground hover:bg-white/15">
                <Plus className="h-4 w-4" /> Watchlist
              </button>
              <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-foreground hover:bg-white/15">
                <ThumbsUp className="h-4 w-4" />
              </button>
              <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-foreground hover:bg-white/15">
                <Share2 className="h-4 w-4" />
              </button>
            </div>

            {isSeries && (
              <div className="mt-10">
                <h2 className="mb-4 text-xl font-bold text-foreground">Episodes</h2>
                <ul className="space-y-2">
                  {episodes.map((ep, idx) => (
                    <li key={ep.n}>
                      <button
                        onClick={() => setActiveEp(idx)}
                        className={cn(
                          "flex w-full items-center gap-4 rounded-xl p-3 text-left ring-1 transition-colors",
                          idx === activeEp
                            ? "bg-primary/10 ring-primary/40"
                            : "bg-surface ring-border hover:bg-accent/40",
                        )}
                      >
                        <div className="relative h-20 w-32 flex-shrink-0 overflow-hidden rounded-lg">
                          <img src={item.image} alt="" className="h-full w-full object-cover" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <Play className="h-6 w-6 fill-white text-white" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-foreground">{ep.title}</p>
                          <p className="text-xs text-muted-foreground">{ep.duration} · HD</p>
                        </div>
                        <span className="text-xs text-muted-foreground">EP {ep.n}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <aside className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">Details</h2>
            {[
              ["Director", item.subtitle],
              ["Genre", item.genre],
              ["Type", isSeries ? "Series" : "Movie"],
              ["Release", "2026"],
              ["Rating", "9.1 / 10"],
              ["Languages", "EN, FR, KIN"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex justify-between border-b border-border pb-2 text-sm capitalize"
              >
                <span className="text-muted-foreground">{k}</span>
                <span className="font-semibold text-foreground">{v}</span>
              </div>
            ))}
          </aside>
        </div>

        <div className="mx-auto mt-12 max-w-7xl">
          <ContentRow title="More Like This" items={related} />
        </div>
      </div>
    </div>
  );
}
