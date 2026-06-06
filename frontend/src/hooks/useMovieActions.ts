import { useWatchlist } from '@/lib/watchlist/watchlist-context';
import { useReviews } from '@/lib/reviews/reviews-context';
import { useSocial } from '@/lib/social/social-context';

export function useMovieActions(movieId: string, movieTitle: string, movieImage: string) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const { getMovieReviews, addReview } = useReviews();
  const { shareMovie, recommendMovie } = useSocial();

  const toggleWatchlist = () => {
    if (isInWatchlist(movieId)) {
      removeFromWatchlist(movieId);
    } else {
      addToWatchlist({
        movieId,
        title: movieTitle,
        image: movieImage,
        addedAt: new Date().toISOString(),
      });
    }
  };

  const reviews = getMovieReviews(movieId);

  const submitReview = (rating: number, title: string, content: string, userId: string, userName: string) => {
    addReview({
      movieId,
      userId,
      userName,
      rating,
      title,
      content,
    });
  };

  const share = (platform: 'twitter' | 'facebook' | 'whatsapp' | 'email' | 'link', message?: string) => {
    shareMovie(movieId, platform, message);
  };

  const recommend = (toUserId: string, message?: string) => {
    recommendMovie(movieId, toUserId, message);
  };

  return {
    toggleWatchlist,
    isInWatchlist: isInWatchlist(movieId),
    reviews,
    submitReview,
    share,
    recommend,
  };
}
