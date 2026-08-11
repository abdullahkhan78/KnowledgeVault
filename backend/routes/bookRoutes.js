const express = require("express");
const router = express.Router();

const {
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
} = require("../controllers/bookController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");
const { uploadBookFiles } = require("../middleware/uploadMiddleware");
const { bookValidator, reviewValidator } = require("../validators/bookValidator");
const validate = require("../middleware/validateMiddleware");

// Static/special routes MUST come before /:id to avoid route collisions
router.get("/trending", getTrendingBooks);
router.get("/most-downloaded", getMostDownloaded);
router.get("/recent", getRecentBooks);

router.get("/", getBooks);
router.post("/", protect, admin, uploadBookFiles, bookValidator, validate, createBook);

router.get("/:id", getBookById);
router.put("/:id", protect, admin, uploadBookFiles, updateBook);
router.delete("/:id", protect, admin, deleteBook);

router.get("/:id/download", protect, downloadBook);
router.post("/:id/review", protect, reviewValidator, validate, addReview);
router.post("/:id/track-reading", protect, trackReading);

module.exports = router;
