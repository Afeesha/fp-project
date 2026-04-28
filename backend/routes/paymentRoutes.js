const express = require("express");
const router  = express.Router();
const { verifyDummyPayment } = require("../controllers/paymentController");
const { protect } = require("../middleware/authMiddleware");

router.post("/upi/verify", protect, verifyDummyPayment);

module.exports = router;