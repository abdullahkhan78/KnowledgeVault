const express = require("express");
const router = express.Router();

const { getBookmarks, addBookmark, removeBookmark } = require("../controllers/bookmarkController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, getBookmarks);
router.post("/:bookId", protect, addBookmark);
router.delete("/:bookId", protect, removeBookmark);

module.exports = router;
