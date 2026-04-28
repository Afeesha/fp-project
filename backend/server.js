const express  = require("express");
const mongoose = require("mongoose");
const cors     = require("cors");
const dotenv   = require("dotenv");
dotenv.config();

const app = express();

// ✅ cors declared only ONCE
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:5001"],
  credentials: true
}));

app.use(express.json());

app.use("/api/auth",     require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart",     require("./routes/cartRoutes"));
app.use("/api/orders",   require("./routes/orderRoutes"));
app.use("/api/payment",  require("./routes/paymentRoutes"));
app.use("/api/upload",   require("./routes/uploadRoutes"));

app.get("/", (req, res) => res.json({ message: "QuickMart API running 🚀" }));

app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message || "Server Error" });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server on port ${process.env.PORT}`)
    );
  })
  .catch((err) => { console.error(err); process.exit(1); });