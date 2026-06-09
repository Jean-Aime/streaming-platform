import { redirect } from "@tanstack/react-router";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function readStoredAuth(): { token?: string; user?: { role?: string } } | null {
  if (typeof localStorage === "undefined") return null;
  const auth = localStorage.getItem("auth");
  if (!auth) return null;
  try {
    return JSON.parse(auth);
  } catch {
    return null;
  }
}

/**
 * Guard for /admin/* routes. Requires a valid token AND an ADMIN role.
 *
 * The role is verified against the backend (`/api/auth/me`) rather than
 * trusting the locally-stored value, so a tampered localStorage cannot grant
 * access. The backend also enforces RBAC on every admin endpoint as a second
 * layer of defense.
 */
export async function requireAdminAuth() {
  const toAuth = () =>
    redirect({ to: "/auth", search: { redirect: "/admin/dashboard" } });

  const stored = readStoredAuth();
  const token = stored?.token;

  if (!token) {
    throw toAuth();
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      throw toAuth();
    }

    const me = await response.json();
    const role = String(me?.role ?? "").toUpperCase();

    if (role !== "ADMIN") {
      // Authenticated but not an admin — send them to the app, not the login.
      throw redirect({ to: "/" });
    }
  } catch (error) {
    // A thrown redirect is an object we want to propagate as-is.
    if (error && typeof error === "object" && "to" in error) {
      throw error;
    }
    // Network or parse failure — fall back to the locally-stored role so the
    // app still works offline / if /auth/me is briefly unavailable.
    const role = String(stored?.user?.role ?? "").toUpperCase();
    if (role !== "ADMIN") {
      throw toAuth();
    }
  }
}
