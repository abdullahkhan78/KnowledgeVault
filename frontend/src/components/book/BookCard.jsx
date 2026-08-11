import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiStar, FiDownload, FiEye } from "react-icons/fi";
import { resolveAssetUrl, truncateText } from "../../utils/helpers";

const BookCard = ({ book, index = 0 }) => {
  if (!book) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
      whileHover={{ y: -6 }}
      className="group"
    >
      <Link to={`/books/${book._id}`} className="block glass-card overflow-hidden hover:border-vault-primary/50 hover:shadow-glow transition-all duration-300">
        <div className="relative aspect-[3/4] overflow-hidden bg-vault-surface">
          <img
            src={resolveAssetUrl(book.coverImage)}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vault-bg via-transparent to-transparent opacity-60" />

          {book.isPremium && (
            <span className="absolute top-2.5 right-2.5 badge bg-vault-warning text-vault-bg font-bold shadow-lg">
              ⭐ Premium
            </span>
          )}

          <div className="absolute bottom-2.5 left-2.5 flex items-center gap-2">
            {book.ratingAvg > 0 && (
              <span className="badge bg-vault-bg/80 backdrop-blur-sm text-white flex items-center gap-1">
                <FiStar className="text-vault-warning" size={11} fill="currentColor" /> {book.ratingAvg}
              </span>
            )}
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-white text-sm line-clamp-2 group-hover:text-vault-primary transition-colors min-h-[2.5rem]">
            {book.title}
          </h3>
          <p className="text-xs text-vault-muted mt-1 truncate">{book.author?.name || "Unknown Author"}</p>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-vault-border">
            <span className="badge bg-vault-primary/10 text-vault-primary text-[10px]">
              {book.category?.name || "General"}
            </span>
            <div className="flex items-center gap-2.5 text-vault-muted">
              <span className="flex items-center gap-1 text-[11px]">
                <FiEye size={12} /> {book.views || 0}
              </span>
              <span className="flex items-center gap-1 text-[11px]">
                <FiDownload size={12} /> {book.downloads || 0}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default BookCard;
