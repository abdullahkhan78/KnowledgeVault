const fs = require("fs");
const path = require("path");
const asyncHandler = require("../utils/asyncHandler");
const Book = require("../models/Book");
const DownloadHistory = require("../models/DownloadHistory");
const ReadingHistory = require("../models/ReadingHistory");
const Notification = require("../models/Notification");
const APIFeatures = require("../utils/apiFeatures");

// @desc    Get all books (search, filter, sort, paginate)
// @route   GET /api/books
// @access  Public
const getBooks = asyncHandler(async (req, res) => {
  const baseQuery = Book.find({ status: "published" })
    .populate("author", "name slug photo")
    .populate("category", "name slug icon");

  const features = new APIFeatures(baseQuery, req.query)
    .search(["title", "description", "tags"])
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const books = await features.query;

  const countQuery = new APIFeatures(Book.find({ status: "published" }), req.query)
    .search(["title", "description", "tags"])
    .filter();
  const total = await countQuery.query.countDocuments();

  res.status(200).json({
    success: true,
    count: books.length,
    total,
    page: features.pagination.page,
    pages: Math.ceil(total / features.pagination.limit),
    books,
  });
});

// @desc    Get single book by id
// @route   GET /api/books/:id
// @access  Public
const getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id)
    .populate("author", "name slug photo bio")
    .populate("category", "name slug icon")
    .populate("reviews.user", "name avatar");

  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  book.views += 1;
  await book.save();

  res.status(200).json({ success: true, book });
});

// @desc    Create a new book (with cover + pdf upload)
// @route   POST /api/books
// @access  Private/Admin
const createBook = asyncHandler(async (req, res) => {
  const { title, description, author, category, language, isbn, publishedYear, isPremium, tags } = req.body;

  if (!req.files || !req.files.bookFile || !req.files.coverImage) {
    res.status(400);
    throw new Error("Both book PDF and cover image are required");
  }

  const bookFile = req.files.bookFile[0];
  const coverImage = req.files.coverImage[0];

  const book = await Book.create({
    title,
    description,
    author,
    category,
    language: language || "English",
    isbn: isbn || "",
    publishedYear: publishedYear || undefined,
    isPremium: isPremium === "true" || isPremium === true,
    tags: tags ? tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    coverImage: `/uploads/covers/${coverImage.filename}`,
    fileUrl: `/uploads/books/${bookFile.filename}`,
    fileSize: bookFile.size,
    uploadedBy: req.user._id,
  });

  res.status(201).json({ success: true, message: "Book uploaded successfully", book });
});

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Private/Admin
const updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  const fields = ["title", "description", "author", "category", "language", "isbn", "publishedYear", "status"];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) book[field] = req.body[field];
  });

  if (req.body.isPremium !== undefined) {
    book.isPremium = req.body.isPremium === "true" || req.body.isPremium === true;
  }
  if (req.body.tags) {
    book.tags = req.body.tags.split(",").map((t) => t.trim()).filter(Boolean);
  }

  if (req.files?.coverImage) {
    book.coverImage = `/uploads/covers/${req.files.coverImage[0].filename}`;
  }
  if (req.files?.bookFile) {
    book.fileUrl = `/uploads/books/${req.files.bookFile[0].filename}`;
    book.fileSize = req.files.bookFile[0].size;
  }

  await book.save();
  res.status(200).json({ success: true, message: "Book updated successfully", book });
});

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Private/Admin
const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  // Remove physical files
  const coverPath = path.join(__dirname, "..", book.coverImage);
  const filePath = path.join(__dirname, "..", book.fileUrl);
  [coverPath, filePath].forEach((p) => {
    if (fs.existsSync(p)) fs.unlinkSync(p);
  });

  await book.deleteOne();
  res.status(200).json({ success: true, message: "Book deleted successfully" });
});

// @desc    Get trending books (by views, recent)
// @route   GET /api/books/trending
// @access  Public
const getTrendingBooks = asyncHandler(async (req, res) => {
  const books = await Book.find({ status: "published" })
    .populate("author", "name")
    .populate("category", "name")
    .sort("-views")
    .limit(10);
  res.status(200).json({ success: true, books });
});

// @desc    Get most downloaded books
// @route   GET /api/books/most-downloaded
// @access  Public
const getMostDownloaded = asyncHandler(async (req, res) => {
  const books = await Book.find({ status: "published" })
    .populate("author", "name")
    .populate("category", "name")
    .sort("-downloads")
    .limit(10);
  res.status(200).json({ success: true, books });
});

// @desc    Get recently added books
// @route   GET /api/books/recent
// @access  Public
const getRecentBooks = asyncHandler(async (req, res) => {
  const books = await Book.find({ status: "published" })
    .populate("author", "name")
    .populate("category", "name")
    .sort("-createdAt")
    .limit(10);
  res.status(200).json({ success: true, books });
});

// @desc    Download book (enforces subscription download limit)
// @route   GET /api/books/:id/download
// @access  Private
const downloadBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  const user = req.user;

  if (book.isPremium && user.plan !== "premium") {
    res.status(403);
    throw new Error("This book requires a Premium subscription");
  }

  const limit = user.getDownloadLimit();
  if (user.downloadsUsed >= limit) {
    res.status(403);
    throw new Error(`Download limit reached (${limit}). Upgrade to Premium for more downloads.`);
  }

  user.downloadsUsed += 1;
  await user.save();

  book.downloads += 1;
  await book.save();

  await DownloadHistory.create({ user: user._id, book: book._id });

  await Notification.create({
    user: user._id,
    title: "Download successful",
    message: `You downloaded "${book.title}"`,
    type: "book",
    link: `/books/${book._id}`,
  });

  const filePath = path.join(__dirname, "..", book.fileUrl);
  if (!fs.existsSync(filePath)) {
    res.status(404);
    throw new Error("Book file not found on server");
  }

  res.download(filePath, `${book.title}.pdf`);
});

// @desc    Add a review to a book
// @route   POST /api/books/:id/review
// @access  Private
const addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const book = await Book.findById(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  const alreadyReviewed = book.reviews.find((r) => r.user.toString() === req.user._id.toString());
  if (alreadyReviewed) {
    res.status(400);
    throw new Error("You have already reviewed this book");
  }

  book.reviews.push({ user: req.user._id, rating, comment });
  book.recalculateRating();
  await book.save();

  res.status(201).json({ success: true, message: "Review added successfully", ratingAvg: book.ratingAvg });
});

// @desc    Track reading progress (used by PDF viewer)
// @route   POST /api/books/:id/track-reading
// @access  Private
const trackReading = asyncHandler(async (req, res) => {
  const { progress } = req.body;
  const book = await Book.findById(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  await ReadingHistory.findOneAndUpdate(
    { user: req.user._id, book: book._id },
    { lastReadAt: new Date(), progress: progress || 0 },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  res.status(200).json({ success: true, message: "Reading progress saved" });
});

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getTrendingBooks,
  getMostDownloaded,
  getRecentBooks,
  downloadBook,
  addReview,
  trackReading,
};
