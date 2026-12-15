require("dotenv").config();
const path = require("path");
const fs = require("fs");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { rateLimit } = require("express-rate-limit");
const { User, Service, Office, QueueReport, SavedChecklist, TokenReminder, Report } = require("./models");
const data = require("./data");
const crypto = require("crypto");
const { registerAiRoutes } = require("./ai");
const { registerMediaRoutes } = require("./media");
const V = require("./validate");
const pkg = require("../package.json");

const app = express();
const PORT = Number(process.env.PORT) || 5003;
const NODE_ENV = process.env.NODE_ENV || "development";
const IS_PROD = NODE_ENV === "production";
const REQUIRE_DB = process.env.REQUIRE_DB === "true";
const JWT_SECRET = process.env.JWT_SECRET || "dev-only-secret-change-me";

if (IS_PROD) {
  const weak = !process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32 ||
    ["change-this-secret", "dev-only-secret-change-me"].includes(process.env.JWT_SECRET);
  if (weak) {
    console.error("Refusing to start in production: set a strong JWT_SECRET (32+ characters) in server/.env");
    process.exit(1);
  }
} else if (!process.env.JWT_SECRET) {
  console.warn("[warn] JWT_SECRET not set; using an insecure development default.");
}

app.disable("x-powered-by");
if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY);

// ---------- Security + CORS + compression ----------
const allowedOrigins = (process.env.CLIENT_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, cb) {
    if (!origin) return cb(null, true);
    if (allowedOrigins.includes("*") || allowedOrigins.includes(origin)) return cb(null, true);
    if (!IS_PROD && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return cb(null, true);
    return cb(null, false);
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  maxAge: 600,
}));

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
      imgSrc: ["'self'", "data:", "https://images.pexels.com"],
      connectSrc: ["'self'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      frameAncestors: ["'none'"],
      formAction: ["'self'"],
      upgradeInsecureRequests: null,
    },
  },
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: false,
}));

app.use(compression());
app.use(express.json({ limit: "100kb" }));

// ---------- Rate limiting ----------
const skipLimits = () => NODE_ENV === "test";
const makeLimiter = (limit, minutes) => rateLimit({
  windowMs: minutes * 60 * 1000,
  limit,
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipLimits,
  message: { message: "Too many requests. Please slow down and try again later." },
});
const apiLimiter = makeLimiter(900, 15);
const writeLimiter = makeLimiter(180, 10);
const authLimiter = makeLimiter(30, 15);
const aiLimiter = makeLimiter(60, 15);

app.use("/api", apiLimiter);
app.use("/api", (req, res, next) => (
  ["POST", "PUT", "PATCH", "DELETE"].includes(req.method) ? writeLimiter(req, res, next) : next()
));

// ---------- Request logging (API only, no bodies/PII) ----------
app.use((req, res, next) => {
  if (!req.path.startsWith("/api") || NODE_ENV === "test") return next();
  const start = process.hrtime.bigint();
  res.on("finish", () => {
    if (req.path === "/api/health") return;
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(`${req.method} ${req.originalUrl.split("?")[0]} ${res.statusCode} ${ms.toFixed(0)}ms`);
  });
  next();
});

// ---------- Database ----------
let dbConnected = false;
async function connectDB() {
  if (!process.env.MONGO_URI) {
    if (REQUIRE_DB) {
      console.error("REQUIRE_DB is true but MONGO_URI is missing. Refusing to start.");
      process.exit(1);
    }
    console.log("MONGO_URI not set. Running with bundled verified data and in-memory storage.");
    console.log("Copy .env.example to .env and add your MongoDB URI for persistent storage.");
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 });
    dbConnected = true;
    console.log("MongoDB connected");
  } catch (e) {
    console.error("MongoDB connection failed:", e.message);
    if (REQUIRE_DB) process.exit(1);
    console.log("Server still running with bundled data and in-memory storage. Fix MONGO_URI in server/.env");
  }
}
mongoose.connection.on("disconnected", () => { if (dbConnected) { dbConnected = false; console.warn("MongoDB disconnected; serving bundled data with in-memory storage."); } });
mongoose.connection.on("reconnected", () => { dbConnected = true; console.log("MongoDB reconnected"); });

// Non-persistent fallback store used only when MongoDB is not connected.
const memory = { queue: [], reports: [], reminders: [] };
const MEMORY_LIMIT = 500;
function memoryPush(list, item) {
  list.unshift(item);
  if (list.length > MEMORY_LIMIT) list.length = MEMORY_LIMIT;
}

async function fetchServices() {
  if (dbConnected) {
    const list = await Service.find().lean();
    if (list.length) return list;
  }
  return data.services;
}
async function fetchOffices() {
  if (dbConnected) {
    const list = await Office.find().lean();
    if (list.length) return list;
  }
  return data.offices;
}

// ---------- Auth helpers ----------
function sign(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: "7d", algorithm: "HS256" }
  );
}
function auth(req, res, next) {
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Login required" });
  try {
    req.user = jwt.verify(token, JWT_SECRET, { algorithms: ["HS256"] });
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
function adminOnly(req, res, next) {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Admin only" });
  next();
}
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const notFound = (message) => { throw new V.HttpError(404, message); };

// ---------- Admin payload parsers (allowlists, no mass assignment) ----------
function parseSteps(value) {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) throw V.bad("steps must be a list");
  if (value.length > 30) throw V.bad("steps has too many items");
  return value.map((s) => ({
    en: V.text(s?.en, { field: "steps.en", max: 400 }),
    ne: V.text(s?.ne, { field: "steps.ne", max: 400 }),
  }));
}
function parseDocuments(value) {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) throw V.bad("documents must be a list");
  if (value.length > 40) throw V.bad("documents has too many items");
  return value.map((d) => ({
    nameEn: V.text(d?.nameEn, { field: "documents.nameEn", max: 200 }),
    nameNe: V.text(d?.nameNe, { field: "documents.nameNe", max: 200 }),
    type: V.text(d?.type, { field: "documents.type", max: 60 }),
    note: V.text(d?.note, { field: "documents.note", max: 300 }),
    noteNe: V.text(d?.noteNe, { field: "documents.noteNe", max: 300 }),
  }));
}
function servicePayload(body, { partial = false } = {}) {
  const b = body && typeof body === "object" ? body : {};
  const has = (k) => b[k] !== undefined;
  const out = {};
  if (has("titleEn") || !partial) out.titleEn = V.text(b.titleEn, { field: "Title (English)", required: true, max: 120 });
  if (has("titleNe") || !partial) out.titleNe = V.text(b.titleNe, { field: "Title (Nepali)", max: 120 });
  if (!partial) {
    const slug = V.slugify(V.text(b.slug, { field: "Slug", max: 80 }) || out.titleEn);
    if (!slug) throw V.bad("Slug is required");
    out.slug = slug;
    out.icon = V.text(b.icon, { field: "Icon", max: 8 }) || "📄";
    out.category = V.text(b.category, { field: "Category", max: 40 }) || "Local";
    out.descEn = V.text(b.descEn, { field: "Description", max: 1000 });
    out.descNe = V.text(b.descNe, { field: "Description (Nepali)", max: 1000 });
    out.eligibility = V.text(b.eligibility, { field: "Eligibility", max: 500 });
    out.eligibilityNe = V.text(b.eligibilityNe, { field: "Eligibility (Nepali)", max: 500 });
    out.fee = V.text(b.fee, { field: "Fee note", max: 500 });
    out.feeNe = V.text(b.feeNe, { field: "Fee note (Nepali)", max: 500 });
    out.officeHours = V.text(b.officeHours, { field: "Office hours", max: 200 }) || "Check with the office for current hours";
    out.officeHoursNe = V.text(b.officeHoursNe, { field: "Office hours (Nepali)", max: 200 });
    out.counter = V.text(b.counter, { field: "Counter guidance", max: 300 });
    out.counterNe = V.text(b.counterNe, { field: "Counter guidance (Nepali)", max: 300 });
    out.estimatedTime = V.text(b.estimatedTime, { field: "Estimated time", max: 120 });
    out.estimatedTimeNe = V.text(b.estimatedTimeNe, { field: "Estimated time (Nepali)", max: 120 });
    out.officialSource = V.url(b.officialSource, { field: "Official source", max: 300 }) || "https://www.nepal.gov.np";
    out.onlinePortal = V.url(b.onlinePortal, { field: "Online portal", max: 300 });
    out.lastVerified = V.text(b.lastVerified, { field: "Last verified", max: 60 }) || new Date().toISOString().slice(0, 10);
    out.steps = parseSteps(b.steps) || [{ en: "Visit office with documents", ne: "कागजातसहित कार्यालय जानुहोस्" }];
    out.documents = parseDocuments(b.documents) || [];
    out.commonMistakes = V.stringArray(b.commonMistakes, { field: "commonMistakes", maxItems: 20, maxLength: 300 });
    out.commonMistakesNe = V.stringArray(b.commonMistakesNe, { field: "commonMistakesNe", maxItems: 20, maxLength: 300 });
    return out;
  }
  if (has("titleNe")) out.titleNe = V.text(b.titleNe, { field: "Title (Nepali)", max: 120 });
  if (has("icon")) out.icon = V.text(b.icon, { field: "Icon", max: 8 });
  if (has("category")) out.category = V.text(b.category, { field: "Category", max: 40 });
  if (has("descEn")) out.descEn = V.text(b.descEn, { field: "Description", max: 1000 });
  if (has("descNe")) out.descNe = V.text(b.descNe, { field: "Description (Nepali)", max: 1000 });
  if (has("eligibility")) out.eligibility = V.text(b.eligibility, { field: "Eligibility", max: 500 });
  if (has("eligibilityNe")) out.eligibilityNe = V.text(b.eligibilityNe, { field: "Eligibility (Nepali)", max: 500 });
  if (has("fee")) out.fee = V.text(b.fee, { field: "Fee note", max: 500 });
  if (has("feeNe")) out.feeNe = V.text(b.feeNe, { field: "Fee note (Nepali)", max: 500 });
  if (has("officeHours")) out.officeHours = V.text(b.officeHours, { field: "Office hours", max: 200 });
  if (has("officeHoursNe")) out.officeHoursNe = V.text(b.officeHoursNe, { field: "Office hours (Nepali)", max: 200 });
  if (has("counter")) out.counter = V.text(b.counter, { field: "Counter guidance", max: 300 });
  if (has("counterNe")) out.counterNe = V.text(b.counterNe, { field: "Counter guidance (Nepali)", max: 300 });
  if (has("estimatedTime")) out.estimatedTime = V.text(b.estimatedTime, { field: "Estimated time", max: 120 });
  if (has("estimatedTimeNe")) out.estimatedTimeNe = V.text(b.estimatedTimeNe, { field: "Estimated time (Nepali)", max: 120 });
  if (has("officialSource")) out.officialSource = V.url(b.officialSource, { field: "Official source", max: 300 });
  if (has("onlinePortal")) out.onlinePortal = V.url(b.onlinePortal, { field: "Online portal", max: 300 });
  if (has("lastVerified")) out.lastVerified = V.text(b.lastVerified, { field: "Last verified", max: 60 });
  if (has("steps")) out.steps = parseSteps(b.steps);
  if (has("documents")) out.documents = parseDocuments(b.documents);
  if (has("commonMistakes")) out.commonMistakes = V.stringArray(b.commonMistakes, { field: "commonMistakes", maxItems: 20, maxLength: 300 });
  if (has("commonMistakesNe")) out.commonMistakesNe = V.stringArray(b.commonMistakesNe, { field: "commonMistakesNe", maxItems: 20, maxLength: 300 });
  return out;
}
function officePayload(body, { partial = false } = {}) {
  const b = body && typeof body === "object" ? body : {};
  const has = (k) => b[k] !== undefined;
  const out = {};
  if (has("name") || !partial) out.name = V.text(b.name, { field: "Office name", required: true, max: 140 });
  if (has("nameNe") || !partial) out.nameNe = V.text(b.nameNe, { field: "Office name (Nepali)", max: 140 });
  if (has("district") || !partial) out.district = V.text(b.district, { field: "District", max: 60 });
  if (has("address") || !partial) out.address = V.text(b.address, { field: "Address", max: 200 });
  if (has("addressNe") || !partial) out.addressNe = V.text(b.addressNe, { field: "Address (Nepali)", max: 200 });
  if (has("hours") || !partial) out.hours = V.text(b.hours, { field: "Hours", max: 120 });
  if (has("hoursNe") || !partial) out.hoursNe = V.text(b.hoursNe, { field: "Hours (Nepali)", max: 120 });
  if (has("counterNote") || !partial) out.counterNote = V.text(b.counterNote, { field: "Counter note", max: 200 });
  if (has("counterNoteNe") || !partial) out.counterNoteNe = V.text(b.counterNoteNe, { field: "Counter note (Nepali)", max: 200 });
  if (has("phone") || !partial) out.phone = V.text(b.phone, { field: "Phone", max: 80 });
  if (has("services") || !partial) out.services = V.stringArray(b.services, { field: "services", maxItems: 50, maxLength: 80 });
  return out;
}

// ---------- Routes ----------
app.get("/api/health", (req, res) => res.json({
  ok: true,
  app: "Sajilo Sarkari",
  version: pkg.version,
  env: NODE_ENV,
  dbConnected,
  memoryMode: !dbConnected,
  storage: dbConnected ? "mongodb" : "memory",
  aiEnabled: Boolean(process.env.AI_API_URL && process.env.AI_API_KEY && process.env.AI_MODEL),
  media: process.env.PEXELS_API_KEY ? "pexels" : "fallback",
  uptimeSec: Math.round(process.uptime()),
}));

// ---------- Auth ----------
app.post("/api/auth/register", authLimiter, wrap(async (req, res) => {
  const name = V.text(req.body?.name, { field: "Name", required: true, max: 80 });
  const email = V.email(req.body?.email);
  const password = V.password(req.body?.password);
  if (!dbConnected) {
    console.warn("Registration attempted while no database is connected.");
    return res.status(503).json({ message: "Registration is temporarily unavailable. Please try again later." });
  }
  if (await User.findOne({ email })) return res.status(400).json({ message: "Email already registered" });
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10), role: "user" });
  res.status(201).json({ token: sign(user), user: { name: user.name, email: user.email, role: user.role } });
}));

app.post("/api/auth/login", authLimiter, wrap(async (req, res) => {
  const email = V.email(req.body?.email);
  const password = V.text(req.body?.password, { field: "Password", required: true, max: 128 });
  if (!dbConnected) {
    console.warn("Login attempted while no database is connected.");
    return res.status(503).json({ message: "Sign-in is temporarily unavailable. Please try again later." });
  }
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: "Wrong email or password" });
  }
  res.json({ token: sign(user), user: { name: user.name, email: user.email, role: user.role } });
}));

// ---------- Services & Offices ----------
app.get("/api/services", wrap(async (req, res) => {
  const q = V.text(req.query.q || "", { field: "q", max: 80 }).toLowerCase();
  let list = await fetchServices();
  if (q) list = list.filter((s) => `${s.titleEn} ${s.titleNe} ${s.category}`.toLowerCase().includes(q));
  res.json(list);
}));
app.get("/api/services/:slug", wrap(async (req, res) => {
  const slug = V.text(req.params.slug, { field: "Slug", required: true, max: 80 });
  let s = dbConnected ? await Service.findOne({ slug }).lean() : null;
  if (!s) s = data.services.find((x) => x.slug === slug);
  if (!s) notFound("Service not found");
  res.json(s);
}));
app.get("/api/offices", wrap(async (req, res) => {
  const district = V.text(req.query.district || "", { field: "district", max: 60 });
  const service = V.text(req.query.service || "", { field: "service", max: 80 });
  let list = await fetchOffices();
  if (district) list = list.filter((o) => o.district === district);
  if (service) list = list.filter((o) => (o.services || []).includes(service));
  res.json(list);
}));

// ---------- Queue reports ----------
function withConfidence(reports) {
  const byOffice = {};
  reports.forEach((r) => { byOffice[r.officeName] = (byOffice[r.officeName] || 0) + 1; });
  return reports.map((r) => ({
    ...r,
    confidence: byOffice[r.officeName] >= 3 ? "High" : byOffice[r.officeName] === 2 ? "Medium" : "Low",
  }));
}
app.get("/api/queue", wrap(async (req, res) => {
  const since = new Date(Date.now() - 4 * 60 * 60 * 1000);
  let list;
  if (dbConnected) {
    list = await QueueReport.find({ status: "visible", createdAt: { $gte: since } }).sort({ createdAt: -1 }).limit(200).lean();
  } else {
    list = memory.queue.filter((r) => r.status === "visible" && new Date(r.createdAt) >= since).slice(0, 200);
  }
  res.json(withConfidence(list));
}));
app.post("/api/queue", wrap(async (req, res) => {
  const b = req.body || {};
  const officeName = V.text(b.officeName, { field: "Office", required: true, max: 120 });
  const serviceSlug = V.text(b.serviceSlug, { field: "Service", max: 80 });
  const waitMinutes = V.number(b.waitMinutes, { field: "Wait time", required: true, min: 0, max: 1440, integer: true });
  const crowd = V.oneOf(b.crowd, ["Low", "Medium", "High"], { field: "Crowd", fallback: "Medium" });
  const note = V.text(b.note, { field: "Note", max: 300 });
  const reporterName = V.text(b.reporterName, { field: "Reporter name", max: 80 });
  if (!dbConnected) {
    const entry = {
      _id: "mem-" + crypto.randomUUID(), officeName, serviceSlug, waitMinutes, crowd, note,
      reporterName, status: "visible", createdAt: new Date().toISOString(),
    };
    memoryPush(memory.queue, entry);
    return res.status(201).json({ ...entry, message: "Queue report added. Thank you!", memoryMode: true });
  }
  const r = await QueueReport.create({ officeName, serviceSlug, waitMinutes, crowd, note, reporterName });
  res.status(201).json(r);
}));

// ---------- Saved checklists ----------
app.get("/api/checklists", auth, wrap(async (req, res) => {
  if (!dbConnected) return res.json([]);
  res.json(await SavedChecklist.find({ user: req.user.id }).sort({ createdAt: -1 }).lean());
}));
app.post("/api/checklists", auth, wrap(async (req, res) => {
  if (!dbConnected) {
    return res.status(201).json({ message: "Checklist saved.", memoryMode: true });
  }
  const b = req.body || {};
  const serviceSlug = V.text(b.serviceSlug, { field: "Service", required: true, max: 80 });
  const serviceTitle = V.text(b.serviceTitle, { field: "Service title", max: 150 });
  const checkedSteps = V.intArray(b.checkedSteps, { field: "checkedSteps", maxItems: 100, maxValue: 200 });
  const checkedDocs = V.intArray(b.checkedDocs, { field: "checkedDocs", maxItems: 100, maxValue: 200 });
  const note = V.text(b.note, { field: "Note", max: 500 });
  const saved = await SavedChecklist.findOneAndUpdate(
    { user: req.user.id, serviceSlug },
    { serviceTitle, checkedSteps, checkedDocs, note },
    { upsert: true, new: true, runValidators: true }
  );
  res.status(201).json(saved);
}));

// ---------- Token reminders (reminder only, NOT official booking) ----------
app.post("/api/token-reminders", wrap(async (req, res) => {
  const b = req.body || {};
  const name = V.text(b.name, { field: "Name", max: 80 });
  const phone = V.phone(b.phone);
  const serviceSlug = V.text(b.serviceSlug, { field: "Service", required: true, max: 80 });
  const officeName = V.text(b.officeName, { field: "Office", max: 120 });
  const preferredDate = V.date(b.preferredDate, { field: "Preferred date", required: true });
  const note = V.text(b.note, { field: "Note", max: 300 });
  if (!dbConnected) {
    const entry = {
      _id: "mem-" + crypto.randomUUID(), name, phone, serviceSlug, officeName, preferredDate, note,
      status: "reminder-only", createdAt: new Date().toISOString(),
    };
    memoryPush(memory.reminders, entry);
    return res.status(201).json({
      ...entry,
      message: "Reminder saved. This is not an official token booking.",
      memoryMode: true,
    });
  }
  const r = await TokenReminder.create({ name, phone, serviceSlug, officeName, preferredDate, note });
  res.status(201).json({ ...r.toObject(), message: "Reminder saved. This is not an official token booking. Use the official link for real booking." });
}));
app.get("/api/token-reminders", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json(memory.reminders);
  res.json(await TokenReminder.find().sort({ createdAt: -1 }).limit(500).lean());
}));

// ---------- Reports: dalal / fake / wrong info ----------
app.post("/api/reports", wrap(async (req, res) => {
  const b = req.body || {};
  const type = V.oneOf(b.type, ["dalal", "fake-queue", "wrong-info", "other"], { field: "Report type", fallback: "other" });
  const officeName = V.text(b.officeName, { field: "Office", max: 120 });
  const serviceSlug = V.text(b.serviceSlug, { field: "Service", max: 80 });
  const message = V.text(b.message, { field: "Message", required: true, max: 1000 });
  const contact = V.text(b.contact, { field: "Contact", max: 120 });
  if (!dbConnected) {
    const entry = {
      _id: "mem-" + crypto.randomUUID(), type, officeName, serviceSlug, message, contact,
      status: "new", createdAt: new Date().toISOString(),
    };
    memoryPush(memory.reports, entry);
    return res.status(201).json({
      ...entry,
      message: "Report received. Thank you for helping stop dalal.",
      memoryMode: true,
    });
  }
  res.status(201).json(await Report.create({ type, officeName, serviceSlug, message, contact }));
}));

// ---------- Admin ----------
app.get("/api/admin/stats", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) {
    return res.json({
      memoryMode: true, services: data.services.length, offices: data.offices.length,
      queueReports: memory.queue.length, users: 0, reports: memory.reports.length, reminders: memory.reminders.length,
    });
  }
  const [services, offices, queueReports, users, reports, reminders] = await Promise.all([
    Service.countDocuments(), Office.countDocuments(), QueueReport.countDocuments(),
    User.countDocuments(), Report.countDocuments(), TokenReminder.countDocuments(),
  ]);
  res.json({ services, offices, queueReports, users, reports, reminders });
}));
app.post("/api/admin/services", auth, adminOnly, wrap(async (req, res) => {
  const payload = servicePayload(req.body || {});
  if (!dbConnected) return res.status(201).json({ message: "Service changes are unavailable right now.", memoryMode: true });
  res.status(201).json(await Service.create(payload));
}));
app.put("/api/admin/services/:slug", auth, adminOnly, wrap(async (req, res) => {
  const slug = V.text(req.params.slug, { field: "Slug", required: true, max: 80 });
  const payload = servicePayload(req.body || {}, { partial: true });
  delete payload.slug;
  if (!dbConnected) return res.json({ message: "Changes are unavailable right now.", memoryMode: true });
  const updated = await Service.findOneAndUpdate({ slug }, payload, { new: true, runValidators: true });
  if (!updated) notFound("Service not found");
  res.json(updated);
}));
app.delete("/api/admin/services/:slug", auth, adminOnly, wrap(async (req, res) => {
  const slug = V.text(req.params.slug, { field: "Slug", required: true, max: 80 });
  if (!dbConnected) return res.json({ message: "Deleting a service is unavailable right now.", memoryMode: true });
  const r = await Service.deleteOne({ slug });
  if (r.deletedCount === 0) notFound("Service not found");
  res.json({ message: "Deleted" });
}));
app.post("/api/admin/offices", auth, adminOnly, wrap(async (req, res) => {
  const payload = officePayload(req.body || {});
  if (!dbConnected) return res.status(201).json({ message: "Adding an office is unavailable right now.", memoryMode: true });
  res.status(201).json(await Office.create(payload));
}));
app.put("/api/admin/offices/:id", auth, adminOnly, wrap(async (req, res) => {
  const id = V.text(req.params.id, { field: "Office id", required: true, max: 60 });
  if (!mongoose.Types.ObjectId.isValid(id)) throw V.bad("Invalid office id");
  const payload = officePayload(req.body || {}, { partial: true });
  if (!dbConnected) return res.json({ message: "Updating an office is unavailable right now.", memoryMode: true });
  const updated = await Office.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
  if (!updated) notFound("Office not found");
  res.json(updated);
}));
app.get("/api/admin/queue", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json(withConfidence(memory.queue.slice()));
  res.json(await QueueReport.find().sort({ createdAt: -1 }).limit(200).lean());
}));
app.patch("/api/admin/queue/:id", auth, adminOnly, wrap(async (req, res) => {
  const id = V.text(req.params.id, { field: "Report id", required: true, max: 60 });
  if (!mongoose.Types.ObjectId.isValid(id)) throw V.bad("Invalid report id");
  const status = V.oneOf(req.body?.status, ["visible", "hidden"], { field: "Status", fallback: "hidden" });
  if (!dbConnected) return res.json({ message: "Moderation changes are unavailable right now.", memoryMode: true });
  const updated = await QueueReport.findByIdAndUpdate(id, { status }, { new: true });
  if (!updated) notFound("Queue report not found");
  res.json(updated);
}));
app.get("/api/admin/reports", auth, adminOnly, wrap(async (req, res) => {
  if (!dbConnected) return res.json(memory.reports);
  res.json(await Report.find().sort({ createdAt: -1 }).limit(500).lean());
}));

// ---------- AI + media ----------
registerAiRoutes(app, fetchServices, fetchOffices, { limiter: aiLimiter });
registerMediaRoutes(app);

// ---------- API 404 ----------
app.use("/api", (req, res) => res.status(404).json({ message: "API route not found" }));

// ---------- Production web app (client/dist) ----------
const clientDist = path.resolve(__dirname, "../../client/dist");
if (fs.existsSync(path.join(clientDist, "index.html"))) {
  app.use(express.static(clientDist, {
    index: false,
    setHeaders(res, filePath) {
      if (filePath.endsWith("index.html")) res.setHeader("Cache-Control", "no-cache");
      else if (filePath.includes(`${path.sep}assets${path.sep}`)) res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    },
  }));
  app.get("*", (req, res) => {
    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(path.join(clientDist, "index.html"));
  });
} else {
  console.log("Client build not found. Run `npm run build` in client/ to serve the web app from this server.");
}

// ---------- Central error handler ----------
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === "entity.parse.failed") return res.status(400).json({ message: "Invalid JSON body" });
  if (err.type === "entity.too.large") return res.status(413).json({ message: "Request body too large" });
  if (err.code === 11000) return res.status(409).json({ message: "Already exists" });
  if (err.name === "CastError") return res.status(400).json({ message: "Invalid id" });
  if (err.name === "ValidationError") return res.status(400).json({ message: "Invalid input" });
  const status = Number(err.status || err.statusCode) || 500;
  if (status >= 500) console.error("[error]", req.method, req.path, err.message);
  const expose = err.expose || status < 500 || !IS_PROD;
  res.status(status).json({ message: expose ? err.message || "Request failed" : "Something went wrong. Please try again." });
});

// ---------- Start ----------
let server;
connectDB().then(() => {
  server = app.listen(PORT, () => {
    console.log(`Sajilo Sarkari server running on http://localhost:${PORT} (${NODE_ENV})`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
  server.on("error", (e) => {
    console.error(e.code === "EADDRINUSE" ? `Port ${PORT} is already in use. Set PORT in server/.env or stop the other process.` : `Server error: ${e.message}`);
    process.exit(1);
  });
});

function shutdown(signal) {
  console.log(`\n${signal} received, shutting down gracefully...`);
  if (!server) process.exit(0);
  server.close(async () => {
    try { if (dbConnected) await mongoose.disconnect(); } catch {}
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10000).unref();
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
