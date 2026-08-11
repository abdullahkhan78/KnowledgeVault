import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { FiEdit2, FiTrash2, FiPlus, FiX } from "react-icons/fi";
import { resolveAssetUrl } from "../../utils/helpers";
import bookApi from "../../api/bookApi";
import UploadBookForm from "../book/UploadBookForm";

const ManageBooksTable = ({ books, loading, onUpdate }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const handleEdit = (book) => {
    setEditingBook(book);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (book) => {
    if (!window.confirm(`Delete "${book.title}"? This will permanently remove the file.`)) return;
    try {
      await bookApi.deleteBook(book._id);
      toast.success("Book deleted");
      onUpdate();
    } catch (err) {}
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingBook(null);
    onUpdate();
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white font-mono">📚 Manage Books</h3>
        <button
          onClick={() => {
            setEditingBook(null);
            setShowForm(!showForm);
          }}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          {showForm ? <FiX size={15} /> : <FiPlus size={15} />}
          {showForm ? "Close Form" : "Add New Book"}
        </button>
      </div>

      {showForm && (
        <UploadBookForm
          existingBook={editingBook}
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setShowForm(false);
            setEditingBook(null);
          }}
        />
      )}

      <div className="glass-card p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-vault-muted border-b border-vault-border">
                <th className="pb-3 font-normal">Book</th>
                <th className="pb-3 font-normal">Category</th>
                <th className="pb-3 font-normal">Access</th>
                <th className="pb-3 font-normal">Downloads</th>
                <th className="pb-3 font-normal">Rating</th>
                <th className="pb-3 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan={6} className="py-6 text-center text-vault-muted">Loading books...</td></tr>
              )}
              {!loading && books.length === 0 && (
                <tr><td colSpan={6} className="py-6 text-center text-vault-muted">No books uploaded yet</td></tr>
              )}
              {books.map((b) => (
                <tr key={b._id} className="border-b border-vault-border/50 last:border-0">
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <img src={resolveAssetUrl(b.coverImage)} alt="" className="w-8 h-11 object-cover rounded" />
                      <div className="min-w-0">
                        <Link to={`/books/${b._id}`} className="text-white hover:text-vault-primary truncate block max-w-[180px]">
                          {b.title}
                        </Link>
                        <p className="text-xs text-vault-muted truncate">{b.author?.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-vault-muted">{b.category?.name}</td>
                  <td className="py-3">
                    <span className={`badge text-[10px] ${b.isPremium ? "bg-vault-warning/20 text-vault-warning" : "bg-vault-surface text-vault-muted"}`}>
                      {b.isPremium ? "Premium" : "Free"}
                    </span>
                  </td>
                  <td className="py-3 text-vault-muted">{b.downloads}</td>
                  <td className="py-3 text-vault-muted">⭐ {b.ratingAvg}</td>
                  <td className="py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button onClick={() => handleEdit(b)} className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-primary">
                        <FiEdit2 size={14} />
                      </button>
                      <button onClick={() => handleDelete(b)} className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-danger">
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageBooksTable;
