import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GYM-IA",
  description: "AI-assisted gym planning, tracking, and insights.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
