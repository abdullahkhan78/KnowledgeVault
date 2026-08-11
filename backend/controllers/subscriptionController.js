const asyncHandler = require("../utils/asyncHandler");
const User = require("../models/User");
const Notification = require("../models/Notification");

// @desc    Get current subscription status
// @route   GET /api/subscription/status
// @access  Private
const getStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const limit = user.getDownloadLimit();

  res.status(200).json({
    success: true,
    subscription: {
      plan: user.plan,
      downloadsUsed: user.downloadsUsed,
      downloadLimit: limit,
      downloadsRemaining: Math.max(limit - user.downloadsUsed, 0),
      planStartDate: user.planStartDate,
      planEndDate: user.planEndDate,
    },
  });
});

// @desc    Upgrade to premium plan
// @route   POST /api/subscription/upgrade
// @access  Private
const upgradePlan = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user.plan === "premium") {
    res.status(400);
    throw new Error("You are already on the Premium plan");
  }

  user.plan = "premium";
  user.planStartDate = new Date();
  user.planEndDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
  await user.save();

  await Notification.create({
    user: user._id,
    title: "Welcome to Premium 🎉",
    message: "Your account has been upgraded to Premium. Enjoy unlimited access!",
    type: "subscription",
  });

  res.status(200).json({ success: true, message: "Upgraded to Premium successfully", plan: user.plan });
});

// @desc    Cancel premium subscription (downgrade to free)
// @route   POST /api/subscription/cancel
// @access  Private
const cancelPlan = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user.plan === "free") {
    res.status(400);
    throw new Error("You are already on the Free plan");
  }

  user.plan = "free";
  user.planEndDate = new Date();
  await user.save();

  await Notification.create({
    user: user._id,
    title: "Subscription cancelled",
    message: "Your Premium subscription has been cancelled. You're now on the Free plan.",
    type: "subscription",
  });

  res.status(200).json({ success: true, message: "Subscription cancelled", plan: user.plan });
});

module.exports = { getStatus, upgradePlan, cancelPlan };
