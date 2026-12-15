require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { User, Service, Office } = require("./models");
const data = require("./data");

async function seed() {
  if (!process.env.MONGO_URI) {
    console.log("MONGO_URI missing. Copy .env.example to .env and add your MongoDB URI first.");
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected for seed");

  // Replace the service/office catalogue with the verified dataset.
  // User-generated queue reports and reports are left untouched.
  await Promise.all([Service.deleteMany({}), Office.deleteMany({})]);
  await Service.insertMany(data.services);
  await Office.insertMany(data.offices);

  const adminEmail = (process.env.SEED_ADMIN_EMAIL || "").trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "";
  if (adminEmail && adminPassword) {
    if (adminPassword.length < 8) {
      console.error("SEED_ADMIN_PASSWORD must be at least 8 characters.");
      process.exit(1);
    }
    await User.findOneAndUpdate(
      { email: adminEmail },
      {
        name: process.env.SEED_ADMIN_NAME || "Administrator",
        role: "admin",
        passwordHash: await bcrypt.hash(adminPassword, 12),
      },
      { upsert: true }
    );
    console.log("Admin user ready:", adminEmail);
  } else {
    console.log("No admin created. Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in server/.env, then rerun `npm run seed`.");
  }

  console.log(`Seed complete: ${data.services.length} services, ${data.offices.length} offices (verified ${data.LAST_VERIFIED})`);
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
