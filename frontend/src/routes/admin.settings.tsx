import { createFileRoute } from "@tanstack/react-router";
import { requireAdminAuth } from "@/lib/auth/admin-guard";
import { useState } from "react";

export const Route = createFileRoute("/admin/settings")({
  beforeLoad: async () => {
    await requireAdminAuth();
  },
  head: () => ({
    meta: [{ title: "Settings — Admin" }],
  }),
  component: AdminSettings,
});

function AdminSettings() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h2 className="text-2xl font-black text-foreground">Settings</h2>
        <p className="text-sm text-muted-foreground">Platform configuration and integrations</p>
      </div>

      <Card title="General">
        <Field label="Platform name" defaultValue="Reba" />
        <Field label="Support email" defaultValue="support@reba.app" />
      </Card>

      <Card title="Cloudflare Integration">
        <Field label="Account ID" defaultValue="fyt-cf-2026-prod" />
        <Field label="Workers route" defaultValue="api.reba.app/*" />
        <div className="flex items-center justify-between rounded-xl bg-background px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-foreground">Edge cache</p>
            <p className="text-xs text-muted-foreground">Cache video manifests on Cloudflare edge</p>
          </div>
          <Toggle defaultChecked />
        </div>
      </Card>

      <Card title="Notifications">
        <div className="space-y-3">
          {["New signups", "Subscription events", "Content reports", "Weekly summary"].map((l) => (
            <div key={l} className="flex items-center justify-between rounded-xl bg-background px-4 py-3">
              <p className="text-sm text-foreground">{l}</p>
              <Toggle defaultChecked={l !== "Content reports"} />
            </div>
          ))}
        </div>
      </Card>

      <div className="flex justify-end gap-3">
        <button className="rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-accent">
          Cancel
        </button>
        <button className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">
          Save changes
        </button>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-surface p-6 ring-1 ring-border">
      <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-muted-foreground">{title}</h3>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">{label}</span>
      <input
        defaultValue={defaultValue}
        className="w-full rounded-xl bg-background px-4 py-2.5 text-sm text-foreground ring-1 ring-border focus:outline-none focus:ring-primary"
      />
    </label>
  );
}

function Toggle({ defaultChecked }: { defaultChecked?: boolean }) {
  return (
    <label className="relative inline-flex cursor-pointer items-center">
      <input type="checkbox" defaultChecked={defaultChecked} className="peer sr-only" />
      <div className="h-6 w-11 rounded-full bg-muted transition-colors peer-checked:bg-primary" />
      <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
    </label>
  );
}
