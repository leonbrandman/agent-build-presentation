"use client";
import { motion } from "framer-motion";
import SlideNav from "../SlideNav";

const mistakes = [
  { x: "לדלג על ה-System Prompt", desc: "ללא זהות = התנהגות אקראית ולא צפויה. כל שיחה מתחילה מאפס." },
  { x: "20 MCPs ביום הראשון", desc: "לא תדע מה התקלקל או למה. הוסף אחד בכל פעם." },
  { x: "ללא אסטרטגיית זיכרון", desc: "ה-Agent לעולם לא משתפר. נשאר chatbot חסר מצב לנצח." },
  { x: "Multi-agent ביום הראשון", desc: "מורכבות מוקדמת מדי. שלח פשוט קודם. תאם מאוחר יותר." },
  { x: "לבדוק edge cases קודם", desc: "בדוק את ה-happy path. אחר כך לחץ עליו. קצוות מגיעים אחרי שהבסיס עובד." },
  { x: "Prompt אחד לכל דבר", desc: "Agent אחד, תחום אחד. הרחב בכוונה רק כשהליבה יציבה." },
];

export default function Slide13Mistakes() {
  return (
    <div className="slide" style={{ justifyContent: "space-between" }}>
      <span className="section-label">טעויות</span>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            style={{ fontSize: "64px", fontWeight: 900, lineHeight: 1.0, marginBottom: "10px", textAlign: "right" }}
          >
            מה הורג רוב פרויקטי Agent
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ fontSize: "20px", color: "var(--text-muted)", textAlign: "right" }}
          >
            כל הששה ניתנים למניעה. כל הששה נפוצים.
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
                paddingLeft: i % 2 === 0 ? "48px" : 0,
                paddingRight: i % 2 === 1 ? "48px" : 0,
                borderTop: i >= 2 ? "1px solid var(--border)" : "none",
                borderRight: i % 2 === 1 ? "1px solid var(--border)" : "none",
              }}
            >
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", flexDirection: "row-reverse" }}>
                <span style={{ color: "var(--danger)", fontWeight: 800, fontSize: "18px", flexShrink: 0, paddingTop: "1px" }}>✗</span>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "'Heebo'", fontWeight: 800, fontSize: "17px", color: "var(--danger)", marginBottom: "5px", opacity: 0.9 }}>{m.x}</div>
                  <div style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.55 }}>{m.desc}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.9 }}
          style={{ fontSize: "16px", color: "var(--text-muted)", opacity: 0.55, borderTop: "1px solid var(--border)", paddingTop: "20px", textAlign: "right" }}
        >
          הדפוס: <strong style={{ color: "var(--text)" }}>יותר מדי, מהר מדי, ללא בדיקות.</strong> כל טעות היא מלכודת מהירות שמחופשת לקיצור דרך.
        </motion.p>
      </div>

      <SlideNav current={13} total={15} label="טעויות" />
    </div>
  );
}
