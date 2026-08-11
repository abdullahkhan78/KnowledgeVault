import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiGrid, FiHeart, FiBookmark, FiClock, FiDownload, FiBell } from "react-icons/fi";
import userApi from "../api/userApi";
import recommendationApi from "../api/recommendationApi";
import { useAuth } from "../context/AuthContext";
import DashboardStats from "../components/dashboard/DashboardStats";
import WishlistPanel from "../components/dashboard/WishlistPanel";
import BookmarkPanel from "../components/dashboard/BookmarkPanel";
import ReadingHistoryPanel from "../components/dashboard/ReadingHistoryPanel";
import DownloadHistoryPanel from "../components/dashboard/DownloadHistoryPanel";
import NotificationPanel from "../components/dashboard/NotificationPanel";
import BookGrid from "../components/book/BookGrid";

const TABS = [
  { key: "overview", label: "Overview", icon: FiGrid },
  { key: "wishlist", label: "Wishlist", icon: FiHeart },
  { key: "bookmarks", label: "Bookmarks", icon: FiBookmark },
  { key: "reading", label: "Reading History", icon: FiClock },
  { key: "downloads", label: "Downloads", icon: FiDownload },
  { key: "notifications", label: "Notifications", icon: FiBell },
];

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  const [wishlist, setWishlist] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [readingHistory, setReadingHistory] = useState([]);
  const [downloadHistory, setDownloadHistory] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [subscription, setSubscription] = useState(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [wl, bm, rh, dh, notif, rec, sub] = await Promise.all([
        userApi.getWishlist(),
        userApi.getBookmarks(),
        userApi.getReadingHistory(),
        userApi.getDownloadHistory(),
        userApi.getNotifications(),
        recommendationApi.getRecommendations(8),
        userApi.getSubscriptionStatus(),
      ]);
      setWishlist(wl.data.wishlist);
      setBookmarks(bm.data.bookmarks);
      setReadingHistory(rh.data.history);
      setDownloadHistory(dh.data.history);
      setNotifications(notif.data.notifications);
      setRecommendations(rec.data.recommendations || []);
      setSubscription(sub.data.subscription);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleMarkRead = async (id) => {
    try {
      await userApi.markNotificationRead(id);
      setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
    } catch (err) {}
  };

  const handleDeleteNotification = async (id) => {
    try {
      await userApi.deleteNotification(id);
      setNotifications((prev) => prev.filter((n) => n._id !== id));
      toast.success("Notification deleted");
    } catch (err) {}
  };

  const stats = {
    booksRead: readingHistory.length,
    wishlistCount: wishlist.length,
    downloadsUsed: subscription?.downloadsUsed ?? user?.downloadsUsed ?? 0,
    downloadLimit: subscription?.downloadLimit ?? "—",
    plan: subscription?.plan ?? user?.plan ?? "free",
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Welcome back, {user?.name?.split(" ")[0]} 👋</h1>
        <p className="text-vault-muted mt-1">Here's what's happening in your Knowledge Vault</p>
      </div>

      <DashboardStats stats={stats} />

      <div className="flex gap-2 overflow-x-auto mt-8 mb-6 pb-2 border-b border-vault-border">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab.key
                ? "bg-vault-card text-vault-primary border-b-2 border-vault-primary"
                : "text-vault-muted hover:text-white"
            }`}
          >
            <tab.icon size={15} /> {tab.label}
            {tab.key === "notifications" && notifications.some((n) => !n.isRead) && (
              <span className="w-1.5 h-1.5 rounded-full bg-vault-danger" />
            )}
          </button>
        ))}
      </div>

      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-white mb-4">🤖 Recommended For You</h2>
              <BookGrid books={recommendations} loading={loading} emptyMessage="Start reading to get personalized recommendations!" />
            </div>
          </div>
        )}
        {activeTab === "wishlist" && <WishlistPanel wishlist={wishlist} loading={loading} onUpdate={loadAll} />}
        {activeTab === "bookmarks" && <BookmarkPanel bookmarks={bookmarks} loading={loading} onUpdate={loadAll} />}
        {activeTab === "reading" && <ReadingHistoryPanel history={readingHistory} loading={loading} />}
        {activeTab === "downloads" && <DownloadHistoryPanel history={downloadHistory} loading={loading} />}
        {activeTab === "notifications" && (
          <NotificationPanel
            notifications={notifications}
            loading={loading}
            onMarkRead={handleMarkRead}
            onDelete={handleDeleteNotification}
          />
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;
