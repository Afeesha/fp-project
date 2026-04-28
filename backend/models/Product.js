const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true },
  mrp:         { type: Number, required: true },
  category:    { type: String, required: true },
  image:       { type: String, required: true },
  stock:       { type: Number, default: 100 },
  unit:        { type: String, default: "1 pc" },
  brand:       { type: String, default: "" },
  rating:      { type: Number, default: 4.0 },
  isFeatured:  { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);