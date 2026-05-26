"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const steps = [
  {
    n: "01",
    title: "צור CLAUDE.md",
    desc: "מינימום 10 שורות: תפקיד, כללי שפה, מה הוא לא יעשה. זוהי זהות ה-Agent.",
    code: "# My Agent\nYou are a [role].\nLanguage: English.\nNever: [hard limits].",
  },
  {
    n: "02",
    title: "הוסף filesystem MCP",
    desc: "ערוך את claude_desktop_config.json. הצבע על תיקיית העבודה שלך. הפעל מחדש את Claude.",
    code: '"filesystem": { "command": "npx",\n  "args": ["@modelcontextprotocol/server-filesystem", "C:/path"] }',
  },
  {
    n: "03",
    title: "צור memory/MEMORY.md",
    desc: "קובץ פרופיל משתמש אחד. שם, העדפות, קונטקסט. האינדקס שנטען בכל שיחה.",
    code: "memory/\n├── MEMORY.md       ← אינדקס\n└── user_profile.md  ← מי אתה",
  },
  {
    n: "04",
    title: "דבר איתו",
    desc: "בקש ממנו לעשות משהו אמיתי. שים לב למה נשבר. תקן את ה-Prompt. חזור.",
    code: "> תארגן לי את השבוע\n> תסכם את המסמך הזה\n> תכתוב תוכנית ל-X",
  },
];

export default function Slide14FirstAgent() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">התחל כאן</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px", textAlign: "right" }}
          >
            Minimal Viable Agent
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)", textAlign: "right" }}
          >
            שלח היום. שפר מחר.
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.3 + i * 0.12 }}
              style={{
                paddingTop: i >= 2 ? "24px" : 0,
                paddingBottom: i < steps.length - 2 ? "24px" : 0,
                paddingLeft: i % 2 === 0 ? "48px" : 0,
                paddingRight: i % 2 === 1 ? "48px" : 0,
                borderTop: i >= 2 ? "1px solid var(--border)" : "none",
                borderRight: i % 2 === 1 ? "1px solid var(--border)" : "none",
                display: "flex", gap: "20px", alignItems: "flex-start", flexDirection: "row-reverse",
              }}
            >
              <span style={{ fontFamily: "'Secular One', sans-serif", fontSize: "52px", color: "var(--primary)", lineHeight: 1, flexShrink: 0, opacity: 0.7 }}>{s.n}</span>
              <div style={{ flex: 1, textAlign: "right" }}>
                <div style={{ fontFamily: "'Heebo'", fontWeight: 800, fontSize: "19px", color: "var(--primary-light)", marginBottom: "6px" }}>{s.title}</div>
                <div style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.55, marginBottom: "10px" }}>{s.desc}</div>
                <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "4px", padding: "10px 14px" }}>
                  <code style={{ fontFamily: "'JetBrains Mono'", fontSize: "12px", color: "var(--text-muted)", whiteSpace: "pre", display: "block", direction: "ltr", textAlign: "left" }}>{s.code}</code>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.9 }}
          style={{ borderRight: "2px solid var(--success)", paddingRight: "20px" }}
        >
          <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.65, textAlign: "right" }}>
            <strong style={{ color: "var(--success)" }}>זמן ל-Agent ראשון עובד: ~45 דקות.</strong>&nbsp;&nbsp;
            זמן ל-Agent מעולה: שבועות של איטרציה.
          </p>
        </motion.div>
      </div>

      <SlideNav current={14} total={15} label="התחל כאן" />
    </div>
  );
}
