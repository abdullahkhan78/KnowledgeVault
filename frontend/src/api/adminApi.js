import axiosInstance from "./axiosInstance";

export const adminApi = {
  getDashboard: () => axiosInstance.get("/admin/dashboard"),
  getAllUsers: (params) => axiosInstance.get("/admin/users", { params }),
  updateUser: (id, payload) => axiosInstance.put(`/admin/users/${id}`, payload),
  deleteUser: (id) => axiosInstance.delete(`/admin/users/${id}`),
  getAnalytics: () => axiosInstance.get("/admin/analytics"),
  getReports: () => axiosInstance.get("/admin/reports"),
};

export default adminApi;
