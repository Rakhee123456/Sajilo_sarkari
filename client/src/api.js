// In development Vite runs on :5173 and the API on :5003.
// In production the API server also serves the built client, so /api is relative.
export const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:5003/api" : "/api");

export async function api(path, options = {}) {
  let token = null;
  try { token = localStorage.getItem("ss_token"); } catch {}
  const headers = { ...(token ? { Authorization: "Bearer " + token } : {}) };
  if (options.body) headers["Content-Type"] = "application/json";
  let res;
  try {
    res = await fetch(API_URL + path, { headers, ...options });
  } catch {
    throw new Error("Network error: is the server running?");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}
