import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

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
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'updatedAt' | 'helpful' | 'unhelpful'>) => void;
  updateReview: (id: string, review: Partial<Review>) => void;
  deleteReview: (id: string) => void;
  getMovieReviews: (movieId: string) => Review[];
  markHelpful: (reviewId: string) => void;
  markUnhelpful: (reviewId: string) => void;
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export function ReviewProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('reviews');
    if (stored) {
      try {
        setReviews(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load reviews from storage');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
  }, [reviews]);

  const addReview = (review: Omit<Review, 'id' | 'createdAt' | 'updatedAt' | 'helpful' | 'unhelpful'>) => {
    const newReview: Review = {
      ...review,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      helpful: 0,
      unhelpful: 0,
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const updateReview = (id: string, updates: Partial<Review>) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, ...updates, updatedAt: new Date().toISOString() }
          : r
      )
    );
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const getMovieReviews = (movieId: string) => {
    return reviews.filter((r) => r.movieId === movieId);
  };

  const markHelpful = (reviewId: string) => {
    updateReview(reviewId, {
      helpful: (reviews.find((r) => r.id === reviewId)?.helpful || 0) + 1,
    });
  };

  const markUnhelpful = (reviewId: string) => {
    updateReview(reviewId, {
      unhelpful: (reviews.find((r) => r.id === reviewId)?.unhelpful || 0) + 1,
    });
  };

  const value: ReviewContextType = {
    reviews,
    addReview,
    updateReview,
    deleteReview,
    getMovieReviews,
    markHelpful,
    markUnhelpful,
  };

  return (
    <ReviewContext.Provider value={value}>
      {children}
    </ReviewContext.Provider>
  );
}

export function useReviews() {
  const context = useContext(ReviewContext);
  if (!context) {
    throw new Error('useReviews must be used within ReviewProvider');
  }
  return context;
}
