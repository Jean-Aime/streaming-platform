import { useState } from 'react';
import { Heart, Share2, Send, Star } from 'lucide-react';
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
  image,
  description,
  rating,
  genre,
}: MovieDetailsPanelProps) {
  const { user } = useAuth();
  const { toggleWatchlist, isInWatchlist, reviews, submitReview, share, recommend } = useMovieActions(movieId, title, image);
  
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewContent, setReviewContent] = useState('');

  const handleSubmitReview = () => {
    if (!user) return;
    submitReview(reviewRating, reviewTitle, reviewContent, user.id, user.name);
    setReviewTitle('');
    setReviewContent('');
    setReviewRating(5);
    setShowReviewForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-black text-foreground">{title}</h1>
          <p className="text-muted-foreground mt-2">{genre}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={toggleWatchlist}
            className={`p-3 rounded-lg transition-colors ${
              isInWatchlist
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface hover:bg-accent text-foreground'
            }`}
          >
            <Heart className="w-5 h-5" fill={isInWatchlist ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={() => share('twitter')}
            className="p-3 rounded-lg bg-surface hover:bg-accent text-foreground transition-colors"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed">{description}</p>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < Math.round(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-muted-foreground">{rating.toFixed(1)}/5</span>
      </div>

      {/* Reviews Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Reviews ({reviews.length})</h3>
          {user && (
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="text-sm text-primary hover:underline"
            >
              {showReviewForm ? 'Cancel' : 'Write Review'}
            </button>
          )}
        </div>

        {/* Review Form */}
        {showReviewForm && user && (
          <div className="bg-surface rounded-lg p-4 space-y-3">
            <div>
              <label className="text-sm font-medium text-foreground">Rating</label>
              <div className="flex gap-2 mt-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    onClick={() => setReviewRating(num)}
                    className={`p-2 rounded ${
                      reviewRating >= num ? 'bg-yellow-400 text-black' : 'bg-border'
                    }`}
                  >
                    <Star className="w-4 h-4" fill="currentColor" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Title</label>
              <input
                type="text"
                value={reviewTitle}
                onChange={(e) => setReviewTitle(e.target.value)}
                placeholder="Review title"
                className="w-full mt-1 px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">Review</label>
              <textarea
                value={reviewContent}
                onChange={(e) => setReviewContent(e.target.value)}
                placeholder="Write your review..."
                rows={4}
                className="w-full mt-1 px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button
              onClick={handleSubmitReview}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 rounded-lg transition-colors"
            >
              Submit Review
            </button>
          </div>
        )}

        {/* Reviews List */}
        <div className="space-y-3">
          {reviews.slice(0, 3).map((review) => (
            <div key={review.id} className="bg-surface rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-foreground">{review.userName}</p>
                  <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
              <h4 className="font-semibold text-foreground mt-2">{review.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{review.content}</p>
              <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
                <button className="hover:text-foreground">👍 {review.helpful}</button>
                <button className="hover:text-foreground">👎 {review.unhelpful}</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
