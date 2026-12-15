import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, Linking, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { services, offices } from "./src/data";
import { API_URL } from "./src/config";

const GREEN = "#0b4f3a", GOLD = "#e9a319", CREAM = "#fff8ea";

export default function App() {
  const [tab, setTab] = useState("Home");
  const [lang, setLang] = useState("en");
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState({});
  const [district, setDistrict] = useState("All");
  const [queue, setQueue] = useState([]);
  const [wait, setWait] = useState("");
  const [note, setNote] = useState("");
  const [officePick, setOfficePick] = useState(offices[2].name);
  const [backend, setBackend] = useState("checking");

  const bg = dark ? "#101613" : CREAM;
  const card = dark ? "#1a221d" : "#ffffff";
  const ink = dark ? "#eef3ef" : "#17231e";
  const muted = dark ? "#a9b8ae" : "#5b6b63";

  useEffect(() => {
    fetch(API_URL + "/health").then(r => r.json()).then(() => setBackend("online")).catch(() => setBackend("offline"));
    fetch(API_URL + "/queue").then(r => r.json()).then(list => {
      if (Array.isArray(list)) setQueue(list.map(q => ({ id: q._id || q.id, ...q })));
    }).catch(() => {});
    AsyncStorage.getItem("ss_checked").then(v => { if (v) setChecked(JSON.parse(v)); }).catch(() => {});
  }, []);

  const toggleCheck = (key) => {
    const next = { ...checked, [key]: !checked[key] };
    setChecked(next);
    AsyncStorage.setItem("ss_checked", JSON.stringify(next)).catch(() => {});
  };

  const filtered = services.filter(s => (s.titleEn + s.titleNe + s.category).toLowerCase().includes(query.toLowerCase()));

  async function submitQueue() {
    if (!wait) { Alert.alert("Wait time", "Please write wait time in minutes, example 120"); return; }
    const item = { id: Date.now(), officeName: officePick, waitMinutes: Number(wait), crowd: "Medium", note: note || "User report", minutesAgo: 0 };
    setQueue([item, ...queue]); setWait(""); setNote("");
    try {
      await fetch(API_URL + "/queue", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(item) });
      Alert.alert("Thank you", "Queue report sent to server.");
    } catch { Alert.alert("Saved locally", "Server offline. Report saved on this device only."); }
  }

  const Card = ({ children, onPress }) => (
    <TouchableOpacity disabled={!onPress} onPress={onPress} style={[styles.card, { backgroundColor: card }]}>
      {children}
    </TouchableOpacity>
  );
  const Btn = ({ label, onPress, gold }) => (
    <TouchableOpacity onPress={onPress} style={[styles.btn, gold && { backgroundColor: GOLD }]}>
      <Text style={[styles.btnText, gold && { color: "#231a00" }]}>{label}</Text>
    </TouchableOpacity>
  );

  function ServiceDetail() {
    const s = selected;
    const total = s.steps.length + s.documents.length;
    const done = [...s.steps.map((_, i) => s.slug + "-s" + i), ...s.documents.map((_, i) => s.slug + "-d" + i)].filter(k => checked[k]).length;
    return (
      <ScrollView style={{ backgroundColor: bg }} contentContainerStyle={styles.page}>
        <Btn label="← Back" onPress={() => setSelected(null)} />
        <Text style={[styles.h1, { color: ink }]}>{s.icon} {lang === "ne" ? s.titleNe : s.titleEn}</Text>
        <Text style={{ color: muted, fontSize: 16 }}>{lang === "ne" ? s.descNe : s.descEn}</Text>
        <Text style={[styles.warn]}>⚠️ Verified from official sources. Fees and rules can change; confirm at the official office. Last verified: {s.lastVerified}</Text>
        <Text style={[styles.progress, { color: ink }]}>{Math.round(100 * done / total)}% ready ({done}/{total})</Text>
        <Text style={[styles.h2, { color: ink }]}>{lang === "ne" ? "चरणबद्ध" : "Step by step"}</Text>
        {s.steps.map((st, i) => {
          const k = s.slug + "-s" + i;
          return (
            <TouchableOpacity key={k} style={[styles.check, { backgroundColor: card }]} onPress={() => toggleCheck(k)}>
              <Text style={styles.box}>{checked[k] ? "☑" : "☐"}</Text>
              <Text style={{ color: ink, fontSize: 17, flex: 1 }}>{i + 1}. {lang === "ne" ? st.ne : st.en}</Text>
            </TouchableOpacity>
          );
        })}
        <Text style={[styles.h2, { color: ink }]}>{lang === "ne" ? "चाहिने कागजात" : "Documents needed"}</Text>
        {s.documents.map((d, i) => {
          const k = s.slug + "-d" + i;
          return (
            <TouchableOpacity key={k} style={[styles.check, { backgroundColor: card }]} onPress={() => toggleCheck(k)}>
              <Text style={styles.box}>{checked[k] ? "☑" : "☐"}</Text>
              <Text style={{ color: ink, fontSize: 17, flex: 1 }}>{lang === "ne" ? d.nameNe : d.nameEn} ({d.type})</Text>
            </TouchableOpacity>
          );
        })}
        <Card>
          <Text style={{ color: ink, fontSize: 17 }}>💰 {s.fee}</Text>
          <Text style={{ color: ink, marginTop: 8 }}>🏢 {s.counter}</Text>
          <Text style={{ color: ink, marginTop: 8 }}>🕙 {s.officeHours}</Text>
          <Text style={{ color: muted, marginTop: 8 }}>Common mistakes: {(s.commonMistakes || []).join(" · ")}</Text>
        </Card>
        <Btn gold label="Official source" onPress={() => Linking.openURL(s.officialSource)} />
        <Text style={{ color: muted, marginTop: 10 }}>🔊 Voice listen is available in web app. Mobile voice can be added with expo-speech in next version.</Text>
      </ScrollView>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View style={styles.logo}><Text style={{ fontSize: 24, fontWeight: "800", color: GREEN }}>स</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: "#fff", fontSize: 21, fontWeight: "800" }}>Sajilo Sarkari</Text>
          <Text style={{ color: "#ffd98a" }}>{backend === "online" ? "Server connected" : backend === "checking" ? "Checking server..." : "Offline - showing bundled data"}</Text>
        </View>
        <TouchableOpacity style={styles.pill} onPress={() => setLang(lang === "en" ? "ne" : "en")}>
          <Text style={{ color: "#fff", fontWeight: "700" }}>{lang === "en" ? "नेपाली" : "English"}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.pill} onPress={() => setDark(!dark)}>
          <Text>{dark ? "☀️" : "🌙"}</Text>
        </TouchableOpacity>
      </View>

      {selected ? <ServiceDetail /> : (
        <ScrollView contentContainerStyle={styles.page}>
          {(tab === "Home" || tab === "Services") && (
            <View>
              <Text style={[styles.h1, { color: ink }]}>{lang === "ne" ? "सरकारी काम अब सजिलो" : "Government work, made easy"}</Text>
              <Text style={{ color: muted, fontSize: 16, marginBottom: 12 }}>Step by step checklist, documents, fee, counter and live queue. No dalal needed.</Text>
              <TextInput style={[styles.input, { backgroundColor: card, color: ink }]} placeholder="Search passport, citizenship, malpot..." placeholderTextColor={muted} value={query} onChangeText={setQuery} />
              {filtered.map(s => (
                <Card key={s.slug} onPress={() => setSelected(s)}>
                  <Text style={{ fontSize: 34 }}>{s.icon}</Text>
                  <Text style={{ color: ink, fontSize: 20, fontWeight: "800" }}>{lang === "ne" ? s.titleNe : s.titleEn}</Text>
                  <Text style={{ color: muted }}>{lang === "ne" ? s.descNe : s.descEn}</Text>
                  <Text style={{ color: GREEN, fontWeight: "800", marginTop: 8 }}>Checklist →</Text>
                </Card>
              ))}
            </View>
          )}

          {tab === "Queue" && (
            <View>
              <Text style={[styles.h1, { color: ink }]}>⏱️ Live Queue</Text>
              {queue.length === 0 && <Text style={{ color: muted, marginBottom: 12 }}>No fresh queue reports yet. Be the first to report today's wait time.</Text>}
              {queue.map(q => (
                <Card key={q.id}>
                  <Text style={{ color: ink, fontWeight: "800", fontSize: 17 }}>{q.officeName}</Text>
                  <Text style={{ color: GREEN, fontSize: 30, fontWeight: "800" }}>{q.waitMinutes} min wait</Text>
                  <Text style={{ color: muted }}>{q.note} · {q.createdAt ? Math.max(1, Math.round((Date.now() - new Date(q.createdAt)) / 60000)) + " min ago" : (q.minutesAgo === 0 ? "just now" : q.minutesAgo + " min ago")}</Text>
                </Card>
              ))}
              <Text style={[styles.h2, { color: ink }]}>Report queue now</Text>
              {offices.slice(0, 5).map(o => (
                <TouchableOpacity key={o.name} onPress={() => setOfficePick(o.name)} style={[styles.check, { backgroundColor: officePick === o.name ? "#fdf0cd" : card }]}>
                  <Text style={{ color: ink }}>{officePick === o.name ? "● " : "○ "}{o.name}</Text>
                </TouchableOpacity>
              ))}
              <TextInput style={[styles.input, { backgroundColor: card, color: ink }]} placeholder="Wait minutes, example 120" placeholderTextColor={muted} keyboardType="numeric" value={wait} onChangeText={setWait} />
              <TextInput style={[styles.input, { backgroundColor: card, color: ink }]} placeholder="Note" placeholderTextColor={muted} value={note} onChangeText={setNote} />
              <Btn label="Submit queue report" onPress={submitQueue} />
            </View>
          )}

          {tab === "Offices" && (
            <View>
              <Text style={[styles.h1, { color: ink }]}>🏢 Offices</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
                {["All", "Kathmandu", "Lalitpur", "Bhaktapur"].map(d => (
                  <TouchableOpacity key={d} onPress={() => setDistrict(d)} style={[styles.filter, district === d && { backgroundColor: GREEN }]}>
                    <Text style={{ color: district === d ? "#fff" : ink, fontWeight: "700" }}>{d}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              {offices.filter(o => district === "All" || o.district === district).map((o, i) => (
                <Card key={i}>
                  <Text style={{ color: ink, fontWeight: "800", fontSize: 18 }}>{o.name}</Text>
                  <Text style={{ color: muted }}>📍 {o.address}</Text>
                  <Text style={{ color: muted }}>🕙 {o.hours}</Text>
                  <Text style={{ color: muted }}>🪟 {o.counterNote}</Text>
                </Card>
              ))}
            </View>
          )}

          {tab === "More" && (
            <View>
              <Text style={[styles.h1, { color: ink }]}>More</Text>
              <Card><Text style={{ color: ink, fontSize: 17 }}>🚫 No Dalal. Pay only official fee and always take receipt.</Text></Card>
              <Btn gold label="Passport official site" onPress={() => Linking.openURL("https://nepalpassport.gov.np/")} />
              <Btn label="Transport official site" onPress={() => Linking.openURL("https://dotm.gov.np/")} />
              <Btn label="Nepal Government portal" onPress={() => Linking.openURL("https://www.nepal.gov.np")} />
              <Card>
                <Text style={{ color: ink, fontWeight: "800" }}>About / Disclaimer</Text>
                <Text style={{ color: muted, marginTop: 6 }}>Sajilo Sarkari is a guide only, not a government office. Information is compiled from official sources and checked on 2026-12-15; fees, documents, counters and hours can change, so verify with the official office before use. Token booking is reminder only unless the office gives API permission.</Text>
              </Card>
            </View>
          )}
        </ScrollView>
      )}

      <View style={[styles.tabs, { backgroundColor: dark ? "#16201a" : "#ffffff" }]}>
        {[["Home", "🏠"], ["Services", "📄"], ["Queue", "⏱️"], ["Offices", "🏢"], ["More", "☰"]].map(([name, icon]) => (
          <TouchableOpacity key={name} style={styles.tabBtn} onPress={() => { setTab(name); setSelected(null); }}>
            <Text style={{ fontSize: 21 }}>{icon}</Text>
            <Text style={{ color: tab === name && !selected ? GREEN : muted, fontWeight: "800", fontSize: 12 }}>{name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: GREEN, paddingTop: 48, paddingBottom: 14, paddingHorizontal: 16, flexDirection: "row", alignItems: "center", gap: 10 },
  logo: { width: 46, height: 46, borderRadius: 23, backgroundColor: GOLD, alignItems: "center", justifyContent: "center" },
  pill: { borderWidth: 1, borderColor: "#ffffff66", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  page: { padding: 18, paddingBottom: 40 },
  h1: { fontSize: 30, fontWeight: "800", marginVertical: 12 },
  h2: { fontSize: 22, fontWeight: "800", marginTop: 20, marginBottom: 10 },
  card: { borderRadius: 18, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: "#e5ddc8" },
  btn: { backgroundColor: GREEN, borderRadius: 14, padding: 16, alignItems: "center", marginVertical: 7 },
  btnText: { color: "#fff", fontSize: 17, fontWeight: "800" },
  input: { borderWidth: 1.5, borderColor: "#e5ddc8", borderRadius: 14, padding: 15, fontSize: 17, marginBottom: 14 },
  check: { flexDirection: "row", gap: 12, alignItems: "center", padding: 15, borderRadius: 14, marginBottom: 10, borderWidth: 1, borderColor: "#e5ddc8" },
  box: { fontSize: 26, color: GREEN },
  warn: { backgroundColor: "#fff3d6", color: "#5c4300", padding: 12, borderRadius: 12, marginVertical: 12 },
  progress: { fontSize: 19, fontWeight: "800" },
  filter: { borderWidth: 1.5, borderColor: GREEN, borderRadius: 999, paddingHorizontal: 15, paddingVertical: 9 },
  tabs: { flexDirection: "row", borderTopWidth: 1, borderTopColor: "#e5ddc8", paddingBottom: 22, paddingTop: 8 },
  tabBtn: { flex: 1, alignItems: "center", gap: 2 }
});
