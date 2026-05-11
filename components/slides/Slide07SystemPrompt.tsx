"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const layers = [
  { n: "01", name: "Role", desc: "Who is the agent? Name, expertise, persona.", color: "#7c3aed" },
  { n: "02", name: "Context", desc: "Self-contained knowledge it always needs.", color: "#3b82f6" },
  { n: "03", name: "Methodology", desc: "How it classifies and routes requests.", color: "#06b6d4" },
  { n: "04", name: "Tasks", desc: "Specific capabilities and their protocols.", color: "#3fb950" },
  { n: "05", name: "Output Format", desc: "How responses should look.", color: "#d29922" },
  { n: "06", name: "Style", desc: "Tone, language, length rules.", color: "#7a8694" },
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
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px" }}
          >
            CLAUDE.md — The Agent's DNA
          </motion.h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
          {/* Left — big quote */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            style={{ paddingRight: "56px", display: "flex", flexDirection: "column", justifyContent: "center" }}
          >
            <p style={{ fontSize: "24px", lineHeight: 1.7, color: "var(--text-muted)", fontStyle: "italic", borderLeft: "2px solid var(--primary)", paddingLeft: "28px" }}>
              "Write the system prompt like you're{" "}
              <strong style={{ color: "var(--text)", fontStyle: "normal" }}>onboarding a new employee</strong>{" "}
              — who they are, what they know, what they can do, and what they must{" "}
              <strong style={{ color: "var(--danger)", fontStyle: "normal" }}>never</strong> do."
            </p>
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.55 }}
              style={{ fontSize: "16px", color: "var(--text-muted)", opacity: 0.6, marginTop: "24px", paddingLeft: "28px" }}
            >
              The system prompt is not configuration. It's identity. A vague prompt produces a confused agent. A precise prompt produces a specialist.
            </motion.p>
          </motion.div>

          {/* Right — 6 layers */}
          <div style={{ paddingLeft: "56px", borderLeft: "1px solid var(--border)" }}>
            {layers.map((l, i) => (
              <motion.div
                key={l.n}
                initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.32, delay: 0.28 + i * 0.1 }}
                style={{
                  display: "flex", gap: "20px", alignItems: "flex-start",
                  paddingTop: i > 0 ? "16px" : 0,
                  paddingBottom: i < layers.length - 1 ? "16px" : 0,
                  borderBottom: i < layers.length - 1 ? "1px solid var(--border)" : "none",
                }}
              >
                <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "12px", color: l.color, opacity: 0.6, marginTop: "3px", minWidth: "24px" }}>{l.n}</span>
                <div>
                  <div style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: "18px", color: l.color, marginBottom: "4px" }}>{l.name}</div>
                  <div style={{ fontSize: "16px", color: "var(--text-muted)" }}>{l.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <SlideNav current={7} total={15} label="SYSTEM PROMPT" />
    </div>
  );
}
