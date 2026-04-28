const express = require("express");
const router  = express.Router();
const { createOrder, getMyOrders, cancelOrder } = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

router.post("/",              protect, createOrder);   // place order
router.get("/my",             protect, getMyOrders);   // ✅ get my orders
router.put("/:id/cancel",     protect, cancelOrder);   // ✅ cancel order

module.exports = router;