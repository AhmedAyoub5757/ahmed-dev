import type { Metadata } from "next";
import { switzer, clashDisplay } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Name — Portfolio",
  description: "Selected work and case studies.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${switzer.variable} ${clashDisplay.variable}`}>
      <body>{children}</body>
    </html>
  );
}