const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  name:     String,
  image:    String,
  price:    Number,
  quantity: Number,
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [orderItemSchema],
  shippingAddress: {
    street:  String,
    city:    String,
    state:   String,
    pincode: String,
    phone:   String,
  },
  totalAmount:   { type: Number, required: true },
  // ✅ CHANGED: added "UPI" to enum, removed "Razorpay"
  paymentMethod: { type: String, enum: ["COD", "UPI"], default: "COD" },
  // ✅ CHANGED: removed razorpay fields, added UPI fields
  transactionId: { type: String, default: "" },
  upiId:         { type: String, default: "" },
  isPaid:        { type: Boolean, default: false },
  paidAt:        { type: Date },
  status: {
    type: String,
    enum: ["Pending","Confirmed","Out for Delivery","Delivered","Cancelled"],
    default: "Pending",
  },
  deliveredAt: Date,
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);