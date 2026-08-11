const asyncHandler = require("../utils/asyncHandler");
const Bookmark = require("../models/Bookmark");
const Book = require("../models/Book");

// @desc    Get user's bookmarks
// @route   GET /api/bookmarks
// @access  Private
const getBookmarks = asyncHandler(async (req, res) => {
  const bookmarks = await Bookmark.find({ user: req.user._id })
    .populate({
      path: "book",
      populate: [{ path: "author", select: "name" }],
    })
    .sort("-updatedAt");

  res.status(200).json({ success: true, count: bookmarks.length, bookmarks });
});

// @desc    Add/update a bookmark for a book
// @route   POST /api/bookmarks/:bookId
// @access  Private
const addBookmark = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.bookId);
  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  const { page, note } = req.body;

  const bookmark = await Bookmark.findOneAndUpdate(
    { user: req.user._id, book: book._id },
    { page: page || 1, note: note || "" },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  res.status(201).json({ success: true, message: "Bookmark saved", bookmark });
});

// @desc    Remove a bookmark
// @route   DELETE /api/bookmarks/:bookId
// @access  Private
const removeBookmark = asyncHandler(async (req, res) => {
  const bookmark = await Bookmark.findOneAndDelete({ user: req.user._id, book: req.params.bookId });
  if (!bookmark) {
    res.status(404);
    throw new Error("Bookmark not found");
  }
  res.status(200).json({ success: true, message: "Bookmark removed" });
});

module.exports = { getBookmarks, addBookmark, removeBookmark };
