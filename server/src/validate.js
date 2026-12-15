// Small, dependency-free input validation helpers.
// Throwing HttpError lets the central error handler return a clean 4xx JSON.

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.expose = true;
  }
}

const bad = (message) => new HttpError(400, message);

function text(value, { field = "field", required = false, min = 0, max = 200 } = {}) {
  if (value === undefined || value === null) {
    if (required) throw bad(`${field} is required`);
    return "";
  }
  if (typeof value !== "string") throw bad(`${field} must be text`);
  const v = value.trim();
  if (required && !v) throw bad(`${field} is required`);
  if (v.length < min) throw bad(`${field} is too short`);
  if (v.length > max) throw bad(`${field} is too long (max ${max})`);
  return v;
}

function email(value) {
  const v = text(value, { field: "Email", required: true, max: 254 }).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) throw bad("Please enter a valid email");
  return v;
}

function password(value, { min = 8 } = {}) {
  if (typeof value !== "string") throw bad("Password must be text");
  if (value.length < min) throw bad(`Password must be at least ${min} characters`);
  if (value.length > 128) throw bad("Password is too long");
  return value;
}

function number(value, { field = "field", required = false, min = -Infinity, max = Infinity, integer = false } = {}) {
  if (value === undefined || value === null || value === "") {
    if (required) throw bad(`${field} is required`);
    return undefined;
  }
  const n = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  if (!Number.isFinite(n)) throw bad(`${field} must be a number`);
  if (integer && !Number.isInteger(n)) throw bad(`${field} must be a whole number`);
  if (n < min || n > max) throw bad(`${field} must be between ${min} and ${max}`);
  return n;
}

function oneOf(value, allowed, { field = "field", fallback } = {}) {
  if (value === undefined || value === null || value === "") {
    if (fallback !== undefined) return fallback;
    throw bad(`${field} is required`);
  }
  if (typeof value !== "string" || !allowed.includes(value)) {
    throw bad(`${field} must be one of: ${allowed.join(", ")}`);
  }
  return value;
}

function intArray(value, { field = "field", maxItems = 200, maxValue = 500 } = {}) {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) throw bad(`${field} must be a list`);
  if (value.length > maxItems) throw bad(`${field} has too many items`);
  return value.map((v) => {
    const n = Number(v);
    if (!Number.isInteger(n) || n < 0 || n > maxValue) throw bad(`${field} contains an invalid item`);
    return n;
  });
}

function stringArray(value, { field = "field", maxItems = 30, maxLength = 300 } = {}) {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) throw bad(`${field} must be a list`);
  if (value.length > maxItems) throw bad(`${field} has too many items`);
  return value.map((v) => text(v, { field, max: maxLength }));
}

function date(value, { field = "Date", required = false } = {}) {
  if (value === undefined || value === null || value === "") {
    if (required) throw bad(`${field} is required`);
    return "";
  }
  const v = text(value, { field, max: 10 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) throw bad(`${field} must be in YYYY-MM-DD format`);
  return v;
}

function url(value, { field = "URL", required = false, max = 300 } = {}) {
  if (value === undefined || value === null || value === "") {
    if (required) throw bad(`${field} is required`);
    return "";
  }
  const v = text(value, { field, max });
  try {
    const u = new URL(v);
    if (!["http:", "https:"].includes(u.protocol)) throw new Error("protocol");
  } catch {
    throw bad(`${field} must be an http(s) URL`);
  }
  return v;
}

function phone(value) {
  if (value === undefined || value === null || value === "") return "";
  const v = text(value, { field: "Phone", max: 24 });
  if (!/^[0-9+\-\s().]{6,24}$/.test(v)) throw bad("Phone looks invalid");
  return v;
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function optionalText(obj, key, options) {
  return obj[key] === undefined ? undefined : text(obj[key], options);
}

module.exports = {
  HttpError,
  bad,
  text,
  email,
  password,
  number,
  oneOf,
  intArray,
  stringArray,
  date,
  url,
  phone,
  slugify,
  optionalText,
};
