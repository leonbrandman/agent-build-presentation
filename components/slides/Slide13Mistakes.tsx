"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const mistakes = [
  { x: "Skipping the system prompt", desc: "No identity = random, unpredictable behavior. Every session starts from zero." },
  { x: "20 MCPs on day 1", desc: "You won't know what broke or why. Add one at a time." },
  { x: "No memory strategy", desc: "Agent never improves. Stays a stateless chatbot forever." },
  { x: "Multi-agent on day 1", desc: "Premature complexity. Ship simple first. Orchestrate later." },
  { x: "Testing edge cases first", desc: "Test the happy path. Then stress it. Edges come after basics work." },
  { x: "One prompt for everything", desc: "One agent, one domain. Expand deliberately when the core is solid." },
];

export default function Slide13Mistakes() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">Mistakes</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px" }}
          >
            What Kills Most Agent Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)" }}
          >
            All six are avoidable. All six are common.
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
          {mistakes.map((m, i) => (
            <motion.div
              key={m.x}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.3 + i * 0.09 }}
              style={{
                paddingTop: i >= 2 ? "20px" : 0,
                paddingBottom: i < mistakes.length - 2 ? "20px" : 0,
                paddingRight: i % 2 === 0 ? "48px" : 0,
                paddingLeft: i % 2 === 1 ? "48px" : 0,
                borderTop: i >= 2 ? "1px solid var(--border)" : "none",
                borderLeft: i % 2 === 1 ? "1px solid var(--border)" : "none",
              }}
            >
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <span style={{ color: "var(--danger)", fontWeight: 800, fontSize: "18px", flexShrink: 0, paddingTop: "1px" }}>✗</span>
                <div>
                  <div style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: "17px", color: "var(--danger)", marginBottom: "5px", opacity: 0.9 }}>{m.x}</div>
                  <div style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.55 }}>{m.desc}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.9 }}
          style={{ fontSize: "16px", color: "var(--text-muted)", opacity: 0.55, borderTop: "1px solid var(--border)", paddingTop: "20px" }}
        >
          The pattern: <strong style={{ color: "var(--text)" }}>too much, too fast, too untested.</strong> Every mistake is a speed trap dressed as a shortcut.
        </motion.p>
      </div>

      <SlideNav current={13} total={15} label="MISTAKES" />
    </div>
  );
}
