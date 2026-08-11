const mongoose = require("mongoose");

const readingHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    lastReadAt: { type: Date, default: Date.now },
    progress: { type: Number, default: 0 }, // percentage 0-100
  },
  { timestamps: true }
);

readingHistorySchema.index({ user: 1, book: 1 }, { unique: true });

module.exports = mongoose.model("ReadingHistory", readingHistorySchema);
