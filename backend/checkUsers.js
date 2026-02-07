const mongoose = require("mongoose");
const User = require("./models/User");

mongoose
  .connect("mongodb://127.0.0.1:27017/price_tracker")
  .then(async () => {
    console.log("✅ Connected to MongoDB");
    
    const users = await User.find({});
    console.log("\n📋 Total users in database:", users.length);
    
    users.forEach(user => {
      console.log({
        id: user._id,
        name: user.name,
        email: user.email
      });
    });
    
    // Check specifically for your email
    const testUser = await User.findOne({ email: "first@gmail.com" });
    console.log("\n🔍 Looking for 'first@gmail.com':", testUser ? "FOUND" : "NOT FOUND");
    
    mongoose.connection.close();
  })
  .catch(err => console.error("❌ Error:", err));
