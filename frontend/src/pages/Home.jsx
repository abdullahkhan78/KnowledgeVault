import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiTrendingUp, FiClock, FiDownload, FiSearch, FiShield, FiCpu } from "react-icons/fi";
import bookApi from "../api/bookApi";
import BookGrid from "../components/book/BookGrid";
import { useAuth } from "../context/AuthContext";

const SectionHeader = ({ icon: Icon, title, subtitle, to }) => (
  <div className="flex items-end justify-between mb-6">
    <div>
      <div className="flex items-center gap-2 text-vault-primary mb-1">
        <Icon size={18} />
        <span className="text-xs font-mono uppercase tracking-widest">{subtitle}</span>
      </div>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
    </div>
    {to && (
      <Link to={to} className="flex items-center gap-1 text-sm text-vault-muted hover:text-vault-primary transition-colors">
        View all <FiArrowRight size={14} />
      </Link>
    )}
  </div>
);

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [trending, setTrending] = useState([]);
  const [recent, setRecent] = useState([]);
  const [mostDownloaded, setMostDownloaded] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHome = async () => {
      try {
        const [trendingRes, recentRes, downloadedRes, catRes] = await Promise.all([
          bookApi.getTrending(),
          bookApi.getRecent(),
          bookApi.getMostDownloaded(),
          bookApi.getCategories(),
        ]);
        setTrending(trendingRes.data.books);
        setRecent(recentRes.data.books);
        setMostDownloaded(downloadedRes.data.books);
        setCategories(catRes.data.categories.slice(0, 8));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadHome();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    window.location.href = `/books?q=${encodeURIComponent(search)}`;
  };

  return (
    <div className="pb-20">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-vault-border">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-vault-primary/20 rounded-full blur-[120px] animate-float pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-vault-accent/10 rounded-full blur-[120px] animate-float pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-vault-primary/10 border border-vault-primary/30 text-vault-primary text-xs font-mono mb-6"
          >
            <FiCpu size={14} /> AI-Powered Smart Recommendations
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold text-white leading-tight"
          >
            Your Knowledge, <br />
            <span className="bg-gradient-to-r from-vault-primary via-vault-secondary to-vault-accent bg-clip-text text-transparent">
              Unlocked & Organized
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-vault-muted text-lg max-w-2xl mx-auto"
          >
            Knowledge Vault is a smart digital library — search thousands of books, preview instantly,
            track your reading, and get AI-curated recommendations built just for you.
          </motion.p>

          <motion.form
            onSubmit={handleSearchSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 max-w-xl mx-auto relative"
          >
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-vault-muted" size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search books, authors, categories..."
              className="w-full pl-12 pr-32 py-4 rounded-2xl bg-vault-card/80 backdrop-blur-xl border border-vault-border text-white placeholder-vault-muted focus:outline-none focus:ring-2 focus:ring-vault-primary/60 focus:border-vault-primary transition-all"
            />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-2.5">
              Search
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4 mt-10"
          >
            {!isAuthenticated && (
              <Link to="/register" className="btn-primary">
                Get Started Free
              </Link>
            )}
            <Link to="/books" className="btn-secondary">
              Browse Library
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES */}
      {categories.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <SectionHeader icon={FiShield} subtitle="Explore" title="Browse by Category" to="/books" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat._id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/books?category=${cat._id}`}
                  className="glass-card p-5 flex flex-col items-center text-center gap-2 hover:border-vault-primary/50 hover:shadow-glow transition-all"
                >
                  <span className="text-3xl">{cat.icon}</span>
                  <span className="font-medium text-white text-sm">{cat.name}</span>
                  <span className="text-xs text-vault-muted">{cat.bookCount} books</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* TRENDING */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <SectionHeader icon={FiTrendingUp} subtitle="Hot Right Now" title="Trending Books" to="/books?sort=-views" />
        <BookGrid books={trending} loading={loading} emptyMessage="No trending books yet." />
      </section>

      {/* RECENT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <SectionHeader icon={FiClock} subtitle="Fresh Arrivals" title="Recently Added" to="/books?sort=-createdAt" />
        <BookGrid books={recent} loading={loading} emptyMessage="No books added yet." />
      </section>

      {/* MOST DOWNLOADED */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <SectionHeader icon={FiDownload} subtitle="Reader Favorites" title="Most Downloaded" to="/books?sort=-downloads" />
        <BookGrid books={mostDownloaded} loading={loading} emptyMessage="No downloads yet." />
      </section>
    </div>
  );
};

export default Home;
