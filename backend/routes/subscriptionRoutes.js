const express = require("express");
const router = express.Router();

const { getStatus, upgradePlan, cancelPlan } = require("../controllers/subscriptionController");
const { protect } = require("../middleware/authMiddleware");

router.get("/status", protect, getStatus);
router.post("/upgrade", protect, upgradePlan);
router.post("/cancel", protect, cancelPlan);

module.exports = router;
