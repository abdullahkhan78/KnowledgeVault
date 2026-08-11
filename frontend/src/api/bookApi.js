import axiosInstance from "./axiosInstance";

export const bookApi = {
  getBooks: (params) => axiosInstance.get("/books", { params }),
  getBookById: (id) => axiosInstance.get(`/books/${id}`),
  createBook: (formData) =>
    axiosInstance.post("/books", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  updateBook: (id, formData) =>
    axiosInstance.put(`/books/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } }),
  deleteBook: (id) => axiosInstance.delete(`/books/${id}`),
  getTrending: () => axiosInstance.get("/books/trending"),
  getMostDownloaded: () => axiosInstance.get("/books/most-downloaded"),
  getRecent: () => axiosInstance.get("/books/recent"),
  downloadBook: (id) => axiosInstance.get(`/books/${id}/download`, { responseType: "blob" }),
  addReview: (id, payload) => axiosInstance.post(`/books/${id}/review`, payload),
  trackReading: (id, progress) => axiosInstance.post(`/books/${id}/track-reading`, { progress }),

  getCategories: () => axiosInstance.get("/categories"),
  createCategory: (payload) => axiosInstance.post("/categories", payload),
  updateCategory: (id, payload) => axiosInstance.put(`/categories/${id}`, payload),
  deleteCategory: (id) => axiosInstance.delete(`/categories/${id}`),

  getAuthors: () => axiosInstance.get("/authors"),
  getAuthorById: (id) => axiosInstance.get(`/authors/${id}`),
  createAuthor: (formData) =>
    axiosInstance.post("/authors", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  updateAuthor: (id, formData) =>
    axiosInstance.put(`/authors/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } }),
  deleteAuthor: (id) => axiosInstance.delete(`/authors/${id}`),

  getRecommendations: (limit) => axiosInstance.get("/recommendations", { params: { limit } }),
};

export default bookApi;
