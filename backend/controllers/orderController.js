const Order = require("../models/Order");

// Create Order
const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, totalAmount, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: "Items missing" });
    }

    const order = new Order({
      user:            req.user._id,
      items,
      shippingAddress,
      totalAmount,
      paymentMethod,
    });

    await order.save();
    res.status(201).json(order);

  } catch (err) {
    console.log("ORDER ERROR:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ NEW: Get logged-in user's orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ NEW: Cancel order
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: "Not authorized" });
    }

    if (order.status !== "Pending") {
      return res.status(400).json({ success: false, message: "Only pending orders can be cancelled" });
    }

    order.status = "Cancelled";
    await order.save();
    res.json(order);

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createOrder, getMyOrders, cancelOrder };