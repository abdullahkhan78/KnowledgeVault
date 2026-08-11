import axiosInstance from "./axiosInstance";

export const userApi = {
  getProfile: () => axiosInstance.get("/users/profile"),
  updateProfile: (formData) =>
    axiosInstance.put("/users/profile", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  changePassword: (payload) => axiosInstance.put("/users/change-password", payload),
  deleteAccount: () => axiosInstance.delete("/users/account"),

  getWishlist: () => axiosInstance.get("/wishlist"),
  addToWishlist: (bookId) => axiosInstance.post(`/wishlist/${bookId}`),
  removeFromWishlist: (bookId) => axiosInstance.delete(`/wishlist/${bookId}`),

  getBookmarks: () => axiosInstance.get("/bookmarks"),
  addBookmark: (bookId, payload) => axiosInstance.post(`/bookmarks/${bookId}`, payload),
  removeBookmark: (bookId) => axiosInstance.delete(`/bookmarks/${bookId}`),

  getReadingHistory: () => axiosInstance.get("/history/reading"),
  getDownloadHistory: () => axiosInstance.get("/history/downloads"),

  getSubscriptionStatus: () => axiosInstance.get("/subscription/status"),
  upgradePlan: () => axiosInstance.post("/subscription/upgrade"),
  cancelPlan: () => axiosInstance.post("/subscription/cancel"),

  getNotifications: () => axiosInstance.get("/notifications"),
  markNotificationRead: (id) => axiosInstance.put(`/notifications/${id}/read`),
  deleteNotification: (id) => axiosInstance.delete(`/notifications/${id}`),
};

export default userApi;
