import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageSquare, Users, Share2 } from "lucide-react";

/**
 * Messages page — direct messaging is not yet implemented.
 * The social recommendation system (share/recommend via API) is available.
 * This page shows a placeholder with available social features.
 */
export const Route = createFileRoute("/messages")({
  head: () => ({
    meta: [
      { title: "Social — Streaming Platform" },
      { name: "description", content: "Share and recommend movies with friends." },
    ],
  }),
  component: MessagesPage,
});

function MessagesPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/15">
          <MessageSquare className="h-8 w-8 text-primary" />
        </div>

        <h1 className="mt-6 text-3xl font-black text-foreground">Social Features</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Direct messaging is coming soon. In the meantime, you can share
          movies with friends and recommend content from any watch page.
        </p>

        <div className="mt-8 space-y-3">
          <Link
            to="/"
            className="flex w-full items-center gap-3 rounded-2xl bg-surface px-5 py-4 ring-1 ring-border hover:ring-primary transition-all group"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Share2 className="h-5 w-5 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                Share a Movie
              </p>
              <p className="text-xs text-muted-foreground">Browse content and use the share button</p>
            </div>
          </Link>

          <Link
            to="/profile"
            className="flex w-full items-center gap-3 rounded-2xl bg-surface px-5 py-4 ring-1 ring-border hover:ring-primary transition-all group"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                Your Profile
              </p>
              <p className="text-xs text-muted-foreground">View your activity and watch history</p>
            </div>
          </Link>
        </div>

        <p className="mt-8 text-xs text-muted-foreground">
          Full messaging will be available in a future update.
        </p>
      </div>
    </div>
  );
}
