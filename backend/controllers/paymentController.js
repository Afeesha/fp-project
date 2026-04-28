const Order = require("../models/Order");

const verifyDummyPayment = async (req, res) => {
  try {
    const { transactionId, upiId, amount, orderId } = req.body;

    if (!transactionId || transactionId.trim().length < 12) {
      return res.status(400).json({
        success: false,
        message: "Invalid Transaction ID. Must be at least 12 digits.",
      });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    // ✅ FIXED: use isPaid instead of paymentStatus
    order.isPaid        = true;
    order.paidAt        = new Date();
    order.paymentMethod = "UPI";
    order.transactionId = transactionId;
    order.upiId         = upiId;

    await order.save();

    res.json({ success: true, message: "Payment verified successfully" });
  } catch (err) {
    console.log("Payment Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { verifyDummyPayment };