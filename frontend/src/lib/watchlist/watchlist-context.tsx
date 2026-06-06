import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface WatchlistItem {
  movieId: string;
  title: string;
  image: string;
  addedAt: string;
  progress?: number;
}

export interface WatchlistContextType {
  items: WatchlistItem[];
  addToWatchlist: (item: WatchlistItem) => void;
  removeFromWatchlist: (movieId: string) => void;
  isInWatchlist: (movieId: string) => boolean;
  updateProgress: (movieId: string, progress: number) => void;
  clearWatchlist: () => void;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('watchlist');
    if (stored) {
      try {
        setItems(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load watchlist from storage');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(items));
  }, [items]);

  const addToWatchlist = (item: WatchlistItem) => {
    setItems((prev) => {
      if (prev.some((i) => i.movieId === item.movieId)) {
        return prev;
      }
      return [...prev, item];
    });
  };

  const removeFromWatchlist = (movieId: string) => {
    setItems((prev) => prev.filter((i) => i.movieId !== movieId));
  };

  const isInWatchlist = (movieId: string) => {
    return items.some((i) => i.movieId === movieId);
  };

  const updateProgress = (movieId: string, progress: number) => {
    setItems((prev) =>
      prev.map((i) =>
        i.movieId === movieId ? { ...i, progress } : i
      )
    );
  };

  const clearWatchlist = () => {
    setItems([]);
  };

  const value: WatchlistContextType = {
    items,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    updateProgress,
    clearWatchlist,
  };

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error('useWatchlist must be used within WatchlistProvider');
  }
  return context;
}
