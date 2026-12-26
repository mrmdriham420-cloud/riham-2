<<<<<<< HEAD
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const dns = require("dns");

// Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

// Import Admin Model
const Admin = require("./AdminModel");

// Connect MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB Connected");

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      email: "admin@gmail.com",
    });

    if (existingAdmin) {
      console.log("⚠️ Admin already exists");
      await mongoose.connection.close();
      return;
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash("admin123", 10);

    // Create Admin
    const admin = new Admin({
      name: "Administrator",
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    // Save Admin
    await admin.save();

    console.log("✅ Admin Created Successfully");
    console.log("📧 Email: admin@gmail.com");
    console.log("🔑 Password: admin123");

    await mongoose.connection.close();
  })
  .catch(async (err) => {
    console.error("❌ MongoDB Error:");
    console.error(err);
    await mongoose.connection.close();
=======
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const dns = require("dns");

// Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

// Import Admin Model
const Admin = require("./AdminModel");

// Connect MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB Connected");

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      email: "admin@gmail.com",
    });

    if (existingAdmin) {
      console.log("⚠️ Admin already exists");
      await mongoose.connection.close();
      return;
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash("admin123", 10);

    // Create Admin
    const admin = new Admin({
      name: "Administrator",
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    // Save Admin
    await admin.save();

    console.log("✅ Admin Created Successfully");
    console.log("📧 Email: admin@gmail.com");
    console.log("🔑 Password: admin123");

    await mongoose.connection.close();
  })
  .catch(async (err) => {
    console.error("❌ MongoDB Error:");
    console.error(err);
    await mongoose.connection.close();
>>>>>>> 1b01f220385f90f3e67c6f419b13f5cc811760d9
  });