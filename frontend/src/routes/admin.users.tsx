import { createFileRoute } from "@tanstack/react-router";
import { Search, UserPlus, Shield } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/users")({
  component: AdminUsers,
});

const seedUsers = [
  { name: "BARIHUJE Jean Aimé", email: "jean@reba.app", plan: "Premium", role: "Owner", status: "Active" },
  { name: "Jovi", email: "jovi@reba.app", plan: "Premium", role: "Admin", status: "Active" },
  { name: "Sikov", email: "sikov@reba.app", plan: "Basic", role: "Member", status: "Active" },
  { name: "Savimbi", email: "savimbi@reba.app", plan: "Premium", role: "Member", status: "Suspended" },
  { name: "Mungeli", email: "mungeli@reba.app", plan: "Basic", role: "Member", status: "Active" },
  { name: "B.Man", email: "bman@reba.app", plan: "Free", role: "Member", status: "Active" },
  { name: "Siniya", email: "siniya@reba.app", plan: "Premium", role: "Editor", status: "Active" },
  { name: "Vj Tcr", email: "vjtcr@reba.app", plan: "Basic", role: "Member", status: "Pending" },
];

function AdminUsers() {
  const [q, setQ] = useState("");
  const filtered = seedUsers.filter(
    (u) => u.name.toLowerCase().includes(q.toLowerCase()) || u.email.includes(q.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-foreground">Users</h2>
          <p className="text-sm text-muted-foreground">{filtered.length} accounts</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">
          <UserPlus className="h-4 w-4" />
          Invite User
        </button>
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3 ring-1 ring-border focus-within:ring-primary">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          placeholder="Search by name or email…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-2xl bg-surface ring-1 ring-border">
        <table className="w-full text-sm">
          <thead className="bg-background/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">User</th>
              <th className="px-4 py-3 text-left font-semibold">Plan</th>
              <th className="px-4 py-3 text-left font-semibold">Role</th>
              <th className="px-4 py-3 text-left font-semibold">Status</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((u) => (
              <tr key={u.email} className="hover:bg-background/40">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 text-xs font-bold text-primary-foreground">
                      {u.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{u.name}</p>
                      <p className="text-xs text-muted-foreground">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{u.plan}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1 text-foreground">
                    {(u.role === "Owner" || u.role === "Admin") && <Shield className="h-3 w-3 text-primary" />}
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      u.status === "Active"
                        ? "bg-primary/15 text-primary"
                        : u.status === "Suspended"
                        ? "bg-destructive/15 text-destructive"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="text-xs font-semibold text-primary hover:underline">Manage</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
