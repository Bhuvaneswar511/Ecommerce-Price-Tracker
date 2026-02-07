const express = require("express");
const Product = require("../models/Product");
const auth = require("../middleware/authMiddleware");
const { scrapePrice } = require("../utils/priceScraper");
const { runPriceUpdateNow, updateProductPrice } = require("../jobs/priceUpdateJob");

const router = express.Router();

// Helper function to detect platform from URL
function detectPlatform(url) {
  if (url.includes("amazon")) return "amazon";
  if (url.includes("flipkart")) return "flipkart";
  if (url.includes("ajio")) return "ajio";
  return "unknown";
}


// ADD PRODUCT
router.post("/", auth, async (req, res) => {
  try {
    const { url, target } = req.body;
    
    console.log("🔍 Scraping price from:", url);
    
    // Scrape the actual price from the URL
    const scrapedData = await scrapePrice(url);
    
    if (!scrapedData) {
      return res.status(400).json({ 
        message: "Failed to scrape price. Please check the URL and try again." 
      });
    }
    
    const { price: scrapedPrice, name: productName } = scrapedData;
    
    // Detect platform
    const platform = detectPlatform(url);
    
    console.log("✅ Scraped price:", scrapedPrice, "for product:", productName);
    
    const product = new Product({
      name: productName,
      url,
      platform,
      price: scrapedPrice,
      currentPrice: scrapedPrice,
      target,
      userId: req.user.id,
      priceHistory: [
        {
          price: scrapedPrice,
          date: new Date(),
        },
      ],
    });

    await product.save();
    res.json(product);
  } catch (error) {
    console.error("Add product error:", error);
    res.status(500).json({ message: "Failed to add product" });
  }
});

// GET USER PRODUCTS
router.get("/", auth, async (req, res) => {
  const products = await Product.find({ userId: req.user.id });
  res.json(products);
});

// DELETE PRODUCT
router.delete("/:id", auth, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

// GET PRICE HISTORY
router.get("/price-history/:id", auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    // Format price history for chart
    const history = product.priceHistory.map((item) => ({
      date: new Date(item.date).toLocaleDateString("en-IN"),
      price: item.price,
    }));
    
    res.json(history);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch price history" });
  }
});

// MANUALLY UPDATE PRICES (for testing)
router.post("/update-prices", auth, async (req, res) => {
  try {
    await runPriceUpdateNow();
    res.json({ message: "Price update triggered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update prices" });
  }
});

// UPDATE SINGLE PRODUCT PRICE (for testing)
router.post("/update-price/:id", auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    await updateProductPrice(product);
    
    // Fetch updated product
    const updatedProduct = await Product.findById(req.params.id);
    res.json(updatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update product price" });
  }
});

module.exports = router;
