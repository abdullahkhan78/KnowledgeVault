import React from "react";
import { Link } from "react-router-dom";
import { FiClock } from "react-icons/fi";
import { resolveAssetUrl, formatDate } from "../../utils/helpers";

const ReadingHistoryPanel = ({ history, loading }) => {
  if (loading) return <p className="text-vault-muted text-sm">Loading reading history...</p>;

  if (!history || history.length === 0) {
    return (
      <div className="glass-card p-10 text-center">
        <FiClock className="mx-auto text-vault-muted mb-3" size={32} />
        <p className="text-vault-muted">No reading history yet. Start reading a book!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {history.map((entry) => (
        <div key={entry._id} className="glass-card p-4 flex items-center gap-4">
          <img src={resolveAssetUrl(entry.book?.coverImage)} alt="" className="w-12 h-16 object-cover rounded-lg shrink-0" />
          <div className="flex-1 min-w-0">
            <Link to={`/books/${entry.book?._id}`} className="font-medium text-white text-sm hover:text-vault-primary truncate block">
              {entry.book?.title}
            </Link>
            <p className="text-xs text-vault-muted mt-1">Last read {formatDate(entry.lastReadAt)}</p>
            <div className="w-full h-1.5 bg-vault-border rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-vault-primary to-vault-accent rounded-full"
                style={{ width: `${entry.progress || 0}%` }}
              />
            </div>
          </div>
          <span className="text-xs font-mono text-vault-muted shrink-0">{entry.progress || 0}%</span>
        </div>
      ))}
    </div>
  );
};

export default ReadingHistoryPanel;
