const mongoose = require("mongoose");

const connectDB = async () => {
  const mongodbUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/trade_aura";
  try {
    await mongoose.connect(mongodbUri);
    console.log(`[MongoDB] Connected successfully to: ${mongodbUri}`);
  } catch (err) {
    console.error("[MongoDB] Connection error:", err);
    console.log("[MongoDB] Please verify MongoDB is installed and running locally on port 27017.");
  }
};

module.exports = connectDB;
