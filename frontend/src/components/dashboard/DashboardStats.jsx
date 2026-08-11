import React from "react";
import { motion } from "framer-motion";

const DashboardStats = ({ stats }) => {
  const cards = [
    { label: "Books Read", value: stats.booksRead, icon: "📖", color: "from-vault-primary to-vault-secondary" },
    { label: "Wishlist", value: stats.wishlistCount, icon: "❤️", color: "from-pink-500 to-rose-500" },
    { label: "Downloads Used", value: `${stats.downloadsUsed}/${stats.downloadLimit}`, icon: "⬇️", color: "from-vault-accent to-vault-primary" },
    { label: "Plan", value: stats.plan, icon: "⭐", color: "from-vault-warning to-orange-500" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="glass-card p-5 relative overflow-hidden"
        >
          <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br ${card.color} opacity-20 blur-xl`} />
          <span className="text-2xl">{card.icon}</span>
          <p className="text-2xl font-bold text-white mt-2 capitalize">{card.value}</p>
          <p className="text-xs text-vault-muted mt-1">{card.label}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default DashboardStats;
