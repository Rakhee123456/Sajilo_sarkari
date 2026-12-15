import { useEffect, useRef, useState } from "react";
import { API_URL } from "./api.js";

// Sajilo Sarkari AI chat. Talks to POST /api/ai/chat on the server.
// No API key in the browser, ever.

const COPY = {
  en: {
    heading: "Sajilo AI Sahayak",
    subtitle: "Answers come only from verified service data. It never guesses.",
    live: "Live",
    greeting: "Namaste. Ask in English, Nepali or Roman Nepali. I answer only from verified service data.",
    placeholder: "Ask about documents, fees or offices...",
    inputLabel: "Ask Sajilo AI",
    ask: "Ask →",
    thinking: "Thinking",
    noAnswer: "No answer. Please try again.",
    serverOff: "Server is off. Start the server on port 5003, then ask again.",
    suggestions: [
      "How do I get a citizenship certificate?",
      "How much does a passport cost?",
      "What documents do I need for licence renewal?",
      "What do I need for land registration?",
    ],
  },
  ne: {
    heading: "Sajilo AI सहायक",
    subtitle: "उत्तरहरू आधिकारिक सेवा डाटाबाट मात्र आउँछन्। यसले अनुमान गर्दैन।",
    live: "लाइभ",
    greeting: "नमस्ते। नेपाली, अंग्रेजी वा रोमन नेपालीमा सोध्नुहोस्। म आधिकारिक सेवा डाटाबाट मात्र उत्तर दिन्छु।",
    placeholder: "जस्तै: नागरिकता कसरी बनाउने?",
    inputLabel: "Sajilo AI लाई सोध्नुहोस्",
    ask: "सोध्नुहोस् →",
    thinking: "सोच्दै",
    noAnswer: "उत्तर आएन। फेरि प्रयास गर्नुहोस्।",
    serverOff: "सर्भर बन्द छ। पोर्ट ५००३ मा सर्भर सुरु गरेपछि फेरि सोध्नुहोस्।",
    suggestions: [
      "नागरिकता कसरी बनाउने?",
      "राहदानीको शुल्क कति?",
      "लाइसेन्स नवीकरणका कागजात?",
      "मालपोत दर्ताका लागि के चाहिन्छ?",
    ],
  },
};

export default function AiChat({ lang = "en" }) {
  const copy = COPY[lang] || COPY.en;
  const [q, setQ] = useState("");
  const [msgs, setMsgs] = useState([]);
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, busy]);

  async function send(question) {
    const text = (question || q).trim();
    if (!text || busy) return;
    setMsgs((m) => [...m, { from: "me", text }]);
    setQ("");
    setBusy(true);
    try {
      const r = await fetch(`${API_URL}/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text, lang }),
      });
      const data = await r.json();
      setMsgs((m) => [...m, { from: "ai", text: data.answer || copy.noAnswer }]);
    } catch {
      setMsgs((m) => [...m, { from: "ai", text: copy.serverOff }]);
    } finally {
      setBusy(false);
    }
  }

  function ask(e) {
    e.preventDefault();
    send();
  }

  return (
    <section className="ai-shell no-print">
      <div className="ai-head">
        <div className="ai-avatar" aria-hidden="true">AI</div>
        <div>
          <h2>{copy.heading}</h2>
          <p>{copy.subtitle}</p>
        </div>
        <span className="ai-live">{copy.live}</span>
      </div>

      <div className="ai-body">
        <div className="ai-messages" aria-live="polite" ref={listRef}>
          <div className="ai-msg">{copy.greeting}</div>
          {msgs.map((m, i) => (
            <div key={i} className={m.from === "me" ? "ai-msg me" : "ai-msg"}>{m.text}</div>
          ))}
          {busy && <div className="ai-msg typing" aria-label={copy.thinking}><span></span><span></span><span></span></div>}
        </div>

        <div className="ai-suggestions">
          {copy.suggestions.map((s) => (
            <button key={s} type="button" className="ai-chip" onClick={() => send(s)} disabled={busy}>{s}</button>
          ))}
        </div>

        <form onSubmit={ask} className="ai-form">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={copy.placeholder}
            aria-label={copy.inputLabel}
          />
          <button className="btn" disabled={busy}>{busy ? "..." : copy.ask}</button>
        </form>
      </div>
    </section>
  );
}
