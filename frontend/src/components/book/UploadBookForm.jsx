import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { FiUploadCloud, FiFile, FiImage } from "react-icons/fi";
import bookApi from "../../api/bookApi";

const initialState = {
  title: "",
  description: "",
  author: "",
  category: "",
  language: "English",
  isbn: "",
  publishedYear: "",
  isPremium: false,
  tags: "",
};

const UploadBookForm = ({ existingBook, onSuccess, onCancel }) => {
  const [form, setForm] = useState(initialState);
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [bookFile, setBookFile] = useState(null);
  const [coverImage, setCoverImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadMeta = async () => {
      const [catRes, authRes] = await Promise.all([bookApi.getCategories(), bookApi.getAuthors()]);
      setCategories(catRes.data.categories);
      setAuthors(authRes.data.authors);
    };
    loadMeta();
  }, []);

  useEffect(() => {
    if (existingBook) {
      setForm({
        title: existingBook.title || "",
        description: existingBook.description || "",
        author: existingBook.author?._id || existingBook.author || "",
        category: existingBook.category?._id || existingBook.category || "",
        language: existingBook.language || "English",
        isbn: existingBook.isbn || "",
        publishedYear: existingBook.publishedYear || "",
        isPremium: existingBook.isPremium || false,
        tags: (existingBook.tags || []).join(", "),
      });
    }
  }, [existingBook]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!existingBook && (!bookFile || !coverImage)) {
      toast.error("Please select both a PDF file and a cover image");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      if (bookFile) formData.append("bookFile", bookFile);
      if (coverImage) formData.append("coverImage", coverImage);

      if (existingBook) {
        await bookApi.updateBook(existingBook._id, formData);
        toast.success("Book updated successfully");
      } else {
        await bookApi.createBook(formData);
        toast.success("Book uploaded successfully");
        setForm(initialState);
        setBookFile(null);
        setCoverImage(null);
      }
      onSuccess?.();
    } catch (err) {
      // error toast handled globally by axios interceptor
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="glass-card p-6 space-y-5"
    >
      <h3 className="text-lg font-semibold text-white font-mono">
        {existingBook ? "✏️ Edit Book" : "📤 Upload New Book"}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Title *</label>
          <input name="title" value={form.title} onChange={handleChange} required className="input-field" />
        </div>
        <div>
          <label className="label">ISBN</label>
          <input name="isbn" value={form.isbn} onChange={handleChange} className="input-field" />
        </div>
      </div>

      <div>
        <label className="label">Description *</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
          rows={4}
          className="input-field resize-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Author *</label>
          <select name="author" value={form.author} onChange={handleChange} required className="input-field">
            <option value="">Select Author</option>
            {authors.map((a) => (
              <option key={a._id} value={a._id}>{a.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Category *</label>
          <select name="category" value={form.category} onChange={handleChange} required className="input-field">
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Language</label>
          <input name="language" value={form.language} onChange={handleChange} className="input-field" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Published Year</label>
          <input
            type="number"
            name="publishedYear"
            value={form.publishedYear}
            onChange={handleChange}
            className="input-field"
          />
        </div>
        <div>
          <label className="label">Tags (comma separated)</label>
          <input name="tags" value={form.tags} onChange={handleChange} placeholder="ai, security, python" className="input-field" />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-vault-text cursor-pointer">
        <input type="checkbox" name="isPremium" checked={form.isPremium} onChange={handleChange} className="accent-vault-primary w-4 h-4" />
        Mark as Premium (requires subscription to download)
      </label>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-vault-border rounded-xl p-6 cursor-pointer hover:border-vault-primary transition-all">
          <FiFile size={24} className="text-vault-primary" />
          <span className="text-sm text-vault-text text-center">
            {bookFile ? bookFile.name : existingBook ? "Replace PDF (optional)" : "Upload Book PDF *"}
          </span>
          <input type="file" accept="application/pdf" hidden onChange={(e) => setBookFile(e.target.files[0])} />
        </label>

        <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-vault-border rounded-xl p-6 cursor-pointer hover:border-vault-primary transition-all">
          <FiImage size={24} className="text-vault-accent" />
          <span className="text-sm text-vault-text text-center">
            {coverImage ? coverImage.name : existingBook ? "Replace Cover (optional)" : "Upload Cover Image *"}
          </span>
          <input type="file" accept="image/*" hidden onChange={(e) => setCoverImage(e.target.files[0])} />
        </label>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={submitting} className="btn-primary flex items-center gap-2">
          <FiUploadCloud size={16} />
          {submitting ? "Saving..." : existingBook ? "Update Book" : "Upload Book"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </motion.form>
  );
};

export default UploadBookForm;
