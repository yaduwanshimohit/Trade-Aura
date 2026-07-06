require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/contact", require("./routes/contact"));
app.use("/api/data", require("./routes/data"));
app.use("/api/inquiries", require("./routes/inquiries"));

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "UP", message: "Server is running smoothly." });
});

// Start Server
app.listen(PORT, () => {
  console.log(`[Server] Express server running on port ${PORT}`);
});
