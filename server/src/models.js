const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["user", "admin"], default: "user" }
}, { timestamps: true });

const stepSchema = new mongoose.Schema({ en: String, ne: String }, { _id: false });
const docSchema = new mongoose.Schema({ nameEn: String, nameNe: String, type: String, note: String, noteNe: String }, { _id: false });

const serviceSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  icon: String, category: String,
  titleEn: { type: String, required: true }, titleNe: String,
  descEn: String, descNe: String, eligibility: String, eligibilityNe: String,
  steps: [stepSchema], documents: [docSchema],
  fee: String, feeNe: String, officeHours: String, officeHoursNe: String,
  counter: String, counterNe: String, estimatedTime: String, estimatedTimeNe: String,
  commonMistakes: [String], commonMistakesNe: [String], officialSource: String,
  onlinePortal: String, lastVerified: String
}, { timestamps: true });

const officeSchema = new mongoose.Schema({
  name: { type: String, required: true }, nameNe: String, district: String,
  address: String, addressNe: String,
  hours: String, hoursNe: String, services: [String], counterNote: String, counterNoteNe: String,
  phone: String
}, { timestamps: true });

const queueReportSchema = new mongoose.Schema({
  officeName: { type: String, required: true },
  serviceSlug: String,
  waitMinutes: { type: Number, required: true, min: 0, max: 1440 },
  crowd: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  note: { type: String, maxlength: 300 },
  reporterName: String,
  status: { type: String, enum: ["visible", "hidden"], default: "visible" }
}, { timestamps: true });

const savedChecklistSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  serviceSlug: String, serviceTitle: String,
  checkedSteps: [Number], checkedDocs: [Number], note: String
}, { timestamps: true });

const tokenReminderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String, phone: String, serviceSlug: String, officeName: String,
  preferredDate: String, note: String,
  status: { type: String, enum: ["reminder-only", "requested", "done"], default: "reminder-only" }
}, { timestamps: true });

const reportSchema = new mongoose.Schema({
  type: { type: String, enum: ["dalal", "fake-queue", "wrong-info", "other"], default: "other" },
  officeName: String, serviceSlug: String,
  message: { type: String, required: true, maxlength: 1000 },
  contact: String,
  status: { type: String, enum: ["new", "reviewed", "closed"], default: "new" }
}, { timestamps: true });

module.exports = {
  User: mongoose.model("User", userSchema),
  Service: mongoose.model("Service", serviceSchema),
  Office: mongoose.model("Office", officeSchema),
  QueueReport: mongoose.model("QueueReport", queueReportSchema),
  SavedChecklist: mongoose.model("SavedChecklist", savedChecklistSchema),
  TokenReminder: mongoose.model("TokenReminder", tokenReminderSchema),
  Report: mongoose.model("Report", reportSchema)
};
