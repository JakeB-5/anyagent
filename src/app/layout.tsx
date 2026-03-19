import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AnyAgent - AI Agent Cost Control & Guardrails Gateway",
  description:
    "Track, control, and protect your AI agent spending with real-time cost attribution, budget management, and guardrails.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
