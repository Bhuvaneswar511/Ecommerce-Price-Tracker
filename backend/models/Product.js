const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  url: String,
  platform: String, // amazon, flipkart, ajio
  price: Number,
  currentPrice: Number,
  target: Number,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  priceHistory: [
    {
      price: Number,
      date: { type: Date, default: Date.now },
    },
  ],
  lastChecked: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Product", productSchema);
