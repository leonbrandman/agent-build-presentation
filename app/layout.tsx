import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "בנה את ה-Agent הראשון שלך",
  description: "מצגת טכנית מעשית על בניית AI Agents: runtime, model, כלים, זיכרון, ולולאת הפיתוח.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className="h-full">
      <body className="h-full overflow-hidden bg-[#07080f]">{children}</body>
    </html>
  );
}
