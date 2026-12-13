import type { Metadata } from "next";
import { switzer, clashDisplay } from "./fonts";
import { TransitionProvider } from "@/components/TransitionProvider";
import { ScribbleOverlay } from "@/components/ScribbleOverlay";
import { Nav } from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmed Ayoub — Portfolio",
  description: "Selected work and case studies.",
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${switzer.variable} ${clashDisplay.variable}`}>
      <body>
        <TransitionProvider>
          <ScribbleOverlay />
          <Nav />
          <main className="pt-16">{children}</main>
        </TransitionProvider>
      </body>
    </html>
  );
}