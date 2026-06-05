import { useEffect, useState } from 'react';

interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  rating: number;
}

interface ResponsiveMovieGridProps {
  movies: Movie[];
  onMovieClick?: (movieId: string) => void;
}

export function ResponsiveMovieGrid({ movies, onMovieClick }: ResponsiveMovieGridProps) {
  const [columns, setColumns] = useState(4);

  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setColumns(2);
      } else if (width < 1024) {
        setColumns(3);
      } else if (width < 1536) {
        setColumns(4);
      } else {
        setColumns(5);
      }
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  return (
    <div
      className="grid gap-4 w-full"
      style={{
        gridTemplateColumns: `repeat(auto-fill, minmax(${200 / columns * 2}px, 1fr))`,
      }}
    >
      {movies.map((movie) => (
        <div
          key={movie.id}
          onClick={() => onMovieClick?.(movie.id)}
          className="group cursor-pointer"
        >
          <div className="relative overflow-hidden rounded-lg aspect-[2/3] bg-muted">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
              <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium">
                Watch Now
              </button>
            </div>
          </div>
          <div className="mt-2">
            <h3 className="font-semibold text-sm line-clamp-2 text-foreground">
              {movie.title}
            </h3>
            <div className="flex items-center mt-1">
              <span className="text-xs text-muted-foreground">★ {movie.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
