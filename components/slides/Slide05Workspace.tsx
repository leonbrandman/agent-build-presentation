"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const options = [
  { name: "Claude Code (terminal)", cmd: "claude", color: "#7c3aed", rec: true, desc: "Type `claude` in any terminal. MCP runs natively. CLAUDE.md loads automatically. No config." },
  { name: "Claude Code (desktop)", cmd: "GUI app", color: "#a78bfa", rec: false, desc: "Same power as terminal. Visual interface. Good for starting out." },
  { name: "Cursor", cmd: "cursor .", color: "#3b82f6", rec: false, desc: "IDE + agent combined. Best when your agent builds code. Full codebase context." },
  { name: "VS Code + extension", cmd: "code .", color: "#7a8694", rec: false, desc: "Familiar. Less integrated than Cursor. Works for simple agents." },
];

export default function Slide05Workspace() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">Decision 3 — Workspace</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "40px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px" }}
          >
            Where Do You Work?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)" }}
          >
            The environment where you talk to your agent, iterate, and debug.
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
          {/* Options list left */}
          <div style={{ paddingRight: "56px" }}>
            {options.map((o, i) => (
              <motion.div
                key={o.name}
                initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.28 + i * 0.1 }}
                style={{
                  paddingTop: i > 0 ? "20px" : 0,
                  paddingBottom: i < options.length - 1 ? "20px" : 0,
                  borderBottom: i < options.length - 1 ? "1px solid var(--border)" : "none",
                  borderLeft: `3px solid ${o.color}`,
                  paddingLeft: "20px",
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "6px" }}>
                  <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: "18px", color: o.color }}>{o.name}</span>
                  {o.rec && <span style={{ fontSize: "10px", fontFamily: "'Space Grotesk'", fontWeight: 700, letterSpacing: "0.14em", color: "var(--success)" }}>★ RECOMMENDED</span>}
                  <code style={{ fontFamily: "'JetBrains Mono'", fontSize: "13px", color: "var(--text-muted)", opacity: 0.6, marginLeft: "auto" }}>{o.cmd}</code>
                </div>
                <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: 1.55 }}>{o.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Recommendation right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.5 }}
            style={{ paddingLeft: "56px", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", justifyContent: "center" }}
          >
            <p style={{ fontSize: "28px", lineHeight: 1.65, color: "var(--text-muted)", fontStyle: "italic", borderLeft: "2px solid var(--primary)", paddingLeft: "28px", marginBottom: "24px" }}>
              "Open a terminal.<br />
              Type <strong style={{ color: "var(--primary-light)", fontStyle: "normal", fontFamily: "'JetBrains Mono'", fontSize: "26px" }}>claude</strong>.<br />
              That's your agent's home.<br />
              Everything else is plumbing."
            </p>
            <p style={{ fontSize: "16px", color: "var(--text-muted)", opacity: 0.65, lineHeight: 1.6 }}>
              Claude Code is the only environment where MCP, CLAUDE.md, and the agent all speak the same language natively — no glue code needed.
            </p>
          </motion.div>
        </div>
      </div>

      <SlideNav current={5} total={15} label="WORKSPACE" />
    </div>
  );
}
