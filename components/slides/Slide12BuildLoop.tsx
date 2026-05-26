"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import SlideNav from "../SlideNav";

const LOOP = [
  { t: "WRITE", tc: "#7c3aed", glow: "rgba(124,58,237,0.6)", desc: "כתוב את ה-System Prompt" },
  { t: "TEST", tc: "#3b82f6", glow: "rgba(59,130,246,0.6)", desc: "שוחח איתו עם משימה אמיתית" },
  { t: "OBSERVE", tc: "#06b6d4", glow: "rgba(6,182,212,0.6)", desc: "שים לב למה נשבר או מפתיע" },
  { t: "FIX", tc: "#3fb950", glow: "rgba(63,185,80,0.6)", desc: "ערוך את ה-Prompt או הוסף כלי" },
  { t: "REPEAT", tc: "#7c3aed", glow: "rgba(124,58,237,0.6)", desc: "עוד פעם. v2 תמיד טוב יותר." },
];

const rules = [
  { title: "בדוק ביום הראשון", desc: "אל תכתוב 5 prompts לפני שמדברים עם ה-Agent. בדוק אחרי כל שינוי." },
  { title: "כלי אחד בכל פעם", desc: "הוסף MCP servers אחד-אחד. דע מה כל אחד עושה לפני שמוסיפים את הבא." },
  { title: "סמוך על הלולאה", desc: "v1 יהיה שגוי. זה צפוי. הלולאה היא התהליך." },
];

export default function Slide12BuildLoop() {
  const [cycleIdx, setCycleIdx] = useState(-1);

  useEffect(() => {
    const start = setTimeout(() => setCycleIdx(0), 1400);
    return () => clearTimeout(start);
  }, []);

  useEffect(() => {
    if (cycleIdx < 0) return;
    const t = setTimeout(() => setCycleIdx((p) => (p + 1) % LOOP.length), 900);
    return () => clearTimeout(t);
  }, [cycleIdx]);

  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">תהליך</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "40px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px", textAlign: "right" }}
          >
            איך בונים את זה בפועל
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)", textAlign: "right" }}
          >
            אין v1 מושלם. יש רק איטרציה.
          </motion.p>
        </div>

        {/* Live cycling loop */}
        <motion.div
          initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          style={{ borderRight: "2px solid var(--primary)", paddingRight: "28px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap", marginBottom: "20px", justifyContent: "flex-end" }}>
            {LOOP.map((item, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: "12px", flexDirection: "row-reverse" }}>
                <motion.span
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{
                    opacity: cycleIdx < 0 ? 1 : cycleIdx === i ? 1 : 0.2,
                    scale: cycleIdx === i ? 1.08 : 1,
                    textShadow: cycleIdx === i ? `0 0 20px ${item.glow}` : "0 0 0px transparent",
                  }}
                  transition={{
                    opacity: { duration: 0.25 },
                    scale: { duration: 0.25, type: "spring", stiffness: 300, damping: 18 },
                    ...(cycleIdx < 0 ? { delay: 0.4 + i * 0.1, duration: 0.3 } : {}),
                  }}
                  style={{ fontFamily: "'Heebo'", fontWeight: 800, fontSize: "22px", color: item.tc, display: "inline-block" }}
                >
                  {item.t}
                </motion.span>
                {i < LOOP.length - 1 && (
                  <motion.span
                    animate={{ opacity: cycleIdx < 0 ? 1 : cycleIdx === i ? 0.9 : 0.2 }}
                    transition={{ duration: 0.25 }}
                    style={{ color: "var(--border)", fontSize: "20px" }}
                  >←</motion.span>
                )}
              </span>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.0 }}
            style={{ fontSize: "17px", color: "var(--text-muted)", opacity: 0.6, textAlign: "right" }}
          >
            הלולאה רצה כמה פעמים שצריך. אין קו סיום — רק Agent טוב יותר.
          </motion.p>
        </motion.div>

        {/* 3 rules */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: "1px solid var(--border)", paddingTop: "28px", gap: "0" }}>
          {rules.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.85 + i * 0.1 }}
              style={{
                paddingLeft: "32px",
                paddingRight: i > 0 ? "32px" : 0,
                borderRight: i > 0 ? "1px solid var(--border)" : "none",
                textAlign: "right",
              }}
            >
              <div style={{ fontFamily: "'Heebo'", fontWeight: 800, fontSize: "18px", marginBottom: "8px", color: "var(--primary-light)" }}>{r.title}</div>
              <div style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: 1.55 }}>{r.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <SlideNav current={12} total={15} label="תהליך" />
    </div>
  );
}
