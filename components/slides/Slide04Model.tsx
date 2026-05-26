"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const models = [
  { name: "Claude Sonnet 4.6", color: "#7c3aed", tag: "מומלץ", ctx: "200k tokens", speed: "מהיר", strength: "האיזון הטוב ביותר בין מהירות, יכולת ושימוש בכלים. Native ל-Claude Code.", rec: true },
  { name: "Claude Opus 4.7", color: "#a78bfa", tag: "הכי חזק", ctx: "200k tokens", speed: "איטי יותר", strength: "חשיבה עמוקה ביותר. לתכנון multi-step מורכב. שווה את המחיר.", rec: false },
  { name: "GPT-4o", color: "#3b82f6", tag: "אלטרנטיבה", ctx: "128k tokens", speed: "מהיר", strength: "מתחרה חזק. Multimodal טוב. אידיאלי לאינטגרציות במערכת OpenAI.", rec: false },
  { name: "Gemini Pro 2.5", color: "#06b6d4", tag: "Context ארוך", ctx: "1M tokens", speed: "בינוני", strength: "בלתי מנוצח לעיבוד מסמכים ענקיים. Native ל-Google Drive/Workspace.", rec: false },
];

export default function Slide04Model() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">החלטה 2 — Model</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "36px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px", textAlign: "right" }}
          >
            איזה Model מניע אותו?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)", textAlign: "right" }}
          >
            הארכיטקטורה חשובה יותר מבחירת ה-Model. אבל הנה המפה.
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0" }}>
          {models.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.28 + i * 0.12 }}
              style={{
                borderRight: `3px solid ${m.color}`,
                paddingRight: "24px",
                paddingLeft: "32px",
                paddingTop: "0",
                paddingBottom: "0",
                borderLeft: i < models.length - 1 ? "0" : "none",
              }}
            >
              <div style={{ fontSize: "10px", fontFamily: "'Heebo'", fontWeight: 700, letterSpacing: "0.16em", color: m.color, marginBottom: "10px", textTransform: "uppercase", opacity: 0.9, textAlign: "right" }}>
                {m.tag}
              </div>
              <div style={{ fontFamily: "'Heebo'", fontWeight: 900, fontSize: "19px", color: m.color, marginBottom: "12px", lineHeight: 1.2, textAlign: "right" }}>{m.name}</div>
              <div style={{ display: "flex", gap: "16px", marginBottom: "14px", justifyContent: "flex-end" }}>
                <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "12px", color: "var(--text-muted)", opacity: 0.7 }}>{m.speed}</span>
                <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "12px", color: "var(--text-muted)", opacity: 0.7 }}>{m.ctx}</span>
              </div>
              <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: 1.6, textAlign: "right" }}>{m.strength}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          style={{ borderTop: "1px solid var(--border)", paddingTop: "24px" }}
        >
          <p style={{ fontSize: "17px", color: "var(--text-muted)", textAlign: "right" }}>
            <strong style={{ color: "var(--primary-light)" }}>לעבודה אישית עם Agents:</strong>{" "}
            Claude Sonnet 4.6. זה מה ש-Claude Code משתמש בו natively. עבור ל-Opus 4.7 למשימות החשיבה הקשות ביותר.
          </p>
        </motion.div>
      </div>

      <SlideNav current={4} total={15} label="MODEL" />
    </div>
  );
}
