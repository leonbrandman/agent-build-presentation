"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const runtimes = [
  { name: "Claude Code", lang: "None", best: "Personal agents, MCP-native, zero setup", complexity: "★☆☆", color: "#7c3aed", rec: true },
  { name: "LangGraph", lang: "Python", best: "Production workflows, full programmatic control", complexity: "★★★", color: "#3b82f6", rec: false },
  { name: "CrewAI", lang: "Python", best: "Multi-agent teams, role-based specialization", complexity: "★★☆", color: "#06b6d4", rec: false },
  { name: "AutoGen", lang: "Python", best: "Conversational multi-agent systems", complexity: "★★☆", color: "#3fb950", rec: false },
  { name: "OpenAI Agents SDK", lang: "Python", best: "GPT-native agents, Responses API", complexity: "★★☆", color: "#d29922", rec: false },
];

export default function Slide03Runtime() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">Decision 1 — Runtime</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px" }}
          >
            Choose Your Runtime
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)" }}
          >
            The runtime manages the ReAct loop so you don't write it from scratch.
          </motion.p>
        </div>

        <motion.table
          className="pres-table"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.28 }}
        >
          <thead>
            <tr>
              <th style={{ width: "20%" }}>Runtime</th>
              <th style={{ width: "12%" }}>Language</th>
              <th>Best For</th>
              <th style={{ width: "12%" }}>Complexity</th>
            </tr>
          </thead>
          <tbody>
            {runtimes.map((r, i) => (
              <motion.tr
                key={r.name}
                initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.32, delay: 0.35 + i * 0.08 }}
                style={{ background: r.rec ? "rgba(124,58,237,0.05)" : "transparent" }}
              >
                <td>
                  <span style={{ fontFamily: "'Space Grotesk'", fontWeight: 800, fontSize: "17px", color: r.color }}>{r.name}</span>
                  {r.rec && <span style={{ marginLeft: "10px", fontSize: "10px", fontFamily: "'Space Grotesk'", fontWeight: 700, letterSpacing: "0.1em", color: "var(--success)", opacity: 0.8 }}>★ REC</span>}
                </td>
                <td style={{ color: "var(--text-muted)", fontFamily: "'JetBrains Mono'", fontSize: "14px" }}>{r.lang}</td>
                <td style={{ color: "var(--text-muted)", fontSize: "16px" }}>{r.best}</td>
                <td style={{ color: r.rec ? "var(--success)" : "var(--text-muted)", fontFamily: "'JetBrains Mono'", fontSize: "15px" }}>{r.complexity}</td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>

        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          style={{ borderLeft: "3px solid var(--success)", paddingLeft: "24px" }}
        >
          <p style={{ fontSize: "19px", color: "var(--text-muted)", lineHeight: 1.65 }}>
            <strong style={{ color: "var(--success)" }}>Start with Claude Code.</strong>{" "}
            Zero setup. MCP native. Natural language. Graduate to LangGraph when you need programmatic control over the loop.
          </p>
        </motion.div>
      </div>

      <SlideNav current={3} total={15} label="RUNTIME" />
    </div>
  );
}
