import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Build an Agent — From Zero to Running",
  description: "A practical technical presentation on building AI agents: runtime, model, tools, memory, and the build loop.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full overflow-hidden bg-[#07080f]">{children}</body>
    </html>
  );
}
