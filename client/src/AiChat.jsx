import { useState } from "react";

// Sajilo Sarkari AI chat v1. Talks to POST /api/ai/chat on the server.
// No API key in the browser, ever.
const API = import.meta.env.VITE_API_URL || "http://localhost:5003/api";

export default function AiChat() {
  const [q, setQ] = useState("");
  const [msgs, setMsgs] = useState([
    { from: "ai", text: "Namaste. Ask in English, Nepali or Roman Nepali. Example: nagarikta banauna ke ke chahinchha?" },
  ]);
  const [busy, setBusy] = useState(false);

  async function ask(e) {
    e.preventDefault();
    const question = q.trim();
    if (!question || busy) return;
    setMsgs((m) => [...m, { from: "me", text: question }]);
    setQ(""); setBusy(true);
    try {
      const r = await fetch(`${API}/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await r.json();
      setMsgs((m) => [...m, { from: "ai", text: data.answer || "No answer. Please try again." }]);
    } catch {
      setMsgs((m) => [...m, { from: "ai", text: "Server is off. Start server on port 5003, then ask again." }]);
    } finally { setBusy(false); }
  }

  return (
    <section className="panel no-print" style={{ maxWidth: 720, margin: "16px auto" }}>
      <h2>🤖 Sajilo AI Sahayak</h2>
      <p>Verified checklist bata matra jawab dinchha. Guess gardaina.</p>
      <div style={{ display: "grid", gap: 8, margin: "12px 0" }}>
        {msgs.map((m, i) => (
          <div key={i} style={{
            whiteSpace: "pre-wrap", padding: "10px 12px", borderRadius: 12,
            background: m.from === "me" ? "#e8f3ec" : "#fff7e8",
            justifySelf: m.from === "me" ? "end" : "start", maxWidth: "92%",
          }}>{m.text}</div>
        ))}
      </div>
      <form onSubmit={ask} style={{ display: "flex", gap: 8 }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: 1 }}
          placeholder="license renewal ma kati paisa lagchha?" aria-label="Ask Sajilo AI" />
        <button className="btn" disabled={busy}>{busy ? "..." : "Ask"}</button>
      </form>
    </section>
  );
}
