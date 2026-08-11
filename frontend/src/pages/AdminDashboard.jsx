import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import adminApi from "../api/adminApi";
import bookApi from "../api/bookApi";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminOverview from "../components/admin/AdminOverview";
import ManageUsersTable from "../components/admin/ManageUsersTable";
import ManageBooksTable from "../components/admin/ManageBooksTable";
import ManageAuthorsTable from "../components/admin/ManageAuthorsTable";
import ManageCategoriesTable from "../components/admin/ManageCategoriesTable";
import AnalyticsCharts from "../components/admin/AnalyticsCharts";
import ReportsPanel from "../components/admin/ReportsPanel";
import Loader from "../components/common/Loader";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  const [dashboardData, setDashboardData] = useState(null);
  const [users, setUsers] = useState([]);
  const [usersPagination, setUsersPagination] = useState({ page: 1, pages: 1 });
  const [usersSearch, setUsersSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [report, setReport] = useState(null);

  const loadOverview = useCallback(async () => {
    const { data } = await adminApi.getDashboard();
    setDashboardData(data);
  }, []);

  const loadUsers = useCallback(async (page = 1, q = "") => {
    const { data } = await adminApi.getAllUsers({ page, q: q || undefined });
    setUsers(data.users);
    setUsersPagination({ page: data.page, pages: data.pages });
  }, []);

  const loadBooks = useCallback(async () => {
    const { data } = await bookApi.getBooks({ limit: 100, sort: "-createdAt" });
    setBooks(data.books);
  }, []);

  const loadAuthors = useCallback(async () => {
    const { data } = await bookApi.getAuthors();
    setAuthors(data.authors);
  }, []);

  const loadCategories = useCallback(async () => {
    const { data } = await bookApi.getCategories();
    setCategories(data.categories);
  }, []);

  const loadAnalytics = useCallback(async () => {
    const { data } = await adminApi.getAnalytics();
    setAnalytics(data);
  }, []);

  const loadReports = useCallback(async () => {
    const { data } = await adminApi.getReports();
    setReport(data.report);
  }, []);

  const loadTabData = useCallback(
    async (tab) => {
      setLoading(true);
      try {
        if (tab === "overview") await loadOverview();
        else if (tab === "users") await loadUsers(1, usersSearch);
        else if (tab === "books") await loadBooks();
        else if (tab === "authors") await loadAuthors();
        else if (tab === "categories") await loadCategories();
        else if (tab === "analytics") await loadAnalytics();
        else if (tab === "reports") await loadReports();
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [loadOverview, loadUsers, loadBooks, loadAuthors, loadCategories, loadAnalytics, loadReports, usersSearch]
  );

  useEffect(() => {
    loadTabData(activeTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-2">🛡️ Admin Control Panel</h1>
        <p className="text-vault-muted mt-1">Manage the entire Knowledge Vault platform</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="flex-1 min-w-0">
          {loading ? (
            <Loader fullScreen={false} size="lg" />
          ) : (
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              {activeTab === "overview" && <AdminOverview data={dashboardData} />}

              {activeTab === "users" && (
                <ManageUsersTable
                  users={users}
                  loading={loading}
                  pagination={usersPagination}
                  onPageChange={(page) => loadUsers(page, usersSearch)}
                  onSearch={(q) => {
                    setUsersSearch(q);
                    loadUsers(1, q);
                  }}
                  onUpdate={() => loadUsers(usersPagination.page, usersSearch)}
                />
              )}

              {activeTab === "books" && <ManageBooksTable books={books} loading={loading} onUpdate={loadBooks} />}

              {activeTab === "authors" && <ManageAuthorsTable authors={authors} loading={loading} onUpdate={loadAuthors} />}

              {activeTab === "categories" && (
                <ManageCategoriesTable categories={categories} loading={loading} onUpdate={loadCategories} />
              )}

              {activeTab === "analytics" && <AnalyticsCharts data={analytics} />}

              {activeTab === "reports" && <ReportsPanel report={report} />}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
