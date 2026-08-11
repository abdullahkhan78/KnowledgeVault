import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import axiosInstance from "../api/axiosInstance";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("kv_token") || null);
  const [loading, setLoading] = useState(true);

  const fetchMe = useCallback(async () => {
    if (!localStorage.getItem("kv_token")) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await axiosInstance.get("/auth/me");
      setUser(data.user);
    } catch (err) {
      localStorage.removeItem("kv_token");
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  const login = async (email, password) => {
    const { data } = await axiosInstance.post("/auth/login", { email, password });
    localStorage.setItem("kv_token", data.token);
    setToken(data.token);
    setUser(data.user);
    toast.success(data.message || "Welcome back!");
    return data.user;
  };

  const register = async (name, email, password) => {
    const { data } = await axiosInstance.post("/auth/register", { name, email, password });
    localStorage.setItem("kv_token", data.token);
    setToken(data.token);
    setUser(data.user);
    toast.success(data.message || "Registration successful!");
    return data.user;
  };

  const logout = async () => {
    try {
      await axiosInstance.post("/auth/logout");
    } catch (err) {
      // ignore network errors on logout
    }
    localStorage.removeItem("kv_token");
    setToken(null);
    setUser(null);
    toast.success("Logged out successfully");
  };

  const updateUserLocal = (updatedUser) => {
    setUser((prev) => ({ ...prev, ...updatedUser }));
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
    login,
    register,
    logout,
    refreshUser: fetchMe,
    updateUserLocal,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export default AuthContext;
