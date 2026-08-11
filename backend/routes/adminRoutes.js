const express = require("express");
const router = express.Router();

const {
  getDashboard,
  getAllUsers,
  updateUser,
  deleteUser,
  getAnalytics,
  getReports,
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// All admin routes require authentication + admin role
router.use(protect, admin);

router.get("/dashboard", getDashboard);
router.get("/users", getAllUsers);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
router.get("/analytics", getAnalytics);
router.get("/reports", getReports);

module.exports = router;
