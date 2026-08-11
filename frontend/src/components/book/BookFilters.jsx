import React, { useEffect, useState } from "react";
import bookApi from "../../api/bookApi";

const BookFilters = ({ filters, onChange }) => {
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const [catRes, authRes] = await Promise.all([bookApi.getCategories(), bookApi.getAuthors()]);
        setCategories(catRes.data.categories);
        setAuthors(authRes.data.authors);
      } catch (err) {
        // silent fail, filters just won't populate
      }
    };
    loadFilters();
  }, []);

  const update = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="glass-card p-5 space-y-6">
      <div>
        <h4 className="text-sm font-semibold text-white mb-3 font-mono">📁 Category</h4>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          <label className="flex items-center gap-2 text-sm text-vault-muted cursor-pointer hover:text-white">
            <input
              type="radio"
              name="category"
              checked={!filters.category}
              onChange={() => update("category", "")}
              className="accent-vault-primary"
            />
            All Categories
          </label>
          {categories.map((cat) => (
            <label key={cat._id} className="flex items-center justify-between gap-2 text-sm text-vault-muted cursor-pointer hover:text-white">
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === cat._id}
                  onChange={() => update("category", cat._id)}
                  className="accent-vault-primary"
                />
                {cat.icon} {cat.name}
              </span>
              <span className="text-xs text-vault-muted/60">{cat.bookCount}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white mb-3 font-mono">✍️ Author</h4>
        <select
          value={filters.author || ""}
          onChange={(e) => update("author", e.target.value)}
          className="input-field text-sm py-2"
        >
          <option value="">All Authors</option>
          {authors.map((a) => (
            <option key={a._id} value={a._id}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white mb-3 font-mono">💎 Access</h4>
        <div className="space-y-1.5">
          {[
            { label: "All Books", value: "" },
            { label: "Free Only", value: "false" },
            { label: "Premium Only", value: "true" },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-2 text-sm text-vault-muted cursor-pointer hover:text-white">
              <input
                type="radio"
                name="isPremium"
                checked={(filters.isPremium || "") === opt.value}
                onChange={() => update("isPremium", opt.value)}
                className="accent-vault-primary"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white mb-3 font-mono">↕️ Sort By</h4>
        <select
          value={filters.sort || "-createdAt"}
          onChange={(e) => update("sort", e.target.value)}
          className="input-field text-sm py-2"
        >
          <option value="-createdAt">Newest First</option>
          <option value="-downloads">Most Downloaded</option>
          <option value="-views">Most Viewed</option>
          <option value="-ratingAvg">Top Rated</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>

      <button
        onClick={() => onChange({ q: filters.q })}
        className="btn-secondary w-full text-sm"
        type="button"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default BookFilters;
