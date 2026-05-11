"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const fileLines = [
  { text: "memory/", color: "var(--text)", indent: 0 },
  { text: "├── MEMORY.md", color: "#3fb950", indent: 0, note: "← Always loaded (index)" },
  { text: "├── user_profile.md", color: "var(--primary-light)", indent: 0, note: "← Who they are (stable)" },
  { text: "├── feedback_*.md", color: "#3b82f6", indent: 0, note: "← Corrections + validated patterns" },
  { text: "└── project_*.md", color: "#d29922", indent: 0, note: "← Current project state" },
];

const frontmatter = [
  "---",
  'name: "User profile"',
  "type: user",
  "last_verified: 2026-05-11",
  "---",
];

export default function Slide11Memory() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">Memory</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "40px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px" }}
          >
            Memory That Actually Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)" }}
          >
            File-based memory is the simplest system that scales. Start here.
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
          {/* Left — file structure */}
          <div style={{ paddingRight: "56px" }}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "4px", padding: "18px 22px", marginBottom: "20px" }}>
              {fileLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, delay: 0.3 + i * 0.09 }}
                  style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "8px", paddingLeft: line.indent * 16 }}
                >
                  <code style={{ fontFamily: "'JetBrains Mono'", fontSize: "15px", color: line.color, whiteSpace: "pre" }}>{line.text}</code>
                  {(line as { note?: string }).note && <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "12px", color: "var(--text-muted)", opacity: 0.4 }}>{(line as { note?: string }).note}</span>}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.75 }}
            >
              <p style={{ fontSize: "13px", fontFamily: "'Space Grotesk'", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", opacity: 0.6, marginBottom: "10px" }}>Frontmatter format</p>
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "4px", padding: "14px 20px" }}>
                {frontmatter.map((line, i) => (
                  <code key={i} style={{ fontFamily: "'JetBrains Mono'", fontSize: "14px", color: i === 0 || i === 4 ? "var(--text-muted)" : "var(--primary-light)", display: "block" }}>{line}</code>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — filter rule */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.5 }}
            style={{ paddingLeft: "56px", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", justifyContent: "center", gap: "28px" }}
          >
            <p style={{ fontSize: "24px", lineHeight: 1.7, color: "var(--text-muted)", fontStyle: "italic", borderLeft: "2px solid var(--primary)", paddingLeft: "24px" }}>
              "Not everything deserves memory. Ask:<br />
              <strong style={{ color: "var(--text)", fontStyle: "normal" }}>Will this matter in a future conversation?</strong><br />
              Yes → save. No → skip."
            </p>
            <div style={{ borderLeft: "2px solid var(--border)", paddingLeft: "24px" }}>
              <p style={{ fontSize: "18px", color: "var(--text-muted)", lineHeight: 1.65 }}>
                <span style={{ color: "var(--danger)", fontWeight: 700 }}>"How much is a coffee?"</span> — skip.<br />
                <span style={{ color: "var(--success)", fontWeight: 700 }}>"I always drink espresso, no sugar."</span> — save.
              </p>
            </div>
            <p style={{ fontSize: "16px", color: "var(--text-muted)", opacity: 0.6 }}>
              Start with <code style={{ color: "var(--primary-light)" }}>user_profile.md</code> + one <code style={{ color: "var(--blue)" }}>feedback_*.md</code>. Build from there as history accumulates.
            </p>
          </motion.div>
        </div>
      </div>

      <SlideNav current={11} total={15} label="MEMORY" />
    </div>
  );
}
