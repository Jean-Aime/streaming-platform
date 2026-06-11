import { useState } from 'react';
import { Heart, Share2, Star, Bookmark } from 'lucide-react';
import { useMovieActions } from '@/hooks/useMovieActions';
import { useAuth } from '@/lib/auth/auth-context';

interface MovieDetailsPanelProps {
  movieId: string;
  title: string;
  image: string;
  description: string;
  rating: number;
  genre: string;
}

export function MovieDetailsPanel({
  movieId,
  title,
  image: _image,
  description,
  rating,
  genre,
}: MovieDetailsPanelProps) {
  const { user } = useAuth();
  // New signature: useMovieActions(movieId) — returns inWatchlist (not isInWatchlist)
  const { toggleWatchlist, inWatchlist, reviews, submitReview, share } = useMovieActions(movieId);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewContent, setReviewContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitReview = async () => {
    if (!user || !reviewTitle.trim() || !reviewContent.trim()) return;
    setSubmitting(true);
    try {
      await submitReview(reviewRating, reviewTitle.trim(), reviewContent.trim());
      setReviewTitle('');
      setReviewContent('');
      setReviewRating(5);
      setShowReviewForm(false);
    } catch {
      // error surfaced in context
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-black text-foreground md:text-4xl">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{genre}</p>
        </div>
        <div className="flex flex-shrink-0 gap-2">
          <button
            onClick={toggleWatchlist}
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
              inWatchlist
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface text-foreground ring-1 ring-border hover:ring-primary'
            }`}
            aria-label={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
          >
            <Bookmark className="h-4 w-4" fill={inWatchlist ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{inWatchlist ? 'Saved' : 'Save'}</span>
          </button>
          <button
            onClick={() => share('link')}
            className="flex items-center gap-2 rounded-xl bg-surface px-3 py-2 text-sm font-semibold text-foreground ring-1 ring-border hover:ring-primary transition-colors"
            aria-label="Share"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>

      {/* Star Rating Display */}
      <div className="flex items-center gap-2">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.round(rating / 2)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-muted-foreground/30'
              }`}
            />
          ))}
        </div>
        <span className="text-sm font-semibold text-foreground">{rating.toFixed(1)}</span>
        <span className="text-xs text-muted-foreground">/ 10</span>
      </div>

      {/* Reviews Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">
            Reviews <span className="text-muted-foreground font-normal text-sm">({reviews.length})</span>
          </h3>
          {user && (
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="text-xs font-semibold text-primary hover:underline"
            >
              {showReviewForm ? 'Cancel' : '+ Write Review'}
            </button>
          )}
        </div>

        {/* Review Form */}
        {showReviewForm && user && (
          <div className="rounded-2xl bg-surface p-5 ring-1 ring-border space-y-4">
            {/* Star selector */}
            <div>
              <p className="mb-2 text-xs font-semibold text-muted-foreground">YOUR RATING</p>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setReviewRating(num)}
                    className="p-1 rounded transition-colors"
                    aria-label={`Rate ${num} stars`}
                  >
                    <Star
                      className={`h-6 w-6 transition-colors ${
                        reviewRating >= num
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-muted-foreground/30 hover:text-yellow-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <input
              type="text"
              value={reviewTitle}
              onChange={(e) => setReviewTitle(e.target.value)}
              placeholder="Review title"
              maxLength={100}
              className="w-full rounded-xl bg-background px-4 py-2.5 text-sm text-foreground ring-1 ring-border placeholder:text-muted-foreground focus:outline-none focus:ring-primary"
            />

            <textarea
              value={reviewContent}
              onChange={(e) => setReviewContent(e.target.value)}
              placeholder="Share your thoughts about this movie…"
              rows={4}
              className="w-full resize-none rounded-xl bg-background px-4 py-2.5 text-sm text-foreground ring-1 ring-border placeholder:text-muted-foreground focus:outline-none focus:ring-primary"
            />

            <button
              onClick={handleSubmitReview}
              disabled={submitting || !reviewTitle.trim() || !reviewContent.trim()}
              className="w-full rounded-xl bg-primary py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {submitting ? 'Submitting…' : 'Submit Review'}
            </button>
          </div>
        )}

        {/* Reviews List */}
        {reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="space-y-3">
            {reviews.slice(0, 5).map((review) => (
              <div key={review.id} className="rounded-2xl bg-surface p-4 ring-1 ring-border">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{review.userName}</p>
                    <div className="mt-1 flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/30'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="flex-shrink-0 text-[10px] text-muted-foreground">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-foreground">{review.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{review.content}</p>
                <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
                  <span>👍 {review.helpful}</span>
                  <span>👎 {review.unhelpful}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
