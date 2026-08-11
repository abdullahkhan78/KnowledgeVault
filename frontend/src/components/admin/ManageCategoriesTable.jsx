import React, { useState } from "react";
import toast from "react-hot-toast";
import { FiEdit2, FiTrash2, FiPlus, FiX } from "react-icons/fi";
import bookApi from "../../api/bookApi";

const emptyForm = { name: "", description: "", icon: "📁" };

const ManageCategoriesTable = ({ categories, loading, onUpdate }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setForm({ name: cat.name, description: cat.description || "", icon: cat.icon || "📁" });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        await bookApi.updateCategory(editingId, form);
        toast.success("Category updated");
      } else {
        await bookApi.createCategory(form);
        toast.success("Category created");
      }
      resetForm();
      onUpdate();
    } catch (err) {
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (cat) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    try {
      await bookApi.deleteCategory(cat._id);
      toast.success("Category deleted");
      onUpdate();
    } catch (err) {}
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white font-mono">🏷️ Manage Categories</h3>
        <button onClick={() => (showForm ? resetForm() : setShowForm(true))} className="btn-primary flex items-center gap-2 text-sm">
          {showForm ? <FiX size={15} /> : <FiPlus size={15} />}
          {showForm ? "Close" : "Add Category"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="label">Name *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="label">Icon (emoji)</label>
              <input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="input-field" maxLength={4} />
            </div>
          </div>
          <div>
            <label className="label">Description</label>
            <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field resize-none" />
          </div>
          <button type="submit" disabled={submitting} className="btn-primary text-sm">
            {submitting ? "Saving..." : editingId ? "Update Category" : "Create Category"}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading && <p className="text-vault-muted text-sm">Loading categories...</p>}
        {!loading && categories.length === 0 && <p className="text-vault-muted text-sm">No categories yet</p>}
        {categories.map((c) => (
          <div key={c._id} className="glass-card p-4 flex items-center gap-3">
            <span className="text-2xl">{c.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm truncate">{c.name}</p>
              <p className="text-xs text-vault-muted">{c.bookCount} books</p>
            </div>
            <div className="flex gap-1">
              <button onClick={() => handleEdit(c)} className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-primary">
                <FiEdit2 size={13} />
              </button>
              <button onClick={() => handleDelete(c)} className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-danger">
                <FiTrash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageCategoriesTable;
