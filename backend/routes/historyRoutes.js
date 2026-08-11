const express = require("express");
const router = express.Router();

const { getReadingHistory, getDownloadHistory } = require("../controllers/historyController");
const { protect } = require("../middleware/authMiddleware");

router.get("/reading", protect, getReadingHistory);
router.get("/downloads", protect, getDownloadHistory);

module.exports = router;
