import React from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiTrash2, FiHeart } from "react-icons/fi";
import { resolveAssetUrl } from "../../utils/helpers";
import userApi from "../../api/userApi";

const WishlistPanel = ({ wishlist, loading, onUpdate }) => {
  const handleRemove = async (bookId) => {
    try {
      await userApi.removeFromWishlist(bookId);
      toast.success("Removed from wishlist");
      onUpdate?.();
    } catch (err) {
      // handled globally
    }
  };

  if (loading) return <p className="text-vault-muted text-sm">Loading wishlist...</p>;

  if (!wishlist || wishlist.length === 0) {
    return (
      <div className="glass-card p-10 text-center">
        <FiHeart className="mx-auto text-vault-muted mb-3" size={32} />
        <p className="text-vault-muted">Your wishlist is empty. Start exploring books you love!</p>
        <Link to="/books" className="btn-primary inline-block mt-4 text-sm">
          Browse Books
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {wishlist.map((item) => (
        <div key={item._id} className="glass-card p-4 flex gap-4">
          <img
            src={resolveAssetUrl(item.book?.coverImage)}
            alt={item.book?.title}
            className="w-16 h-22 object-cover rounded-lg shrink-0"
          />
          <div className="flex-1 min-w-0">
            <Link to={`/books/${item.book?._id}`} className="font-medium text-white text-sm hover:text-vault-primary line-clamp-2">
              {item.book?.title}
            </Link>
            <p className="text-xs text-vault-muted mt-1">{item.book?.author?.name}</p>
            <button
              onClick={() => handleRemove(item.book?._id)}
              className="mt-3 text-xs text-vault-danger flex items-center gap-1 hover:underline"
            >
              <FiTrash2 size={12} /> Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WishlistPanel;
