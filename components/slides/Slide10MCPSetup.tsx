"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const configLines = [
  { text: "// Windows: %APPDATA%\\Claude\\claude_desktop_config.json", color: "var(--text-muted)", dim: true },
  { text: "// Mac:     ~/Library/Application Support/Claude/", color: "var(--text-muted)", dim: true },
  { text: "", color: "transparent", dim: false },
  { text: "{", color: "var(--text)", dim: false },
  { text: '  "mcpServers": {', color: "var(--text)", dim: false },
  { text: '    "filesystem": {', color: "#a78bfa", dim: false },
  { text: '      "command": "npx",', color: "var(--text-muted)", dim: false },
  { text: '      "args": [', color: "var(--text-muted)", dim: false },
  { text: '        "-y",', color: "var(--text-muted)", dim: false },
  { text: '        "@modelcontextprotocol/server-filesystem",', color: "#86efac", dim: false },
  { text: '        "C:/Users/LEON/workspace"', color: "#93c5fd", dim: false },
  { text: "      ]", color: "var(--text-muted)", dim: false },
  { text: "    }", color: "#a78bfa", dim: false },
  { text: "  }", color: "var(--text)", dim: false },
  { text: "}", color: "var(--text)", dim: false },
];

const steps = [
  { n: "01", text: "Find your config file — path depends on your OS (see left)" },
  { n: "02", text: "Add the mcpServers block with your server definition" },
  { n: "03", text: "Restart Claude Desktop (quit completely, not just close)" },
  { n: "04", text: 'Verify: ask Claude "what files do you see in my workspace?"' },
];

export default function Slide10MCPSetup() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">MCP Setup</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "64px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px" }}
          >
            Connecting an MCP Server
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)" }}
          >
            One JSON file. Four steps. Works for every MCP server.
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0" }}>
          {/* Left — config JSON */}
          <div style={{ paddingRight: "48px" }}>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.28 }}
              style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "4px", padding: "18px 22px" }}
            >
              {configLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ duration: 0.18, delay: 0.32 + i * 0.05 }}
                  style={{ minHeight: line.text === "" ? "8px" : "auto" }}
                >
                  <code style={{ fontFamily: "'JetBrains Mono'", fontSize: "13px", color: line.color, opacity: line.dim ? 0.4 : 1, whiteSpace: "pre" }}>
                    {line.text}
                  </code>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right — 4 steps */}
          <div style={{ paddingLeft: "48px", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", justifyContent: "center", gap: "0" }}>
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.32, delay: 0.75 + i * 0.12 }}
                style={{
                  display: "flex", gap: "20px", alignItems: "flex-start",
                  paddingTop: i > 0 ? "20px" : 0,
                  paddingBottom: i < steps.length - 1 ? "20px" : 0,
                  borderBottom: i < steps.length - 1 ? "1px solid var(--border)" : "none",
                }}
              >
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "36px", color: "var(--primary)", lineHeight: 1, opacity: 0.6, flexShrink: 0 }}>{s.n}</span>
                <p style={{ fontSize: "18px", color: "var(--text-muted)", lineHeight: 1.5, paddingTop: "4px" }}>{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <SlideNav current={10} total={15} label="MCP SETUP" />
    </div>
  );
}
