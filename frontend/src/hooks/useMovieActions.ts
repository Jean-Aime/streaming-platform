import { useState, useEffect, useCallback } from 'react';
import { watchlistApi } from '@/lib/api/client';
import { useReviews } from '@/lib/reviews/reviews-context';
import { useAuth } from '@/lib/auth/auth-context';

/**
 * Provides all movie-level user actions for a given movieId:
 * - watchlist add/remove (via real API)
 * - reviews fetch + submit (via real API)
 * - share (opens native share or copies link)
 */
export function useMovieActions(movieId: string) {
  const { isAuthenticated } = useAuth();
  const { fetchMovieReviews, getMovieReviews, addReview } = useReviews();

  const [inWatchlist, setInWatchlist] = useState(false);
  const [watchlistLoading, setWatchlistLoading] = useState(false);

  // Check watchlist status on mount when authenticated
  useEffect(() => {
    if (!isAuthenticated || !movieId) return;
    // Skip title-based IDs (legacy mock data paths)
    if (!movieId.match(/^[a-z0-9]{20,}$/i)) return;

    watchlistApi.check(movieId)
      .then((data: any) => setInWatchlist(data?.inWatchlist ?? false))
      .catch(() => {});
  }, [movieId, isAuthenticated]);

  // Fetch reviews on mount
  useEffect(() => {
    if (!movieId) return;
    // Only fetch if it looks like a real cuid/uuid
    if (!movieId.match(/^[a-z0-9]{20,}$/i)) return;
    fetchMovieReviews(movieId);
  }, [movieId, fetchMovieReviews]);

  const toggleWatchlist = useCallback(async () => {
    if (!isAuthenticated) return;
    setWatchlistLoading(true);
    try {
      if (inWatchlist) {
        await watchlistApi.remove(movieId);
        setInWatchlist(false);
      } else {
        await watchlistApi.add(movieId);
        setInWatchlist(true);
      }
    } catch {
      // silent — state unchanged
    } finally {
      setWatchlistLoading(false);
    }
  }, [movieId, inWatchlist, isAuthenticated]);

  const submitReview = useCallback(async (
    rating: number,
    title: string,
    content: string,
  ) => {
    await addReview(movieId, rating, title, content);
  }, [movieId, addReview]);

  const share = useCallback((platform: 'twitter' | 'facebook' | 'whatsapp' | 'link') => {
    const url = window.location.href;
    const text = `Watch this on Streaming Platform!`;

    const urls: Record<string, string> = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
      link: '',
    };

    if (platform === 'link') {
      navigator.clipboard.writeText(url).catch(() => {});
      return;
    }

    window.open(urls[platform], '_blank', 'noopener,noreferrer,width=600,height=400');
  }, []);

  return {
    inWatchlist,
    watchlistLoading,
    toggleWatchlist,
    reviews: getMovieReviews(movieId),
    submitReview,
    share,
  };
}
