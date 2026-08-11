const asyncHandler = require("../utils/asyncHandler");
const Book = require("../models/Book");
const ReadingHistory = require("../models/ReadingHistory");
const Wishlist = require("../models/Wishlist");

/**
 * Simple, explainable recommendation engine (no external ML service needed):
 * 1. Look at the user's reading history + wishlist to find their top categories.
 * 2. Recommend published books from those categories the user hasn't read yet.
 * 3. Fill remaining slots with globally popular books (views + downloads).
 * This keeps things fast, deterministic, and easy to reason about.
 */
const getRecommendations = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const limit = Number(req.query.limit) || 12;

  const [readHistory, wishlistItems] = await Promise.all([
    ReadingHistory.find({ user: userId }).select("book"),
    Wishlist.find({ user: userId }).select("book"),
  ]);

  const interactedBookIds = [
    ...readHistory.map((h) => h.book),
    ...wishlistItems.map((w) => w.book),
  ];

  let categoryIds = [];
  if (interactedBookIds.length > 0) {
    const interactedBooks = await Book.find({ _id: { $in: interactedBookIds } }).select("category");
    const categoryFrequency = {};
    interactedBooks.forEach((b) => {
      const catId = b.category.toString();
      categoryFrequency[catId] = (categoryFrequency[catId] || 0) + 1;
    });
    categoryIds = Object.entries(categoryFrequency)
      .sort((a, b) => b[1] - a[1])
      .map(([catId]) => catId);
  }

  let recommendations = [];

  if (categoryIds.length > 0) {
    recommendations = await Book.find({
      status: "published",
      category: { $in: categoryIds },
      _id: { $nin: interactedBookIds },
    })
      .populate("author", "name")
      .populate("category", "name")
      .sort("-ratingAvg -downloads")
      .limit(limit);
  }

  // Fill remaining slots with popular books not already included
  if (recommendations.length < limit) {
    const excludeIds = [...interactedBookIds, ...recommendations.map((b) => b._id)];
    const fillerCount = limit - recommendations.length;

    const popularBooks = await Book.find({
      status: "published",
      _id: { $nin: excludeIds },
    })
      .populate("author", "name")
      .populate("category", "name")
      .sort("-views -downloads")
      .limit(fillerCount);

    recommendations = [...recommendations, ...popularBooks];
  }

  res.status(200).json({
    success: true,
    basis: categoryIds.length > 0 ? "reading_history_and_popularity" : "popularity_only",
    count: recommendations.length,
    recommendations,
  });
});

module.exports = { getRecommendations };
