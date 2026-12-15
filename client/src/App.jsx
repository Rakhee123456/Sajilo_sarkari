import { useEffect, useMemo, useState } from "react";
import { services as initialServices, offices as initialOffices } from "./data.js";
import { api } from "./api.js";
import AiChat from "./AiChat.jsx";
import Logo from "./Logo.jsx";
import { FALLBACK_MEDIA, mergeMedia, photoSrc, servicePhoto } from "./media.js";

const T = {
  en: {
    services: "Services", queue: "Live Queue", offices: "Offices", token: "Token / Reminder", report: "Report a Dalal",
    search: "Search: passport, citizenship, licence...",
    admin: "Admin", login: "Login", logout: "Logout", ai: "AI Sahayak",
    fullName: "Full name", email: "Email", password: "Password",
    officesSub: "Find the right office, hours, counter and directions, then open the map in one tap.",
    tokenKicker: "Reminder",
    listen: "Listen", print: "Print checklist", save: "Save checklist", stopVoice: "Stop voice",
    back: "Back to services", whoCanApply: "Who can apply", verified: "Last verified", source: "Official source", onlinePortal: "Online portal",
    timeLabel: "Estimated time",
    ready: "ready", officesFor: "Offices for this service",
    steps: "Step by step", docs: "Documents needed", fee: "Official fee", counter: "Where to go first",
    mistakes: "Common mistakes", noOffices: "No office listed for this service yet.",
    dataNote: "Data verified 2026-12-15 · Official sources linked · Confirm before you visit",
    statusLive: "Live", statusChecking: "Checking", statusOffline: "Offline: bundled data",
    wait: "min wait", reportQueue: "Report queue now", allDistricts: "All districts", openMaps: "Open in Maps",
    queueEmpty: "No fresh queue reports yet. Be the first to share today's wait time.",
    loginNote: "Optional. You can browse and use checklists without an account.",
    confidence: "Confidence", crowd: "Crowd", payOnly: "Pay only at the official counter / bank / online system. Always take a receipt (rasid).",
    feeWarn: "Checked against official sources. Re-check before you travel.",
    eyebrow: "Nepal · Government paperwork guide",
    heroTitle: "Know what to bring.", heroAccent: "Then get it done.",
    heroSub: "Documents, fees, counters and live queues for Nepal's most-used government services. Checked against official sources, in English and Nepali.",
    statServices: "Services", statOffices: "Offices", statQueue: "Live reports", statLang: "Languages",
    skip: "Skip to content",
    exploreKicker: "Explore", exploreTitle: "Choose the service you need.",
    exploreSub: "Eight essential services. Each includes the documents, official fee, counter and office list.",
    all: "All",
    howKicker: "How it works", howTitle: "Three steps. Then you're ready.", howSub: "Prepare at home, save time at the office.",
    step1t: "Find your service", step1d: "Choose what you need and see the full checklist, fee note and office guidance.",
    step2t: "Prepare documents", step2d: "Tick items as you go. Your progress saves automatically on this device.",
    step3t: "Go prepared", step3d: "Know the counter, common mistakes and official source before you travel.",
    queueKicker: "Real time", queueTitle: "Live queue board",
    queueSub: "Fresh reports from the last 4 hours. Confidence rises when more people report the same office.",
    queueSubPage: "Fresh reports from the last 4 hours only. Confidence is high when many people report the same office.",
    viewAll: "View all",
    queueFormHint: "Reporting takes 10 seconds and helps the next person. Do not share citizenship or passport numbers.",
    waitPlaceholder: "Wait time in minutes, e.g. 120", notePlaceholder: "Note: e.g. 2-hour wait today", submitReport: "Submit report",
    trustKicker: "Our promise", trustTitle: "No dalal. Only official information.",
    trustSub: "We point you to official fees, sources and receipt rules. Always take a rasid and pay only at the official counter, bank or online system.",
    trustPoint1: "Official fee only. Always take a receipt.", trustPoint2: "We never ask for citizenship numbers, passport numbers or OTPs.",
    trustPoint3: "Report dalals, fake queues and wrong information anonymously.",
    ctaReport: "Report a dalal", viewOffices: "Browse offices",
    noService: "No service found. Try: passport, citizenship, licence, malpot.",
    tokenSub: "Sajilo Sarkari cannot issue official tokens or book on your behalf. We only save a reminder; use the official links for real booking.",
    tokenHero: "Set a personal reminder, then book through the official office links.",
    tokenWarn: "Important:", tokenPassport: "Passport official site", tokenTransport: "Transport official site", tokenGov: "Nepal Government portal",
    saveReminder: "Save my reminder", reminderName: "Your name", reminderPhone: "Mobile number", reminderDate: "Preferred date",
    reminderNote: "Note", reminderBtn: "Save reminder",
    reportSub: "Report a middleman asking extra money, a fake queue report, or wrong information in the app. You can stay anonymous.",
    typeDalal: "Dalal / middleman asking extra money", typeFake: "Fake queue report", typeWrong: "Wrong information in app", typeOther: "Other",
    reportMessage: "What happened? Do not write your citizenship number.", reportContact: "Your mobile / email (optional)", sendReport: "Send report",
    authTitle: "Save your progress, help others.", authSub: "Log in to sync checklists across devices, or create an account to help keep the guide accurate.",
    register: "Register", registerNote: "An account keeps your checklists in sync across devices.",
    adminSub: "Manage services, watch reports and keep the information honest.",
    statUsers: "Users", statReports: "Dalal reports", statReminders: "Reminders",
    addServiceTitle: "Add new service (basic)", moderateQueue: "Moderate queue reports", noQueue: "No queue reports.", hide: "Hide",
    footerAbout: "A citizen guide for Nepali government paperwork: documents, fees, counters and queues in one place.",
    footerExplore: "Explore", footerTrust: "Trust & safety",
    footerDisclaimer: "Guide only, not a government office. Information is compiled from official sources and checked on 2026-12-15; final rules and fees come from the official office.",
    footerMade: "Made for Nepal's citizens.",
  },
  ne: {
    services: "सेवाहरू", queue: "लाइभ लाइन", offices: "कार्यालयहरू", token: "टोकन / सम्झना", report: "दलाल रिपोर्ट गर्नुहोस्",
    search: "खोज्नुहोस्: राहदानी, नागरिकता, लाइसेन्स...",
    admin: "एडमिन", login: "लगइन", logout: "लगआउट", ai: "AI सहायक",
    fullName: "पूरा नाम", email: "इमेल", password: "पासवर्ड",
    officesSub: "सही कार्यालय, समय, काउन्टर र बाटो पत्ता लगाउनुहोस्, त्यसपछि एक ट्यापमा नक्सा खोल्नुहोस्।",
    tokenKicker: "सम्झना",
    listen: "सुन्नुहोस्", print: "चेकलिस्ट प्रिन्ट", save: "चेकलिस्ट बचत", stopVoice: "आवाज रोक्नुहोस्",
    back: "सेवाहरूमा फर्कनुहोस्", whoCanApply: "को आवेदन गर्न सक्छ", verified: "अन्तिम जाँच", source: "आधिकारिक स्रोत", onlinePortal: "अनलाइन पोर्टल",
    timeLabel: "अनुमानित समय",
    ready: "तयार", officesFor: "यो सेवाका कार्यालयहरू",
    steps: "चरणबद्ध", docs: "चाहिने कागजात", fee: "आधिकारिक शुल्क", counter: "पहिले कहाँ जाने",
    mistakes: "सामान्य गल्ती", noOffices: "यो सेवाका लागि कार्यालय सूचीबद्ध छैन।",
    dataNote: "डाटा २०२६-१२-१५ मा जाँचिएको · आधिकारिक स्रोत जोडिएको · यात्रा अघि पुष्टि गर्नुहोस्",
    statusLive: "लाइभ", statusChecking: "जाँच हुँदै", statusOffline: "अफलाइन: बन्डल गरिएको डाटा",
    wait: "मिनेट पर्खाइ", reportQueue: "लाइन रिपोर्ट गर्नुहोस्", allDistricts: "सबै जिल्ला", openMaps: "नक्सामा हेर्नुहोस्",
    queueEmpty: "अहिलेसम्म कुनै ताजा लाइन रिपोर्ट छैन। आजको पर्खाइ समय साझा गर्ने पहिलो व्यक्ति बन्नुहोस्।",
    loginNote: "ऐच्छिक। खाता नबनाई पनि सेवा र चेकलिस्ट प्रयोग गर्न सकिन्छ।",
    confidence: "विश्वास", crowd: "भीड",
    payOnly: "आधिकारिक काउन्टर / बैंक / अनलाइन प्रणालीमा मात्र तिर्नुहोस्। सधैँ रसिद लिनुहोस्।",
    feeWarn: "आधिकारिक स्रोतबाट जाँचिएको। यात्रा गर्नुअघि पुनः जाँच्नुहोस्।",
    eyebrow: "नेपाल · सरकारी कागजात मार्गदर्शक",
    heroTitle: "के ल्याउनुपर्छ, थाहा पाउनुहोस्।", heroAccent: "अनि काम सिध्याउनुहोस्।",
    heroSub: "नेपालका प्रचलित सरकारी सेवाका कागजात, शुल्क, काउन्टर र लाइभ लाइन। आधिकारिक स्रोतबाट जाँचिएको, नेपाली र अंग्रेजीमा।",
    statServices: "सेवाहरू", statOffices: "कार्यालय", statQueue: "ताजा रिपोर्ट", statLang: "भाषा",
    skip: "मुख्य सामग्रीमा जानुहोस्",
    exploreKicker: "सेवाहरू", exploreTitle: "आफूलाई चाहिएको सेवा छान्नुहोस्।",
    exploreSub: "आवश्यक आठ सेवा। हरेकमा कागजात, आधिकारिक शुल्क, काउन्टर र कार्यालय सूची।",
    all: "सबै",
    howKicker: "कसरी काम गर्छ", howTitle: "तीन चरण। त्यसपछि तयार।", howSub: "घरमा तयारी गर्नुहोस्, कार्यालयमा समय बचाउनुहोस्।",
    step1t: "सेवा खोज्नुहोस्", step1d: "आफ्नो काम छान्नुहोस् र पूरा चेकलिस्ट, शुल्क नोट र कार्यालय मार्गदर्शन हेर्नुहोस्।",
    step2t: "कागजात तयार पार्नुहोस्", step2d: "हरेक कागजात पक्का गर्दै जाँदा प्रगति आफैँ सेभ हुन्छ।",
    step3t: "तयार भएर जानुहोस्", step3d: "काउन्टर, सामान्य गल्ती र आधिकारिक स्रोत थाहा पाएर जानुहोस्।",
    queueKicker: "ताजा जानकारी", queueTitle: "लाइभ लाइन बोर्ड",
    queueSub: "पछिल्लो ४ घण्टाका ताजा रिपोर्ट। धेरैले रिपोर्ट गरेको कार्यालयमा विश्वास उच्च हुन्छ।",
    queueSubPage: "पछिल्लो ४ घण्टाका ताजा रिपोर्ट मात्र। धेरैले रिपोर्ट गरेको कार्यालयमा विश्वास उच्च हुन्छ।",
    viewAll: "सबै हेर्नुहोस्",
    queueFormHint: "रिपोर्ट गर्न १० सेकेन्ड लाग्छ र अर्को व्यक्तिलाई सहयोग हुन्छ। नागरिकता वा राहदानी नम्बर नलेख्नुहोस्।",
    waitPlaceholder: "पर्खाइ मिनेट, जस्तै १२०", notePlaceholder: "नोट: जस्तै आज २ घण्टा पर्खाइ", submitReport: "रिपोर्ट पठाउनुहोस्",
    trustKicker: "हाम्रो प्रतिबद्धता", trustTitle: "दलाल होइन, आधिकारिक जानकारी मात्र।",
    trustSub: "हामी आधिकारिक शुल्क, स्रोत र रसिद नियम देखाउँछौँ। सधैँ रसिद लिनुहोस् र आधिकारिक काउन्टर, बैंक वा अनलाइन प्रणालीमा मात्र तिर्नुहोस्।",
    trustPoint1: "आधिकारिक शुल्क मात्र। रसिद लिनुहोस्।", trustPoint2: "नागरिकता नम्बर, राहदानी नम्बर वा OTP कहिल्यै सोधिँदैन।",
    trustPoint3: "दलाल, नक्कली लाइन र गलत जानकारीको रिपोर्ट गोप्य रूपमा पठाउनुहोस्।",
    ctaReport: "दलालको रिपोर्ट गर्नुहोस्", viewOffices: "कार्यालयहरू हेर्नुहोस्",
    noService: "सेवा भेटिएन। प्रयास गर्नुहोस्: राहदानी, नागरिकता, लाइसेन्स, मालपोत।",
    tokenSub: "Sajilo Sarkari आधिकारिक टोकन दिन वा तपाईंको तर्फबाट बुक गर्न सक्दैन। हामी केवल सम्झना सेभ गर्छौँ; वास्तविक बुकिङका लागि आधिकारिक लिंक प्रयोग गर्नुहोस्।",
    tokenHero: "निजी सम्झना राख्नुहोस्, त्यसपछि आधिकारिक कार्यालयका लिंकबाट बुक गर्नुहोस्।",
    tokenWarn: "महत्त्वपूर्ण:", tokenPassport: "राहदानी आधिकारिक साइट", tokenTransport: "यातायात आधिकारिक साइट", tokenGov: "नेपाल सरकार पोर्टल",
    saveReminder: "मेरो सम्झना सेभ गर्नुहोस्", reminderName: "तपाईंको नाम", reminderPhone: "मोबाइल नम्बर", reminderDate: "मनपर्ने मिति",
    reminderNote: "नोट", reminderBtn: "सम्झना सेभ गर्नुहोस्",
    reportSub: "अतिरिक्त पैसा माग्ने दलाल, नक्कली लाइन रिपोर्ट वा एपमा भएको गलत जानकारीको रिपोर्ट गर्नुहोस्। गोप्य रहन सक्नुहुन्छ।",
    typeDalal: "दलाल / अतिरिक्त पैसा माग्ने मध्यस्थकर्ता", typeFake: "नक्कली लाइन रिपोर्ट", typeWrong: "एपमा गलत जानकारी", typeOther: "अन्य",
    reportMessage: "के भयो? नागरिकता नम्बर नलेख्नुहोस्।", reportContact: "तपाईंको मोबाइल / इमेल (ऐच्छिक)", sendReport: "रिपोर्ट पठाउनुहोस्",
    authTitle: "प्रगति सेभ गर्नुहोस्, अरूलाई सहयोग गर्नुहोस्।", authSub: "चेकलिस्ट सबै डिभाइसमा सिंक गर्न लगइन गर्नुहोस्, वा जानकारी भरपर्दो राख्न खाता बनाउनुहोस्।",
    register: "दर्ता गर्नुहोस्", registerNote: "खाता बनाए चेकलिस्ट सबै डिभाइसमा सिंक हुन्छ।",
    adminSub: "सेवा व्यवस्थापन गर्नुहोस्, रिपोर्ट हेर्नुहोस् र जानकारी भरपर्दो राख्नुहोस्।",
    statUsers: "प्रयोगकर्ता", statReports: "दलाल रिपोर्ट", statReminders: "सम्झना",
    addServiceTitle: "नयाँ सेवा थप्नुहोस् (आधारभूत)", moderateQueue: "लाइन रिपोर्ट व्यवस्थापन", noQueue: "कुनै लाइन रिपोर्ट छैन।", hide: "लुकाउनुहोस्",
    footerAbout: "नेपाली सरकारी कागजातका लागि नागरिक मार्गदर्शक: कागजात, शुल्क, काउन्टर र लाइन एकै ठाउँमा।",
    footerExplore: "अन्वेषण", footerTrust: "विश्वास र सुरक्षा",
    footerDisclaimer: "यो मार्गदर्शक मात्र हो, सरकारी कार्यालय होइन। जानकारी आधिकारिक स्रोतबाट संकलन गरी २०२६-१२-१५ मा जाँचिएको हो; अन्तिम नियम र शुल्क आधिकारिक कार्यालयबाटै लागू हुन्छ।",
    footerMade: "नेपालका नागरिकका लागि।",
  },
};

const CAT_NE = { Identity: "पहिचान", Travel: "यात्रा", Transport: "यातायात", Land: "जग्गा", Local: "स्थानीय", Tax: "कर" };
const CONF_NE = { High: "उच्च", Medium: "मध्यम", Low: "कम" };
const CROWD_NE = { Low: "कम", Medium: "मध्यम", High: "धेरै" };
const DISTRICT_NE = { Kathmandu: "काठमाडौँ", Lalitpur: "ललितपुर", Bhaktapur: "भक्तपुर" };
const CARD_META = {
  citizenship: { en: "A few hours", ne: "केही घण्टा" },
  passport: { en: "Apply online, then visit", ne: "अनलाइन आवेदन, त्यसपछि भ्रमण" },
  "license-renewal": { en: "Online and office visit", ne: "अनलाइन र कार्यालय" },
  malpot: { en: "Varies by office", ne: "कार्यालय अनुसार फरक" },
  "ward-recommendation": { en: "Same day, up to 3 days", ne: "सोही दिन, बढीमा ३ दिन" },
  pan: { en: "Online or at office", ne: "अनलाइन वा कार्यालय" },
  "birth-registration": { en: "Same day at ward", ne: "वडामा सोही दिन" },
  "voter-id": { en: "Same visit", ne: "एकै भ्रमण" },
};
const DOC_TYPE_NE = {
  Original: "सक्कल",
  Photocopy: "फोटोकपी",
  "Original + Photocopy": "सक्कल + फोटोकपी",
  "Original/Photocopy": "सक्कल वा फोटोकपी",
  "As required": "आवश्यक अनुसार",
  "As applicable": "लागू हुने अनुसार",
  Information: "जानकारी",
  "Not required": "आवश्यक पर्दैन",
};

function pickText(neValue, enValue, lang) {
  return lang === "ne" && neValue ? neValue : enValue;
}
function localPhone(phone, lang) {
  if (!phone) return "";
  return lang === "ne" && phone.startsWith("Website: ") ? "वेबसाइट: " + phone.slice(9) : phone;
}

function minsAgo(iso, lang = "en") {
  const m = Math.max(1, Math.round((Date.now() - new Date(iso)) / 60000));
  if (lang === "ne") return m < 60 ? m + " मिनेट अघि" : Math.round(m / 60) + " घण्टा अघि";
  return m < 60 ? m + " min ago" : Math.round(m / 60) + " hr ago";
}

function readStorageJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function storageSet(key, value) { try { localStorage.setItem(key, value); } catch {} }
function storageRemove(key) { try { localStorage.removeItem(key); } catch {} }

function PageHero({ eyebrow, title, subtitle, image, children }) {
  return (
    <section className={image ? "page-hero" : "page-hero no-media"}>
      <div className="page-hero-copy">
        {eyebrow && <span className="eyebrow on-light">{eyebrow}</span>}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
      {image && <div className="page-hero-media" style={{ backgroundImage: `url(${image})` }} role="img" aria-label={title} />}
    </section>
  );
}

function QueueCard({ q, lang, t, offices = [] }) {
  const conf = q.confidence || "Low";
  const confLabel = lang === "ne" ? CONF_NE[conf] || conf : conf;
  const crowdLabel = lang === "ne" ? CROWD_NE[q.crowd] || q.crowd : q.crowd;
  const office = offices.find((o) => o.name === q.officeName);
  const officeLabel = pickText(office?.nameNe, q.officeName, lang);
  return (
    <article className="queue-item">
      <div className="queue-top">
        <span className={"badge " + conf.toLowerCase()}>{t.confidence} · {confLabel}</span>
        <span className="time">{minsAgo(q.createdAt, lang)}</span>
      </div>
      <h3>{officeLabel}</h3>
      <div className="wait-big">{q.waitMinutes}<span> {t.wait}</span></div>
      <p className="queue-note">{q.note || (lang === "ne" ? "नोट छैन" : "No note")}</p>
      <div className="queue-meta">{t.crowd} · {crowdLabel}</div>
    </article>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("ss_lang") === "ne" ? "ne" : "en"; } catch { return "en"; }
  });
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("ss_theme") === "dark"; } catch { return false; }
  });
  const [view, setView] = useState("home");
  const [services, setServices] = useState(initialServices);
  const [offices, setOffices] = useState(initialOffices);
  const [queue, setQueue] = useState([]);
  const [media, setMedia] = useState(FALLBACK_MEDIA);
  const [backend, setBackend] = useState("checking");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [checkedSteps, setCheckedSteps] = useState({});
  const [checkedDocs, setCheckedDocs] = useState({});
  const [district, setDistrict] = useState("All");
  const [user, setUser] = useState(() => {
    const stored = readStorageJSON("ss_user", null);
    try {
      return localStorage.getItem("ss_token") === "demo" ? null : stored;
    } catch {
      return stored;
    }
  });
  const [msg, setMsg] = useState("");
  const [stats, setStats] = useState(null);
  const [adminQueue, setAdminQueue] = useState([]);
  const t = T[lang];

  useEffect(() => { document.body.classList.toggle("dark", dark); storageSet("ss_theme", dark ? "dark" : "light"); }, [dark]);
  useEffect(() => { storageSet("ss_lang", lang); document.documentElement.lang = lang === "ne" ? "ne" : "en"; }, [lang]);
  useEffect(() => {
    const names = {
      queue: t.queue, offices: t.offices, token: t.token, report: t.report,
      login: t.login, admin: t.admin,
    };
    if (view === "home") document.title = lang === "ne"
      ? "Sajilo Sarkari | नेपालको सरकारी कागजात मार्गदर्शक"
      : "Sajilo Sarkari | Nepal government paperwork, clearly explained";
    else if (view === "service" && selected) document.title = `${lang === "ne" ? selected.titleNe : selected.titleEn} | Sajilo Sarkari`;
    else document.title = `${names[view] || "Sajilo Sarkari"} | Sajilo Sarkari`;
  }, [view, selected, lang, t]);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);
  useEffect(() => {
    try {
      if (localStorage.getItem("ss_token") === "demo") {
        localStorage.removeItem("ss_token");
        localStorage.removeItem("ss_user");
      }
    } catch {}
  }, []);
  useEffect(() => {
    if (!msg) return;
    const id = setTimeout(() => setMsg(""), 4500);
    return () => clearTimeout(id);
  }, [msg]);

  useEffect(() => {
    (async () => {
      try {
        const [s, o, q] = await Promise.all([api("/services"), api("/offices"), api("/queue")]);
        if (Array.isArray(s) && s.length) setServices(s);
        if (Array.isArray(o) && o.length) setOffices(o);
        if (Array.isArray(q) && q.length) setQueue(q);
        setBackend("online");
      } catch { setBackend("offline"); }
    })();
    api("/media/catalog").then((m) => setMedia(mergeMedia(m))).catch(() => {});
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(services.map((s) => s.category).filter(Boolean)))],
    [services]
  );
  const filtered = useMemo(
    () => services.filter((s) =>
      (category === "All" || s.category === category) &&
      (s.titleEn + s.titleNe + s.category + s.descEn).toLowerCase().includes(query.toLowerCase())
    ),
    [services, query, category]
  );
  const filteredOffices = offices.filter((o) => district === "All" || o.district === district);

  const catLabel = (c) => (lang === "ne" ? CAT_NE[c] || c : c);
  const sectionImage = (key, size = "large2x") => (media.sections?.[key] ? photoSrc(media.sections[key], size) : "");
  const heroImage = media.hero ? photoSrc(media.hero, "large2x") : "";
  const activeNav = view === "service" ? "home" : view;

  function scrollToServices() {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function goAi() {
    setView("home");
    setTimeout(() => document.getElementById("ai")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }
  function openService(s) {
    setSelected(s); setView("service");
    const saved = readStorageJSON("ss_check_" + s.slug, {});
    setCheckedSteps(saved.steps || {}); setCheckedDocs(saved.docs || {});
  }
  function speak(text) {
    if (!window.speechSynthesis) { setMsg("Voice playback is not supported in this browser."); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "ne" ? "ne-NP" : "en-US"; u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }
  function serviceSpeech(s) {
    const title = lang === "ne" ? s.titleNe : s.titleEn;
    const steps = s.steps.map((st, i) => (i + 1) + ". " + (lang === "ne" ? st.ne : st.en)).join(". ");
    const docs = s.documents.map((d) => lang === "ne" ? d.nameNe : d.nameEn).join(", ");
    const fee = pickText(s.feeNe, s.fee, lang);
    const counter = pickText(s.counterNe, s.counter, lang);
    const hours = pickText(s.officeHoursNe, s.officeHours, lang);
    return title + ". " + steps + ". " + t.docs + ": " + docs + ". " + fee + ". " + counter + ". " + hours;
  }
  async function saveChecklist() {
    storageSet("ss_check_" + selected.slug, JSON.stringify({ steps: checkedSteps, docs: checkedDocs }));
    if (user) {
      try {
        await api("/checklists", { method: "POST", body: JSON.stringify({ serviceSlug: selected.slug, serviceTitle: selected.titleEn, checkedSteps: Object.keys(checkedSteps).filter(k => checkedSteps[k]).map(Number), checkedDocs: Object.keys(checkedDocs).filter(k => checkedDocs[k]).map(Number) }) });
      } catch {}
    }
    setMsg("Checklist saved on this device.");
  }

  async function handleAuth(e, mode) {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = { name: f.get("name"), email: f.get("email"), password: f.get("password") };
    try {
      const data = await api("/auth/" + mode, { method: "POST", body: JSON.stringify(body) });
      storageSet("ss_token", data.token); storageSet("ss_user", JSON.stringify(data.user));
      setUser(data.user); setMsg("Welcome, " + data.user.name + "!"); setView("home");
    } catch (err) {
      setMsg(err.message || "Could not sign in");
    }
  }
  function logout() { storageRemove("ss_token"); storageRemove("ss_user"); setUser(null); setView("home"); }

  async function submitQueue(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const item = { officeName: f.get("officeName"), serviceSlug: f.get("serviceSlug"), waitMinutes: Number(f.get("waitMinutes")), crowd: f.get("crowd"), note: f.get("note") };
    let offline = false;
    try {
      const r = await api("/queue", { method: "POST", body: JSON.stringify(item) });
      if (r && r._id) Object.assign(item, { _id: r._id, createdAt: r.createdAt, confidence: r.confidence || "Low" });
    } catch (err) {
      if (/Network error/i.test(err.message || "")) offline = true;
      else { setMsg(err.message || "Could not add queue report"); return; }
    }
    const entry = { ...item, _id: item._id || "local" + Date.now(), createdAt: item.createdAt || new Date().toISOString(), confidence: item.confidence || "Low" };
    setQueue([entry, ...queue]);
    setMsg(offline ? "Queue report saved locally (offline)." : "Queue report added. Thank you!");
    e.target.reset();
  }
  async function submitReminder(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = Object.fromEntries(f.entries());
    try {
      const r = await api("/token-reminders", { method: "POST", body: JSON.stringify(body) });
      setMsg(r.message || "Reminder saved");
    } catch (err) {
      if (/Network error/i.test(err.message || "")) {
        setMsg("Reminder saved locally (offline). This is NOT official token booking.");
      } else {
        setMsg(err.message || "Could not save reminder");
        return;
      }
    }
    storageSet("ss_reminder", JSON.stringify(body)); e.target.reset();
  }
  async function submitReport(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    try {
      const r = await api("/reports", { method: "POST", body: JSON.stringify(body) });
      setMsg(r?.message || "Report received. Thank you for helping stop dalal.");
      e.target.reset();
    } catch (err) {
      setMsg(err.message || "Could not send report");
    }
  }
  async function loadAdmin() {
    setView("admin");
    try { setStats(await api("/admin/stats")); setAdminQueue(await api("/admin/queue")); }
    catch { setStats({ memoryMode: true, services: services.length, offices: offices.length, queueReports: queue.length, users: 0, reports: 0, reminders: 0 }); setAdminQueue(queue); }
  }
  async function addService(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const titleEn = f.get("titleEn");
    const body = {
      slug: titleEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
      titleEn, titleNe: f.get("titleNe"), category: f.get("category"),
      descEn: f.get("descEn"), descNe: f.get("descNe") || f.get("descEn"),
      eligibility: f.get("eligibility"),
      fee: f.get("fee"), counter: f.get("counter"),
      officeHours: f.get("officeHours") || "Check with the office for current hours",
      estimatedTime: f.get("estimatedTime"),
      officialSource: "https://www.nepal.gov.np",
      lastVerified: new Date().toISOString().slice(0, 10),
      steps: [{ en: "Visit office with documents", ne: "कागजातसहित कार्यालय जानुहोस्" }],
      documents: [], commonMistakes: [], icon: "📄",
    };
    try {
      const r = await api("/admin/services", { method: "POST", body: JSON.stringify(body) });
      setMsg(r?.memoryMode ? (r.message || "Service changes are unavailable right now.") : (r?.message || "Service saved."));
      setServices([r && r.titleEn ? r : body, ...services]);
    } catch (err) {
      if (/Network error/i.test(err.message || "")) {
        setMsg("Service added locally (offline).");
        setServices([body, ...services]);
      } else {
        setMsg(err.message || "Could not save service");
      }
    }
    e.target.reset();
  }
  async function hideQueue(id) {
    try { await api("/admin/queue/" + id, { method: "PATCH", body: JSON.stringify({ status: "hidden" }) }); } catch {}
    setAdminQueue(adminQueue.filter((q) => q._id !== id));
    setQueue(queue.filter((q) => q._id !== id));
    setMsg("Queue report hidden");
  }

  const progress = selected ? Math.round(100 * (Object.values(checkedSteps).filter(Boolean).length + Object.values(checkedDocs).filter(Boolean).length) / Math.max(1, selected.steps.length + selected.documents.length)) : 0;
  const selectedPhoto = selected ? servicePhoto(media, selected) : null;

  return (
    <div className="app">
      <a className="skip-link" href="#main">{t.skip}</a>
      <header className="topbar no-print">
        <div className="topbar-inner">
          <div className="brand" onClick={() => setView("home")} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter") setView("home"); }}>
            <Logo className="logo-mark" />
            <div><strong>Sajilo Sarkari</strong><small>सजिलो सरकारी</small></div>
          </div>
          <nav className="nav" aria-label="Primary">
            <button className={activeNav === "home" ? "active" : ""} aria-current={activeNav === "home" ? "page" : undefined} onClick={() => setView("home")}>{t.services}</button>
            <button className={activeNav === "queue" ? "active" : ""} aria-current={activeNav === "queue" ? "page" : undefined} onClick={() => setView("queue")}>{t.queue}</button>
            <button className={activeNav === "offices" ? "active" : ""} aria-current={activeNav === "offices" ? "page" : undefined} onClick={() => setView("offices")}>{t.offices}</button>
            <button className={activeNav === "token" ? "active" : ""} aria-current={activeNav === "token" ? "page" : undefined} onClick={() => setView("token")}>{t.token}</button>
            <button className={activeNav === "report" ? "active" : ""} aria-current={activeNav === "report" ? "page" : undefined} onClick={() => setView("report")}>{t.report}</button>
            <button onClick={goAi}>{t.ai}</button>
            {user?.role === "admin" && <button className={activeNav === "admin" ? "active" : ""} aria-current={activeNav === "admin" ? "page" : undefined} onClick={loadAdmin}>{t.admin}</button>}
          </nav>
          <div className="tools">
            <button className="pill" onClick={() => setLang(lang === "en" ? "ne" : "en")} title="Language">{lang === "en" ? "नेपाली" : "English"}</button>
            <button className="pill icon-pill" onClick={() => setDark(!dark)} title={dark ? "Light mode" : "Dark mode"} aria-label="Toggle dark mode">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
            </button>
            {user ? <button className="pill gold" onClick={logout}>{user.name} · {t.logout}</button>
                  : <button className="pill gold" onClick={() => setView("login")}>{t.login}</button>}
          </div>
        </div>
      </header>

      <div className="statusbar no-print">
        <div className="statusbar-inner">
          <span className="status-left">
            <span className={backend === "online" ? "dot on" : "dot"}></span>
            {backend === "online" ? t.statusLive : backend === "checking" ? t.statusChecking : t.statusOffline}
          </span>
          <span className="warn">{t.dataNote}</span>
        </div>
      </div>
      {msg && <div className="toast no-print" role="status" aria-live="polite" onClick={() => setMsg("")}>{msg} ✕</div>}

      {view === "home" && (
        <main id="main">
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-copy">
              <span className="hero-eyebrow">{t.eyebrow}</span>
              <h1 id="hero-title">{t.heroTitle} <span className="hero-accent">{t.heroAccent}</span></h1>
              <p className="hero-sub">{t.heroSub}</p>
              <div className="hero-search" role="search">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-3.4-3.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search || (lang === "ne" ? "खोज्नुहोस्: राहदानी, नागरिकता, लाइसेन्स..." : "Search: passport, citizenship, license...")}
                  aria-label="Search services" onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); scrollToServices(); } }} />
                {query && <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">✕</button>}
                <button type="button" className="search-go" onClick={scrollToServices} aria-label="Search services">→</button>
              </div>
              <div className="hero-chips">
                {[["passport", "Passport", "राहदानी"], ["citizenship", "Citizenship", "नागरिकता"], ["license", "License", "लाइसेन्स"], ["malpot", "Malpot", "मालपोत"]].map(([term, en, ne]) => (
                  <button key={term} className="hero-chip" onClick={() => { setQuery(term); setCategory("All"); setTimeout(scrollToServices, 60); }}>{lang === "ne" ? ne : en}</button>
                ))}
              </div>
              <div className="hero-meta">
                <div><b>{services.length}</b><span>{t.statServices}</span></div>
                <div><b>{offices.length}</b><span>{t.statOffices}</span></div>
                <div><b>2</b><span>{t.statLang}</span></div>
              </div>
            </div>
            <div className="hero-visual">
              {heroImage && (
                <figure className="hero-figure">
                  <img src={heroImage} alt={media.hero?.alt || "Nepal"} />
                  {media.hero?.photographer && <figcaption>{lang === "ne" ? "फोटो" : "Photo"} · {media.hero.photographer} / Pexels</figcaption>}
                </figure>
              )}
              <div className="hero-note">
                <span className="hero-note-label">{t.verified}</span>
                <strong>2026-12-15</strong>
                <span className="hero-note-sub">{services.length} {t.statServices} · {offices.length} {t.statOffices}</span>
              </div>
            </div>
          </section>

          <section className="section" id="services">
            <div className="section-head">
              <div>
                <span className="section-kicker">{t.exploreKicker}</span>
                <h2>{t.exploreTitle}</h2>
                <p>{t.exploreSub}</p>
              </div>
            </div>
            <div className="filters">
              {categories.map((c) => (
                <button key={c} className={"filter-chip" + (category === c ? " active" : "")} onClick={() => setCategory(c)}>
                  {c === "All" ? t.all : catLabel(c)}
                </button>
              ))}
            </div>
            <div className="grid services-grid">
              {filtered.map((s, idx) => {
                const photo = servicePhoto(media, s);
                return (
                  <article key={s.slug} className="service-card" onClick={() => openService(s)}
                    tabIndex={0} role="button" onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openService(s); } }}>
                    <div className="service-media">
                      {photo && <img src={photoSrc(photo)} alt={photo.alt || s.titleEn} loading="lazy" />}
                    </div>
                    <div className="service-body">
                      <div className="service-topline">
                        <span className="service-index">{String(idx + 1).padStart(2, "0")}</span>
                        <span className="service-cat">{catLabel(s.category)}</span>
                      </div>
                      <h3>{lang === "ne" ? s.titleNe : s.titleEn}</h3>
                      <p>{lang === "ne" ? s.descNe : s.descEn}</p>
                      <div className="service-meta">
                        <span>{CARD_META[s.slug] ? CARD_META[s.slug][lang === "ne" ? "ne" : "en"] : s.estimatedTime}</span>
                        <span className="go" aria-hidden="true">→</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {filtered.length === 0 && <div className="empty-state">{t.noService}</div>}
          </section>

          <section className="section" id="how">
            <div className="section-head">
              <div>
                <span className="section-kicker">{t.howKicker}</span>
                <h2>{t.howTitle}</h2>
                <p>{t.howSub}</p>
              </div>
            </div>
            <div className="steps-grid">
              {[
                { n: "01", title: t.step1t, desc: t.step1d },
                { n: "02", title: t.step2t, desc: t.step2d },
                { n: "03", title: t.step3t, desc: t.step3d },
              ].map((s) => (
                <div className="how-card" key={s.n}>
                  <span className="how-num">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="section" id="queue-preview">
            <div className="section-head">
              <div>
                <span className="section-kicker">{t.queueKicker}</span>
                <h2>{t.queueTitle}</h2>
                <p>{t.queueSub}</p>
              </div>
              <button className="btn ghost" onClick={() => setView("queue")}>{t.viewAll} →</button>
            </div>
            <div className="grid queue-grid">
              {queue.slice(0, 3).map((q) => <QueueCard key={q._id} q={q} lang={lang} t={t} offices={offices} />)}
            </div>
            {queue.length === 0 && (
              <div className="empty-state">
                {t.queueEmpty}{" "}
                <button className="btn small" onClick={() => setView("queue")}>{t.reportQueue}</button>
              </div>
            )}
          </section>

          <section className="section">
            <div className="trust-band">
              <div className="trust-media" style={media.trust ? { backgroundImage: `url(${photoSrc(media.trust, "large2x")})` } : undefined} role="img" aria-label={media.trust?.alt || "Nepal"} />
              <div className="trust-content">
                <span className="eyebrow gold">{t.trustKicker}</span>
                <h2>{t.trustTitle}</h2>
                <p>{t.trustSub}</p>
                <ul className="trust-list">
                  {[t.trustPoint1, t.trustPoint2, t.trustPoint3].map((point, i) => (
                    <li key={i}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{point}</li>
                  ))}
                </ul>
                <div className="trust-actions">
                  <button className="btn gold-btn" onClick={() => setView("report")}>{t.ctaReport}</button>
                  <button className="btn ghost light" onClick={() => setView("offices")}>{t.viewOffices} →</button>
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="ai">
            <AiChat lang={lang} />
          </section>
        </main>
      )}

      {view === "service" && selected && (
        <main id="main" className="detail">
          <button className="btn ghost back-btn no-print" onClick={() => setView("home")}>← {t.back}</button>
          <section className="service-hero">
            {selectedPhoto && <div className="service-hero-bg" style={{ backgroundImage: `url(${photoSrc(selectedPhoto, "large2x")})` }} />}
            <div className="service-hero-overlay" />
            <div className="service-hero-inner">
              <span className="eyebrow">{catLabel(selected.category)}</span>
              <h1>{lang === "ne" ? selected.titleNe : selected.titleEn}</h1>
              <p className="service-hero-desc">{lang === "ne" ? selected.descNe : selected.descEn}</p>
              <div className="service-facts">
                <span><em>{t.whoCanApply}</em>{pickText(selected.eligibilityNe, selected.eligibility, lang)}</span>
                <span><em>{t.timeLabel}</em>{pickText(selected.estimatedTimeNe, selected.estimatedTime, lang)}</span>
                <span><em>{t.verified}</em>{selected.lastVerified}</span>
                <a href={selected.officialSource} target="_blank" rel="noreferrer"><em>{t.source}</em>{selected.officialSource.replace(/^https?:\/\//, "")}</a>
              </div>
            </div>
          </section>

          <div className="detail-toolbar no-print">
            <div className="actions">
              <button className="btn" onClick={() => speak(serviceSpeech(selected))}>{t.listen}</button>
              <button className="btn ghost" onClick={() => window.speechSynthesis?.cancel()}>{t.stopVoice}</button>
              <button className="btn ghost" onClick={() => window.print()}>{t.print}</button>
              <button className="btn gold-btn" onClick={saveChecklist}>{t.save}</button>
              {selected.onlinePortal && <a className="btn ghost" href={selected.onlinePortal} target="_blank" rel="noreferrer">{t.onlinePortal} ↗</a>}
            </div>
            <div className="progress-wrap">
              <div className="progress" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
                <div style={{ width: progress + "%" }} />
              </div>
              <span className="progress-label">{progress}% {t.ready}</span>
            </div>
          </div>

          <div className="two-col">
            <section className="panel">
              <h2>{t.steps}</h2>
              {selected.steps.map((st, i) => (
                <label key={i} className="checkrow">
                  <input type="checkbox" checked={!!checkedSteps[i]} onChange={(e) => setCheckedSteps({ ...checkedSteps, [i]: e.target.checked })} />
                  <span><b>{i + 1}.</b> {lang === "ne" ? st.ne : st.en}</span>
                </label>
              ))}
              <div className="info-box">
                <h3>{t.counter}</h3>
                <p>{pickText(selected.counterNe, selected.counter, lang)}</p>
                <p>{pickText(selected.officeHoursNe, selected.officeHours, lang)}</p>
                <p>{pickText(selected.estimatedTimeNe, selected.estimatedTime, lang)}</p>
              </div>
            </section>
            <section className="panel">
              <h2>{t.docs}</h2>
              {selected.documents.map((d, i) => {
                const noteText = pickText(d.noteNe, d.note, lang);
                return (
                  <label key={i} className="checkrow">
                    <input type="checkbox" checked={!!checkedDocs[i]} onChange={(e) => setCheckedDocs({ ...checkedDocs, [i]: e.target.checked })} />
                    <span>
                      {lang === "ne" ? d.nameNe : d.nameEn}{" "}
                      <em className="chip inline">{lang === "ne" ? DOC_TYPE_NE[d.type] || d.type : d.type}</em>
                      {noteText ? <small> {noteText}</small> : null}
                    </span>
                  </label>
                );
              })}
              <div className="fee-box">
                <h3>{t.fee}</h3>
                <p className="fee">{pickText(selected.feeNe, selected.fee, lang)}</p>
                <p className="fee-warn">{t.feeWarn}</p>
              </div>
              <p className="warnbox">{t.payOnly}</p>
              <h3>{t.mistakes}</h3>
              <ul className="mistake-list">{(lang === "ne" && selected.commonMistakesNe?.length ? selected.commonMistakesNe : selected.commonMistakes || []).map((m, i) => <li key={i}>{m}</li>)}</ul>
            </section>
          </div>

          <section className="panel">
            <h2>{t.officesFor}</h2>
            <div className="grid small">
              {offices.filter((o) => (o.services || []).includes(selected.slug)).map((o, i) => (
                <div key={i} className="office-card">
                  <span className="chip inline">{lang === "ne" ? DISTRICT_NE[o.district] || o.district : o.district}</span>
                  <h3>{pickText(o.nameNe, o.name, lang)}</h3>
                  <p>{pickText(o.addressNe, o.address, lang)}</p>
                  <p>{pickText(o.hoursNe, o.hours, lang)}</p>
                  <p>{pickText(o.counterNoteNe, o.counterNote, lang)}</p>
                  <p className="office-phone">{localPhone(o.phone, lang)}</p>
                  <a className="btn ghost small" target="_blank" rel="noreferrer" href={"https://www.google.com/maps/search/" + encodeURIComponent(o.name + " " + o.district)}>{t.openMaps} ↗</a>
                </div>
              ))}
            </div>
            {offices.filter((o) => (o.services || []).includes(selected.slug)).length === 0 && <p className="form-hint">{t.noOffices}</p>}
          </section>
        </main>
      )}

      {view === "queue" && (
        <main id="main">
          <PageHero eyebrow={t.queueKicker} title={t.queue} subtitle={t.queueSubPage} image={sectionImage("queue")} />
          {queue.length === 0 && <div className="empty-state">{t.queueEmpty}</div>}
          <div className="grid queue-grid">
            {queue.map((q) => <QueueCard key={q._id} q={q} lang={lang} t={t} offices={offices} />)}
          </div>
          <form className="panel form" onSubmit={submitQueue}>
            <h2>{t.reportQueue}</h2>
            <p className="form-hint">{t.queueFormHint}</p>
            <div className="form-grid">
              <select name="officeName" required aria-label="Office">{offices.map((o, i) => <option key={i} value={o.name}>{pickText(o.nameNe, o.name, lang)}</option>)}</select>
              <select name="serviceSlug" aria-label="Service">{services.map((s) => <option key={s.slug} value={s.slug}>{lang === "ne" ? s.titleNe : s.titleEn}</option>)}</select>
              <input name="waitMinutes" type="number" min="0" max="600" placeholder={t.waitPlaceholder} aria-label={t.waitPlaceholder} required />
              <select name="crowd" aria-label="Crowd">
                <option value="Low">{lang === "ne" ? CROWD_NE.Low : "Low"}</option>
                <option value="Medium">{lang === "ne" ? CROWD_NE.Medium : "Medium"}</option>
                <option value="High">{lang === "ne" ? CROWD_NE.High : "High"}</option>
              </select>
              <input name="note" placeholder={t.notePlaceholder} aria-label={t.notePlaceholder} />
            </div>
            <button className="btn">{t.submitReport}</button>
          </form>
        </main>
      )}

      {view === "offices" && (
        <main id="main">
          <PageHero eyebrow={t.statOffices} title={t.offices} subtitle={t.officesSub} image={sectionImage("offices")} />
          <div className="filters">
            {["All", "Kathmandu", "Lalitpur", "Bhaktapur"].map((d) => (
              <button key={d} className={"filter-chip" + (district === d ? " active" : "")} onClick={() => setDistrict(d)}>
                {d === "All" ? t.allDistricts : (lang === "ne" ? DISTRICT_NE[d] || d : d)}
              </button>
            ))}
          </div>
          <div className="grid">
            {filteredOffices.map((o, i) => (
              <div key={i} className="office-card">
                <span className="chip inline">{lang === "ne" ? DISTRICT_NE[o.district] || o.district : o.district}</span>
                <h3>{pickText(o.nameNe, o.name, lang)}</h3>
                <p>{pickText(o.addressNe, o.address, lang)}</p>
                <p>{pickText(o.hoursNe, o.hours, lang)}</p>
                <p>{pickText(o.counterNoteNe, o.counterNote, lang)}</p>
                <p className="office-phone">{localPhone(o.phone, lang)}</p>
                <a className="btn ghost small" target="_blank" rel="noreferrer" href={"https://www.google.com/maps/search/" + encodeURIComponent(o.name + " " + o.district)}>{t.openMaps} ↗</a>
              </div>
            ))}
          </div>
        </main>
      )}

      {view === "token" && (
        <main id="main">
          <PageHero eyebrow={t.tokenKicker} title={t.token} subtitle={t.tokenHero} image={sectionImage("token")} />
          <div className="panel warnbox token-warn">
            <b>{t.tokenWarn}</b> {t.tokenSub}
          </div>
          <div className="grid small link-grid">
            <a className="card linkcard" href="https://nepalpassport.gov.np/" target="_blank" rel="noreferrer">
              <span className="link-icon" aria-hidden="true">01</span>
              <div><h3>{t.tokenPassport}</h3><p>nepalpassport.gov.np</p></div>
              <span className="go" aria-hidden="true">↗</span>
            </a>
            <a className="card linkcard" href="https://dotm.gov.np/" target="_blank" rel="noreferrer">
              <span className="link-icon" aria-hidden="true">02</span>
              <div><h3>{t.tokenTransport}</h3><p>dotm.gov.np</p></div>
              <span className="go" aria-hidden="true">↗</span>
            </a>
            <a className="card linkcard" href="https://www.nepal.gov.np" target="_blank" rel="noreferrer">
              <span className="link-icon" aria-hidden="true">03</span>
              <div><h3>{t.tokenGov}</h3><p>nepal.gov.np</p></div>
              <span className="go" aria-hidden="true">↗</span>
            </a>
          </div>
          <form className="panel form" onSubmit={submitReminder}>
            <h2>{t.saveReminder}</h2>
            <div className="form-grid">
              <input name="name" placeholder={t.reminderName} aria-label={t.reminderName} />
              <input name="phone" placeholder={t.reminderPhone} aria-label={t.reminderPhone} />
              <select name="serviceSlug" aria-label="Service">{services.map((s) => <option key={s.slug} value={s.slug}>{lang === "ne" ? s.titleNe : s.titleEn}</option>)}</select>
              <select name="officeName" aria-label="Office">{offices.map((o, i) => <option key={i} value={o.name}>{pickText(o.nameNe, o.name, lang)}</option>)}</select>
              <input name="preferredDate" type="date" required aria-label={t.reminderDate} />
              <input name="note" placeholder={t.reminderNote} aria-label={t.reminderNote} />
            </div>
            <button className="btn">{t.reminderBtn}</button>
          </form>
        </main>
      )}

      {view === "report" && (
        <main id="main">
          <PageHero eyebrow={t.footerTrust} title={t.report} subtitle={t.reportSub} image={sectionImage("report")} />
          <form className="panel form" onSubmit={submitReport}>
            <div className="form-grid">
              <select name="type" aria-label="Report type">
                <option value="dalal">{t.typeDalal}</option>
                <option value="fake-queue">{t.typeFake}</option>
                <option value="wrong-info">{t.typeWrong}</option>
                <option value="other">{t.typeOther}</option>
              </select>
              <select name="officeName" aria-label="Office">{offices.map((o, i) => <option key={i} value={o.name}>{pickText(o.nameNe, o.name, lang)}</option>)}</select>
              <select name="serviceSlug" aria-label="Service">{services.map((s) => <option key={s.slug} value={s.slug}>{lang === "ne" ? s.titleNe : s.titleEn}</option>)}</select>
              <input name="contact" placeholder={t.reportContact} aria-label={t.reportContact} />
            </div>
            <textarea name="message" placeholder={t.reportMessage} aria-label={t.reportMessage} required rows="4" />
            <button className="btn danger">{t.sendReport}</button>
          </form>
        </main>
      )}

      {view === "login" && (
        <main id="main">
          <div className="auth-shell">
            <div className="auth-visual" style={sectionImage("offices") ? { backgroundImage: `url(${sectionImage("offices")})` } : undefined}>
              <div className="auth-visual-overlay" />
              <div className="auth-visual-content">
                <span className="eyebrow">{t.eyebrow}</span>
                <h2>{t.authTitle}</h2>
                <p>{t.authSub}</p>
              </div>
            </div>
            <div className="auth-forms">
              <form className="form auth-form" onSubmit={(e) => handleAuth(e, "login")}>
                <h2>{t.login}</h2>
                <input name="email" type="email" placeholder={t.email} aria-label={t.email} required />
                <input name="password" type="password" placeholder={t.password} aria-label={t.password} required />
                <button className="btn">{t.login}</button>
                <small>{t.loginNote}</small>
              </form>
              <form className="form auth-form" onSubmit={(e) => handleAuth(e, "register")}>
                <h2>{t.register}</h2>
                <input name="name" placeholder={t.fullName} aria-label={t.fullName} required />
                <input name="email" type="email" placeholder={t.email} aria-label={t.email} required />
                <input name="password" type="password" placeholder={t.password} aria-label={t.password} required />
                <button className="btn gold-btn">{t.register}</button>
                <small>{t.registerNote}</small>
              </form>
            </div>
          </div>
        </main>
      )}

      {view === "admin" && user?.role === "admin" && (
        <main id="main">
          <PageHero eyebrow="Admin" title={t.admin} subtitle={t.adminSub} />
          {stats && (
            <div className="admin-stats">
              <div><b>{stats.services}</b><span>{t.statServices}</span></div>
              <div><b>{stats.offices}</b><span>{t.statOffices}</span></div>
              <div><b>{stats.queueReports}</b><span>{t.statQueue}</span></div>
              <div><b>{stats.users}</b><span>{t.statUsers}</span></div>
              <div><b>{stats.reports}</b><span>{t.statReports}</span></div>
              <div><b>{stats.reminders}</b><span>{t.statReminders}</span></div>
            </div>
          )}
          <div className="two-col">
            <form className="panel form" onSubmit={addService}>
              <h2>{t.addServiceTitle}</h2>
              <input name="titleEn" placeholder="Title English, example Marriage Registration" aria-label="Title in English" required />
              <input name="titleNe" placeholder="Title Nepali" aria-label="Title in Nepali" />
              <input name="category" placeholder="Category" aria-label="Category" defaultValue="Local" />
              <input name="descEn" placeholder="Short description" aria-label="Short description in English" />
              <input name="descNe" placeholder="Short description (Nepali)" aria-label="Short description in Nepali" />
              <input name="eligibility" placeholder="Who can apply / eligibility" aria-label="Who can apply" />
              <input name="estimatedTime" placeholder="Estimated time" aria-label="Estimated time" />
              <input name="officeHours" placeholder="Office hours (e.g. 9 AM - 5 PM)" aria-label="Office hours" />
              <input name="fee" placeholder="Fee note: state the official fee and its source" aria-label="Fee note" />
              <input name="counter" placeholder="Counter guidance" aria-label="Counter guidance" />
              <button className="btn">{t.addServiceTitle}</button>
            </form>
            <section className="panel">
              <h2>{t.moderateQueue}</h2>
              {adminQueue.map((q) => (
                <div key={q._id} className="modrow">
                  <span><b>{q.officeName}</b> · {q.waitMinutes} min · {q.note} <small>({minsAgo(q.createdAt, lang)})</small></span>
                  <button className="btn danger small" onClick={() => hideQueue(q._id)}>{t.hide}</button>
                </div>
              ))}
              {adminQueue.length === 0 && <p className="form-hint">{t.noQueue}</p>}
            </section>
          </div>
        </main>
      )}

      <footer className="footer no-print">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="brand">
              <Logo className="logo-mark" />
              <div><strong>Sajilo Sarkari</strong><small>सजिलो सरकारी</small></div>
            </div>
            <p>{t.footerAbout}</p>
            <p className="footer-credit">{lang === "ne" ? "फोटो: " : "Photos via "}<a href="https://www.pexels.com" target="_blank" rel="noreferrer">Pexels</a></p>
          </div>
          <div className="footer-col">
            <h4>{t.footerExplore}</h4>
            <button onClick={() => setView("home")}>{t.services}</button>
            <button onClick={() => setView("queue")}>{t.queue}</button>
            <button onClick={() => setView("offices")}>{t.offices}</button>
            <button onClick={() => setView("token")}>{t.token}</button>
            <button onClick={() => setView("report")}>{t.report}</button>
          </div>
          <div className="footer-col">
            <h4>{t.footerTrust}</h4>
            <p>{t.footerDisclaimer}</p>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} Sajilo Sarkari · {t.footerMade}</div>
      </footer>
    </div>
  );
}
