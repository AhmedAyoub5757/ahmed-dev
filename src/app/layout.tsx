import type { Metadata } from "next";
import { switzer, clashDisplay } from "./fonts";
import { TransitionProvider } from "@/components/TransitionProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AosInit } from "@/components/AosInit";
import { CustomCursor } from "@/components/CustomCursor";
import { Preloader } from "@/components/Preloader";
import { ScribbleOverlay } from "@/components/ScribbleOverlay";
import { Nav } from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmed-dev-zeta-ten.vercel.app/"),
  title: "Ahmed Ayoub — Portfolio",
  description: "Full-stack platforms, considered interfaces, and motion built to hold up.",
  icons: { icon: "/favicon.png" },
  openGraph: {
    title: "Ahmed Ayoub — Portfolio",
    description: "Full-stack platforms, considered interfaces, and motion built to hold up.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Ayoub — Portfolio",
    description: "Full-stack platforms, considered interfaces, and motion built to hold up.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${switzer.variable} ${clashDisplay.variable}`}>
      <body>
        <TransitionProvider>
          <SmoothScroll />
          <AosInit />
          <CustomCursor />
          <Preloader />
          <ScribbleOverlay />
          <Nav />
          <main>{children}</main>
        </TransitionProvider>
      </body>
    </html>
  );
}
