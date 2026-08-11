import React from "react";
import { Link } from "react-router-dom";
import { FiDownload } from "react-icons/fi";
import { resolveAssetUrl, formatDate } from "../../utils/helpers";

const DownloadHistoryPanel = ({ history, loading }) => {
  if (loading) return <p className="text-vault-muted text-sm">Loading download history...</p>;

  if (!history || history.length === 0) {
    return (
      <div className="glass-card p-10 text-center">
        <FiDownload className="mx-auto text-vault-muted mb-3" size={32} />
        <p className="text-vault-muted">No downloads yet. Grab your first book!</p>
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
            <p className="text-xs text-vault-muted mt-1">{entry.book?.author?.name}</p>
          </div>
          <span className="text-xs font-mono text-vault-muted shrink-0">{formatDate(entry.downloadedAt)}</span>
        </div>
      ))}
    </div>
  );
};

export default DownloadHistoryPanel;
