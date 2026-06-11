import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { reviewApi } from '@/lib/api/client';
import { useAuth } from '@/lib/auth/auth-context';

export interface Review {
  id: string;
  movieId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  helpful: number;
  unhelpful: number;
}

export interface ReviewContextType {
  /** Cached reviews keyed by movieId */
  reviewsByMovie: Record<string, Review[]>;
  loadingIds: Set<string>;
  fetchMovieReviews: (movieId: string) => Promise<void>;
  getMovieReviews: (movieId: string) => Review[];
  addReview: (movieId: string, rating: number, title: string, content: string) => Promise<void>;
  updateReview: (id: string, data: { rating?: number; title?: string; content?: string }) => Promise<void>;
  deleteReview: (id: string, movieId: string) => Promise<void>;
  markHelpful: (reviewId: string, movieId: string) => Promise<void>;
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export function ReviewProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [reviewsByMovie, setReviewsByMovie] = useState<Record<string, Review[]>>({});
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set());

  const setLoading = (id: string, on: boolean) =>
    setLoadingIds((prev) => { const next = new Set(prev); on ? next.add(id) : next.delete(id); return next; });

  const fetchMovieReviews = useCallback(async (movieId: string) => {
    // Don't refetch if already loaded
    if (reviewsByMovie[movieId]) return;
    setLoading(movieId, true);
    try {
      const data = await reviewApi.getByMovie(movieId);
      const list = Array.isArray(data) ? data : (data as any)?.reviews ?? [];
      setReviewsByMovie((prev) => ({ ...prev, [movieId]: list }));
    } catch {
      // set empty so we don't retry indefinitely
      setReviewsByMovie((prev) => ({ ...prev, [movieId]: [] }));
    } finally {
      setLoading(movieId, false);
    }
  }, [reviewsByMovie]);

  const getMovieReviews = useCallback(
    (movieId: string) => reviewsByMovie[movieId] ?? [],
    [reviewsByMovie]
  );

  const addReview = useCallback(async (
    movieId: string,
    rating: number,
    title: string,
    content: string,
  ) => {
    if (!isAuthenticated) throw new Error('Must be logged in to review');
    const data = await reviewApi.create({ movieId, rating, title, content });
    setReviewsByMovie((prev) => ({
      ...prev,
      [movieId]: [data as any, ...(prev[movieId] ?? [])],
    }));
  }, [isAuthenticated]);

  const updateReview = useCallback(async (
    id: string,
    updates: { rating?: number; title?: string; content?: string },
  ) => {
    const data = await reviewApi.update(id, updates) as any;
    setReviewsByMovie((prev) => {
      const movieId = data?.movieId;
      if (!movieId || !prev[movieId]) return prev;
      return {
        ...prev,
        [movieId]: prev[movieId].map((r) => (r.id === id ? { ...r, ...data } : r)),
      };
    });
  }, []);

  const deleteReview = useCallback(async (id: string, movieId: string) => {
    await reviewApi.delete(id);
    setReviewsByMovie((prev) => ({
      ...prev,
      [movieId]: (prev[movieId] ?? []).filter((r) => r.id !== id),
    }));
  }, []);

  const markHelpful = useCallback(async (reviewId: string, movieId: string) => {
    await reviewApi.markHelpful(reviewId);
    setReviewsByMovie((prev) => ({
      ...prev,
      [movieId]: (prev[movieId] ?? []).map((r) =>
        r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r
      ),
    }));
  }, []);

  return (
    <ReviewContext.Provider
      value={{
        reviewsByMovie,
        loadingIds,
        fetchMovieReviews,
        getMovieReviews,
        addReview,
        updateReview,
        deleteReview,
        markHelpful,
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
}

export function useReviews() {
  const ctx = useContext(ReviewContext);
  if (!ctx) throw new Error('useReviews must be used within ReviewProvider');
  return ctx;
}
