"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const layers = [
  { n: "01", name: "תפקיד", desc: "מי ה-Agent? שם, מומחיות, פרסונה.", color: "#7c3aed" },
  { n: "02", name: "קונטקסט", desc: "ידע עצמאי שהוא תמיד צריך.", color: "#3b82f6" },
  { n: "03", name: "מתודולוגיה", desc: "איך הוא מסווג ומנתב בקשות.", color: "#06b6d4" },
  { n: "04", name: "משימות", desc: "יכולות ספציפיות והפרוטוקולים שלהן.", color: "#3fb950" },
  { n: "05", name: "פורמט פלט", desc: "איך התשובות צריכות להיראות.", color: "#d29922" },
  { n: "06", name: "סגנון", desc: "טון, שפה, כללי אורך.", color: "#7a8694" },
];

export default function Slide07SystemPrompt() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">System Prompt</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "40px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "64px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px", textAlign: "right" }}
          >
            CLAUDE.md — ה-DNA של ה-Agent
          </motion.h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
          {/* Right side — 6 layers (in RTL grid, first column is right) */}
          <div style={{ paddingLeft: "56px", borderLeft: "1px solid var(--border)" }}>
            {layers.map((l, i) => (
              <motion.div
                key={l.n}
                initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.32, delay: 0.28 + i * 0.1 }}
                style={{
                  display: "flex", gap: "20px", alignItems: "flex-start", flexDirection: "row-reverse",
                  paddingTop: i > 0 ? "16px" : 0,
                  paddingBottom: i < layers.length - 1 ? "16px" : 0,
                  borderBottom: i < layers.length - 1 ? "1px solid var(--border)" : "none",
                }}
              >
                <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "12px", color: l.color, opacity: 0.6, marginTop: "3px", minWidth: "24px", textAlign: "right" }}>{l.n}</span>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "'Heebo'", fontWeight: 800, fontSize: "18px", color: l.color, marginBottom: "4px" }}>{l.name}</div>
                  <div style={{ fontSize: "16px", color: "var(--text-muted)" }}>{l.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Left side — big quote (in RTL grid, second column is left) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            style={{ paddingLeft: "56px", display: "flex", flexDirection: "column", justifyContent: "center" }}
          >
            <p style={{ fontSize: "22px", lineHeight: 1.7, color: "var(--text-muted)", fontStyle: "italic", borderRight: "2px solid var(--primary)", paddingRight: "28px", textAlign: "right" }}>
              "כתוב את ה-System Prompt כאילו אתה{" "}
              <strong style={{ color: "var(--text)", fontStyle: "normal" }}>מקליט עובד חדש</strong>{" "}
              — מי הם, מה הם יודעים, מה הם יכולים לעשות, ומה הם{" "}
              <strong style={{ color: "var(--danger)", fontStyle: "normal" }}>לעולם לא</strong> יעשו."
            </p>
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.55 }}
              style={{ fontSize: "16px", color: "var(--text-muted)", opacity: 0.6, marginTop: "24px", paddingRight: "28px", textAlign: "right" }}
            >
              ה-System Prompt הוא לא קונפיגורציה. הוא זהות. Prompt מעורפל מייצר Agent מבולבל. Prompt מדויק מייצר מומחה.
            </motion.p>
          </motion.div>
        </div>
      </div>

      <SlideNav current={7} total={15} label="SYSTEM PROMPT" />
    </div>
  );
}
