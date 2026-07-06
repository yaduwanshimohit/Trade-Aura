const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Register Endpoint
// POST /api/auth/register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Please fill out all fields: Name, Email, and Password."
    });
  }

  try {
    // Check duplication in MongoDB
    const userExists = await User.findOne({ email: email.toLowerCase() });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "An account with this email address already exists."
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword
    });

    await newUser.save();

    console.log(`[API] Registered new subscriber in MongoDB: ${name} (${email})`);

    res.status(201).json({
      success: true,
      message: "Account created successfully! Please login to continue."
    });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({
      success: false,
      message: "Server error during registration. Please try again."
    });
  }
});

// Login Endpoint
// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Please enter your Email and Password."
    });
  }

  try {
    // Query User from MongoDB
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address or password."
      });
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address or password."
      });
    }

    // Sign JWT
    const jwtSecret = process.env.JWT_SECRET || "trade_aura_secret_jwt_key_2026";
    const token = jwt.sign(
      { id: user._id, name: user.name, email: user.email, role: user.role },
      jwtSecret,
      { expiresIn: "24h" }
    );

    console.log(`[API] User logged in successfully: ${user.name}`);

    res.json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Error logging in user:", error);
    res.status(500).json({
      success: false,
      message: "Server error during login. Please try again."
    });
  }
});

module.exports = router;
