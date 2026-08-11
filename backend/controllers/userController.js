const asyncHandler = require("../utils/asyncHandler");
const User = require("../models/User");

// @desc    Get logged in user's profile
// @route   GET /api/users/profile
// @access  Private
const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  res.status(200).json({ success: true, user });
});

// @desc    Update profile (name, email, bio, avatar)
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (req.body.name) user.name = req.body.name;
  if (req.body.bio !== undefined) user.bio = req.body.bio;
  if (req.body.email && req.body.email !== user.email) {
    const emailTaken = await User.findOne({ email: req.body.email });
    if (emailTaken) {
      res.status(400);
      throw new Error("Email already in use");
    }
    user.email = req.body.email;
    user.isVerified = false; // must re-verify new email
  }

  if (req.file) {
    user.avatar = `/uploads/covers/${req.file.filename}`;
  }

  const updated = await user.save();

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    user: {
      id: updated._id,
      name: updated.name,
      email: updated.email,
      role: updated.role,
      isVerified: updated.isVerified,
      plan: updated.plan,
      avatar: updated.avatar,
      bio: updated.bio,
    },
  });
});

// @desc    Change password
// @route   PUT /api/users/change-password
// @access  Private
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select("+password");

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    res.status(401);
    throw new Error("Current password is incorrect");
  }

  user.password = newPassword;
  await user.save();

  res.status(200).json({ success: true, message: "Password changed successfully" });
});

// @desc    Delete own account
// @route   DELETE /api/users/account
// @access  Private
const deleteAccount = asyncHandler(async (req, res) => {
  await User.findByIdAndDelete(req.user._id);
  res.clearCookie("token");
  res.status(200).json({ success: true, message: "Account deleted successfully" });
});

module.exports = { getProfile, updateProfile, changePassword, deleteAccount };
