require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const alertRoutes = require("./routes/alertRoutes");
const { startPriceUpdateJob } = require("./jobs/priceUpdateJob");

const app = express();

// ✅ MUST BE BEFORE ROUTES
app.use(cors());
app.use(express.json());   // 🔥 THIS WAS MISSING

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/alerts", alertRoutes);

// MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/price_tracker")
  .then(() => {
    console.log("🔥 THIS BACKEND IS RUNNING 🔥");
    // Start the price update cron job
    startPriceUpdateJob();
  })
  .catch((err) => console.log(err));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
