const cron = require("node-cron");
const Product = require("../models/Product");
const User = require("../models/User");
const Alert = require("../models/Alert");
const { scrapePrice } = require("../utils/priceScraper");
const { sendPriceDropAlert } = require("../utils/emailService");

/**
 * Update price for a single product
 */
async function updateProductPrice(product) {
  try {
    console.log(`🔄 Checking price for: ${product.name}`);
    
    const scrapedData = await scrapePrice(product.url);
    
    if (!scrapedData) {
      console.log(`❌ Failed to scrape price for: ${product.name}`);
      return;
    }
    
    const { price: newPrice } = scrapedData;
    
    // Only add to history if price has changed
    if (newPrice !== product.currentPrice) {
      const oldPrice = product.currentPrice;
      console.log(`📊 Price changed for ${product.name}: ₹${oldPrice} → ₹${newPrice}`);
      
      product.priceHistory.push({
        price: newPrice,
        date: new Date(),
      });
      
      product.currentPrice = newPrice;
      product.lastChecked = new Date();
      
      await product.save();
      
      console.log(`✅ Updated price for: ${product.name}`);
      
      // Check if price dropped below threshold
      if (newPrice < oldPrice && newPrice <= product.target) {
        console.log(`📧 Price dropped below threshold! Sending alert...`);
        
        try {
          // Get user email
          const user = await User.findById(product.userId);
          
          if (user && user.email) {
            // Send email notification
            await sendPriceDropAlert(user.email, product, oldPrice, newPrice);
            
            // Create alert in database
            const alert = new Alert({
              message: `Price drop alert: ${product.name} is now ₹${newPrice.toLocaleString()} (was ₹${oldPrice.toLocaleString()})`,
            });
            await alert.save();
            
            console.log(`✅ Alert sent to ${user.email}`);
          }
        } catch (emailError) {
          console.error(`❌ Failed to send alert:`, emailError.message);
        }
      }
    } else {
      console.log(`➡️ No price change for: ${product.name}`);
      
      // Update lastChecked even if price didn't change
      product.lastChecked = new Date();
      await product.save();
    }
  } catch (error) {
    console.error(`Error updating price for ${product.name}:`, error.message);
  }
}

/**
 * Update all products' prices
 */
async function updateAllPrices() {
  try {
    console.log("\n🚀 Starting price update job...");
    
    const products = await Product.find({});
    console.log(`📦 Found ${products.length} products to check`);
    
    // Update prices sequentially to avoid overwhelming servers
    for (const product of products) {
      await updateProductPrice(product);
      
      // Add a small delay between requests to be respectful
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
    
    console.log("✅ Price update job completed\n");
  } catch (error) {
    console.error("Price update job error:", error);
  }
}

/**
 * Start the cron job
 * Runs every day at 9:00 AM
 */
function startPriceUpdateJob() {
  // Cron format: minute hour day month weekday
  // "0 9 * * *" = Every day at 9:00 AM
  cron.schedule("0 9 * * *", updateAllPrices);
  
  console.log("⏰ Price update cron job scheduled (runs daily at 9:00 AM)");
}

/**
 * Manual trigger for testing
 */
async function runPriceUpdateNow() {
  console.log("🔧 Manually triggering price update...");
  await updateAllPrices();
}

module.exports = { 
  startPriceUpdateJob, 
  runPriceUpdateNow,
  updateProductPrice,
};
