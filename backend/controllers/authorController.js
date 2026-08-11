const asyncHandler = require("../utils/asyncHandler");
const Author = require("../models/Author");
const Book = require("../models/Book");

// @desc    Get all authors
// @route   GET /api/authors
// @access  Public
const getAuthors = asyncHandler(async (req, res) => {
  const authors = await Author.find().sort("name");

  const withCounts = await Promise.all(
    authors.map(async (a) => {
      const count = await Book.countDocuments({ author: a._id, status: "published" });
      return { ...a.toObject(), bookCount: count };
    })
  );

  res.status(200).json({ success: true, count: withCounts.length, authors: withCounts });
});

// @desc    Get single author with their books
// @route   GET /api/authors/:id
// @access  Public
const getAuthorById = asyncHandler(async (req, res) => {
  const author = await Author.findById(req.params.id);
  if (!author) {
    res.status(404);
    throw new Error("Author not found");
  }

  const books = await Book.find({ author: author._id, status: "published" }).select(
    "title coverImage ratingAvg downloads"
  );

  res.status(200).json({ success: true, author, books });
});

// @desc    Create author
// @route   POST /api/authors
// @access  Private/Admin
const createAuthor = asyncHandler(async (req, res) => {
  const { name, bio, nationality } = req.body;

  const exists = await Author.findOne({ name });
  if (exists) {
    res.status(400);
    throw new Error("Author already exists");
  }

  const photo = req.file ? `/uploads/covers/${req.file.filename}` : "";
  const author = await Author.create({ name, bio, nationality, photo });
  res.status(201).json({ success: true, message: "Author created", author });
});

// @desc    Update author
// @route   PUT /api/authors/:id
// @access  Private/Admin
const updateAuthor = asyncHandler(async (req, res) => {
  const author = await Author.findById(req.params.id);
  if (!author) {
    res.status(404);
    throw new Error("Author not found");
  }

  author.name = req.body.name || author.name;
  author.bio = req.body.bio ?? author.bio;
  author.nationality = req.body.nationality ?? author.nationality;
  if (req.file) author.photo = `/uploads/covers/${req.file.filename}`;

  await author.save();
  res.status(200).json({ success: true, message: "Author updated", author });
});

// @desc    Delete author
// @route   DELETE /api/authors/:id
// @access  Private/Admin
const deleteAuthor = asyncHandler(async (req, res) => {
  const author = await Author.findById(req.params.id);
  if (!author) {
    res.status(404);
    throw new Error("Author not found");
  }

  const booksUsingAuthor = await Book.countDocuments({ author: author._id });
  if (booksUsingAuthor > 0) {
    res.status(400);
    throw new Error("Cannot delete author — books are assigned to them");
  }

  await author.deleteOne();
  res.status(200).json({ success: true, message: "Author deleted" });
});

module.exports = { getAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor };
