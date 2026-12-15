// Sajilo Sarkari: curated Pexels image catalog.
// The API key lives in server/.env only (never sent to the browser).
// Images are cached for 24h; if Pexels is unreachable the bundled
// fallback metadata in mediaFallback.js is served instead.
const fs = require("fs");
const path = require("path");
const fallback = require("./mediaFallback");

const CACHE_FILE = path.join(__dirname, "..", ".media-cache.json");
const TTL = 24 * 60 * 60 * 1000;
const PHOTO_IDS = Object.fromEntries(Object.entries(fallback).map(([key, p]) => [key, p.id]));

function normalize(p) {
  const src = p.src || {};
  return {
    id: p.id,
    alt: p.alt || "",
    photographer: p.photographer || "",
    photographerUrl: p.photographer_url || p.photographerUrl || "",
    url: p.url || "",
    avgColor: p.avg_color || p.avgColor || "#0b4f3a",
    src: {
      original: src.original,
      large2x: src.large2x,
      large: src.large,
      landscape: src.landscape,
      portrait: src.portrait,
      medium: src.medium,
      small: src.small,
      tiny: src.tiny,
    },
  };
}

function loadCache() {
  try {
    const parsed = JSON.parse(fs.readFileSync(CACHE_FILE, "utf8"));
    if (parsed && typeof parsed.items === "object") return parsed;
  } catch {}
  return { refreshedAt: 0, items: {} };
}

let cache = loadCache();
let inflight = null;
const searchCache = new Map();

function isStale() {
  return !cache.refreshedAt || Date.now() - cache.refreshedAt > TTL;
}

async function fetchPhoto(id, key) {
  const r = await fetch(`https://api.pexels.com/v1/photos/${id}`, {
    headers: { Authorization: key },
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error("Pexels HTTP " + r.status);
  return normalize(await r.json());
}

async function refresh() {
  const key = process.env.PEXELS_API_KEY;
  if (!key) return;
  const entries = Object.entries(PHOTO_IDS);
  const items = { ...cache.items };
  const CHUNK = 4;
  for (let i = 0; i < entries.length; i += CHUNK) {
    await Promise.all(
      entries.slice(i, i + CHUNK).map(async ([k, id]) => {
        try {
          items[k] = await fetchPhoto(id, key);
        } catch (e) {
          console.warn("[media] could not refresh", k, e.message);
        }
      })
    );
  }
  cache = { refreshedAt: Date.now(), items };
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache));
  } catch {}
}

async function ensureFresh() {
  const key = process.env.PEXELS_API_KEY;
  if (!key || !isStale()) return;
  if (!inflight) {
    inflight = refresh().finally(() => {
      inflight = null;
    });
  }
  try {
    await inflight;
  } catch (e) {
    console.warn("[media] refresh failed:", e.message);
  }
}

function currentPhoto(key) {
  return cache.items[key] || fallback[key] || null;
}

function buildCatalog() {
  const result = {
    provider: "Pexels",
    credit: { name: "Pexels", url: "https://www.pexels.com" },
    refreshedAt: cache.refreshedAt || null,
    hero: currentPhoto("hero"),
    trust: currentPhoto("trust"),
    services: {},
    sections: {},
  };
  for (const key of Object.keys(fallback)) {
    if (key.startsWith("services:")) result.services[key.slice(9)] = currentPhoto(key);
    else if (key.startsWith("sections:")) result.sections[key.slice(9)] = currentPhoto(key);
  }
  return result;
}

function registerMediaRoutes(app) {
  app.get("/api/media/catalog", async (req, res) => {
    await ensureFresh();
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.json(buildCatalog());
  });

  // Optional general search for admin-created services.
  app.get("/api/media/search", async (req, res) => {
    const key = process.env.PEXELS_API_KEY;
    const q = String(req.query.q || "").trim().slice(0, 80);
    const perPage = Math.min(20, Math.max(1, Number(req.query.per_page) || 8));
    if (!key) return res.json({ photos: [], provider: "fallback" });
    if (!q) return res.status(400).json({ message: "q is required" });
    const cacheKey = q.toLowerCase() + ":" + perPage;
    const hit = searchCache.get(cacheKey);
    if (hit && Date.now() - hit.at < 60 * 60 * 1000) return res.json({ photos: hit.photos });
    try {
      const r = await fetch(
        "https://api.pexels.com/v1/search?query=" + encodeURIComponent(q) + "&per_page=" + perPage + "&orientation=landscape",
        { headers: { Authorization: key }, signal: AbortSignal.timeout(8000) }
      );
      if (!r.ok) throw new Error("Pexels HTTP " + r.status);
      const data = await r.json();
      const photos = (data.photos || []).map(normalize);
      searchCache.set(cacheKey, { at: Date.now(), photos });
      res.json({ photos });
    } catch (e) {
      res.status(200).json({ photos: [], message: e.message });
    }
  });
}

module.exports = { registerMediaRoutes };
