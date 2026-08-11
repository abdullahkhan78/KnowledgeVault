import axios from "axios";
import toast from "react-hot-toast";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});

// Attach JWT token from localStorage to every request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("kv_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Global error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error?.response?.data?.message || "Something went wrong. Please try again.";

    if (error?.response?.status === 401) {
      localStorage.removeItem("kv_token");
      // Only redirect if not already on an auth page
      const authPaths = ["/login", "/register", "/forgot-password"];
      if (!authPaths.some((p) => window.location.pathname.startsWith(p))) {
        toast.error("Session expired. Please log in again.");
        window.location.href = "/login";
      }
    } else {
      toast.error(message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
