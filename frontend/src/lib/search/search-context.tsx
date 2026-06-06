import { createContext, useContext, useState, ReactNode } from 'react';
import { Genre } from '@/lib/movie-data';

export interface SearchFilters {
  query: string;
  genre?: Genre;
  year?: number;
  rating?: number;
  type?: 'all' | 'movies' | 'series';
  sortBy?: 'trending' | 'newest' | 'rating' | 'alphabetical';
}

export interface SearchContextType {
  filters: SearchFilters;
  setQuery: (query: string) => void;
  setGenre: (genre?: Genre) => void;
  setYear: (year?: number) => void;
  setRating: (rating?: number) => void;
  setType: (type: 'all' | 'movies' | 'series') => void;
  setSortBy: (sortBy: 'trending' | 'newest' | 'rating' | 'alphabetical') => void;
  resetFilters: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

const defaultFilters: SearchFilters = {
  query: '',
  genre: undefined,
  year: undefined,
  rating: undefined,
  type: 'all',
  sortBy: 'trending',
};

export function SearchProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);

  const setQuery = (query: string) => {
    setFilters((prev) => ({ ...prev, query }));
  };

  const setGenre = (genre?: Genre) => {
    setFilters((prev) => ({ ...prev, genre }));
  };

  const setYear = (year?: number) => {
    setFilters((prev) => ({ ...prev, year }));
  };

  const setRating = (rating?: number) => {
    setFilters((prev) => ({ ...prev, rating }));
  };

  const setType = (type: 'all' | 'movies' | 'series') => {
    setFilters((prev) => ({ ...prev, type }));
  };

  const setSortBy = (sortBy: 'trending' | 'newest' | 'rating' | 'alphabetical') => {
    setFilters((prev) => ({ ...prev, sortBy }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  const value: SearchContextType = {
    filters,
    setQuery,
    setGenre,
    setYear,
    setRating,
    setType,
    setSortBy,
    resetFilters,
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within SearchProvider');
  }
  return context;
}
