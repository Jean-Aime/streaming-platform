import { useEffect } from 'react';
import { useNavigate, useRouterState } from '@tanstack/react-router';
import { useAuth } from '@/lib/auth/auth-context';

/**
 * Redirects unauthenticated users to /auth.
 * Passes the current path as ?redirect= so they come back after login.
 * Returns isAuthenticated for convenience.
 */
export function useAuthGuard(): boolean {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    // Don't redirect while auth state is still being determined
    if (isLoading) return;
    if (!isAuthenticated) {
      navigate({
        to: '/auth',
        search: { redirect: pathname },
      });
    }
  }, [isAuthenticated, isLoading, navigate, pathname]);

  return isAuthenticated;
}
