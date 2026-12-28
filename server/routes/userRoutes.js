const express = require("express");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Protected route
router.get("/me", protect, (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user
  });
});

module.exports = router;