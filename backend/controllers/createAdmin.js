const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

async function createAdmin() {
  await mongoose.connect(process.env.MONGO_URI);
  
  const collection = mongoose.connection.collection("users");
  
  const existing = await collection.findOne({ email: "admin@shop.com" });
  if (existing) {
    console.log("Admin already exists");
  } else {
    const hashed = await bcrypt.hash("admin123", 12);
    await collection.insertOne({
      name: "Admin",
      email: "admin@shop.com",
      password: hashed,
      role: "admin",
      phone: "",
      address: { street: "", city: "", state: "", pincode: "" },
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log("Admin created successfully!");
  }
  
  mongoose.disconnect();
}

createAdmin().catch(console.log);