"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const mcps = [
  { name: "filesystem", color: "#7c3aed", desc: "קרא/כתוב כל קובץ במחשב שלך. הבסיס המוחלט.", priority: "01" },
  { name: "browser (Playwright)", color: "#3b82f6", desc: "שלוט ב-Chrome ללא ראש. Scrape, מלא טפסים, אוטומציה של UI.", priority: "02" },
  { name: "search (Brave/Perplexity)", color: "#06b6d4", desc: "נתוני Web בזמן אמת. מה שה-Model לא יכול לדעת לבד.", priority: "03" },
  { name: "GitHub", color: "#3fb950", desc: "קרא repos, צור PRs, נהל issues ו-code reviews.", priority: "04" },
  { name: "Notion", color: "#d29922", desc: "שאל וכתוב databases, דפים, רשימות משימות.", priority: "05" },
  { name: "Google Drive", color: "#f85149", desc: "קרא docs, צור קבצים, נהל workspace משותף.", priority: "06" },
  { name: "Slack", color: "#a78bfa", desc: "שלח הודעות, קרא channels, קבל mentions.", priority: "07" },
  { name: "sqlite / postgres", color: "#06b6d4", desc: "נתונים מובנים קבועים. לכל מה שצריך אחסון אמיתי.", priority: "08" },
];

export default function Slide09MCP8() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">MCP</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px", textAlign: "right" }}
          >
            8 ה-MCPs שחשובים
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)", textAlign: "right" }}
          >
            חבר אותם בסדר הזה. עצור כשיש לך מה שאתה צריך.
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
          {mcps.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.28 + i * 0.07 }}
              style={{
                display: "flex", gap: "20px", alignItems: "flex-start", flexDirection: "row-reverse",
                paddingTop: i >= 2 ? "16px" : 0,
                paddingBottom: i < mcps.length - 2 ? "16px" : 0,
                paddingLeft: i % 2 === 0 ? "48px" : 0,
                paddingRight: i % 2 === 1 ? "48px" : 0,
                borderTop: i >= 2 ? "1px solid var(--border)" : "none",
                borderRight: i % 2 === 1 ? "1px solid var(--border)" : "none",
              }}
            >
              <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "11px", color: m.color, opacity: 0.5, paddingTop: "4px", minWidth: "20px", textAlign: "right" }}>{m.priority}</span>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'Heebo'", fontWeight: 800, fontSize: "17px", color: m.color, marginBottom: "4px" }}>{m.name}</div>
                <div style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.5 }}>{m.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.9 }}
          style={{ fontSize: "16px", color: "var(--text-muted)", opacity: 0.6, borderTop: "1px solid var(--border)", paddingTop: "20px", textAlign: "right" }}
        >
          כלל: <strong style={{ color: "var(--text)" }}>התחל עם filesystem בלבד.</strong> הוסף אחד בשבוע. דע מה התקלקל לפני שאתה מוסיף עוד.
        </motion.p>
      </div>

      <SlideNav current={9} total={15} label="MCP" />
    </div>
  );
}
