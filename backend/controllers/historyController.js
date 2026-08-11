const asyncHandler = require("../utils/asyncHandler");
const ReadingHistory = require("../models/ReadingHistory");
const DownloadHistory = require("../models/DownloadHistory");

// @desc    Get user's reading history
// @route   GET /api/history/reading
// @access  Private
const getReadingHistory = asyncHandler(async (req, res) => {
  const history = await ReadingHistory.find({ user: req.user._id })
    .populate({
      path: "book",
      populate: [{ path: "author", select: "name" }],
    })
    .sort("-lastReadAt");

  res.status(200).json({ success: true, count: history.length, history });
});

// @desc    Get user's download history
// @route   GET /api/history/downloads
// @access  Private
const getDownloadHistory = asyncHandler(async (req, res) => {
  const history = await DownloadHistory.find({ user: req.user._id })
    .populate({
      path: "book",
      populate: [{ path: "author", select: "name" }],
    })
    .sort("-downloadedAt");

  res.status(200).json({ success: true, count: history.length, history });
});

module.exports = { getReadingHistory, getDownloadHistory };
