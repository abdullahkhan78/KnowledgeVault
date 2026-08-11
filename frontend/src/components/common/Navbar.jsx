import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiBell,
  FiUser,
  FiLogOut,
  FiSettings,
  FiGrid,
  FiBookOpen,
  FiShield,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationContext";
import { getInitials, resolveAssetUrl } from "../../utils/helpers";
import { NOTIFICATION_ICONS } from "../../utils/constants";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Browse Books", path: "/books" },
];

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { notifications, unreadCount, fetchNotifications, markAsRead } = useNotifications();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const profileRef = useRef(null);
  const bellRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isAuthenticated) fetchNotifications();
  }, [isAuthenticated, fetchNotifications]);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
    setBellOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (bellRef.current && !bellRef.current.contains(e.target)) setBellOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-vault-bg/80 border-b border-vault-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.08 }}
              className="w-9 h-9 rounded-lg bg-gradient-to-br from-vault-primary to-vault-accent flex items-center justify-center text-lg font-bold text-white shadow-glow"
            >
              📚
            </motion.div>
            <span className="font-mono font-bold text-lg tracking-tight text-white">
              Knowledge<span className="gradient-text">Vault</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "text-white bg-vault-surface"
                    : "text-vault-muted hover:text-white hover:bg-vault-surface/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {/* Notification Bell */}
                <div className="relative" ref={bellRef}>
                  <button
                    onClick={() => setBellOpen((o) => !o)}
                    className="relative p-2.5 rounded-lg bg-vault-surface border border-vault-border text-vault-muted hover:text-white hover:border-vault-primary transition-all"
                  >
                    <FiBell size={18} />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4.5 h-4.5 min-w-[18px] px-1 rounded-full bg-vault-danger text-white text-[10px] font-bold flex items-center justify-center">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </span>
                    )}
                  </button>

                  <AnimatePresence>
                    {bellOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-80 glass-card p-2 max-h-96 overflow-y-auto"
                      >
                        <p className="px-3 py-2 text-xs font-semibold text-vault-muted uppercase tracking-wider">
                          Notifications
                        </p>
                        {notifications.length === 0 ? (
                          <p className="px-3 py-6 text-center text-sm text-vault-muted">No notifications yet</p>
                        ) : (
                          notifications.slice(0, 8).map((n) => (
                            <button
                              key={n._id}
                              onClick={() => markAsRead(n._id)}
                              className={`w-full text-left px-3 py-2.5 rounded-lg flex gap-2.5 hover:bg-vault-surface transition-colors ${
                                !n.isRead ? "bg-vault-primary/5" : ""
                              }`}
                            >
                              <span className="text-lg">{NOTIFICATION_ICONS[n.type] || "🔔"}</span>
                              <span className="flex-1 min-w-0">
                                <span className="block text-sm text-white font-medium truncate">{n.title}</span>
                                <span className="block text-xs text-vault-muted line-clamp-2">{n.message}</span>
                              </span>
                              {!n.isRead && <span className="w-2 h-2 rounded-full bg-vault-primary mt-1.5 shrink-0" />}
                            </button>
                          ))
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Profile dropdown */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen((o) => !o)}
                    className="flex items-center gap-2 p-1 pr-3 rounded-lg bg-vault-surface border border-vault-border hover:border-vault-primary transition-all"
                  >
                    {user?.avatar ? (
                      <img
                        src={resolveAssetUrl(user.avatar)}
                        alt={user.name}
                        className="w-8 h-8 rounded-md object-cover"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-md bg-gradient-to-br from-vault-primary to-vault-secondary flex items-center justify-center text-xs font-bold text-white">
                        {getInitials(user?.name)}
                      </div>
                    )}
                    <span className="text-sm text-white font-medium max-w-[100px] truncate">{user?.name}</span>
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-56 glass-card p-2"
                      >
                        <div className="px-3 py-2 border-b border-vault-border mb-1">
                          <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                          <p className="text-xs text-vault-muted truncate">{user?.email}</p>
                          <span
                            className={`badge mt-1.5 inline-block ${
                              user?.plan === "premium"
                                ? "bg-vault-warning/15 text-vault-warning"
                                : "bg-vault-border text-vault-muted"
                            }`}
                          >
                            {user?.plan === "premium" ? "⭐ Premium" : "Free Plan"}
                          </span>
                        </div>
                        <Link to="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-vault-text hover:bg-vault-surface">
                          <FiGrid size={16} /> Dashboard
                        </Link>
                        <Link to="/profile" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-vault-text hover:bg-vault-surface">
                          <FiUser size={16} /> Profile
                        </Link>
                        <Link to="/subscription" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-vault-text hover:bg-vault-surface">
                          <FiSettings size={16} /> Subscription
                        </Link>
                        {isAdmin && (
                          <Link to="/admin" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-vault-accent hover:bg-vault-surface">
                            <FiShield size={16} /> Admin Panel
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-vault-danger hover:bg-vault-danger/10 mt-1"
                        >
                          <FiLogOut size={16} /> Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary text-sm">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-white p-2" onClick={() => setMobileOpen((o) => !o)}>
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-vault-border bg-vault-bg"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-vault-text hover:bg-vault-surface"
                >
                  <FiBookOpen size={16} /> {link.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-vault-text hover:bg-vault-surface">
                    <FiGrid size={16} /> Dashboard
                  </Link>
                  <Link to="/profile" className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-vault-text hover:bg-vault-surface">
                    <FiUser size={16} /> Profile
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-vault-accent hover:bg-vault-surface">
                      <FiShield size={16} /> Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-vault-danger hover:bg-vault-danger/10"
                  >
                    <FiLogOut size={16} /> Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-2">
                  <Link to="/login" className="btn-secondary flex-1 text-center text-sm">
                    Login
                  </Link>
                  <Link to="/register" className="btn-primary flex-1 text-center text-sm">
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
