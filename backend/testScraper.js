const { scrapePrice } = require("./utils/priceScraper");

// Test URLs
const testUrls = [
  "https://www.amazon.in/Apple-iPhone-15-Pro-Max/dp/B0CHX3TW6K",
  "https://www.flipkart.com/apple-iphone-15-pro-max/p/itm1c5c91dd16d05",
];

async function testScraping() {
  console.log("🧪 Testing price scraper...\n");
  
  for (const url of testUrls) {
    console.log(`📍 Testing: ${url}`);
    
    try {
      const result = await scrapePrice(url);
      
      if (result) {
        console.log("✅ Success!");
        console.log(`   Name: ${result.name}`);
        console.log(`   Price: ₹${result.price}`);
      } else {
        console.log("❌ Failed to scrape");
      }
    } catch (error) {
      console.log("❌ Error:", error.message);
    }
    
    console.log("");
  }
}

testScraping();
