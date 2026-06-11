import { createFileRoute } from "@tanstack/react-router";
import { Search, Shield, Ban, CheckCircle, RefreshCw, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { adminApi } from "@/lib/api/client";
import { requireAdminAuth } from "@/lib/auth/admin-guard";

export const Route = createFileRoute("/admin/users")({
  beforeLoad: async () => {
    await requireAdminAuth();
  },
  head: () => ({
    meta: [{ title: "Users — Admin" }],
  }),
  component: AdminUsers,
});

interface User {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminApi.getUsers(0, 50);
      const res = data as any;
      setUsers(res.users ?? (Array.isArray(data) ? data : []));
      setTotal(res.total ?? 0);
    } catch {
      setError("Failed to load users. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleBan = async (userId: string, isBanned: boolean) => {
    setActionLoading(userId);
    try {
      if (isBanned) {
        await adminApi.unbanUser(userId);
      } else {
        await adminApi.banUser(userId);
      }
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, isActive: isBanned } : u))
      );
    } catch {
      // silent fail
    } finally {
      setActionLoading(null);
    }
  };

  const filtered = users.filter(
    (u) =>
      u.username.toLowerCase().includes(q.toLowerCase()) ||
      u.email.toLowerCase().includes(q.toLowerCase()) ||
      `${u.firstName ?? ""} ${u.lastName ?? ""}`.toLowerCase().includes(q.toLowerCase())
  );

  const displayName = (u: User) => {
    if (u.firstName || u.lastName) return `${u.firstName ?? ""} ${u.lastName ?? ""}`.trim();
    return u.username;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-foreground">Users</h2>
          <p className="text-sm text-muted-foreground">
            {loading ? "Loading…" : `${total || filtered.length} accounts`}
          </p>
        </div>
        <button
          onClick={fetchUsers}
          className="inline-flex items-center gap-2 rounded-xl bg-surface px-4 py-2 text-sm font-semibold text-foreground ring-1 ring-border hover:bg-accent transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-4">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Search */}
      <div className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3 ring-1 ring-border focus-within:ring-primary">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          placeholder="Search by name, email, or username…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
      </div>

      {/* Loading */}
      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-xl bg-surface ring-1 ring-border" />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-surface ring-1 ring-border">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-background/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">User</th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">Role</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground md:table-cell">Joined</th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-sm text-muted-foreground">
                    {users.length === 0 ? "No users found — connect the backend to see real data." : "No matches for your search."}
                  </td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-background/40 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/50 text-xs font-bold text-primary-foreground">
                          {displayName(u)[0]?.toUpperCase() ?? "?"}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-foreground">{displayName(u)}</p>
                          <p className="truncate text-xs text-muted-foreground">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 sm:table-cell">
                      <span className="inline-flex items-center gap-1 text-foreground">
                        {u.role === "ADMIN" && <Shield className="h-3 w-3 text-primary" />}
                        <span className="capitalize text-sm">{u.role.toLowerCase()}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          u.isActive
                            ? "bg-green-500/15 text-green-500"
                            : "bg-destructive/15 text-destructive"
                        }`}
                      >
                        {u.isActive ? "Active" : "Banned"}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3 text-xs text-muted-foreground md:table-cell">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {u.role !== "ADMIN" && (
                        <button
                          onClick={() => handleBan(u.id, !u.isActive)}
                          disabled={actionLoading === u.id}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            u.isActive
                              ? "bg-destructive/10 text-destructive hover:bg-destructive/20"
                              : "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                          } disabled:opacity-50`}
                        >
                          {actionLoading === u.id ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : u.isActive ? (
                            <Ban className="h-3 w-3" />
                          ) : (
                            <CheckCircle className="h-3 w-3" />
                          )}
                          {u.isActive ? "Ban" : "Unban"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
