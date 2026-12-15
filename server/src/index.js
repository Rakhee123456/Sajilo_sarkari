require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User, Service, Office, QueueReport, SavedChecklist, TokenReminder, Report } = require("./models");
const demo = require("./demoData");
const { registerAiRoutes } = require("./ai");

const app = express();
const PORT = process.env.PORT || 5003;
const JWT_SECRET = process.env.JWT_SECRET || "demo-secret-change-in-production";

app.use(cors());
app.use(express.json({ limit: "1mb" }));
// simple security headers (helmet-ish, no extra dependency)
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  next();
});

let dbConnected = false;
async function connectDB() {
  if (!process.env.MONGO_URI) {
    console.log("MONGO_URI not set. Server running in DEMO mode with built-in demo data.");
    console.log("Copy .env.example to .env and add your MongoDB Atlas URI for full mode.");
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    dbConnected = true;
    console.log("MongoDB connected");
  } catch (e) {
    console.log("MongoDB connection failed:", e.message);
    console.log("Server still running in DEMO mode. Fix MONGO_URI in server/.env");
  }
}

function sign(user) {
  return jwt.sign({ id: user._id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: "7d" });
}
function auth(req, res, next) {
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Login required" });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); }
  catch { return res.status(401).json({ message: "Invalid or expired token" }); }
}
function adminOnly(req, res, next) {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Admin only" });
  next();
}
const wrap = (fn) => (req, res) => fn(req, res).catch((e) => res.status(500).json({ message: e.message }));

app.get("/api/health", (req, res) => res.json({ ok: true, app: "Sajilo Sarkari", dbConnected, demoMode: !dbConnected }));

// ---------- Auth ----------
app.post("/api/auth/register", wrap(async (req, res) => {
  if (!dbConnected) return res.status(503).json({ message: "Demo mode: connect MongoDB to register. Use demo login shown in README after seeding." });
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password required" });
  if (await User.findOne({ email })) return res.status(400).json({ message: "Email already registered" });
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10) });
  res.status(201).json({ token: sign(user), user: { name: user.name, email: user.email, role: user.role } });
}));

app.post("/api/auth/login", wrap(async (req, res) => {
  const { email, password } = req.body;
  // Demo logins work even before seeding, so Rakhee can test admin UI quickly.
  const demoUsers = [
    { email: "admin@sajilosarkari.demo", password: "admin123", name: "Demo Admin", role: "admin" },
    { email: "user@sajilosarkari.demo", password: "user123", name: "Demo User", role: "user" }
  ];
  const d = demoUsers.find((u) => u.email === email && u.password === password);
  if (d && !dbConnected) {
    const fake = { _id: "demo-" + d.role, email: d.email, role: d.role, name: d.name };
    return res.json({ token: sign(fake), user: { name: d.name, email: d.email, role: d.role }, demoMode: true });
  }
  if (!dbConnected) return res.status(503).json({ message: "Demo mode: use demo login from README, or connect MongoDB." });
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash)))
    return res.status(401).json({ message: "Wrong email or password" });
  res.json({ token: sign(user), user: { name: user.name, email: user.email, role: user.role } });
}));

// ---------- Services & Offices ----------
app.get("/api/services", wrap(async (req, res) => {
  const q = (req.query.q || "").toLowerCase();
  let list = dbConnected ? await Service.find().lean() : demo.services;
  if (dbConnected && list.length === 0) list = demo.services;
  if (q) list = list.filter((s) => (s.titleEn + " " + s.titleNe + " " + s.category).toLowerCase().includes(q));
  res.json(list);
}));
app.get("/api/services/:slug", wrap(async (req, res) => {
  let s = dbConnected ? await Service.findOne({ slug: req.params.slug }).lean() : null;
  if (!s) s = demo.services.find((x) => x.slug === req.params.slug);
  if (!s) return res.status(404).json({ message: "Service not found" });
  res.json(s);
}));
app.get("/api/offices", wrap(async (req, res) => {
  let list = dbConnected ? await Office.find().lean() : demo.offices;
  if (dbConnected && list.length === 0) list = demo.offices;
  if (req.query.district) list = list.filter((o) => o.district === req.query.district);
  if (req.query.service) list = list.filter((o) => (o.services || []).includes(req.query.service));
  res.json(list);
}));

// ---------- Queue reports ----------
function withConfidence(reports) {
  const byOffice = {};
  reports.forEach((r) => { byOffice[r.officeName] = (byOffice[r.officeName] || 0) + 1; });
  return reports.map((r) => ({
    ...r,
    confidence: byOffice[r.officeName] >= 3 ? "High" : byOffice[r.officeName] === 2 ? "Medium" : "Low"
  }));
}
app.get("/api/queue", wrap(async (req, res) => {
  const since = new Date(Date.now() - 4 * 60 * 60 * 1000); // fresh < 4 hours
  let list;
  if (dbConnected) {
    list = await QueueReport.find({ status: "visible", createdAt: { $gte: since } }).sort({ createdAt: -1 }).lean();
    if (list.length === 0) list = demoQueueFresh();
  } else list = demoQueueFresh();
  res.json(withConfidence(list));
}));
function demoQueueFresh() {
  return demo.demoQueue.map((q, i) => ({
    _id: "demo-q" + i, officeName: q.officeName, serviceSlug: q.serviceSlug,
    waitMinutes: q.waitMinutes, crowd: q.crowd, note: q.note,
    createdAt: new Date(Date.now() - q.minutesAgo * 60000).toISOString(), status: "visible"
  }));
}
app.post("/api/queue", wrap(async (req, res) => {
  const { officeName, serviceSlug, waitMinutes, crowd, note, reporterName } = req.body;
  if (!officeName || waitMinutes === undefined) return res.status(400).json({ message: "Office and wait time required" });
  if (!dbConnected) return res.status(201).json({ message: "Demo mode: report received locally only. Connect MongoDB to save.", demoMode: true });
  const r = await QueueReport.create({ officeName, serviceSlug, waitMinutes: Number(waitMinutes), crowd, note, reporterName });
  res.status(201).json(r);
}));

// ---------- Saved checklists ----------
app.get("/api/checklists", auth, wrap(async (req, res) => {
  if (!dbConnected || String(req.user.id).startsWith("demo-")) return res.json([]);
  res.json(await SavedChecklist.find({ user: req.user.id }).sort({ createdAt: -1 }));
}));
app.post("/api/checklists", auth, wrap(async (req, res) => {
  if (!dbConnected || String(req.user.id).startsWith("demo-"))
    return res.status(201).json({ message: "Saved in browser local storage (demo mode)", demoMode: true });
  const { serviceSlug, serviceTitle, checkedSteps, checkedDocs, note } = req.body;
  const saved = await SavedChecklist.findOneAndUpdate(
    { user: req.user.id, serviceSlug },
    { serviceTitle, checkedSteps, checkedDocs, note },
    { upsert: true, new: true }
  );
  res.status(201).json(saved);
}));

// ---------- Token reminders (reminder only, NOT official booking) ----------
app.post("/api/token-reminders", wrap(async (req, res) => {
  const { name, phone, serviceSlug, officeName, preferredDate, note } = req.body;
  if (!serviceSlug || !preferredDate) return res.status(400).json({ message: "Service and date required" });
  if (!dbConnected) return res.status(201).json({ message: "Demo mode: reminder saved locally only. This is NOT an official token booking.", demoMode: true });
  const r = await TokenReminder.create({ name, phone, serviceSlug, officeName, preferredDate, note });
  res.status(201).json({ ...r.toObject(), message: "Reminder saved. This is NOT an official token booking. Use official link for real booking." });
}));
app.get("/api/token-reminders", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json([]);
  res.json(await TokenReminder.find().sort({ createdAt: -1 }));
}));

// ---------- Reports: dalal / fake / wrong info ----------
app.post("/api/reports", wrap(async (req, res) => {
  const { type, officeName, serviceSlug, message, contact } = req.body;
  if (!message) return res.status(400).json({ message: "Message required" });
  if (!dbConnected) return res.status(201).json({ message: "Demo mode: report received locally only.", demoMode: true });
  res.status(201).json(await Report.create({ type, officeName, serviceSlug, message, contact }));
}));

// ---------- Admin ----------
app.get("/api/admin/stats", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json({ demoMode: true, services: demo.services.length, offices: demo.offices.length, queueReports: demo.demoQueue.length, users: 2, reports: 0, reminders: 0 });
  const [services, offices, queueReports, users, reports, reminders] = await Promise.all([
    Service.countDocuments(), Office.countDocuments(), QueueReport.countDocuments(),
    User.countDocuments(), Report.countDocuments(), TokenReminder.countDocuments()
  ]);
  res.json({ services, offices, queueReports, users, reports, reminders });
}));
app.post("/api/admin/services", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.status(201).json({ message: "Demo mode: connect MongoDB to save service.", demoMode: true });
  res.status(201).json(await Service.create(req.body));
}));
app.put("/api/admin/services/:slug", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json({ message: "Demo mode: connect MongoDB to save changes.", demoMode: true });
  res.json(await Service.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true, upsert: true }));
}));
app.delete("/api/admin/services/:slug", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json({ message: "Demo mode only.", demoMode: true });
  await Service.deleteOne({ slug: req.params.slug });
  res.json({ message: "Deleted" });
}));
app.post("/api/admin/offices", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.status(201).json({ message: "Demo mode: connect MongoDB to save office.", demoMode: true });
  res.status(201).json(await Office.create(req.body));
}));
app.put("/api/admin/offices/:id", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json({ message: "Demo mode only.", demoMode: true });
  res.json(await Office.findByIdAndUpdate(req.params.id, req.body, { new: true }));
}));
app.get("/api/admin/queue", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json(withConfidence(demoQueueFresh()));
  res.json(await QueueReport.find().sort({ createdAt: -1 }).limit(100));
}));
app.patch("/api/admin/queue/:id", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json({ message: "Demo mode: moderation not saved.", demoMode: true });
  res.json(await QueueReport.findByIdAndUpdate(req.params.id, { status: req.body.status || "hidden" }, { new: true }));
}));
app.get("/api/admin/reports", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json([]);
  res.json(await Report.find().sort({ createdAt: -1 }));
}));

registerAiRoutes(app, async () => {
  if (dbConnected) {
    const list = await Service.find().lean();
    if (list.length) return list;
  }
  return demo.services;
});

app.use("/api", (req, res) => res.status(404).json({ message: "API route not found" }));
app.use((err, req, res, next) => res.status(500).json({ message: err.message || "Server error" }));

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Sajilo Sarkari server running on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
});
