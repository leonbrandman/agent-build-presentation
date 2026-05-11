"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const models = [
  { name: "Claude Sonnet 4.6", color: "#7c3aed", tag: "RECOMMENDED", ctx: "200k tokens", speed: "Fast", strength: "Best balance of speed, capability, and tool use. Native to Claude Code.", rec: true },
  { name: "Claude Opus 4.7", color: "#a78bfa", tag: "MOST CAPABLE", ctx: "200k tokens", speed: "Slower", strength: "Deepest reasoning. Use for complex multi-step planning. Worth the cost.", rec: false },
  { name: "GPT-4o", color: "#3b82f6", tag: "ALTERNATIVE", ctx: "128k tokens", speed: "Fast", strength: "Strong competitor. Good multimodal. Best for OpenAI ecosystem integrations.", rec: false },
  { name: "Gemini Pro 2.5", color: "#06b6d4", tag: "LONG CONTEXT", ctx: "1M tokens", speed: "Moderate", strength: "Unbeatable for massive document ingestion. Google Drive/Workspace native.", rec: false },
];

export default function Slide04Model() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">Decision 2 — Model</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "36px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px" }}
          >
            Which Model Powers It?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)" }}
          >
            Architecture matters more than model choice. But here's the map.
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0" }}>
          {models.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.28 + i * 0.12 }}
              style={{
                borderLeft: `3px solid ${m.color}`,
                paddingLeft: "24px",
                paddingRight: "32px",
                paddingTop: "0",
                paddingBottom: "0",
                marginLeft: i > 0 ? "0" : "0",
                borderRight: i < models.length - 1 ? "0" : "none",
              }}
            >
              <div style={{ fontSize: "10px", fontFamily: "'Space Grotesk'", fontWeight: 700, letterSpacing: "0.16em", color: m.color, marginBottom: "10px", textTransform: "uppercase", opacity: 0.9 }}>
                {m.tag}
              </div>
              <div style={{ fontFamily: "'Space Grotesk'", fontWeight: 900, fontSize: "19px", color: m.color, marginBottom: "12px", lineHeight: 1.2 }}>{m.name}</div>
              <div style={{ display: "flex", gap: "16px", marginBottom: "14px" }}>
                <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "12px", color: "var(--text-muted)", opacity: 0.7 }}>{m.ctx}</span>
                <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "12px", color: "var(--text-muted)", opacity: 0.7 }}>{m.speed}</span>
              </div>
              <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: 1.6 }}>{m.strength}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          style={{ borderTop: "1px solid var(--border)", paddingTop: "24px" }}
        >
          <p style={{ fontSize: "17px", color: "var(--text-muted)" }}>
            <strong style={{ color: "var(--primary-light)" }}>For personal agentic work:</strong>{" "}
            Claude Sonnet 4.6. It's what Claude Code uses natively. Switch to Opus 4.7 for the hardest reasoning tasks.
          </p>
        </motion.div>
      </div>

      <SlideNav current={4} total={15} label="MODEL" />
    </div>
  );
}
