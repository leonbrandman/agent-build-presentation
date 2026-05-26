"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const lines = [
  { text: "your-agent/", indent: 0, color: "var(--text)", comment: "" },
  { text: "├── CLAUDE.md", indent: 0, color: "var(--primary-light)", comment: "← ה-DNA. נטען בכל שיחה." },
  { text: "├── system/", indent: 0, color: "var(--text-muted)", comment: "" },
  { text: "│   └── agents/", indent: 1, color: "var(--text-muted)", comment: "← קבצי פרסונה מתמחים" },
  { text: "├── tools/", indent: 0, color: "#3b82f6", comment: "← הגדרות כלים מותאמים" },
  { text: "├── memory/", indent: 0, color: "#3fb950", comment: "" },
  { text: "│   ├── MEMORY.md", indent: 1, color: "#3fb950", comment: "← אינדקס. תמיד נטען." },
  { text: "│   ├── user_*.md", indent: 1, color: "var(--text-muted)", comment: "← מי המשתמש" },
  { text: "│   ├── feedback_*.md", indent: 1, color: "var(--text-muted)", comment: "← מה עובד / מה לא" },
  { text: "│   └── project_*.md", indent: 1, color: "var(--text-muted)", comment: "← מצב הפרויקט הנוכחי" },
  { text: "└── .mcp/", indent: 0, color: "#d29922", comment: "" },
  { text: "    └── config.json", indent: 1, color: "#d29922", comment: "← רשימת MCP servers" },
];

export default function Slide06Structure() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">מבנה</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px", textAlign: "right" }}
          >
            השלד
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)", textAlign: "right" }}
          >
            כל Agent צריך אותו שלד. בנה את זה קודם, מלא אותו בהדרגה.
          </motion.p>
        </div>

        {/* Code tree — lines stagger in sequentially */}
        <div style={{ borderRight: "2px solid var(--border)", paddingRight: "32px" }}>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, delay: 0.3 + i * 0.07 }}
              style={{ display: "flex", alignItems: "center", gap: "20px", paddingRight: line.indent * 20, marginBottom: "6px", flexDirection: "row-reverse" }}
            >
              <code style={{ fontFamily: "'JetBrains Mono'", fontSize: "17px", color: line.color, whiteSpace: "pre", direction: "ltr", textAlign: "left" }}>
                {line.text}
              </code>
              {line.comment && (
                <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "13px", color: "var(--text-muted)", opacity: 0.45, fontStyle: "italic", direction: "rtl" }}>
                  {line.comment}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <SlideNav current={6} total={15} label="מבנה" />
    </div>
  );
}
