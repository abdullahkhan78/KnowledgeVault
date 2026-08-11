import React from "react";
import { motion } from "framer-motion";
import { FiBell, FiTrash2, FiCheck } from "react-icons/fi";
import { formatDate } from "../../utils/helpers";
import { NOTIFICATION_ICONS } from "../../utils/constants";

const NotificationPanel = ({ notifications, loading, onMarkRead, onDelete }) => {
  if (loading) return <p className="text-vault-muted text-sm">Loading notifications...</p>;

  if (!notifications || notifications.length === 0) {
    return (
      <div className="glass-card p-10 text-center">
        <FiBell className="mx-auto text-vault-muted mb-3" size={32} />
        <p className="text-vault-muted">You're all caught up! No notifications yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {notifications.map((n, i) => (
        <motion.div
          key={n._id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          className={`glass-card p-4 flex items-start gap-3 ${!n.isRead ? "border-vault-primary/40" : ""}`}
        >
          <span className="text-xl shrink-0">{NOTIFICATION_ICONS[n.type] || "🔔"}</span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-medium text-white text-sm">{n.title}</p>
              {!n.isRead && <span className="w-2 h-2 rounded-full bg-vault-primary shrink-0" />}
            </div>
            <p className="text-xs text-vault-muted mt-1">{n.message}</p>
            <p className="text-[11px] text-vault-muted/60 mt-1">{formatDate(n.createdAt)}</p>
          </div>
          <div className="flex gap-1 shrink-0">
            {!n.isRead && (
              <button onClick={() => onMarkRead(n._id)} className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-success" title="Mark as read">
                <FiCheck size={14} />
              </button>
            )}
            <button onClick={() => onDelete(n._id)} className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-danger" title="Delete">
              <FiTrash2 size={14} />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default NotificationPanel;
