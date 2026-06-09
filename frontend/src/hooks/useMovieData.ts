import { useState, useEffect } from 'react';
import { movieApi, seriesApi, genreApi } from '@/lib/api/client';

export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  bannerUrl: string;
  trailerUrl?: string;
  duration: number;
  releaseDate: string;
  rating: number;
  views: number;
  language: string;
  subtitles: string[];
  cast: string[];
  director: string;
  status: string;
  genre?: Array<{ id: string; name: string; slug: string }>;
}

export interface Series {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  bannerUrl: string;
  rating: number;
  views: number;
  status: string;
  genre?: Array<{ id: string; name: string; slug: string }>;
}

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        setLoading(true);
        const data = await movieApi.getAll(0, 20);
        setMovies(data.movies || []);
        setError(null);
      } catch (err: any) {
        console.error('Error fetching movies:', err);
        setError(err.message || 'Failed to fetch movies');
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  return { movies, loading, error };
}

export function useTrendingMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTrending() {
      try {
        setLoading(true);
        const data = await movieApi.getTrending(10);
        setMovies(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err: any) {
        console.error('Error fetching trending:', err);
        setError(err.message || 'Failed to fetch trending movies');
      } finally {
        setLoading(false);
      }
    }

    fetchTrending();
  }, []);

  return { movies, loading, error };
}

export function useNewReleases() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchNewReleases() {
      try {
        setLoading(true);
        const data = await movieApi.getNewReleases(10);
        setMovies(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err: any) {
        console.error('Error fetching new releases:', err);
        setError(err.message || 'Failed to fetch new releases');
      } finally {
        setLoading(false);
      }
    }

    fetchNewReleases();
  }, []);

  return { movies, loading, error };
}

export function useSeries() {
  const [series, setSeries] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSeries() {
      try {
        setLoading(true);
        const data: any = await seriesApi.getAll(0, 20);
        setSeries(data.series || []);
        setError(null);
      } catch (err: any) {
        console.error('Error fetching series:', err);
        setError(err.message || 'Failed to fetch series');
      } finally {
        setLoading(false);
      }
    }

    fetchSeries();
  }, []);

  return { series, loading, error };
}

export function useGenres() {
  const [genres, setGenres] = useState<Array<{ id: string; name: string; slug: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchGenres() {
      try {
        setLoading(true);
        const data: any = await genreApi.getAll();
        setGenres(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err: any) {
        console.error('Error fetching genres:', err);
        setError(err.message || 'Failed to fetch genres');
      } finally {
        setLoading(false);
      }
    }

    fetchGenres();
  }, []);

  return { genres, loading, error };
}
