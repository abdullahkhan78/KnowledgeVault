import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiUsers, FiBook, FiTag, FiUser, FiStar, FiDownload } from "react-icons/fi";
import { resolveAssetUrl, formatDate } from "../../utils/helpers";

const StatCard = ({ icon: Icon, label, value, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-card p-5 relative overflow-hidden"
  >
    <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br ${color} opacity-20 blur-xl`} />
    <Icon className="text-vault-primary" size={22} />
    <p className="text-2xl font-bold text-white mt-2">{value}</p>
    <p className="text-xs text-vault-muted mt-1">{label}</p>
  </motion.div>
);

const AdminOverview = ({ data }) => {
  if (!data) return null;
  const { stats, recentUsers, recentBooks, topBooks } = data;

  const cards = [
    { icon: FiUsers, label: "Total Users", value: stats.totalUsers, color: "from-vault-primary to-vault-secondary" },
    { icon: FiBook, label: "Total Books", value: stats.totalBooks, color: "from-vault-accent to-vault-primary" },
    { icon: FiTag, label: "Categories", value: stats.totalCategories, color: "from-emerald-500 to-teal-500" },
    { icon: FiUser, label: "Authors", value: stats.totalAuthors, color: "from-orange-500 to-vault-warning" },
    { icon: FiStar, label: "Premium Users", value: stats.premiumUsers, color: "from-vault-warning to-pink-500" },
    { icon: FiDownload, label: "Total Downloads", value: stats.totalDownloads, color: "from-vault-secondary to-vault-accent" },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c, i) => (
          <StatCard key={c.label} {...c} delay={i * 0.06} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-white font-mono mb-4">👥 Recent Users</h3>
          <div className="space-y-3">
            {recentUsers?.map((u) => (
              <div key={u._id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-white truncate">{u.name}</span>
                  <span className="text-vault-muted text-xs truncate">{u.email}</span>
                </div>
                <span className="badge bg-vault-surface text-vault-muted text-[10px] shrink-0 capitalize">{u.plan}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-white font-mono mb-4">📚 Recently Added Books</h3>
          <div className="space-y-3">
            {recentBooks?.map((b) => (
              <div key={b._id} className="flex items-center gap-3">
                <img src={resolveAssetUrl(b.coverImage)} alt="" className="w-8 h-11 object-cover rounded" />
                <div className="flex-1 min-w-0">
                  <Link to={`/books/${b._id}`} className="text-sm text-white hover:text-vault-primary truncate block">
                    {b.title}
                  </Link>
                  <p className="text-xs text-vault-muted">{formatDate(b.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-white font-mono mb-4">🔥 Top Performing Books</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-vault-muted border-b border-vault-border">
                <th className="pb-2 font-normal">Title</th>
                <th className="pb-2 font-normal">Downloads</th>
                <th className="pb-2 font-normal">Views</th>
                <th className="pb-2 font-normal">Rating</th>
              </tr>
            </thead>
            <tbody>
              {topBooks?.map((b) => (
                <tr key={b._id} className="border-b border-vault-border/50 last:border-0">
                  <td className="py-2.5 text-white">{b.title}</td>
                  <td className="py-2.5 text-vault-muted">{b.downloads}</td>
                  <td className="py-2.5 text-vault-muted">{b.views}</td>
                  <td className="py-2.5 text-vault-muted">⭐ {b.ratingAvg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
