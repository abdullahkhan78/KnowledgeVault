const express = require("express");
const router = express.Router();

const { getAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor } = require("../controllers/authorController");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Simple single-image upload just for author photos (reuses covers dir)
const coversDir = path.join(__dirname, "..", "uploads", "covers");
if (!fs.existsSync(coversDir)) fs.mkdirSync(coversDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, coversDir),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `author-${unique}${path.extname(file.originalname)}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

router.get("/", getAuthors);
router.get("/:id", getAuthorById);
router.post("/", protect, admin, upload.single("photo"), createAuthor);
router.put("/:id", protect, admin, upload.single("photo"), updateAuthor);
router.delete("/:id", protect, admin, deleteAuthor);

module.exports = router;
