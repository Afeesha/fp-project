const express  = require("express");
const router   = express.Router();
const multer   = require("multer");
const { uploadImage } = require("../controllers/uploadController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const storage = multer.memoryStorage();
const upload  = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

router.post("/", protect, adminOnly, upload.single("image"), uploadImage);

module.exports = router;