require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { User, Service, Office, QueueReport } = require("./models");
const demo = require("./demoData");

async function seed() {
  if (!process.env.MONGO_URI) {
    console.log("MONGO_URI missing. Copy .env.example to .env and add MongoDB Atlas URI first.");
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected for seed");

  await Promise.all([Service.deleteMany({}), Office.deleteMany({}), QueueReport.deleteMany({})]);
  await Service.insertMany(demo.services);
  await Office.insertMany(demo.offices);
  await QueueReport.insertMany(demo.demoQueue.map((q) => ({
    officeName: q.officeName, serviceSlug: q.serviceSlug, waitMinutes: q.waitMinutes,
    crowd: q.crowd, note: q.note, reporterName: "Demo",
    createdAt: new Date(Date.now() - q.minutesAgo * 60000)
  })));

  const users = [
    { name: "Demo Admin", email: "admin@sajilosarkari.demo", password: "admin123", role: "admin" },
    { name: "Demo User", email: "user@sajilosarkari.demo", password: "user123", role: "user" }
  ];
  for (const u of users) {
    await User.findOneAndUpdate(
      { email: u.email },
      { name: u.name, role: u.role, passwordHash: await bcrypt.hash(u.password, 10) },
      { upsert: true }
    );
  }
  console.log(`Seed complete: ${demo.services.length} services, ${demo.offices.length} offices, ${demo.demoQueue.length} queue reports`);
  console.log("Demo admin: admin@sajilosarkari.demo / admin123");
  console.log("Demo user:  user@sajilosarkari.demo / user123");
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
