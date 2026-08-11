import React from "react";
import BookCard from "./BookCard";
import Loader from "../common/Loader";

const BookGrid = ({ books, loading, emptyMessage = "No books found." }) => {
  if (loading) return <Loader fullScreen={false} size="lg" />;

  if (!books || books.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">📭</div>
        <p className="text-vault-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
      {books.map((book, i) => (
        <BookCard key={book._id} book={book} index={i} />
      ))}
    </div>
  );
};

export default BookGrid;
