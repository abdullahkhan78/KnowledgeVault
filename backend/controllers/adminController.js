const asyncHandler = require("../utils/asyncHandler");
const User = require("../models/User");
const Book = require("../models/Book");
const Category = require("../models/Category");
const Author = require("../models/Author");
const DownloadHistory = require("../models/DownloadHistory");

// @desc    Admin dashboard summary stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboard = asyncHandler(async (req, res) => {
  const [totalUsers, totalBooks, totalCategories, totalAuthors, premiumUsers, totalDownloads] = await Promise.all([
    User.countDocuments(),
    Book.countDocuments(),
    Category.countDocuments(),
    Author.countDocuments(),
    User.countDocuments({ plan: "premium" }),
    DownloadHistory.countDocuments(),
  ]);

  const recentUsers = await User.find().sort("-createdAt").limit(5).select("name email plan createdAt avatar");
  const recentBooks = await Book.find()
    .populate("author", "name")
    .sort("-createdAt")
    .limit(5)
    .select("title author coverImage downloads views createdAt");

  const topBooks = await Book.find().sort("-downloads").limit(5).select("title downloads views ratingAvg");

  res.status(200).json({
    success: true,
    stats: {
      totalUsers,
      totalBooks,
      totalCategories,
      totalAuthors,
      premiumUsers,
      freeUsers: totalUsers - premiumUsers,
      totalDownloads,
    },
    recentUsers,
    recentBooks,
    topBooks,
  });
});

// @desc    Get all users (with pagination + search)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 15;
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.q) {
    const regex = new RegExp(req.query.q, "i");
    filter.$or = [{ name: regex }, { email: regex }];
  }
  if (req.query.plan) filter.plan = req.query.plan;
  if (req.query.role) filter.role = req.query.role;

  const [users, total] = await Promise.all([
    User.find(filter).sort("-createdAt").skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: users.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    users,
  });
});

// @desc    Update a user (role, ban status, plan) - admin only
// @route   PUT /api/admin/users/:id
// @access  Private/Admin
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (req.body.role !== undefined) user.role = req.body.role;
  if (req.body.isBanned !== undefined) user.isBanned = req.body.isBanned;
  if (req.body.plan !== undefined) user.plan = req.body.plan;

  await user.save();
  res.status(200).json({ success: true, message: "User updated successfully", user });
});

// @desc    Delete a user - admin only
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user._id.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error("You cannot delete your own admin account");
  }

  await user.deleteOne();
  res.status(200).json({ success: true, message: "User deleted successfully" });
});

// @desc    Platform analytics (growth trends)
// @route   GET /api/admin/analytics
// @access  Private/Admin
const getAnalytics = asyncHandler(async (req, res) => {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const userGrowth = await User.aggregate([
    { $match: { createdAt: { $gte: thirtyDaysAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const downloadTrend = await DownloadHistory.aggregate([
    { $match: { downloadedAt: { $gte: thirtyDaysAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$downloadedAt" } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const categoryDistribution = await Book.aggregate([
    { $group: { _id: "$category", count: { $sum: 1 } } },
    { $lookup: { from: "categories", localField: "_id", foreignField: "_id", as: "category" } },
    { $unwind: "$category" },
    { $project: { name: "$category.name", count: 1, _id: 0 } },
  ]);

  const planDistribution = await User.aggregate([
    { $group: { _id: "$plan", count: { $sum: 1 } } },
  ]);

  res.status(200).json({
    success: true,
    userGrowth,
    downloadTrend,
    categoryDistribution,
    planDistribution,
  });
});

// @desc    Generate a summary report (top books, top categories, top readers)
// @route   GET /api/admin/reports
// @access  Private/Admin
const getReports = asyncHandler(async (req, res) => {
  const topBooksByDownloads = await Book.find()
    .populate("author", "name")
    .populate("category", "name")
    .sort("-downloads")
    .limit(10)
    .select("title author category downloads views ratingAvg");

  const topCategories = await Book.aggregate([
    { $group: { _id: "$category", totalDownloads: { $sum: "$downloads" }, bookCount: { $sum: 1 } } },
    { $lookup: { from: "categories", localField: "_id", foreignField: "_id", as: "category" } },
    { $unwind: "$category" },
    { $project: { name: "$category.name", totalDownloads: 1, bookCount: 1, _id: 0 } },
    { $sort: { totalDownloads: -1 } },
    { $limit: 10 },
  ]);

  const topReaders = await DownloadHistory.aggregate([
    { $group: { _id: "$user", downloadCount: { $sum: 1 } } },
    { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
    { $unwind: "$user" },
    { $project: { name: "$user.name", email: "$user.email", downloadCount: 1, _id: 0 } },
    { $sort: { downloadCount: -1 } },
    { $limit: 10 },
  ]);

  const totalStats = {
    totalUsers: await User.countDocuments(),
    totalBooks: await Book.countDocuments(),
    totalDownloads: await DownloadHistory.countDocuments(),
    premiumUsers: await User.countDocuments({ plan: "premium" }),
    generatedAt: new Date(),
  };

  res.status(200).json({
    success: true,
    report: {
      totalStats,
      topBooksByDownloads,
      topCategories,
      topReaders,
    },
  });
});

module.exports = {
  getDashboard,
  getAllUsers,
  updateUser,
  deleteUser,
  getAnalytics,
  getReports,
};
