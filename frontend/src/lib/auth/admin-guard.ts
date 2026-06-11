import { redirect } from "@tanstack/react-router";

const AUTH_STORAGE_KEY = "auth_session";

function getStoredSession(): { user: { role: string }; token: string } | null {
  // SSR: localStorage is not available on the server — skip guard
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return null;
  }
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const { user, token, savedAt } = JSON.parse(raw);
    if (!user || !token) return null;
    // Expired after 23 h
    if (Date.now() - savedAt > 23 * 60 * 60 * 1000) return null;
    return { user, token };
  } catch {
    return null;
  }
}

/**
 * Protects admin-only routes.
 *
 * On the server (SSR):  skips the check — the client-side re-execution
 *                       will redirect if the user is not authenticated.
 * On the client:
 *   - No session   → redirect to /auth
 *   - Session but not admin → redirect to /
 *   - Valid admin  → allow through
 */
export async function requireAdminAuth() {
  // Skip on server — beforeLoad runs during SSR; localStorage does not exist
  if (typeof window === "undefined") return;

  const session = getStoredSession();

  if (!session) {
    throw redirect({
      to: "/auth",
      search: { redirect: "/admin/dashboard" },
    });
  }

  if (session.user.role?.toLowerCase() !== "admin") {
    throw redirect({ to: "/" });
  }
}

/**
 * Protects any authenticated route.
 * SSR-safe — skips on server, enforces on client.
 */
export async function requireAuth(currentPath = "/") {
  if (typeof window === "undefined") return;

  const session = getStoredSession();
  if (!session) {
    throw redirect({
      to: "/auth",
      search: { redirect: currentPath },
    });
  }
}
