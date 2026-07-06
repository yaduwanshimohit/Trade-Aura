const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const authenticateToken = require("../middleware/auth");

// GET all contact inquiries (Protected)
// GET /api/inquiries
router.get("/", authenticateToken, async (req, res) => {
  try {
    const inquiries = await Contact.find().sort({ timestamp: -1 });
    return res.json({
      success: true,
      data: inquiries
    });
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    return res.status(500).json({
      success: false,
      message: "Server error retrieving inquiries. Please try again."
    });
  }
});

// UPDATE contact inquiry (Protected)
// PUT /api/inquiries/:id
router.put("/:id", authenticateToken, async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  const { id } = req.params;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Please fill out all required fields: Name, Email, and Message."
    });
  }

  try {
    const updatedInquiry = await Contact.findByIdAndUpdate(
      id,
      { name, email, phone: phone || "N/A", subject: subject || "No Subject", message },
      { new: true, runValidators: true }
    );

    if (!updatedInquiry) {
      return res.status(444).json({
        success: false,
        message: "Inquiry not found."
      });
    }

    console.log(`[API] Updated inquiry ID ${id} in MongoDB`);
    return res.json({
      success: true,
      message: "Inquiry updated successfully.",
      data: updatedInquiry
    });
  } catch (error) {
    console.error("Error updating inquiry:", error);
    return res.status(500).json({
      success: false,
      message: "Server error updating inquiry. Please try again."
    });
  }
});

// DELETE contact inquiry (Protected)
// DELETE /api/inquiries/:id
router.delete("/:id", authenticateToken, async (req, res) => {
  const { id } = req.params;

  try {
    const deletedInquiry = await Contact.findByIdAndDelete(id);

    if (!deletedInquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found."
      });
    }

    console.log(`[API] Deleted inquiry ID ${id} from MongoDB`);
    return res.json({
      success: true,
      message: "Inquiry deleted successfully."
    });
  } catch (error) {
    console.error("Error deleting inquiry:", error);
    return res.status(500).json({
      success: false,
      message: "Server error deleting inquiry. Please try again."
    });
  }
});

module.exports = router;
