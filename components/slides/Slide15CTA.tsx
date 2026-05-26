"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const paths = [
  { when: "השבוע", action: "CLAUDE.md + filesystem MCP + MEMORY.md" },
  { when: "החודש הבא", action: "עוד 3 MCPs. זיכרון אפיזודי. בדיקות edge cases." },
  { when: "3 חודשים", action: "Multi-agent. Vector search. Decay tags." },
];

export default function Slide15CTA() {
  return (
    <div className="slide" style={{ padding: 0, position: "relative", overflow: "hidden" }}>
      {/* Full-bleed photo */}
      <motion.div
        initial={{ scale: 1.08 }} animate={{ scale: 1.0 }}
        transition={{ duration: 8, ease: "easeOut" }}
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      >
        <Image
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&auto=format&fit=crop&q=80"
          alt="בונים יחד"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
      </motion.div>

      {/* Gradient overlay */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(225deg, rgba(7,8,15,0.96) 0%, rgba(7,8,15,0.80) 50%, rgba(7,8,15,0.60) 100%)" }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", padding: "44px 72px 70px", direction: "rtl" }}>
        <span className="section-label">סיכום</span>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "44px" }}>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{ fontFamily: "'Secular One', sans-serif", fontSize: "88px", fontWeight: 400, lineHeight: 1.0, letterSpacing: "0.01em", marginBottom: "8px", textAlign: "right" }}
            >
              אל תחכה ל-Agent<br />המושלם.
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.4 }}
              style={{ fontFamily: "'Secular One', sans-serif", fontSize: "64px", fontWeight: 400, letterSpacing: "0.01em", color: "var(--primary-light)", lineHeight: 1, textAlign: "right" }}
            >
              שלח את הלא-מושלם.
            </motion.div>
          </div>

          <div style={{ display: "flex", borderRight: "2px solid var(--border)", paddingRight: "28px", flexDirection: "column" }}>
            {paths.map((p, i) => (
              <motion.div
                key={p.when}
                initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.65 + i * 0.12 }}
                style={{
                  display: "flex", gap: "20px", alignItems: "baseline", flexDirection: "row-reverse",
                  paddingTop: i > 0 ? "14px" : 0,
                  paddingBottom: i < paths.length - 1 ? "14px" : 0,
                  borderBottom: i < paths.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                }}
              >
                <span style={{ fontFamily: "'Heebo'", fontWeight: 800, fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--primary)", minWidth: "110px", flexShrink: 0, textAlign: "right" }}>{p.when}</span>
                <span style={{ fontSize: "18px", color: "var(--text-muted)", lineHeight: 1.5, textAlign: "right" }}>{p.action}</span>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.05 }}
            style={{ fontSize: "16px", color: "var(--text-muted)", opacity: 0.5, fontStyle: "italic", maxWidth: "620px", textAlign: "right" }}
          >
            &ldquo;כל Agent מעולה התחיל כ-Agent נורא עם System Prompt טוב.&rdquo;
          </motion.p>
        </div>

        <SlideNav current={15} total={15} label="סיכום" />
      </div>
    </div>
  );
}
