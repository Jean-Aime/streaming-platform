import { usePageTranslations } from '@/lib/i18n/use-page-translations';

interface MovieCardWithTranslationProps {
  movieId: string;
  image: string;
  title: string;
  subtitle: string;
  badge?: { text: string; variant: 'green' | 'teal' | 'orange' | 'red' };
  onClick?: () => void;
}

const badgeColors = {
  green: 'bg-green-500/20 text-green-400',
  teal: 'bg-teal-500/20 text-teal-400',
  orange: 'bg-orange-500/20 text-orange-400',
  red: 'bg-red-500/20 text-red-400',
};

/**
 * Movie card component that automatically translates movie descriptions
 * Uses the movie-translations system to display content in the selected language
 */
export function MovieCardWithTranslation({
  movieId,
  image,
  title,
  subtitle,
  badge,
  onClick,
}: MovieCardWithTranslationProps) {
  const { getMovieTranslation } = usePageTranslations();
  const movieTranslation = getMovieTranslation(movieId);

  // Use translated title if available, otherwise use default
  const displayTitle = movieTranslation?.title || title;
  const displaySubtitle = movieTranslation?.subtitle || subtitle;

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-lg overflow-hidden bg-muted hover:bg-muted/80 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[2/3] bg-muted">
        <img
          src={image}
          alt={displayTitle}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />

        {/* Badge */}
        {badge && (
          <div
            className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-semibold ${
              badgeColors[badge.variant]
            }`}
          >
            {badge.text}
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
          <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-sm">
            Watch Now
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="font-semibold text-sm line-clamp-2 text-foreground mb-1">
          {displayTitle}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-1">
          {displaySubtitle}
        </p>

        {/* Tooltip with Description */}
        {movieTranslation && (
          <div className="hidden group-hover:block absolute z-50 bottom-full left-0 right-0 mb-2 p-3 bg-background border border-border rounded-lg shadow-lg text-xs text-muted-foreground max-w-xs">
            <p className="line-clamp-3">{movieTranslation.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
