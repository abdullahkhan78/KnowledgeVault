const asyncHandler = require("../utils/asyncHandler");
const Wishlist = require("../models/Wishlist");
const Book = require("../models/Book");

// @desc    Get user's wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = asyncHandler(async (req, res) => {
  const items = await Wishlist.find({ user: req.user._id })
    .populate({
      path: "book",
      populate: [
        { path: "author", select: "name" },
        { path: "category", select: "name" },
      ],
    })
    .sort("-createdAt");

  res.status(200).json({ success: true, count: items.length, wishlist: items });
});

// @desc    Add a book to wishlist
// @route   POST /api/wishlist/:bookId
// @access  Private
const addToWishlist = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.bookId);
  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  const exists = await Wishlist.findOne({ user: req.user._id, book: book._id });
  if (exists) {
    res.status(400);
    throw new Error("Book already in wishlist");
  }

  const item = await Wishlist.create({ user: req.user._id, book: book._id });
  res.status(201).json({ success: true, message: "Added to wishlist", item });
});

// @desc    Remove a book from wishlist
// @route   DELETE /api/wishlist/:bookId
// @access  Private
const removeFromWishlist = asyncHandler(async (req, res) => {
  const item = await Wishlist.findOneAndDelete({ user: req.user._id, book: req.params.bookId });
  if (!item) {
    res.status(404);
    throw new Error("Book not found in wishlist");
  }
  res.status(200).json({ success: true, message: "Removed from wishlist" });
});

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
