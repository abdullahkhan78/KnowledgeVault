import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiFilter, FiSearch, FiX } from "react-icons/fi";
import bookApi from "../api/bookApi";
import BookGrid from "../components/book/BookGrid";
import BookFilters from "../components/book/BookFilters";
import Pagination from "../components/common/Pagination";
import { useDebounce } from "../hooks/useDebounce";

const BookListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const [filters, setFilters] = useState({
    q: searchParams.get("q") || "",
    category: searchParams.get("category") || "",
    author: searchParams.get("author") || "",
    isPremium: searchParams.get("isPremium") || "",
    sort: searchParams.get("sort") || "-createdAt",
    page: Number(searchParams.get("page")) || 1,
  });

  const debouncedQuery = useDebounce(filters.q, 400);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        q: debouncedQuery || undefined,
        category: filters.category || undefined,
        author: filters.author || undefined,
        isPremium: filters.isPremium || undefined,
        sort: filters.sort,
        page: filters.page,
        limit: 15,
      };
      const { data } = await bookApi.getBooks(params);
      setBooks(data.books);
      setPagination({ page: data.page, pages: data.pages, total: data.total });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, filters.category, filters.author, filters.isPremium, filters.sort, filters.page]);

  useEffect(() => {
    fetchBooks();
    const params = {};
    if (filters.q) params.q = filters.q;
    if (filters.category) params.category = filters.category;
    if (filters.author) params.author = filters.author;
    if (filters.isPremium) params.isPremium = filters.isPremium;
    if (filters.sort && filters.sort !== "-createdAt") params.sort = filters.sort;
    if (filters.page > 1) params.page = filters.page;
    setSearchParams(params, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchBooks]);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...newFilters, page: 1 });
  };

  const handlePageChange = (page) => {
    setFilters((prev) => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Browse the Library</h1>
        <p className="text-vault-muted mt-1">
          {pagination.total > 0 ? `${pagination.total} books available` : "Discover your next great read"}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-vault-muted" size={18} />
          <input
            type="text"
            value={filters.q}
            onChange={(e) => setFilters((prev) => ({ ...prev, q: e.target.value, page: 1 }))}
            placeholder="Search by title, description, or tags..."
            className="input-field pl-11"
          />
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary flex items-center gap-2 sm:hidden">
          {showFilters ? <FiX size={16} /> : <FiFilter size={16} />}
          Filters
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className={`lg:col-span-1 ${showFilters ? "block" : "hidden"} lg:block`}>
          <div className="lg:sticky lg:top-24">
            <BookFilters filters={filters} onChange={handleFilterChange} />
          </div>
        </aside>

        <div className="lg:col-span-3">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={filters.page}>
            <BookGrid books={books} loading={loading} emptyMessage="No books match your search. Try different filters." />
          </motion.div>
          <Pagination page={pagination.page} pages={pagination.pages} onPageChange={handlePageChange} />
        </div>
      </div>
    </div>
  );
};

export default BookListing;
