/**
 * useSubscription
 *
 * Payments are not yet enabled on this platform — everything is FREE.
 * This hook is a stub that always returns the "free" plan.
 * When payments are added in the future, replace the body with real API calls.
 */
export function useSubscription() {
  return {
    currentPlan: 'free' as const,
    isActive: true,
    isFree: true,
    canWatch: true,        // all content is free
    canDownload: false,    // reserved for future paid tier
    canWatchHD: true,      // free tier gets HD
    subscription: null,
  };
}
