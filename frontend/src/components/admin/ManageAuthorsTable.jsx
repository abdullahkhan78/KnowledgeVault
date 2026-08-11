import React, { useState } from "react";
import toast from "react-hot-toast";
import { FiEdit2, FiTrash2, FiPlus, FiX } from "react-icons/fi";
import { resolveAssetUrl, getInitials } from "../../utils/helpers";
import bookApi from "../../api/bookApi";

const emptyForm = { name: "", bio: "", nationality: "" };

const ManageAuthorsTable = ({ authors, loading, onUpdate }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [photo, setPhoto] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleEdit = (author) => {
    setEditingId(author._id);
    setForm({ name: author.name, bio: author.bio || "", nationality: author.nationality || "" });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm(emptyForm);
    setPhoto(null);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (photo) formData.append("photo", photo);

      if (editingId) {
        await bookApi.updateAuthor(editingId, formData);
        toast.success("Author updated");
      } else {
        await bookApi.createAuthor(formData);
        toast.success("Author created");
      }
      resetForm();
      onUpdate();
    } catch (err) {
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (author) => {
    if (!window.confirm(`Delete author "${author.name}"?`)) return;
    try {
      await bookApi.deleteAuthor(author._id);
      toast.success("Author deleted");
      onUpdate();
    } catch (err) {}
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white font-mono">✍️ Manage Authors</h3>
        <button onClick={() => (showForm ? resetForm() : setShowForm(true))} className="btn-primary flex items-center gap-2 text-sm">
          {showForm ? <FiX size={15} /> : <FiPlus size={15} />}
          {showForm ? "Close" : "Add Author"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Name *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="label">Nationality</label>
              <input value={form.nationality} onChange={(e) => setForm({ ...form, nationality: e.target.value })} className="input-field" />
            </div>
          </div>
          <div>
            <label className="label">Bio</label>
            <textarea rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="input-field resize-none" />
          </div>
          <div>
            <label className="label">Photo</label>
            <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} className="text-sm text-vault-muted" />
          </div>
          <button type="submit" disabled={submitting} className="btn-primary text-sm">
            {submitting ? "Saving..." : editingId ? "Update Author" : "Create Author"}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading && <p className="text-vault-muted text-sm">Loading authors...</p>}
        {!loading && authors.length === 0 && <p className="text-vault-muted text-sm">No authors yet</p>}
        {authors.map((a) => (
          <div key={a._id} className="glass-card p-4 flex items-center gap-3">
            {a.photo ? (
              <img src={resolveAssetUrl(a.photo)} alt="" className="w-12 h-12 rounded-full object-cover" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-vault-primary to-vault-secondary flex items-center justify-center text-sm font-bold text-white">
                {getInitials(a.name)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm truncate">{a.name}</p>
              <p className="text-xs text-vault-muted">{a.bookCount} books</p>
            </div>
            <div className="flex gap-1">
              <button onClick={() => handleEdit(a)} className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-primary">
                <FiEdit2 size={13} />
              </button>
              <button onClick={() => handleDelete(a)} className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-danger">
                <FiTrash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageAuthorsTable;
