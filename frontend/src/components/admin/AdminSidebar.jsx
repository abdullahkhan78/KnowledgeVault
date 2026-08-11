import React from "react";
import { FiGrid, FiUsers, FiBook, FiTag, FiUser, FiBarChart2, FiFileText } from "react-icons/fi";
import Sidebar from "../common/Sidebar";

/**
 * Wraps the generic Sidebar with admin-specific tab items.
 * Since the admin panel uses in-page tabs (not nested routes),
 * this renders buttons instead of NavLinks.
 */
const AdminSidebar = ({ activeTab, onTabChange }) => {
  const items = [
    { key: "overview", label: "Dashboard", icon: <FiGrid size={16} /> },
    { key: "users", label: "Manage Users", icon: <FiUsers size={16} /> },
    { key: "books", label: "Manage Books", icon: <FiBook size={16} /> },
    { key: "authors", label: "Manage Authors", icon: <FiUser size={16} /> },
    { key: "categories", label: "Manage Categories", icon: <FiTag size={16} /> },
    { key: "analytics", label: "Analytics", icon: <FiBarChart2 size={16} /> },
    { key: "reports", label: "Reports", icon: <FiFileText size={16} /> },
  ];

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="glass-card p-4 lg:sticky lg:top-24">
        <p className="text-xs font-semibold text-vault-muted uppercase tracking-wider px-2 mb-3 font-mono">
          Admin Panel
        </p>
        <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
          {items.map((item) => (
            <button
              key={item.key}
              onClick={() => onTabChange(item.key)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all text-left ${
                activeTab === item.key
                  ? "text-white bg-vault-primary/10 border border-vault-primary/30"
                  : "text-vault-muted hover:text-white hover:bg-vault-surface border border-transparent"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default AdminSidebar;
