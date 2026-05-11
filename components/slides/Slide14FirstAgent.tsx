"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const steps = [
  {
    n: "01",
    title: "Create CLAUDE.md",
    desc: "10 lines minimum: role, language rules, what it can't do. This is the agent's identity.",
    code: "# My Agent\nYou are a [role].\nLanguage: English.\nNever: [hard limits].",
  },
  {
    n: "02",
    title: "Add filesystem MCP",
    desc: "Edit claude_desktop_config.json. Point it to your working folder. Restart Claude.",
    code: '"filesystem": { "command": "npx",\n  "args": ["@modelcontextprotocol/server-filesystem", "C:/path"] }',
  },
  {
    n: "03",
    title: "Create memory/MEMORY.md",
    desc: "One user profile file. Name, preferences, context. The index that loads every session.",
    code: "memory/\n├── MEMORY.md       ← index\n└── user_profile.md  ← who you are",
  },
  {
    n: "04",
    title: "Talk to it",
    desc: "Ask it to do something real. Note what breaks. Fix the prompt. Repeat.",
    code: "> Schedule my week\n> Summarize this doc\n> Write a plan for X",
  },
];

export default function Slide14FirstAgent() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">Start Here</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px" }}
          >
            Minimal Viable Agent
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)" }}
          >
            Ship this today. Improve tomorrow.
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
                paddingRight: i % 2 === 0 ? "48px" : 0,
                paddingLeft: i % 2 === 1 ? "48px" : 0,
                borderTop: i >= 2 ? "1px solid var(--border)" : "none",
                borderLeft: i % 2 === 1 ? "1px solid var(--border)" : "none",
                display: "flex", gap: "20px", alignItems: "flex-start",
              }}
            >
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "52px", color: "var(--primary)", lineHeight: 1, flexShrink: 0, opacity: 0.7 }}>{s.n}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: "19px", color: "var(--primary-light)", marginBottom: "6px" }}>{s.title}</div>
                <div style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.55, marginBottom: "10px" }}>{s.desc}</div>
                <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "4px", padding: "10px 14px" }}>
                  <code style={{ fontFamily: "'JetBrains Mono'", fontSize: "12px", color: "var(--text-muted)", whiteSpace: "pre", display: "block" }}>{s.code}</code>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.9 }}
          style={{ borderLeft: "2px solid var(--success)", paddingLeft: "20px" }}
        >
          <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.65 }}>
            <strong style={{ color: "var(--success)" }}>Time to first working agent: ~45 minutes.</strong>&nbsp;&nbsp;
            Time to a great agent: weeks of iteration.
          </p>
        </motion.div>
      </div>

      <SlideNav current={14} total={15} label="START HERE" />
    </div>
  );
}
