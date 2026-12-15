export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5003/api";
export async function api(path, options = {}) {
  const token = localStorage.getItem("ss_token");
  const res = await fetch(API_URL + path, {
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}
