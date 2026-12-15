import { useEffect, useMemo, useState } from "react";
import { services as demoServices, offices as demoOffices, demoQueue } from "./demoData.js";
import { api } from "./api.js";
import AiChat from "./AiChat.jsx";

const T = {
  en: { tagline: "Government paperwork, step by step. No dalal needed.", search: "Search: passport, citizenship, license...", services: "Services", queue: "Live Queue", offices: "Offices", token: "Token / Reminder", report: "Report Dalal", admin: "Admin", login: "Login", logout: "Logout", listen: "🔊 Listen", print: "🖨️ Print checklist", save: "💾 Save checklist", steps: "Step by step", docs: "Documents needed", fee: "Official fee", counter: "Where to go first", mistakes: "Common mistakes", verified: "Last verified", source: "Official source", demoWarn: "DEMO DATA: fees and documents must be verified with official office before real use.", wait: "wait", reportQueue: "Report queue now", allDistricts: "All districts" },
  ne: { tagline: "सरकारी काम, चरणबद्ध रूपमा। दलाल चाहिँदैन।", search: "खोज्नुहोस्: राहदानी, नागरिकता, लाइसेन्स...", services: "सेवाहरू", queue: "लाइभ लाइन", offices: "कार्यालयहरू", token: "टोकन / सम्झना", report: "दलाल रिपोर्ट", admin: "एडमिन", login: "लगइन", logout: "लगआउट", listen: "🔊 सुन्नुहोस्", print: "🖨️ चेकलिस्ट छाप्नुहोस्", save: "💾 चेकलिस्ट बचत", steps: "चरणबद्ध", docs: "चाहिने कागजात", fee: "आधिकारिक शुल्क", counter: "पहिले कहाँ जाने", mistakes: "सामान्य गल्ती", verified: "अन्तिम जाँच", source: "आधिकारिक स्रोत", demoWarn: "डेमो डाटा: शुल्क र कागजात वास्तविक प्रयोगअघि आधिकारिक कार्यालयबाट जाँच गर्नुहोस्।", wait: "पर्खाइ", reportQueue: "लाइन रिपोर्ट गर्नुहोस्", allDistricts: "सबै जिल्ला" }
};

function freshDemoQueue() {
  return demoQueue.map((q, i) => ({ _id: "dq" + i, ...q, createdAt: new Date(Date.now() - q.minutesAgo * 60000).toISOString(), confidence: "Low" }));
}
function minsAgo(iso) {
  const m = Math.max(1, Math.round((Date.now() - new Date(iso)) / 60000));
  return m < 60 ? m + " min ago" : Math.round(m / 60) + " hr ago";
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [dark, setDark] = useState(false);
  const [view, setView] = useState("home");
  const [services, setServices] = useState(demoServices);
  const [offices, setOffices] = useState(demoOffices);
  const [queue, setQueue] = useState(freshDemoQueue());
  const [backend, setBackend] = useState("checking");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [checkedSteps, setCheckedSteps] = useState({});
  const [checkedDocs, setCheckedDocs] = useState({});
  const [district, setDistrict] = useState("All");
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("ss_user") || "null"));
  const [msg, setMsg] = useState("");
  const [stats, setStats] = useState(null);
  const [adminQueue, setAdminQueue] = useState([]);
  const t = T[lang];

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    (async () => {
      try {
        const [s, o, q] = await Promise.all([api("/services"), api("/offices"), api("/queue")]);
        if (Array.isArray(s) && s.length) setServices(s);
        if (Array.isArray(o) && o.length) setOffices(o);
        if (Array.isArray(q) && q.length) setQueue(q);
        setBackend("online");
      } catch { setBackend("demo"); }
    })();
  }, []);

  const filtered = useMemo(() => services.filter((s) =>
    (s.titleEn + s.titleNe + s.category + s.descEn).toLowerCase().includes(query.toLowerCase())), [services, query]);
  const filteredOffices = offices.filter((o) => district === "All" || o.district === district);

  function openService(s) {
    setSelected(s); setView("service");
    const saved = JSON.parse(localStorage.getItem("ss_check_" + s.slug) || "{}");
    setCheckedSteps(saved.steps || {}); setCheckedDocs(saved.docs || {});
    window.scrollTo(0, 0);
  }
  function speak(text) {
    if (!window.speechSynthesis) { setMsg("Voice not supported in this browser"); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "ne" ? "ne-NP" : "en-US"; u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }
  function serviceSpeech(s) {
    const title = lang === "ne" ? s.titleNe : s.titleEn;
    const steps = s.steps.map((st, i) => (i + 1) + ". " + (lang === "ne" ? st.ne : st.en)).join(". ");
    const docs = s.documents.map((d) => lang === "ne" ? d.nameNe : d.nameEn).join(", ");
    return title + ". " + steps + ". Documents: " + docs + ". " + s.feeDemo;
  }
  async function saveChecklist() {
    localStorage.setItem("ss_check_" + selected.slug, JSON.stringify({ steps: checkedSteps, docs: checkedDocs }));
    if (user) {
      try {
        await api("/checklists", { method: "POST", body: JSON.stringify({ serviceSlug: selected.slug, serviceTitle: selected.titleEn, checkedSteps: Object.keys(checkedSteps).filter(k => checkedSteps[k]).map(Number), checkedDocs: Object.keys(checkedDocs).filter(k => checkedDocs[k]).map(Number) }) });
      } catch {}
    }
    setMsg("Checklist saved ✓");
  }

  async function handleAuth(e, mode) {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = { name: f.get("name"), email: f.get("email"), password: f.get("password") };
    // Offline demo login fallback
    const demoLogin = () => {
      const map = { "admin@sajilosarkari.demo": ["admin123", "admin", "Demo Admin"], "user@sajilosarkari.demo": ["user123", "user", "Demo User"] };
      const m = map[body.email];
      if (m && m[0] === body.password) return { token: "demo", user: { email: body.email, role: m[1], name: m[2] } };
      return null;
    };
    try {
      const data = await api("/auth/" + mode, { method: "POST", body: JSON.stringify(body) });
      localStorage.setItem("ss_token", data.token); localStorage.setItem("ss_user", JSON.stringify(data.user));
      setUser(data.user); setMsg("Welcome " + data.user.name); setView("home");
    } catch (err) {
      const d = mode === "login" && demoLogin();
      if (d) { localStorage.setItem("ss_token", d.token); localStorage.setItem("ss_user", JSON.stringify(d.user)); setUser(d.user); setMsg("Welcome " + d.user.name + " (demo offline)"); setView("home"); }
      else setMsg(err.message + " (Is server running on port 5003?)");
    }
  }
  function logout() { localStorage.removeItem("ss_token"); localStorage.removeItem("ss_user"); setUser(null); setView("home"); }

  async function submitQueue(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const item = { officeName: f.get("officeName"), serviceSlug: f.get("serviceSlug"), waitMinutes: Number(f.get("waitMinutes")), crowd: f.get("crowd"), note: f.get("note") };
    try { await api("/queue", { method: "POST", body: JSON.stringify(item) }); } catch {}
    setQueue([{ _id: "local" + Date.now(), ...item, createdAt: new Date().toISOString(), confidence: "Low" }, ...queue]);
    setMsg("Queue report added. Thank you!"); e.target.reset();
  }
  async function submitReminder(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = Object.fromEntries(f.entries());
    try { const r = await api("/token-reminders", { method: "POST", body: JSON.stringify(body) }); setMsg(r.message || "Reminder saved"); }
    catch { setMsg("Reminder saved locally (demo). This is NOT official token booking."); }
    localStorage.setItem("ss_reminder", JSON.stringify(body)); e.target.reset();
  }
  async function submitReport(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    try { await api("/reports", { method: "POST", body: JSON.stringify(body) }); } catch {}
    setMsg("Report received. Thank you for helping stop dalal."); e.target.reset();
  }
  async function loadAdmin() {
    setView("admin");
    try { setStats(await api("/admin/stats")); setAdminQueue(await api("/admin/queue")); }
    catch { setStats({ demoMode: true, services: services.length, offices: offices.length, queueReports: queue.length, users: 2, reports: 0, reminders: 0 }); setAdminQueue(queue); }
  }
  async function addService(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const titleEn = f.get("titleEn");
    const body = { slug: titleEn.toLowerCase().replace(/[^a-z0-9]+/g, "-"), titleEn, titleNe: f.get("titleNe"), category: f.get("category"), descEn: f.get("descEn"), descNe: f.get("descEn"), feeDemo: f.get("feeDemo"), counter: f.get("counter"), officeHours: "10 AM - 5 PM (demo - verify)", officialSource: "https://www.nepal.gov.np", lastVerified: new Date().toISOString().slice(0, 10) + " (admin demo)", steps: [{ en: "Visit office with documents", ne: "कागजातसहित कार्यालय जानुहोस्" }], documents: [], commonMistakes: [], icon: "📄" };
    try { await api("/admin/services", { method: "POST", body: JSON.stringify(body) }); setMsg("Service saved to server"); }
    catch { setMsg("Service added locally (demo mode)"); }
    setServices([body, ...services]); e.target.reset();
  }
  async function hideQueue(id) {
    try { await api("/admin/queue/" + id, { method: "PATCH", body: JSON.stringify({ status: "hidden" }) }); } catch {}
    setAdminQueue(adminQueue.filter((q) => q._id !== id));
    setQueue(queue.filter((q) => q._id !== id));
    setMsg("Queue report hidden");
  }

  const progress = selected ? Math.round(100 * (Object.values(checkedSteps).filter(Boolean).length + Object.values(checkedDocs).filter(Boolean).length) / Math.max(1, selected.steps.length + selected.documents.length)) : 0;

  return (
    <div className="app">
      <header className="topbar no-print">
        <div className="brand" onClick={() => setView("home")}>
          <div className="logo">स</div>
          <div><strong>Sajilo Sarkari</strong><small>सजिलो सरकारी</small></div>
        </div>
        <nav>
          <button onClick={() => setView("home")}>{t.services}</button>
          <button onClick={() => setView("queue")}>{t.queue}</button>
          <button onClick={() => setView("offices")}>{t.offices}</button>
          <button onClick={() => setView("token")}>{t.token}</button>
          <button onClick={() => setView("report")}>{t.report}</button>
          {user?.role === "admin" && <button onClick={loadAdmin}>{t.admin}</button>}
        </nav>
        <div className="tools">
          <button className="pill" onClick={() => setLang(lang === "en" ? "ne" : "en")}>{lang === "en" ? "नेपाली" : "English"}</button>
          <button className="pill" onClick={() => setDark(!dark)}>{dark ? "☀️" : "🌙"}</button>
          {user ? <button className="pill gold" onClick={logout}>{user.name} · {t.logout}</button>
                : <button className="pill gold" onClick={() => setView("login")}>{t.login}</button>}
        </div>
      </header>

      <div className="statusbar no-print">
        <span className={backend === "online" ? "dot on" : "dot"}></span>
        {backend === "online" ? "Backend connected (port 5003)" : backend === "checking" ? "Checking backend..." : "Demo mode: backend offline, showing demo data"}
        <span className="warn">⚠️ {t.demoWarn}</span>
      </div>
      {msg && <div className="toast no-print" onClick={() => setMsg("")}>{msg} ✕</div>}

      {view === "home" && (
        <main>
          <section className="hero">
            <h1>{lang === "ne" ? "सरकारी काम अब सजिलो" : "Government work, made easy"}</h1>
            <p>{t.tagline}</p>
            <input className="bigsearch" placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} />
            <div className="hero-stats">
              <div><b>{services.length}</b><span>Services</span></div>
              <div><b>{offices.length}</b><span>Offices</span></div>
              <div><b>{queue.length}</b><span>Live queue reports</span></div>
              <div><b>2</b><span>Languages + Voice</span></div>
            </div>
          </section>

          <section className="grid">
            {filtered.map((s) => (
              <article key={s.slug} className="card service-card" onClick={() => openService(s)}>
                <div className="icon">{s.icon || "📄"}</div>
                <span className="chip">{s.category}</span>
                <h3>{lang === "ne" ? s.titleNe : s.titleEn}</h3>
                <p>{lang === "ne" ? s.descNe : s.descEn}</p>
                <small>{s.estimatedTime}</small>
                <button className="btn">Checklist →</button>
              </article>
            ))}
            {filtered.length === 0 && <p>No service found. Try: passport, citizenship, malpot</p>}
          </section>

          <section className="panel anti">
            <h2>🚫 No Dalal. Pay only official fee.</h2>
            <p>Always ask for official receipt (rasid). If someone outside the office asks extra money to make your work fast, do not pay. Report it here.</p>
            <button className="btn danger" onClick={() => setView("report")}>{t.report}</button>
          </section>
        </main>
      )}

      {view === "service" && selected && (
        <main className="detail">
          <button className="btn ghost no-print" onClick={() => setView("home")}>← Back</button>
          <div className="detail-head">
            <div className="icon big">{selected.icon}</div>
            <div>
              <h1>{lang === "ne" ? selected.titleNe : selected.titleEn}</h1>
              <p>{lang === "ne" ? selected.descNe : selected.descEn}</p>
              <p><b>Who can apply:</b> {selected.eligibility}</p>
              <small>{t.verified}: {selected.lastVerified} · <a href={selected.officialSource} target="_blank" rel="noreferrer">{t.source}: {selected.officialSource}</a></small>
            </div>
          </div>
          <div className="actions no-print">
            <button className="btn" onClick={() => speak(serviceSpeech(selected))}>{t.listen}</button>
            <button className="btn" onClick={() => window.speechSynthesis?.cancel()}>⏹ Stop voice</button>
            <button className="btn" onClick={() => window.print()}>{t.print}</button>
            <button className="btn gold-btn" onClick={saveChecklist}>{t.save}</button>
          </div>
          <div className="progress no-print"><div style={{ width: progress + "%" }}></div><span>{progress}% ready</span></div>

          <div className="two-col">
            <section className="panel">
              <h2>{t.steps}</h2>
              {selected.steps.map((st, i) => (
                <label key={i} className="checkrow">
                  <input type="checkbox" checked={!!checkedSteps[i]} onChange={(e) => setCheckedSteps({ ...checkedSteps, [i]: e.target.checked })} />
                  <span><b>{i + 1}.</b> {lang === "ne" ? st.ne : st.en}</span>
                </label>
              ))}
              <h3>{t.counter}</h3><p>🏢 {selected.counter}</p>
              <p>🕙 {selected.officeHours}</p><p>⏳ {selected.estimatedTime}</p>
            </section>
            <section className="panel">
              <h2>{t.docs}</h2>
              {selected.documents.map((d, i) => (
                <label key={i} className="checkrow">
                  <input type="checkbox" checked={!!checkedDocs[i]} onChange={(e) => setCheckedDocs({ ...checkedDocs, [i]: e.target.checked })} />
                  <span>{lang === "ne" ? d.nameNe : d.nameEn} <em className="chip">{d.type}</em>{d.note ? <small> {d.note}</small> : null}</span>
                </label>
              ))}
              <h3>{t.fee}</h3><p className="fee">💰 {selected.feeDemo}</p>
              <p className="warnbox">Pay only at official counter / bank / online system. Always take receipt.</p>
              <h3>{t.mistakes}</h3>
              <ul>{(selected.commonMistakes || []).map((m, i) => <li key={i}>{m}</li>)}</ul>
            </section>
          </div>
          <section className="panel">
            <h2>Offices for this service</h2>
            <div className="grid small">
              {offices.filter((o) => (o.services || []).includes(selected.slug)).map((o, i) => (
                <div key={i} className="card"><h3>{o.name}</h3><p>📍 {o.address}</p><p>🕙 {o.hours}</p><p>{o.counterNote}</p></div>
              ))}
            </div>
          </section>
        </main>
      )}

      {view === "queue" && (
        <main>
          <h1>⏱️ {t.queue}</h1>
          <p>Fresh reports from last 4 hours only. Confidence is high when many people report same office.</p>
          <div className="grid">
            {queue.map((q) => (
              <div key={q._id} className="card queue-card">
                <h3>{q.officeName}</h3>
                <div className="wait">{q.waitMinutes} min <span>{t.wait}</span></div>
                <p>Crowd: <b>{q.crowd}</b> · Confidence: <b>{q.confidence || "Low"}</b></p>
                <p>{q.note}</p><small>{minsAgo(q.createdAt)}</small>
              </div>
            ))}
          </div>
          <form className="panel form" onSubmit={submitQueue}>
            <h2>{t.reportQueue}</h2>
            <select name="officeName" required>{offices.map((o, i) => <option key={i}>{o.name}</option>)}</select>
            <select name="serviceSlug">{services.map((s) => <option key={s.slug} value={s.slug}>{s.titleEn}</option>)}</select>
            <input name="waitMinutes" type="number" min="0" max="600" placeholder="Wait time in minutes, example 120" required />
            <select name="crowd"><option>Low</option><option>Medium</option><option>High</option></select>
            <input name="note" placeholder="Note: example 2-hour wait today" />
            <button className="btn">Submit report</button>
          </form>
        </main>
      )}

      {view === "offices" && (
        <main>
          <h1>🏢 {t.offices}</h1>
          <div className="filters">
            {["All", "Kathmandu", "Lalitpur", "Bhaktapur"].map((d) => (
              <button key={d} className={district === d ? "btn" : "btn ghost"} onClick={() => setDistrict(d)}>{d === "All" ? t.allDistricts : d}</button>
            ))}
          </div>
          <div className="grid">
            {filteredOffices.map((o, i) => (
              <div key={i} className="card"><span className="chip">{o.district}</span><h3>{o.name}</h3>
                <p>📍 {o.address}</p><p>🕙 {o.hours}</p><p>🪟 {o.counterNote}</p><p>📞 {o.phone}</p>
                <a className="btn ghost" target="_blank" rel="noreferrer" href={"https://www.google.com/maps/search/" + encodeURIComponent(o.name + " " + o.district)}>Open in Maps</a>
              </div>
            ))}
          </div>
        </main>
      )}

      {view === "token" && (
        <main>
          <h1>🎟️ {t.token}</h1>
          <div className="panel warnbox">
            <b>Important:</b> Sajilo Sarkari cannot book official token unless government office gives permission / API.
            Use official links below for real booking. Here you can save a reminder only.
          </div>
          <div className="grid small">
            <a className="card linkcard" href="https://www.dopm.gov.np" target="_blank" rel="noreferrer"><h3>🛂 Passport official site</h3><p>dopm.gov.np</p></a>
            <a className="card linkcard" href="https://www.dotm.gov.np" target="_blank" rel="noreferrer"><h3>🚗 Transport official site</h3><p>dotm.gov.np</p></a>
            <a className="card linkcard" href="https://www.nepal.gov.np" target="_blank" rel="noreferrer"><h3>🇳🇵 Nepal Government portal</h3><p>nepal.gov.np</p></a>
          </div>
          <form className="panel form" onSubmit={submitReminder}>
            <h2>Save my reminder</h2>
            <input name="name" placeholder="Your name" />
            <input name="phone" placeholder="Mobile number" />
            <select name="serviceSlug">{services.map((s) => <option key={s.slug} value={s.slug}>{s.titleEn}</option>)}</select>
            <select name="officeName">{offices.map((o, i) => <option key={i}>{o.name}</option>)}</select>
            <input name="preferredDate" type="date" required />
            <input name="note" placeholder="Note" />
            <button className="btn">Save reminder</button>
          </form>
        </main>
      )}

      {view === "report" && (
        <main>
          <h1>🚫 {t.report}</h1>
          <p>Report middleman asking extra money, fake queue report, or wrong information. You can stay anonymous.</p>
          <form className="panel form" onSubmit={submitReport}>
            <select name="type"><option value="dalal">Dalal / middleman asking extra money</option><option value="fake-queue">Fake queue report</option><option value="wrong-info">Wrong information in app</option><option value="other">Other</option></select>
            <select name="officeName">{offices.map((o, i) => <option key={i}>{o.name}</option>)}</select>
            <select name="serviceSlug">{services.map((s) => <option key={s.slug} value={s.slug}>{s.titleEn}</option>)}</select>
            <textarea name="message" placeholder="What happened? Do not write your citizenship number." required rows="4" />
            <input name="contact" placeholder="Your mobile/email (optional)" />
            <button className="btn danger">Send report</button>
          </form>
        </main>
      )}

      {view === "login" && (
        <main className="auth-grid">
          <form className="panel form" onSubmit={(e) => handleAuth(e, "login")}>
            <h2>Login</h2>
            <input name="email" type="email" placeholder="Email" required />
            <input name="password" type="password" placeholder="Password" required />
            <button className="btn">Login</button>
            <small>Demo admin: admin@sajilosarkari.demo / admin123<br />Demo user: user@sajilosarkari.demo / user123</small>
          </form>
          <form className="panel form" onSubmit={(e) => handleAuth(e, "register")}>
            <h2>Register</h2>
            <input name="name" placeholder="Full name" required />
            <input name="email" type="email" placeholder="Email" required />
            <input name="password" type="password" placeholder="Password" required />
            <button className="btn gold-btn">Create account</button>
            <small>Register needs server + MongoDB running.</small>
          </form>
        </main>
      )}

      {view === "admin" && user?.role === "admin" && (
        <main>
          <h1>🛠️ Admin Dashboard</h1>
          {stats && <div className="hero-stats dark-stats">
            <div><b>{stats.services}</b><span>Services</span></div><div><b>{stats.offices}</b><span>Offices</span></div>
            <div><b>{stats.queueReports}</b><span>Queue reports</span></div><div><b>{stats.users}</b><span>Users</span></div>
            <div><b>{stats.reports}</b><span>Dalal reports</span></div><div><b>{stats.reminders}</b><span>Reminders</span></div>
          </div>}
          <form className="panel form" onSubmit={addService}>
            <h2>Add new service (basic)</h2>
            <input name="titleEn" placeholder="Title English, example Marriage Registration" required />
            <input name="titleNe" placeholder="Title Nepali" />
            <input name="category" placeholder="Category" defaultValue="Local" />
            <input name="descEn" placeholder="Short description" />
            <input name="feeDemo" placeholder="Fee note - verify official fee" />
            <input name="counter" placeholder="Counter guidance" />
            <button className="btn">Add service</button>
          </form>
          <section className="panel">
            <h2>Moderate queue reports</h2>
            {adminQueue.map((q) => (
              <div key={q._id} className="modrow"><span><b>{q.officeName}</b> - {q.waitMinutes} min - {q.note} <small>({minsAgo(q.createdAt)})</small></span>
              <button className="btn danger small" onClick={() => hideQueue(q._id)}>Hide</button></div>
            ))}
            {adminQueue.length === 0 && <p>No queue reports.</p>}
          </section>
        </main>
      )}

      <AiChat />
      <footer className="no-print">
        <b>Sajilo Sarkari</b> - guide only, not a government office. Final rule and fee is from official office.
        Made for Nepal citizens. 🇳🇵
      </footer>
    </div>
  );
}
