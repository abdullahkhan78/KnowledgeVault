import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiGlobe } from "react-icons/fi";
import bookApi from "../api/bookApi";
import { resolveAssetUrl, getInitials } from "../utils/helpers";
import BookGrid from "../components/book/BookGrid";
import Loader from "../components/common/Loader";

const AuthorDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [author, setAuthor] = useState(null);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await bookApi.getAuthorById(id);
        setAuthor(data.author);
        setBooks(data.books);
      } catch (err) {
        navigate("/books");
      } finally {
        setLoading(false);
      }
    };
    load();
    window.scrollTo(0, 0);
  }, [id, navigate]);

  if (loading) return <Loader fullScreen />;
  if (!author) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-vault-muted hover:text-white text-sm mb-6 transition-colors"
      >
        <FiArrowLeft size={16} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
        {author.photo ? (
          <img src={resolveAssetUrl(author.photo)} alt={author.name} className="w-28 h-28 rounded-full object-cover border-2 border-vault-primary" />
        ) : (
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-vault-primary to-vault-secondary flex items-center justify-center text-3xl font-bold text-white">
            {getInitials(author.name)}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold text-white">{author.name}</h1>
          {author.nationality && (
            <p className="flex items-center justify-center sm:justify-start gap-1.5 text-vault-muted text-sm mt-1">
              <FiGlobe size={14} /> {author.nationality}
            </p>
          )}
          <p className="text-vault-muted mt-3 leading-relaxed">{author.bio || "No biography available yet."}</p>
        </div>
      </motion.div>

      <div className="mt-10">
        <h2 className="text-xl font-bold text-white mb-6">Books by {author.name}</h2>
        <BookGrid books={books} loading={false} emptyMessage="No books published by this author yet." />
      </div>
    </div>
  );
};

export default AuthorDetailsPage;
