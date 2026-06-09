import { useState, useEffect } from "react";
import { movieApi, seriesApi, genreApi, watchlistApi } from "@/lib/api/client";
import { movieData, allItems, type Genre, type MovieItem } from "@/lib/movie-data";

/**
 * Adapter layer: maps backend API entities (Movie/Series/Genre) onto the
 * display shape (`MovieItem`) the UI components are built around, and exposes
 * hooks that fetch live data with a graceful fallback to the bundled mock data
 * so the UI never renders empty if the API is unavailable or the DB is unseeded.
 */

export interface ApiGenreRef {
  id: string;
  name: string;
  slug?: string;
}

export interface ApiMovie {
  id: string;
  title: string;
  description?: string;
  posterUrl?: string;
  bannerUrl?: string;
  trailerUrl?: string;
  director?: string;
  status?: string;
  releaseDate?: string;
  genre?: ApiGenreRef[];
}

export interface ApiSeries {
  id: string;
  title: string;
  description?: string;
  posterUrl?: string;
  bannerUrl?: string;
  status?: string;
  genre?: ApiGenreRef[];
}

export type CatalogSource = "api" | "mock";

const GENRE_BY_KEY: Record<string, Genre> = {
  action: "action",
  drama: "drama",
  horror: "horror",
  romance: "romance",
  comedy: "comedy",
  scifi: "scifi",
  "sci-fi": "scifi",
  "science-fiction": "scifi",
  originals: "originals",
  original: "originals",
  documentary: "documentary",
  // Map richer DB genres onto the closest display bucket.
  superhero: "action",
  crime: "action",
  thriller: "action",
  adventure: "action",
  fantasy: "scifi",
  "romantic-comedy": "romance",
};

export function mapGenre(genres?: ApiGenreRef[]): Genre {
  const first = genres?.[0];
  if (!first) return "drama";
  const key = (first.slug || first.name || "").toLowerCase().trim().replace(/\s+/g, "-");
  return GENRE_BY_KEY[key] ?? "drama";
}

function movieBadge(status?: string): MovieItem["badge"] {
  if (status === "COMING_SOON") return { text: "Coming Soon", variant: "orange" };
  return { text: "Filme", variant: "green" };
}

export function movieToItem(m: ApiMovie): MovieItem {
  return {
    image: m.posterUrl || "",
    title: m.title,
    subtitle: m.director || m.genre?.[0]?.name || "Reba",
    genre: mapGenre(m.genre),
    badge: movieBadge(m.status),
    translationId: m.id,
  };
}

export function seriesToItem(s: ApiSeries): MovieItem {
  return {
    image: s.posterUrl || "",
    title: s.title,
    subtitle: s.genre?.[0]?.name || "Series",
    genre: mapGenre(s.genre),
    badge: { text: "Series", variant: "teal" },
    translationId: s.id,
  };
}

interface MoviesCatalog {
  trending: MovieItem[];
  newReleases: MovieItem[];
  popular: MovieItem[];
  all: MovieItem[];
  loading: boolean;
  source: CatalogSource;
}

function asMovieArray(data: unknown): ApiMovie[] {
  if (Array.isArray(data)) return data as ApiMovie[];
  if (data && typeof data === "object" && "movies" in data) {
    const movies = (data as { movies?: unknown }).movies;
    return Array.isArray(movies) ? (movies as ApiMovie[]) : [];
  }
  return [];
}

function asSeriesArray(data: unknown): ApiSeries[] {
  if (Array.isArray(data)) return data as ApiSeries[];
  if (data && typeof data === "object" && "series" in data) {
    const series = (data as { series?: unknown }).series;
    return Array.isArray(series) ? (series as ApiSeries[]) : [];
  }
  return [];
}

/**
 * Fetches movies for the catalog rows + grid. Falls back to mock data when the
 * API returns nothing or errors, so the page is never blank.
 */
export function useMoviesCatalog(): MoviesCatalog {
  const [state, setState] = useState<MoviesCatalog>({
    trending: [],
    newReleases: [],
    popular: [],
    all: [],
    loading: true,
    source: "api",
  });

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const [allRes, trendingRes, newRes] = await Promise.all([
          movieApi.getAll(0, 50),
          movieApi.getTrending(12).catch(() => []),
          movieApi.getNewReleases(12).catch(() => []),
        ]);

        const all = asMovieArray(allRes).map(movieToItem);
        if (!active) return;

        if (all.length === 0) {
          setState({
            trending: movieData.trending,
            newReleases: movieData.newReleases,
            popular: movieData.popular,
            all: allItems,
            loading: false,
            source: "mock",
          });
          return;
        }

        const trendingList = asMovieArray(trendingRes).map(movieToItem);
        const newList = asMovieArray(newRes).map(movieToItem);

        setState({
          trending: trendingList.length ? trendingList : all,
          newReleases: newList.length ? newList : all,
          popular: all,
          all,
          loading: false,
          source: "api",
        });
      } catch {
        if (!active) return;
        setState({
          trending: movieData.trending,
          newReleases: movieData.newReleases,
          popular: movieData.popular,
          all: allItems,
          loading: false,
          source: "mock",
        });
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return state;
}

interface SeriesCatalog {
  series: MovieItem[];
  loading: boolean;
  source: CatalogSource;
}

export function useSeriesCatalog(): SeriesCatalog {
  const [state, setState] = useState<SeriesCatalog>({
    series: [],
    loading: true,
    source: "api",
  });

  useEffect(() => {
    let active = true;

    seriesApi
      .getAll(0, 50)
      .then((data) => {
        if (!active) return;
        const list = asSeriesArray(data).map(seriesToItem);
        if (list.length) {
          setState({ series: list, loading: false, source: "api" });
        } else {
          setState({
            series: movieData.trending,
            loading: false,
            source: "mock",
          });
        }
      })
      .catch(() => {
        if (active) {
          setState({
            series: movieData.trending,
            loading: false,
            source: "mock",
          });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return state;
}

export interface GenreTile {
  name: string;
  slug: string;
  genre: Genre;
}

/** Live genres for the genres grid, with fallback to the static list. */
export function useGenresCatalog(): {
  genres: GenreTile[];
  loading: boolean;
  source: CatalogSource;
} {
  const [genres, setGenres] = useState<GenreTile[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<CatalogSource>("api");

  useEffect(() => {
    let active = true;

    genreApi
      .getAll()
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? (data as ApiGenreRef[]) : [];
        if (list.length) {
          setGenres(
            list.map((g) => ({
              name: g.name,
              slug: g.slug || g.name.toLowerCase(),
              genre: mapGenre([g]),
            })),
          );
          setSource("api");
        } else {
          setSource("mock");
        }
      })
      .catch(() => active && setSource("mock"))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  return { genres, loading, source };
}

/** Search hook backed by the API with a mock fallback when the API errors. */
export function useSearchResults(query: string): {
  results: MovieItem[];
  loading: boolean;
  source: CatalogSource;
} {
  const [results, setResults] = useState<MovieItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState<CatalogSource>("api");

  useEffect(() => {
    let active = true;
    const q = query.trim();

    const mockAll = [
      ...movieData.trending,
      ...movieData.newReleases,
      ...movieData.comingSoon,
      ...movieData.popular,
    ];

    const handle = setTimeout(() => {
      setLoading(true);
      const request = q ? movieApi.search(q, 0, 24) : movieApi.getAll(0, 24);

      request
        .then((data) => {
          if (!active) return;
          const list = asMovieArray(data).map(movieToItem);
          setResults(list);
          setSource("api");
        })
        .catch(() => {
          if (!active) return;
          setSource("mock");
          const ql = q.toLowerCase();
          setResults(
            q
              ? mockAll.filter(
                  (m) =>
                    m.title.toLowerCase().includes(ql) || m.subtitle.toLowerCase().includes(ql),
                )
              : mockAll.slice(0, 12),
          );
        })
        .finally(() => active && setLoading(false));
    }, 250);

    return () => {
      active = false;
      clearTimeout(handle);
    };
  }, [query]);

  return { results, loading, source };
}

/** Watchlist items for the logged-in user, falling back to mock data. */
export function useWatchlistItems(): {
  items: MovieItem[];
  loading: boolean;
  source: CatalogSource;
} {
  const [items, setItems] = useState<MovieItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<CatalogSource>("api");

  useEffect(() => {
    let active = true;

    watchlistApi
      .getAll(0, 50)
      .then((data) => {
        if (!active) return;
        const raw = asMovieArray(data);
        // Watchlist entries may wrap the movie under a `movie` property.
        const movies = raw.map((entry) =>
          "movie" in (entry as object)
            ? ((entry as unknown as { movie: ApiMovie }).movie ?? entry)
            : entry,
        );
        const list = movies.filter(Boolean).map(movieToItem);
        if (list.length) {
          setItems(list);
          setSource("api");
        } else {
          setItems(movieData.popular.slice(0, 6));
          setSource("mock");
        }
      })
      .catch(() => {
        if (!active) return;
        setItems(movieData.popular.slice(0, 6));
        setSource("mock");
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  return { items, loading, source };
}

/** Resolves a single title (used by the watch page) against live data. */
export function useWatchItem(title: string): {
  item: MovieItem | null;
  related: MovieItem[];
  loading: boolean;
} {
  const [item, setItem] = useState<MovieItem | null>(null);
  const [related, setRelated] = useState<MovieItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const [moviesRes, seriesRes] = await Promise.all([
          movieApi.getAll(0, 50),
          seriesApi.getAll(0, 50).catch(() => []),
        ]);
        if (!active) return;

        const pool = [
          ...asMovieArray(moviesRes).map(movieToItem),
          ...asSeriesArray(seriesRes).map(seriesToItem),
        ];

        if (pool.length === 0) {
          const fallback = allItems.find((m) => m.title === title) ?? allItems[0];
          setItem(fallback);
          setRelated(allItems.filter((m) => m.title !== fallback.title).slice(0, 10));
          setLoading(false);
          return;
        }

        const found = pool.find((m) => m.title === title) ?? pool[0];
        setItem(found);
        setRelated(pool.filter((m) => m.title !== found.title).slice(0, 10));
        setLoading(false);
      } catch {
        if (!active) return;
        const fallback = allItems.find((m) => m.title === title) ?? allItems[0];
        setItem(fallback);
        setRelated(allItems.filter((m) => m.title !== fallback.title).slice(0, 10));
        setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [title]);

  return { item, related, loading };
}
