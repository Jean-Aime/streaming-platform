import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send } from "lucide-react";

export const Route = createFileRoute("/messages")({
  head: () => ({
    meta: [
      { title: "Messages — Reba" },
      { name: "description", content: "Chat with friends about what to watch next." },
    ],
  }),
  component: MessagesPage,
});

const conversations = [
  { name: "Jovi", last: "Watch House of David tonight?", time: "2m", unread: 2 },
  { name: "Savimbi", last: "The Mummy was insane 🔥", time: "1h", unread: 0 },
  { name: "Mungeli", last: "Sent you Erma episode link", time: "3h", unread: 1 },
  { name: "B.Man", last: "Series gusa wabona?", time: "1d", unread: 0 },
];

function MessagesPage() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-80 border-r border-border bg-surface px-4 py-6">
        <h1 className="mb-6 px-2 text-2xl font-black text-foreground">Messages</h1>
        <div className="space-y-1">
          {conversations.map((c, idx) => (
            <button
              key={c.name}
              onClick={() => setActive(idx)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                idx === active ? "bg-primary/15" : "hover:bg-accent"
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 text-sm font-bold text-primary-foreground">
                {c.name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-semibold text-foreground">{c.name}</p>
                  <span className="text-[10px] text-muted-foreground">{c.time}</span>
                </div>
                <p className="truncate text-xs text-muted-foreground">{c.last}</p>
              </div>
              {c.unread > 0 && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                  {c.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-border px-6 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {conversations[active].name[0]}
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">{conversations[active].name}</p>
            <p className="text-xs text-muted-foreground">Online</p>
          </div>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          <Bubble from="them">Yo, watched The Mummy?</Bubble>
          <Bubble from="me">Just finished. Insane ending.</Bubble>
          <Bubble from="them">{conversations[active].last}</Bubble>
        </div>

        <form className="flex items-center gap-3 border-t border-border p-4">
          <input
            placeholder="Write a message…"
            className="flex-1 rounded-xl bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground hover:bg-primary/90">
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function Bubble({ from, children }: { from: "me" | "them"; children: React.ReactNode }) {
  return (
    <div className={`flex ${from === "me" ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-md rounded-2xl px-4 py-2.5 text-sm ${
          from === "me"
            ? "bg-primary text-primary-foreground"
            : "bg-surface text-foreground"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
