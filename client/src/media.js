import { MEDIA_FALLBACK } from "./mediaFallback.js";

// Turn the flat bundled fallback keys into the same shape as /api/media/catalog.
const FALLBACK = { hero: null, trust: null, services: {}, sections: {} };
for (const [key, value] of Object.entries(MEDIA_FALLBACK)) {
  if (key === "hero") FALLBACK.hero = value;
  else if (key === "trust") FALLBACK.trust = value;
  else if (key.startsWith("services:")) FALLBACK.services[key.slice(9)] = value;
  else if (key.startsWith("sections:")) FALLBACK.sections[key.slice(9)] = value;
}

export const FALLBACK_MEDIA = FALLBACK;

// Merge live API catalog over the bundled fallback so an offline server never
// leaves the UI without imagery.
export function mergeMedia(live) {
  if (!live || typeof live !== "object") return FALLBACK_MEDIA;
  return {
    ...FALLBACK_MEDIA,
    ...live,
    hero: live.hero || FALLBACK_MEDIA.hero,
    trust: live.trust || FALLBACK_MEDIA.trust,
    services: { ...FALLBACK_MEDIA.services, ...(live.services || {}) },
    sections: { ...FALLBACK_MEDIA.sections, ...(live.sections || {}) },
  };
}

export function photoSrc(photo, size = "landscape") {
  if (!photo || !photo.src) return "";
  return photo.src[size] || photo.src.large || photo.src.landscape || photo.src.original || "";
}

const CATEGORY_FALLBACK = {
  identity: "citizenship",
  travel: "passport",
  transport: "license-renewal",
  land: "malpot",
  local: "ward-recommendation",
  tax: "pan",
};

export function servicePhoto(media, service) {
  const byCategory = CATEGORY_FALLBACK[String(service?.category || "").toLowerCase()];
  return (
    media?.services?.[service?.slug] ||
    media?.services?.[byCategory] ||
    media?.services?.citizenship ||
    FALLBACK_MEDIA.services.citizenship ||
    null
  );
}
