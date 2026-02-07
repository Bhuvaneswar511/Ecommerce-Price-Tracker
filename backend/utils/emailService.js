const nodemailer = require("nodemailer");

// Email configuration
// For development, you can use Gmail or any SMTP service
// For production, use services like SendGrid, AWS SES, etc.

const EMAIL_CONFIG = {
  service: "gmail", // or "smtp.gmail.com"
  auth: {
    user: process.env.EMAIL_USER || "your-email@gmail.com", // Your email
    pass: process.env.EMAIL_PASSWORD || "your-app-password", // App password (not regular password)
  },
};

// Create transporter
let transporter = null;

function getTransporter() {
  if (!transporter) {
    try {
      transporter = nodemailer.createTransport(EMAIL_CONFIG);
      console.log("✅ Email transporter initialized");
    } catch (error) {
      console.error("❌ Failed to initialize email transporter:", error.message);
    }
  }
  return transporter;
}

/**
 * Send price drop alert email
 */
async function sendPriceDropAlert(userEmail, product, oldPrice, newPrice) {
  try {
    const transporter = getTransporter();
    
    if (!transporter) {
      console.error("Email transporter not available");
      return false;
    }

    const priceDrop = oldPrice - newPrice;
    const percentDrop = ((priceDrop / oldPrice) * 100).toFixed(2);

    const mailOptions = {
      from: EMAIL_CONFIG.auth.user,
      to: userEmail,
      subject: `🎉 Price Drop Alert: ${product.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4CAF50;">🎉 Great News! Price Dropped!</h2>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0;">${product.name}</h3>
            
            <div style="margin: 15px 0;">
              <p style="margin: 5px 0;">
                <strong>Previous Price:</strong> 
                <span style="text-decoration: line-through; color: #999;">₹${oldPrice.toLocaleString()}</span>
              </p>
              <p style="margin: 5px 0;">
                <strong>New Price:</strong> 
                <span style="color: #4CAF50; font-size: 24px; font-weight: bold;">₹${newPrice.toLocaleString()}</span>
              </p>
              <p style="margin: 5px 0;">
                <strong>You Save:</strong> 
                <span style="color: #4CAF50; font-weight: bold;">₹${priceDrop.toLocaleString()} (${percentDrop}%)</span>
              </p>
            </div>

            ${newPrice <= product.target ? `
              <div style="background: #4CAF50; color: white; padding: 10px; border-radius: 5px; margin-top: 15px;">
                ✅ Price is now below your threshold of ₹${product.target.toLocaleString()}!
              </div>
            ` : ''}
          </div>

          <a href="${product.url}" 
             style="display: inline-block; background: #2196F3; color: white; padding: 12px 30px; 
                    text-decoration: none; border-radius: 5px; margin: 10px 0;">
            View Product
          </a>

          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            You're receiving this email because you're tracking this product on Price Tracker.
          </p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Price drop email sent to ${userEmail}:`, info.messageId);
    return true;
  } catch (error) {
    console.error("Failed to send email:", error.message);
    return false;
  }
}

/**
 * Send test email to verify configuration
 */
async function sendTestEmail(toEmail) {
  try {
    const transporter = getTransporter();
    
    if (!transporter) {
      throw new Error("Email transporter not available");
    }

    const mailOptions = {
      from: EMAIL_CONFIG.auth.user,
      to: toEmail,
      subject: "Test Email - Price Tracker",
      html: `
        <h2>✅ Email Configuration Working!</h2>
        <p>Your price tracker email notifications are set up correctly.</p>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Test email sent:", info.messageId);
    return true;
  } catch (error) {
    console.error("Failed to send test email:", error.message);
    throw error;
  }
}

module.exports = {
  sendPriceDropAlert,
  sendTestEmail,
};
