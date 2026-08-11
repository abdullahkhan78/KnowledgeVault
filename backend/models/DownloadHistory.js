const mongoose = require("mongoose");

const downloadHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    downloadedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

downloadHistorySchema.index({ user: 1, downloadedAt: -1 });

module.exports = mongoose.model("DownloadHistory", downloadHistorySchema);
