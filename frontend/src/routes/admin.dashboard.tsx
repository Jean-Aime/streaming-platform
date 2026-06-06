import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { AlertCircle, CheckCircle, Database, Server, Activity, Users, Film, DollarSign } from "lucide-react";
import { apiClient } from "@/lib/api/client";
import { requireAdminAuth } from "@/lib/auth/admin-guard";

export const Route = createFileRoute("/admin/dashboard")({
  beforeLoad: async () => {
    await requireAdminAuth();
  },
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Reba" },
      { name: "description", content: "Admin dashboard with system status and metrics" },
    ],
  }),
  component: AdminDashboard,
});

interface SystemStatus {
  database: boolean;
  api: boolean;
  auth: boolean;
  message?: string;
}

interface Stats {
  totalUsers: number;
  totalMovies: number;
  totalReviews: number;
  totalRevenue: number;
  activeSubscriptions: number;
}

function AdminDashboard() {
  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    database: false,
    api: false,
    auth: false,
  });
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalMovies: 0,
    totalReviews: 0,
    totalRevenue: 0,
    activeSubscriptions: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkSystemStatus();
    fetchStats();
  }, []);

  const checkSystemStatus = async () => {
    try {
      setError(null);
      
      const apiHealthCheck = await fetch("http://localhost:3000/api/health", {
        method: "GET",
      }).then(() => true).catch(() => false);

      const authCheck = await apiClient.get("/auth/me").then(() => true).catch(() => false);

      const databaseCheck = await fetch("http://localhost:3000/api/admin/health", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("auth") ? JSON.parse(localStorage.getItem("auth") || "{}").token : ""}`,
        },
      }).then(() => true).catch(() => false);

      setSystemStatus({
        database: databaseCheck,
        api: apiHealthCheck,
        auth: authCheck,
      });
    } catch (err) {
      setError("Failed to check system status");
      console.error(err);
    }
  };

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/admin/stats");
      setStats(response as Stats);
    } catch (err) {
      console.error("Failed to fetch stats:", err);
      setStats({
        totalUsers: 0,
        totalMovies: 0,
        totalReviews: 0,
        totalRevenue: 0,
        activeSubscriptions: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  const StatusBadge = ({ status, label }: { status: boolean; label: string }) => (
    <div className="flex items-center gap-3 rounded-lg bg-surface p-4">
      <div className="flex-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-lg font-semibold text-foreground">
          {status ? "Connected" : "Disconnected"}
        </p>
      </div>
      {status ? (
        <CheckCircle className="h-8 w-8 text-green-500" />
      ) : (
        <AlertCircle className="h-8 w-8 text-red-500" />
      )}
    </div>
  );

  const StatCard = ({ icon: Icon, label, value }: { icon: any; label: string; value: number | string }) => (
    <div className="rounded-lg bg-surface p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{value}</p>
        </div>
        <Icon className="h-8 w-8 text-primary" />
      </div>
    </div>
  );

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-foreground">Admin Dashboard</h1>
        <p className="mt-2 text-muted-foreground">System status and platform metrics</p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-4">
          <p className="text-sm text-red-500">{error}</p>
        </div>
      )}

      {/* System Status */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-foreground">System Status</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <StatusBadge status={systemStatus.api} label="API Server" />
          <StatusBadge status={systemStatus.database} label="Database" />
          <StatusBadge status={systemStatus.auth} label="Authentication" />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3">
        <button
          onClick={checkSystemStatus}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Refresh Status
        </button>
        <button
          onClick={fetchStats}
          className="rounded-lg bg-surface px-4 py-2 text-sm font-semibold text-foreground hover:bg-accent transition-colors"
        >
          Refresh Stats
        </button>
      </div>

      {/* Statistics */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-foreground">Platform Metrics</h2>
        {loading ? (
          <div className="rounded-lg bg-surface p-8 text-center">
            <p className="text-muted-foreground">Loading statistics...</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <StatCard icon={Users} label="Total Users" value={stats.totalUsers} />
            <StatCard icon={Film} label="Total Movies" value={stats.totalMovies} />
            <StatCard icon={Activity} label="Total Reviews" value={stats.totalReviews} />
            <StatCard icon={DollarSign} label="Total Revenue" value={`$${stats.totalRevenue.toFixed(2)}`} />
            <StatCard icon={Users} label="Active Subscriptions" value={stats.activeSubscriptions} />
          </div>
        )}
      </div>

      {/* Default Credentials */}
      <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-6">
        <h3 className="font-bold text-blue-500 mb-3">Default Admin Credentials</h3>
        <div className="space-y-2 text-sm">
          <p><span className="font-semibold">Email:</span> admin@streaming.local</p>
          <p><span className="font-semibold">Password:</span> Admin@123456</p>
          <p className="text-xs text-muted-foreground mt-3">⚠️ Change these credentials immediately after first login for security</p>
        </div>
      </div>

      {/* API Endpoints Reference */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-foreground">API Endpoints</h2>
        <div className="rounded-lg bg-surface p-6">
          <div className="space-y-3 text-sm font-mono">
            <p><span className="text-primary">GET</span> /api/admin/stats - Platform statistics</p>
            <p><span className="text-primary">GET</span> /api/admin/users - List all users</p>
            <p><span className="text-primary">GET</span> /api/admin/movies - List all movies</p>
            <p><span className="text-primary">POST</span> /api/admin/movies - Create movie</p>
            <p><span className="text-primary">PUT</span> /api/admin/movies/:id - Update movie</p>
            <p><span className="text-primary">DELETE</span> /api/admin/movies/:id - Delete movie</p>
            <p><span className="text-primary">GET</span> /api/auth/me - Get current user</p>
            <p><span className="text-primary">POST</span> /api/auth/refresh - Refresh token</p>
          </div>
        </div>
      </div>

      {/* Database Connection Info */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-foreground">Database Connection</h2>
        <div className="rounded-lg bg-surface p-6">
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-muted-foreground">Status:</p>
              <p className="font-semibold text-foreground">
                {systemStatus.database ? (
                  <span className="text-green-500">✓ Connected</span>
                ) : (
                  <span className="text-red-500">✗ Disconnected</span>
                )}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">ORM:</p>
              <p className="font-semibold text-foreground">Prisma</p>
            </div>
            <div>
              <p className="text-muted-foreground">Connection String:</p>
              <p className="font-mono text-xs text-muted-foreground">DATABASE_URL in .env</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
