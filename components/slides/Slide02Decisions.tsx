"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const decisions = [
  { n: "01", title: "Runtime", desc: "מה מנהל את לולאת ה-ReAct בשבילך?", color: "#7c3aed", example: "Claude Code · LangGraph · CrewAI" },
  { n: "02", title: "Model", desc: "איזה LLM מניע את חשיבת ה-Agent?", color: "#3b82f6", example: "Claude Sonnet 4.6 · GPT-4o · Gemini" },
  { n: "03", title: "Workspace", desc: "איפה אתה עובד בפועל?", color: "#06b6d4", example: "Claude Code terminal · Cursor · VS Code" },
];

export default function Slide02Decisions() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">הגדרה</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "48px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "72px", fontWeight: 900, lineHeight: 1.0, marginBottom: "12px", textAlign: "right" }}
          >
            3 החלטות.<br />
            <span style={{ color: "var(--primary-light)" }}>זהו.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)", textAlign: "right" }}
          >
            לפני שכותבים שורת קוד אחת, ענה על שלוש השאלות האלה. כל השאר נגזר מהן.
          </motion.p>
        </div>

        <div>
          {decisions.map((d, i) => (
            <motion.div
              key={d.n}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.14 }}
              style={{
                display: "grid", gridTemplateColumns: "auto 1fr 72px",
                alignItems: "center", gap: "32px",
                paddingTop: i > 0 ? "28px" : 0,
                paddingBottom: i < decisions.length - 1 ? "28px" : 0,
                borderBottom: i < decisions.length - 1 ? "1px solid var(--border)" : "none",
              }}
            >
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'Heebo'", fontWeight: 900, fontSize: "26px", color: d.color, marginBottom: "6px" }}>{d.title}</div>
                <div style={{ fontSize: "19px", color: "var(--text-muted)" }}>{d.desc}</div>
              </div>
              <div style={{ fontFamily: "'JetBrains Mono'", fontSize: "13px", color: "var(--text-muted)", opacity: 0.5, textAlign: "right" }}>{d.example}</div>
              <span style={{ fontFamily: "'Secular One', sans-serif", fontSize: "56px", color: d.color, lineHeight: 1, opacity: 0.7, textAlign: "right" }}>{d.n}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.85 }}
        style={{ fontSize: "15px", color: "var(--text-muted)", opacity: 0.5, fontStyle: "italic", textAlign: "right" }}
      >
        כל החלטה אחרת נגזרת מהשלוש האלה.
      </motion.p>

      <SlideNav current={2} total={15} label="הגדרה" />
    </div>
  );
}
