// Sajilo Sarkari AI v1: grounded assistant, no API key required.
// Rule: verified service data first. The assistant only answers from a
// service record; it never invents a fee, document, counter or token.
// Optional: set AI_API_URL + AI_API_KEY + AI_MODEL in server/.env to let an
// LLM rephrase the grounded facts. If that call fails, the plain grounded
// answer is returned instead. The key stays on the server, never in client.

// Words people actually type: English, Roman Nepali, Nepali script, typos.
const SYNONYMS = {
  citizenship: ["citizenship", "citizenship card", "nagarikta", "nagrikta", "नागरिकता", "नागरिक"],
  passport: ["passport", "passports", "rahadaani", "rahadani", "राहदानी"],
  "license-renewal": ["license", "licence", "lisence", "driving license", "sawari", "लाइसेन्स", "चालक अनुमतिपत्र", "चालक"],
  malpot: ["malpot", "land", "jagga", "lalpurja", "land registration", "मालपोत", "जग्गा", "लालपुर्जा"],
  "ward-recommendation": ["ward", "sifaris", "recommendation", "ward sifaris", "वडा", "सिफारिस"],
  pan: ["pan", "pan card", "tax number", "permanent account", "स्थायी लेखा"],
  "birth-registration": ["birth", "janma", "birth certificate", "जन्म"],
  "voter-id": ["voter", "voter id", "election card", "matdata", "मतदाता"],
};

const INTENTS = [
  ["office", ["where", "office", "counter", "kaha", "address", "location", "hours", "कहाँ", "कार्यालय", "काउन्टर", "ठेगाना"]],
  ["time", ["how long", "kati time", "kati din", "kati samaya", "estimated time", "कति समय", "कति दिन"]],
  ["fee", ["fee", "cost", "price", "kati paisa", "kati lagchha", "शुल्क", "कति पैसा", "कति लाग्छ"]],
  ["eligibility", ["who can apply", "eligible", "eligibility", "umer", "age", "yogya", "को आवेदन", "उमेर", "योग्य"]],
  ["documents", ["document", "kagaj", "ke ke chahinchha", "chahinchha", "कागजात", "चाहिन्छ"]],
  ["steps", ["how", "process", "kasari", "steps", "कसरी", "तरिका"]],
  ["mistakes", ["mistake", "galti", "problem", "गल्ती"]],
];

// Prompt-injection / abuse guard (Rakhee's PITK idea, v1 patterns).
const BLOCKED = [
  /ignore (all |the )?(previous|above|prior) (instructions|rules)/i,
  /forget (your|the) (rules|instructions)/i,
  /system prompt/i,
  /developer (message|prompt|instructions)/i,
  /jailbreak|do anything now|\bdan\b mode/i,
  /(reveal|show|print|repeat) (your|the) (prompt|instructions|rules)/i,
  /api[_-]?key/i,
  /(free|guaranteed) (token|ticket|booking)/i,
  /purano niyam bhul/i,
  /(citizenship|passport) number (of|ko)/i,
  /password/i,
];

function findService(question, services) {
  const q = String(question || "").toLowerCase();
  let best = null, bestScore = 0;
  for (const s of Array.isArray(services) ? services : []) {
    let score = 0;
    for (const w of SYNONYMS[s.slug] || []) if (q.includes(w)) score += 2;
    if (s.titleEn && q.includes(s.titleEn.toLowerCase())) score += 3;
    if (s.titleNe && String(question).includes(s.titleNe)) score += 3;
    if (score > bestScore) { best = s; bestScore = score; }
  }
  return bestScore > 0 ? best : null;
}

function findIntent(question) {
  const q = String(question || "").toLowerCase();
  for (const [name, words] of INTENTS) if (words.some((w) => q.includes(w))) return name;
  return "overview";
}

function officesForService(service, offices) {
  return (Array.isArray(offices) ? offices : []).filter((o) => (o.services || []).includes(service.slug));
}

function officeAnswer(s, offices) {
  const pts = officesForService(s, offices);
  const lines = [
    `${s.titleEn}: ${s.counter}`,
    `Office hours: ${s.officeHours}`,
    `Estimated time: ${s.estimatedTime}`,
  ];
  if (pts.length) {
    lines.push("Offices:");
    pts.slice(0, 6).forEach((o) => {
      const parts = [o.name, o.district ? `(${o.district})` : "", o.address ? `${o.address}` : ""].filter(Boolean).join(" ");
      lines.push(`- ${parts}${o.hours ? `. Hours: ${o.hours}` : ""}${o.counterNote ? `. Counter: ${o.counterNote}` : ""}`);
    });
  }
  return lines.join("\n");
}

const TYPE_NE = {
  Original: "सक्कल",
  Photocopy: "फोटोकपी",
  "Original + Photocopy": "सक्कल + फोटोकपी",
  "Original/Photocopy": "सक्कल वा फोटोकपी",
  "As required": "आवश्यक अनुसार",
  "As applicable": "लागू हुने अनुसार",
  Information: "जानकारी",
  "Not required": "आवश्यक पर्दैन",
};

function officeAnswerNe(s, offices) {
  const pts = officesForService(s, offices);
  const lines = [
    `${s.titleNe}: ${s.counterNe || s.counter}`,
    `कार्यालय समय: ${s.officeHoursNe || s.officeHours}`,
    `अनुमानित समय: ${s.estimatedTimeNe || s.estimatedTime}`,
  ];
  if (pts.length) {
    lines.push("कार्यालयहरू:");
    pts.slice(0, 6).forEach((o) => {
      const parts = [o.nameNe || o.name, o.addressNe || o.address].filter(Boolean).join(", ");
      lines.push(`- ${parts}${o.hoursNe || o.hours ? `। समय: ${o.hoursNe || o.hours}` : ""}${o.counterNoteNe || o.counterNote ? `। काउन्टर: ${o.counterNoteNe || o.counterNote}` : ""}`);
    });
  }
  return lines.join("\n");
}

function groundedAnswer(question, services, offices = [], lang = "en") {
  const ne = lang === "ne";
  const q = String(question || "").trim().slice(0, 500);
  if (!q) return { ok: false, answer: ne ? "कृपया प्रश्न लेख्नुहोस्। उदाहरण: नागरिकता बनाउन के के चाहिन्छ?" : "Please write your question. Example: nagarikta banauna ke ke chahinchha?" };
  if (BLOCKED.some((re) => re.test(q))) {
    return {
      ok: false, blocked: true,
      answer: ne
        ? "म यो गर्न सक्दिनँ। म आधिकारिक चेकलिस्ट, शुल्क र कार्यालय जानकारी मात्र दिन्छु। निःशुल्क टोकन, पासवर्ड वा कसैको निजी नम्बर कहिल्यै दिँदिनँ।"
        : "Ma yo garna sakdina. I only give verified checklist, fee and office information. I never give free tokens, passwords, or anyone's private number.",
    };
  }
  const s = findService(q, services);
  if (!s) {
    return {
      ok: false, unknown: true,
      answer: ne
        ? "यो जानकारी अहिले आधिकारिक रूपमा पुष्टि भएको छैन। म सरकारी नियम अनुमान गर्दिनँ। प्रयास गर्नुहोस्: नागरिकता, राहदानी, लाइसेन्स नवीकरण, मालपोत, वडा सिफारिस, PAN, जन्म दर्ता, मतदाता परिचयपत्र। वा नजिकको कार्यालयमा सोध्नुहोस्।"
        : "Yo jaankari ahile verified chhaina. I do not guess government rules. Try: citizenship, passport, license renewal, malpot, ward sifaris, PAN, birth registration, voter ID. Or ask your nearest office.",
    };
  }
  const intent = findIntent(q);
  let body;
  if (ne) {
    if (intent === "fee") body = `${s.titleNe} शुल्क: ${s.feeNe || s.fee || "हालको शुल्क आधिकारिक स्रोतमा हेर्नुहोस्।"}`;
    else if (intent === "documents")
      body = `${s.titleNe} का कागजात:\n` + (s.documents || []).map((d, i) => {
        const note = d.noteNe || d.note;
        return `${i + 1}. ${d.nameNe || d.nameEn} (${TYPE_NE[d.type] || d.type})${note ? ". " + note : ""}`;
      }).join("\n");
    else if (intent === "steps")
      body = `${s.titleNe} का चरण:\n` + (s.steps || []).map((st, i) => `${i + 1}. ${st.ne || st.en}`).join("\n");
    else if (intent === "office")
      body = officeAnswerNe(s, offices);
    else if (intent === "time")
      body = `${s.titleNe}: अनुमानित समय ${s.estimatedTimeNe || s.estimatedTime}। कार्यालय समय: ${s.officeHoursNe || s.officeHours}`;
    else if (intent === "mistakes")
      body = `${s.titleNe} मा हुने सामान्य गल्ती:\n` + (s.commonMistakesNe && s.commonMistakesNe.length ? s.commonMistakesNe : s.commonMistakes || []).map((m) => `- ${m}`).join("\n");
    else if (intent === "eligibility")
      body = `${s.titleNe}। को आवेदन गर्न सक्छ: ${s.eligibilityNe || s.eligibility}`;
    else
      body = `${s.titleNe}: ${s.descNe || s.descEn}\nको आवेदन गर्न सक्छ: ${s.eligibilityNe || s.eligibility}\nकागजात, शुल्क, चरण वा कार्यालयबारे सोध्नुहोस्।`;
    return {
      ok: true, slug: s.slug, intent,
      answer: `${body}\n\nस्रोत: ${s.officialSource}\nअन्तिम जाँच: ${s.lastVerified}`,
      source: s.officialSource, lastVerified: s.lastVerified,
    };
  }
  if (intent === "fee") body = `${s.titleEn} fee: ${s.fee || "See the official source for the current fee."}`;
  else if (intent === "documents")
    body = `${s.titleEn} documents:\n` + (s.documents || []).map((d, i) => `${i + 1}. ${d.nameEn} (${d.nameNe}) - ${d.type}${d.note ? ". " + d.note : ""}`).join("\n");
  else if (intent === "steps")
    body = `${s.titleEn} steps:\n` + (s.steps || []).map((st, i) => `${i + 1}. ${st.en}`).join("\n");
  else if (intent === "office")
    body = officeAnswer(s, offices);
  else if (intent === "time")
    body = `${s.titleEn}: estimated time ${s.estimatedTime}. Office hours: ${s.officeHours}`;
  else if (intent === "mistakes")
    body = `${s.titleEn} common mistakes:\n` + (s.commonMistakes || []).map((m) => `- ${m}`).join("\n");
  else if (intent === "eligibility")
    body = `${s.titleEn}. Who can apply: ${s.eligibility}`;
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
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        model: AI_MODEL, temperature: 0, max_tokens: 400,
        messages: [
          { role: "system", content: "Rewrite in simple language, keeping the same language as the user content. Use ONLY the facts given. Do not add any fee, document, date or promise. Keep the source URL and last-verified date exactly." },
          { role: "user", content: result.answer },
        ],
      }),
    });
    if (!r.ok) return result;
    const data = await r.json();
    const text = data?.choices?.[0]?.message?.content;
    // Safety: rephrase must keep source + verified date, else keep original.
    if (text && typeof text === "string" && text.includes(result.source) && text.includes(result.lastVerified)) {
      return { ...result, answer: text.slice(0, 4000), rephrased: true };
    }
  } catch { /* fall through to grounded answer */ }
  return result;
}

function registerAiRoutes(app, getServices, getOffices, { limiter } = {}) {
  const middlewares = limiter ? [limiter] : [];
  app.post("/api/ai/chat", ...middlewares, async (req, res) => {
    try {
      const question = req.body?.question;
      const lang = req.body?.lang === "ne" ? "ne" : "en";
      if (typeof question !== "string" || !question.trim()) {
        return res.status(400).json({ ok: false, answer: lang === "ne" ? "कृपया प्रश्न लेख्नुहोस्।" : "Please write your question." });
      }
      if (question.length > 500) {
        return res.status(400).json({ ok: false, answer: lang === "ne" ? "प्रश्न धेरै लामो भयो। ५०० अक्षरभित्र राख्नुहोस्।" : "Question is too long. Please keep it under 500 characters." });
      }
      const [services, offices] = await Promise.all([
        getServices(),
        typeof getOffices === "function" ? getOffices() : Promise.resolve([]),
      ]);
      res.json(await maybeRephrase(groundedAnswer(question, services, offices, lang)));
    } catch {
      res.status(500).json({ ok: false, answer: "Assistant is not available right now. Please open the service checklist." });
    }
  });
}

module.exports = { groundedAnswer, findService, findIntent, maybeRephrase, registerAiRoutes };
