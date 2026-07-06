const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// Contact Submit Endpoint
// POST /api/contact
router.post("/", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Please fill out all required fields: Name, Email, and Message.",
    });
  }

  try {
    const newContact = new Contact({
      name,
      email,
      phone: phone || "N/A",
      subject: subject || "No Subject",
      message
    });

    await newContact.save();

    console.log(`[API] Saved contact submission in MongoDB from ${name} (${email})`);

    return res.status(201).json({
      success: true,
      message: "Thank you for reaching out! Your message has been recorded and we will get back to you shortly.",
      data: newContact
    });
  } catch (error) {
    console.error("Error saving contact submission:", error);
    res.status(500).json({
      success: false,
      message: "Server error saving submission. Please try again."
    });
  }
});

module.exports = router;
