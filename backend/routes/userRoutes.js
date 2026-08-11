const express = require("express");
const router = express.Router();

const { getProfile, updateProfile, changePassword, deleteAccount } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const { updateProfileValidator, changePasswordValidator } = require("../validators/userValidator");
const validate = require("../middleware/validateMiddleware");
const { uploadAvatar } = require("../middleware/uploadMiddleware");

router.get("/profile", protect, getProfile);
router.put("/profile", protect, uploadAvatar, updateProfileValidator, validate, updateProfile);
router.put("/change-password", protect, changePasswordValidator, validate, changePassword);
router.delete("/account", protect, deleteAccount);

module.exports = router;
