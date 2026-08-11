import React from "react";
import { motion } from "framer-motion";
import { FiDownload, FiTrendingUp, FiUsers } from "react-icons/fi";
import { formatDate } from "../../utils/helpers";

const ReportsPanel = ({ report }) => {
  if (!report) return null;
  const { totalStats, topBooksByDownloads, topCategories, topReaders } = report;

  return (
    <div className="space-y-6">
      <div className="glass-card p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-white font-mono">📊 Platform Report</h3>
          <p className="text-xs text-vault-muted mt-1">Generated on {formatDate(totalStats.generatedAt)}</p>
        </div>
        <div className="flex gap-6 text-sm">
          <div>
            <p className="text-white font-bold text-lg">{totalStats.totalUsers}</p>
            <p className="text-vault-muted text-xs">Users</p>
          </div>
          <div>
            <p className="text-white font-bold text-lg">{totalStats.totalBooks}</p>
            <p className="text-vault-muted text-xs">Books</p>
          </div>
          <div>
            <p className="text-white font-bold text-lg">{totalStats.totalDownloads}</p>
            <p className="text-vault-muted text-xs">Downloads</p>
          </div>
          <div>
            <p className="text-white font-bold text-lg">{totalStats.premiumUsers}</p>
            <p className="text-vault-muted text-xs">Premium</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-white font-mono mb-4 flex items-center gap-2">
          <FiDownload size={15} /> Top Books by Downloads
        </h3>
        <div className="space-y-2">
          {topBooksByDownloads?.map((b, i) => (
            <motion.div
              key={b._id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center justify-between text-sm py-2 border-b border-vault-border/50 last:border-0"
            >
              <span className="text-white">
                <span className="text-vault-muted mr-2">#{i + 1}</span>
                {b.title} <span className="text-vault-muted">— {b.author?.name}</span>
              </span>
              <span className="text-vault-primary font-mono">{b.downloads} DLs</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-white font-mono mb-4 flex items-center gap-2">
            <FiTrendingUp size={15} /> Top Categories
          </h3>
          <div className="space-y-2">
            {topCategories?.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-sm py-1.5">
                <span className="text-white">{c.name}</span>
                <span className="text-vault-muted">
                  {c.bookCount} books • {c.totalDownloads} DLs
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-white font-mono mb-4 flex items-center gap-2">
            <FiUsers size={15} /> Top Readers
          </h3>
          <div className="space-y-2">
            {topReaders?.map((r) => (
              <div key={r.email} className="flex items-center justify-between text-sm py-1.5">
                <span className="text-white truncate">{r.name}</span>
                <span className="text-vault-muted">{r.downloadCount} downloads</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPanel;
