const axios = require("axios");
const cheerio = require("cheerio");

// User agent to mimic a real browser
const USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

/**
 * Scrape price from Amazon
 */
async function scrapeAmazon(url) {
  try {
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent": USER_AGENT,
        "Accept-Language": "en-US,en;q=0.9",
      },
      timeout: 10000,
    });

    const $ = cheerio.load(data);
    
    // Amazon price selectors (they change frequently, so we try multiple)
    const selectors = [
      ".a-price-whole",
      "#priceblock_ourprice",
      "#priceblock_dealprice",
      ".a-price .a-offscreen",
      "#corePriceDisplay_desktop_feature_div .a-price-whole",
    ];

    for (const selector of selectors) {
      const priceText = $(selector).first().text().trim();
      if (priceText) {
        // Remove commas and currency symbols, extract number
        const price = parseFloat(priceText.replace(/[^0-9.]/g, ""));
        if (!isNaN(price) && price > 0) {
          return {
            price,
            name: $("span#productTitle").text().trim() || "Amazon Product",
          };
        }
      }
    }

    throw new Error("Price not found on Amazon page");
  } catch (error) {
    console.error("Amazon scraping error:", error.message);
    throw new Error(`Failed to scrape Amazon: ${error.message}`);
  }
}

/**
 * Scrape price from Flipkart
 */
async function scrapeFlipkart(url) {
  try {
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent": USER_AGENT,
        "Accept-Language": "en-US,en;q=0.9",
      },
      timeout: 10000,
    });

    const $ = cheerio.load(data);
    
    // Flipkart price selectors
    const selectors = [
      "div._30jeq3._16Jk6d",
      "div._30jeq3",
      "div._1vC4OE",
    ];

    for (const selector of selectors) {
      const priceText = $(selector).first().text().trim();
      if (priceText) {
        const price = parseFloat(priceText.replace(/[^0-9.]/g, ""));
        if (!isNaN(price) && price > 0) {
          return {
            price,
            name: $("span.B_NuCI").text().trim() || "Flipkart Product",
          };
        }
      }
    }

    throw new Error("Price not found on Flipkart page");
  } catch (error) {
    console.error("Flipkart scraping error:", error.message);
    throw new Error(`Failed to scrape Flipkart: ${error.message}`);
  }
}

/**
 * Main scraping function - detects platform and scrapes accordingly
 */
async function scrapePrice(url) {
  try {
    if (url.includes("amazon")) {
      return await scrapeAmazon(url);
    } else if (url.includes("flipkart")) {
      return await scrapeFlipkart(url);
    } else {
      // For unsupported platforms, return a mock price
      console.warn(`Unsupported platform for URL: ${url}`);
      return {
        price: 10000, // Default mock price
        name: "Unsupported Platform Product",
      };
    }
  } catch (error) {
    console.error("Scraping error:", error.message);
    // Return null on error so we can handle it appropriately
    return null;
  }
}

module.exports = { scrapePrice };
