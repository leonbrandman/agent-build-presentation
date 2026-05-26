"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const codeLines = [
  { text: "# Leon OS Agency v2", color: "var(--primary-light)", tag: null },
  { text: "", color: "transparent", tag: null },
  { text: "## Step 0: Request Classification", color: "#fbbf24", tag: "מתודולוגיה" },
  { text: "FAST PATH    → ענה ישירות", color: "var(--text-muted)", tag: null },
  { text: "MCP PATH     → הפעל אינטגרציה קודם", color: "var(--text-muted)", tag: null },
  { text: "AGENTIC PATH → workflow מלא 5 שלבים", color: "var(--text-muted)", tag: null },
  { text: "", color: "transparent", tag: null },
  { text: "## Agentic Workflow", color: "#93c5fd", tag: "פרוטוקול משימה" },
  { text: "Step 1: ישיבה פנימית (סיעור מוחות)", color: "var(--text-muted)", tag: null },
  { text: "Step 2: הקצאת משימות", color: "var(--text-muted)", tag: null },
  { text: "Step 3: ביצוע על ידי מומחים", color: "var(--text-muted)", tag: null },
  { text: "Step 4: אימות QA", color: "var(--text-muted)", tag: null },
  { text: "", color: "transparent", tag: null },
  { text: "## Global Directives", color: "#86efac", tag: "כללים / סגנון" },
  { text: "Language: English logic. Hebrew UI labels.", color: "var(--text-muted)", tag: null },
  { text: "Privacy: Never display raw API keys.", color: "var(--text-muted)", tag: null },
];

export default function Slide08LiveExample() {
  return (
    <div className="slide" style={{ padding: 0, flexDirection: "row" }}>
      {/* Photo — right side in RTL */}
      <div style={{ width: "35%", position: "relative", flexShrink: 0, order: 1 }}>
        <Image
          src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&auto=format&fit=crop&q=80"
          alt="קוד על מסך"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(7,8,15,0) 0%, rgba(7,8,15,0.1) 50%, rgba(7,8,15,0.98) 100%)" }} />
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "44px 72px 70px 56px", order: 2 }}>
        <span className="section-label">System Prompt — דוגמה חיה</span>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            style={{ fontSize: "48px", fontWeight: 900, lineHeight: 1.05, textAlign: "right" }}
          >
            דוגמה אמיתית:<br />
            <span style={{ color: "var(--primary-light)" }}>Leon OS Agency</span>
          </motion.h2>

          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "4px", padding: "20px 24px" }}>
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.25 + i * 0.05 }}
                style={{ display: "flex", alignItems: "center", gap: "16px", minHeight: line.text === "" ? "10px" : "auto", flexDirection: "row-reverse" }}
              >
                <code style={{ fontFamily: "'JetBrains Mono'", fontSize: "13px", color: line.color, flex: 1, whiteSpace: "pre", direction: "ltr", textAlign: "left" }}>
                  {line.text}
                </code>
                {line.tag && (
                  <span style={{ fontFamily: "'Heebo'", fontSize: "9px", fontWeight: 700, letterSpacing: "0.14em", color: "var(--text-muted)", opacity: 0.4, whiteSpace: "nowrap" }}>
                    {line.tag} ←
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <SlideNav current={8} total={15} label="SYSTEM PROMPT" />
    </div>
  );
}
