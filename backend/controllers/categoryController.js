const asyncHandler = require("../utils/asyncHandler");
const Category = require("../models/Category");
const Book = require("../models/Book");

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort("name");

  // Attach book count per category
  const withCounts = await Promise.all(
    categories.map(async (cat) => {
      const count = await Book.countDocuments({ category: cat._id, status: "published" });
      return { ...cat.toObject(), bookCount: count };
    })
  );

  res.status(200).json({ success: true, count: withCounts.length, categories: withCounts });
});

// @desc    Create category
// @route   POST /api/categories
// @access  Private/Admin
const createCategory = asyncHandler(async (req, res) => {
  const { name, description, icon } = req.body;

  const exists = await Category.findOne({ name });
  if (exists) {
    res.status(400);
    throw new Error("Category already exists");
  }

  const category = await Category.create({ name, description, icon });
  res.status(201).json({ success: true, message: "Category created", category });
});

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Private/Admin
const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  category.name = req.body.name || category.name;
  category.description = req.body.description ?? category.description;
  category.icon = req.body.icon || category.icon;

  await category.save();
  res.status(200).json({ success: true, message: "Category updated", category });
});

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private/Admin
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  const booksUsingCategory = await Book.countDocuments({ category: category._id });
  if (booksUsingCategory > 0) {
    res.status(400);
    throw new Error("Cannot delete category — books are assigned to it");
  }

  await category.deleteOne();
  res.status(200).json({ success: true, message: "Category deleted" });
});

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };
