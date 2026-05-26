"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const options = [
  { name: "Claude Code (terminal)", cmd: "claude", color: "#7c3aed", rec: true, desc: "הקלד `claude` בכל terminal. MCP רץ natively. CLAUDE.md נטען אוטומטית. ללא הגדרות." },
  { name: "Claude Code (desktop)", cmd: "GUI app", color: "#a78bfa", rec: false, desc: "אותה עוצמה כמו ה-terminal. ממשק ויזואלי. טוב לתחילת דרך." },
  { name: "Cursor", cmd: "cursor .", color: "#3b82f6", rec: false, desc: "IDE + Agent משולבים. הכי טוב כשה-Agent שלך כותב קוד. Context מלא של ה-codebase." },
  { name: "VS Code + extension", cmd: "code .", color: "#7a8694", rec: false, desc: "מוכר. פחות אינטגרטיבי מ-Cursor. עובד ל-Agents פשוטים." },
];

export default function Slide05Workspace() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">החלטה 3 — Workspace</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "40px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px", textAlign: "right" }}
          >
            איפה אתה עובד?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)", textAlign: "right" }}
          >
            הסביבה שבה אתה מדבר עם ה-Agent, מאטרייט, ומדבג.
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
          {/* Options list — right side in RTL */}
          <div style={{ paddingLeft: "56px" }}>
            {options.map((o, i) => (
              <motion.div
                key={o.name}
                initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.28 + i * 0.1 }}
                style={{
                  paddingTop: i > 0 ? "20px" : 0,
                  paddingBottom: i < options.length - 1 ? "20px" : 0,
                  borderBottom: i < options.length - 1 ? "1px solid var(--border)" : "none",
                  borderRight: `3px solid ${o.color}`,
                  paddingRight: "20px",
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "6px", justifyContent: "flex-end" }}>
                  <code style={{ fontFamily: "'JetBrains Mono'", fontSize: "13px", color: "var(--text-muted)", opacity: 0.6, marginRight: "auto" }}>{o.cmd}</code>
                  {o.rec && <span style={{ fontSize: "10px", fontFamily: "'Heebo'", fontWeight: 700, letterSpacing: "0.14em", color: "var(--success)" }}>★ מומלץ</span>}
                  <span style={{ fontFamily: "'Heebo'", fontWeight: 800, fontSize: "18px", color: o.color }}>{o.name}</span>
                </div>
                <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: 1.55, textAlign: "right" }}>{o.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Quote — left side in RTL */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.5 }}
            style={{ paddingRight: "56px", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", justifyContent: "center" }}
          >
            <p style={{ fontSize: "26px", lineHeight: 1.65, color: "var(--text-muted)", fontStyle: "italic", borderRight: "2px solid var(--primary)", paddingRight: "28px", marginBottom: "24px", textAlign: "right" }}>
              "פתח terminal.<br />
              הקלד <strong style={{ color: "var(--primary-light)", fontStyle: "normal", fontFamily: "'JetBrains Mono'", fontSize: "24px" }}>claude</strong>.<br />
              זה הבית של ה-Agent שלך.<br />
              כל השאר הוא אינסטלציה."
            </p>
            <p style={{ fontSize: "16px", color: "var(--text-muted)", opacity: 0.65, lineHeight: 1.6, textAlign: "right" }}>
              Claude Code הוא הסביבה היחידה שבה MCP, CLAUDE.md, וה-Agent מדברים אותה שפה natively — ללא glue code.
            </p>
          </motion.div>
        </div>
      </div>

      <SlideNav current={5} total={15} label="WORKSPACE" />
    </div>
  );
}
