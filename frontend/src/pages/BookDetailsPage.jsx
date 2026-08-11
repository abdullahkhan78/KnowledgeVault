import React, { useEffect, useState, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  FiDownload,
  FiHeart,
  FiBookmark,
  FiStar,
  FiEye,
  FiCalendar,
  FiGlobe,
  FiHash,
  FiArrowLeft,
} from "react-icons/fi";
import bookApi from "../api/bookApi";
import userApi from "../api/userApi";
import { useAuth } from "../context/AuthContext";
import { resolveAssetUrl, formatFileSize, formatDate } from "../utils/helpers";
import Loader from "../components/common/Loader";
import PDFViewer from "../components/book/PDFViewer";
import ReviewSection from "../components/book/ReviewSection";
import BookGrid from "../components/book/BookGrid";

const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user, refreshUser } = useAuth();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPreview, setShowPreview] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [related, setRelated] = useState([]);

  const loadBook = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await bookApi.getBookById(id);
      setBook(data.book);

      if (data.book.category?._id) {
        const relatedRes = await bookApi.getBooks({ category: data.book.category._id, limit: 5 });
        setRelated(relatedRes.data.books.filter((b) => b._id !== id));
      }
    } catch (err) {
      navigate("/books");
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    loadBook();
    window.scrollTo(0, 0);
  }, [loadBook]);

  useEffect(() => {
    const checkWishlist = async () => {
      if (!isAuthenticated) return;
      try {
        const { data } = await userApi.getWishlist();
        setIsWishlisted(data.wishlist.some((w) => w.book?._id === id));
      } catch (err) {
        // silent
      }
    };
    checkWishlist();
  }, [isAuthenticated, id]);

  const handleWishlistToggle = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to use wishlist");
      return navigate("/login");
    }
    try {
      if (isWishlisted) {
        await userApi.removeFromWishlist(id);
        toast.success("Removed from wishlist");
      } else {
        await userApi.addToWishlist(id);
        toast.success("Added to wishlist");
      }
      setIsWishlisted(!isWishlisted);
    } catch (err) {
      // handled globally
    }
  };

  const handleBookmark = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to bookmark");
      return navigate("/login");
    }
    try {
      await userApi.addBookmark(id, { page: 1 });
      toast.success("Bookmarked!");
    } catch (err) {
      // handled globally
    }
  };

  const handleDownload = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to download");
      return navigate("/login");
    }
    setDownloading(true);
    try {
      const response = await bookApi.downloadBook(id);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${book.title}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success("Download started!");
      refreshUser();
    } catch (err) {
      const message = err?.response?.data?.message;
      if (message) toast.error(message);
    } finally {
      setDownloading(false);
    }
  };

  if (loading) return <Loader fullScreen />;
  if (!book) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-vault-muted hover:text-white text-sm mb-6 transition-colors"
      >
        <FiArrowLeft size={16} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cover + Actions */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-4">
          <div className="glass-card overflow-hidden sticky top-24">
            <div className="aspect-[3/4] overflow-hidden bg-vault-surface relative">
              <img src={resolveAssetUrl(book.coverImage)} alt={book.title} className="w-full h-full object-cover" />
              {book.isPremium && (
                <span className="absolute top-3 right-3 badge bg-vault-warning text-vault-bg font-bold">⭐ Premium</span>
              )}
            </div>
            <div className="p-5 space-y-3">
              <button onClick={() => setShowPreview(true)} className="btn-primary w-full">
                📖 Preview Book
              </button>
              <button onClick={handleDownload} disabled={downloading} className="btn-secondary w-full flex items-center justify-center gap-2">
                <FiDownload size={16} /> {downloading ? "Downloading..." : "Download PDF"}
              </button>
              <div className="flex gap-3">
                <button
                  onClick={handleWishlistToggle}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border transition-all text-sm ${
                    isWishlisted
                      ? "bg-vault-danger/10 border-vault-danger/40 text-vault-danger"
                      : "bg-vault-surface border-vault-border text-vault-muted hover:text-white"
                  }`}
                >
                  <FiHeart size={15} fill={isWishlisted ? "currentColor" : "none"} /> Wishlist
                </button>
                <button
                  onClick={handleBookmark}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border bg-vault-surface border-vault-border text-vault-muted hover:text-white transition-all text-sm"
                >
                  <FiBookmark size={15} /> Bookmark
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Details */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-8 space-y-6">
          <div>
            <span className="badge bg-vault-primary/10 text-vault-primary">{book.category?.name}</span>
            <h1 className="text-3xl font-bold text-white mt-3">{book.title}</h1>
            <Link
              to={`/authors/${book.author?._id}`}
              className="text-vault-primary hover:underline text-lg mt-1 inline-block"
            >
              by {book.author?.name}
            </Link>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-vault-muted">
              <span className="flex items-center gap-1.5">
                <FiStar className="text-vault-warning" fill="currentColor" size={14} /> {book.ratingAvg} ({book.ratingCount} reviews)
              </span>
              <span className="flex items-center gap-1.5">
                <FiEye size={14} /> {book.views} views
              </span>
              <span className="flex items-center gap-1.5">
                <FiDownload size={14} /> {book.downloads} downloads
              </span>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-white font-mono mb-3">📄 Description</h3>
            <p className="text-vault-muted leading-relaxed whitespace-pre-line">{book.description}</p>
          </div>

          <div className="glass-card p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-vault-muted flex items-center gap-1"><FiGlobe size={12} /> Language</p>
              <p className="text-white text-sm mt-1">{book.language}</p>
            </div>
            <div>
              <p className="text-xs text-vault-muted flex items-center gap-1"><FiCalendar size={12} /> Published</p>
              <p className="text-white text-sm mt-1">{book.publishedYear || "N/A"}</p>
            </div>
            <div>
              <p className="text-xs text-vault-muted flex items-center gap-1"><FiHash size={12} /> ISBN</p>
              <p className="text-white text-sm mt-1">{book.isbn || "N/A"}</p>
            </div>
            <div>
              <p className="text-xs text-vault-muted">File Size</p>
              <p className="text-white text-sm mt-1">{formatFileSize(book.fileSize)}</p>
            </div>
          </div>

          {book.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {book.tags.map((tag) => (
                <span key={tag} className="badge bg-vault-surface border border-vault-border text-vault-muted">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {showPreview && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
              <PDFViewer fileUrl={resolveAssetUrl(book.fileUrl)} bookId={book._id} />
            </motion.div>
          )}

          <ReviewSection book={book} onReviewAdded={loadBook} />
        </motion.div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-6">You Might Also Like</h2>
          <BookGrid books={related} loading={false} />
        </div>
      )}
    </div>
  );
};

export default BookDetailsPage;
