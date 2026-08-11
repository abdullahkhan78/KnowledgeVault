const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure upload directories exist
const booksDir = path.join(__dirname, "..", "uploads", "books");
const coversDir = path.join(__dirname, "..", "uploads", "covers");
[booksDir, coversDir].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "bookFile") {
      cb(null, booksDir);
    } else if (file.fieldname === "coverImage") {
      cb(null, coversDir);
    } else {
      cb(new Error("Unknown upload field"), null);
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "bookFile") {
    const allowed = [".pdf"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.includes(ext)) {
      return cb(new Error("Only PDF files are allowed for books"), false);
    }
  }

  if (file.fieldname === "coverImage") {
    const allowed = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.includes(ext)) {
      return cb(new Error("Only JPG, PNG or WEBP images are allowed for covers"), false);
    }
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB max
});

// Used on book create/update: expects both a PDF and a cover image
const uploadBookFiles = upload.fields([
  { name: "bookFile", maxCount: 1 },
  { name: "coverImage", maxCount: 1 },
]);

// Used for profile avatar upload
const uploadAvatar = upload.single("avatar");

module.exports = { uploadBookFiles, uploadAvatar };
