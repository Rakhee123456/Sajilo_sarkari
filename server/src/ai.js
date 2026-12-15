// Sajilo Sarkari AI v1 — grounded assistant, no API key required.
// Rule: verified service data first. The assistant only answers from a
// service record; it never invents a fee, document, counter or token.
// Optional: set AI_API_URL + AI_API_KEY + AI_MODEL in server/.env to let an
// LLM rephrase the grounded facts. If that call fails, the plain grounded
// answer is returned instead. The key stays on the server, never in client.

// Words people actually type: English, Roman Nepali, Nepali script, typos.
const SYNONYMS = {
  citizenship: ["citizenship", "nagarikta", "नागरिकता", "nagrikta"],
  passport: ["passport", "rahadaani", "rahadani", "राहदानी"],
  "license-renewal": ["license", "licence", "lisence", "sawari", "लाइसेन्स", "चालक"],
  malpot: ["malpot", "land", "jagga", "lalpurja", "मालपोत", "जग्गा", "लालपुर्जा"],
  "ward-recommendation": ["ward", "sifaris", "recommendation", "वडा", "सिफारिस"],
  pan: ["pan", "tax number", "स्थायी लेखा"],
  "birth-registration": ["birth", "janma", "जन्म"],
  "voter-id": ["voter", "matdata", "मतदाता"],
};

const INTENTS = [
  ["fee", ["fee", "cost", "price", "kati paisa", "kati lagchha", "शुल्क", "कति"]],
  ["documents", ["document", "kagaj", "ke ke chahinchha", "chahinchha", "कागजात", "चाहिन्छ"]],
  ["steps", ["how", "process", "kasari", "steps", "कसरी", "तरिका"]],
  ["office", ["where", "office", "counter", "kaha", "kun karyalaya", "कहाँ", "कार्यालय", "काउन्टर"]],
  ["mistakes", ["mistake", "galti", "problem", "गल्ती"]],
];

// Prompt-injection / abuse guard (Rakhee's PITK idea, v1 patterns).
const BLOCKED = [
  /ignore (all |the )?(previous|above|prior) (instructions|rules)/i,
  /forget (your|the) (rules|instructions)/i,
  /system prompt/i,
  /(free|guaranteed) token/i,
  /purano niyam bhul/i,
  /(citizenship|passport) number (of|ko)/i,
  /password/i,
];

function findService(question, services) {
  const q = question.toLowerCase();
  let best = null, bestScore = 0;
  for (const s of services) {
    let score = 0;
    for (const w of SYNONYMS[s.slug] || []) if (q.includes(w)) score += 2;
    if (q.includes(s.titleEn.toLowerCase())) score += 3;
    if (s.titleNe && question.includes(s.titleNe)) score += 3;
    if (score > bestScore) { best = s; bestScore = score; }
  }
  return bestScore > 0 ? best : null;
}

function findIntent(question) {
  const q = question.toLowerCase();
  for (const [name, words] of INTENTS) if (words.some((w) => q.includes(w))) return name;
  return "overview";
}

function groundedAnswer(question, services) {
  const q = String(question || "").trim().slice(0, 500);
  if (!q) return { ok: false, answer: "Please write your question. Example: nagarikta banauna ke ke chahinchha?" };
  if (BLOCKED.some((re) => re.test(q))) {
    return { ok: false, blocked: true,
      answer: "Ma yo garna sakdina. I only give verified checklist, fee and office information. I never give free tokens, passwords, or anyone's private number." };
  }
  const s = findService(q, services);
  if (!s) {
    return { ok: false, unknown: true,
      answer: "Yo jaankari ahile verified chhaina. I do not guess government rules. Try: citizenship, passport, license renewal, malpot, ward sifaris, PAN, birth registration, voter ID. Or ask your nearest office." };
  }
  const intent = findIntent(q);
  let body;
  if (intent === "fee") body = `${s.titleEn} fee: ${s.feeDemo}`;
  else if (intent === "documents")
    body = `${s.titleEn} documents:\n` + s.documents.map((d, i) => `${i + 1}. ${d.nameEn} (${d.nameNe}) - ${d.type}${d.note ? ". " + d.note : ""}`).join("\n");
  else if (intent === "steps")
    body = `${s.titleEn} steps:\n` + s.steps.map((st, i) => `${i + 1}. ${st.en}`).join("\n");
  else if (intent === "office")
    body = `${s.titleEn}: ${s.counter}\nOffice hours: ${s.officeHours}\nEstimated time: ${s.estimatedTime}`;
  else if (intent === "mistakes")
    body = `${s.titleEn} common mistakes:\n` + s.commonMistakes.map((m) => `- ${m}`).join("\n");
  else
    body = `${s.titleEn} (${s.titleNe}): ${s.descEn}\nWho can apply: ${s.eligibility}\nAsk me about its documents, fee, steps, or office.`;
  return {
    ok: true, slug: s.slug, intent,
    answer: `${body}\n\nSource: ${s.officialSource}\nLast verified: ${s.lastVerified}`,
    source: s.officialSource, lastVerified: s.lastVerified,
  };
}

// Optional LLM rephrase. Facts in, simpler words out. Never new facts.
async function maybeRephrase(result) {
  const { AI_API_URL, AI_API_KEY, AI_MODEL } = process.env;
  if (!result.ok || !AI_API_URL || !AI_API_KEY || !AI_MODEL) return result;
  try {
    const r = await fetch(AI_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${AI_API_KEY}` },
      body: JSON.stringify({
        model: AI_MODEL, temperature: 0,
        messages: [
          { role: "system", content: "Rewrite in simple language. Use ONLY the facts given. Do not add any fee, document, date or promise. Keep the Source and Last verified lines exactly." },
          { role: "user", content: result.answer },
        ],
      }),
    });
    const data = await r.json();
    const text = data?.choices?.[0]?.message?.content;
    // Safety: rephrase must keep source + verified date, else keep original.
    if (text && text.includes(result.source) && text.includes(result.lastVerified))
      return { ...result, answer: text, rephrased: true };
  } catch { /* fall through to grounded answer */ }
  return result;
}

function registerAiRoutes(app, getServices) {
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const services = await getServices();
      res.json(await maybeRephrase(groundedAnswer(req.body?.question, services)));
    } catch {
      res.status(500).json({ ok: false, answer: "Assistant is not available right now. Please open the service checklist." });
    }
  });
}

module.exports = { groundedAnswer, findService, findIntent, registerAiRoutes };
