import React from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FiTrash2, FiBookmark } from "react-icons/fi";
import { resolveAssetUrl } from "../../utils/helpers";
import userApi from "../../api/userApi";

const BookmarkPanel = ({ bookmarks, loading, onUpdate }) => {
  const handleRemove = async (bookId) => {
    try {
      await userApi.removeBookmark(bookId);
      toast.success("Bookmark removed");
      onUpdate?.();
    } catch (err) {
      // handled globally
    }
  };

  if (loading) return <p className="text-vault-muted text-sm">Loading bookmarks...</p>;

  if (!bookmarks || bookmarks.length === 0) {
    return (
      <div className="glass-card p-10 text-center">
        <FiBookmark className="mx-auto text-vault-muted mb-3" size={32} />
        <p className="text-vault-muted">No bookmarks yet. Save your place while reading!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {bookmarks.map((bm) => (
        <div key={bm._id} className="glass-card p-4 flex items-center gap-4">
          <img src={resolveAssetUrl(bm.book?.coverImage)} alt="" className="w-12 h-16 object-cover rounded-lg shrink-0" />
          <div className="flex-1 min-w-0">
            <Link to={`/books/${bm.book?._id}`} className="font-medium text-white text-sm hover:text-vault-primary truncate block">
              {bm.book?.title}
            </Link>
            <p className="text-xs text-vault-muted mt-1">Page {bm.page} {bm.note && `— "${bm.note}"`}</p>
          </div>
          <button onClick={() => handleRemove(bm.book?._id)} className="text-vault-danger hover:bg-vault-danger/10 p-2 rounded-lg">
            <FiTrash2 size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default BookmarkPanel;
