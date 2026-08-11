import React from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Pagination = ({ page, pages, onPageChange }) => {
  if (!pages || pages <= 1) return null;

  const pageNumbers = [];
  const maxVisible = 5;
  let start = Math.max(1, page - Math.floor(maxVisible / 2));
  let end = Math.min(pages, start + maxVisible - 1);
  if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1);

  for (let i = start; i <= end; i++) pageNumbers.push(i);

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="p-2 rounded-lg bg-vault-surface border border-vault-border text-vault-muted hover:text-white hover:border-vault-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        <FiChevronLeft size={18} />
      </button>

      {start > 1 && (
        <>
          <button onClick={() => onPageChange(1)} className="w-10 h-10 rounded-lg text-sm text-vault-muted hover:text-white">
            1
          </button>
          {start > 2 && <span className="text-vault-muted">…</span>}
        </>
      )}

      {pageNumbers.map((num) => (
        <button
          key={num}
          onClick={() => onPageChange(num)}
          className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
            num === page
              ? "bg-gradient-to-r from-vault-primary to-vault-secondary text-white shadow-glow"
              : "bg-vault-surface border border-vault-border text-vault-muted hover:text-white hover:border-vault-primary"
          }`}
        >
          {num}
        </button>
      ))}

      {end < pages && (
        <>
          {end < pages - 1 && <span className="text-vault-muted">…</span>}
          <button onClick={() => onPageChange(pages)} className="w-10 h-10 rounded-lg text-sm text-vault-muted hover:text-white">
            {pages}
          </button>
        </>
      )}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= pages}
        className="p-2 rounded-lg bg-vault-surface border border-vault-border text-vault-muted hover:text-white hover:border-vault-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        <FiChevronRight size={18} />
      </button>
    </div>
  );
};

export default Pagination;
