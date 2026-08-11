import React, { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiStar } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { getInitials, resolveAssetUrl, formatDate } from "../../utils/helpers";
import bookApi from "../../api/bookApi";

const ReviewSection = ({ book, onReviewAdded }) => {
  const { isAuthenticated, user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const alreadyReviewed = book.reviews?.some((r) => r.user?._id === user?.id);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) {
      toast.error("Please select a star rating");
      return;
    }
    setSubmitting(true);
    try {
      await bookApi.addReview(book._id, { rating, comment });
      toast.success("Review submitted successfully");
      setRating(0);
      setComment("");
      onReviewAdded?.();
    } catch (err) {
      // handled globally
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white font-mono">Reviews ({book.reviews?.length || 0})</h3>
        <div className="flex items-center gap-1.5">
          <FiStar className="text-vault-warning" fill="currentColor" size={18} />
          <span className="text-white font-bold">{book.ratingAvg || 0}</span>
          <span className="text-vault-muted text-sm">/ 5</span>
        </div>
      </div>

      {isAuthenticated && !alreadyReviewed && (
        <form onSubmit={handleSubmit} className="mb-8 p-4 rounded-xl bg-vault-surface border border-vault-border">
          <label className="label">Your Rating</label>
          <div className="flex gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              >
                <FiStar
                  size={24}
                  className={(hoverRating || rating) >= star ? "text-vault-warning" : "text-vault-border"}
                  fill={(hoverRating || rating) >= star ? "currentColor" : "none"}
                />
              </button>
            ))}
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts about this book..."
            rows={3}
            required
            className="input-field resize-none mb-3"
          />
          <button type="submit" disabled={submitting} className="btn-primary text-sm">
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      )}

      <div className="space-y-4">
        {(!book.reviews || book.reviews.length === 0) && (
          <p className="text-vault-muted text-sm text-center py-6">No reviews yet. Be the first to review!</p>
        )}
        {book.reviews?.map((review, i) => (
          <motion.div
            key={review._id || i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex gap-3 pb-4 border-b border-vault-border last:border-0"
          >
            {review.user?.avatar ? (
              <img src={resolveAssetUrl(review.user.avatar)} alt="" className="w-9 h-9 rounded-full object-cover shrink-0" />
            ) : (
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-vault-primary to-vault-secondary flex items-center justify-center text-xs font-bold text-white shrink-0">
                {getInitials(review.user?.name || "U")}
              </div>
            )}
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white">{review.user?.name || "Anonymous"}</span>
                <span className="text-xs text-vault-muted">{formatDate(review.createdAt)}</span>
              </div>
              <div className="flex gap-0.5 my-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <FiStar key={s} size={12} className={s <= review.rating ? "text-vault-warning" : "text-vault-border"} fill={s <= review.rating ? "currentColor" : "none"} />
                ))}
              </div>
              <p className="text-sm text-vault-muted">{review.comment}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;
