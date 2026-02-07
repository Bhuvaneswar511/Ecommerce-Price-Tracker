const express = require("express");
const router = express.Router();

const Alert = require("../models/Alert");

// ✅ GET ALL ALERTS
// GET → /api/alerts
router.get("/", async (req, res) => {
  try {
    const alerts = await Alert.find();
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch alerts" });
  }
});

module.exports = router;
