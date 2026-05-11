"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const lines = [
  { text: "your-agent/", indent: 0, color: "var(--text)", comment: "" },
  { text: "├── CLAUDE.md", indent: 0, color: "var(--primary-light)", comment: "← The DNA. Loaded every conversation." },
  { text: "├── system/", indent: 0, color: "var(--text-muted)", comment: "" },
  { text: "│   └── agents/", indent: 1, color: "var(--text-muted)", comment: "← Specialist persona files" },
  { text: "├── tools/", indent: 0, color: "#3b82f6", comment: "← Custom tool definitions" },
  { text: "├── memory/", indent: 0, color: "#3fb950", comment: "" },
  { text: "│   ├── MEMORY.md", indent: 1, color: "#3fb950", comment: "← Index. Always loaded." },
  { text: "│   ├── user_*.md", indent: 1, color: "var(--text-muted)", comment: "← Who the user is" },
  { text: "│   ├── feedback_*.md", indent: 1, color: "var(--text-muted)", comment: "← What works / what doesn't" },
  { text: "│   └── project_*.md", indent: 1, color: "var(--text-muted)", comment: "← Current project state" },
  { text: "└── .mcp/", indent: 0, color: "#d29922", comment: "" },
  { text: "    └── config.json", indent: 1, color: "#d29922", comment: "← MCP server list" },
];

export default function Slide06Structure() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">Structure</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px" }}
          >
            The Scaffold
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)" }}
          >
            Every agent needs the same skeleton. Build this first, fill it in gradually.
          </motion.p>
        </div>

        {/* Code tree — lines stagger in sequentially */}
        <div style={{ borderLeft: "2px solid var(--border)", paddingLeft: "32px" }}>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, delay: 0.3 + i * 0.07 }}
              style={{ display: "flex", alignItems: "center", gap: "20px", paddingLeft: line.indent * 20, marginBottom: "6px" }}
            >
              <code style={{ fontFamily: "'JetBrains Mono'", fontSize: "17px", color: line.color, whiteSpace: "pre" }}>
                {line.text}
              </code>
              {line.comment && (
                <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "13px", color: "var(--text-muted)", opacity: 0.45, fontStyle: "italic" }}>
                  {line.comment}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <SlideNav current={6} total={15} label="STRUCTURE" />
    </div>
  );
}
