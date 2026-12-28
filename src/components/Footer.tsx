"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { ArrowUp, ArrowUpRight, Check, Copy, RefreshCw } from "lucide-react";

const EMAIL = "ahmed42.dev@gmail.com";
const EASE = [0.22, 1, 0.36, 1] as const;

const LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Archive", href: "/#project-archive" },
  { label: "Process", href: "/#process" },
  { label: "Writing", href: "/#blogs" },
  { label: "Contact", href: "/#contact" },
] as const;

const FLAP_PHRASES = [
  "AHMED  AYOUB",
  "BUILT TO RUN",
  "SHIP  CLEAN ",
  "SAY   HELLO ",
] as const;

const ALPHABET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function FlapTile({
  target,
  delay,
  triggerKey,
  accent,
}: {
  target: string;
  delay: number;
  triggerKey: number;
  accent?: boolean;
}) {
  const [display, setDisplay] = useState(" ");
  const [flipping, setFlipping] = useState(false);
  const timerRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  const runFlip = useCallback(
    (char: string, startDelay: number) => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (startRef.current !== null) window.clearTimeout(startRef.current);

      const safeTarget = char.toUpperCase();
      let step = 0;
      const totalSteps = 5 + Math.floor(Math.random() * 5);

      startRef.current = window.setTimeout(() => {
        setFlipping(true);
        timerRef.current = window.setInterval(() => {
          step += 1;
          if (step >= totalSteps) {
            if (timerRef.current !== null) window.clearInterval(timerRef.current);
            setDisplay(safeTarget);
            setFlipping(false);
            return;
          }
          const idx = Math.floor(Math.random() * ALPHABET.length);
          setDisplay(ALPHABET[idx]);
        }, 42);
      }, startDelay);
    },
    [],
  );

  useEffect(() => {
    runFlip(target, delay);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (startRef.current !== null) window.clearTimeout(startRef.current);
    };
  }, [target, delay, triggerKey, runFlip]);

  return (
    <button
      type="button"
      onClick={() => runFlip(target, 0)}
      aria-label={target === " " ? "blank tile" : target}
      className="group relative flex aspect-[3/4.2] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[6px] border border-paper/12 bg-[#111625] shadow-[0_10px_24px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(247,246,242,0.08)] transition-colors duration-200 hover:border-accent/60 md:rounded-[8px]"
    >
      {/* Top half sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.045] to-transparent"
      />

      {/* Character */}
      <span
        className={`relative z-10 select-none font-display text-[clamp(1.25rem,3.6vw,3.45rem)] font-medium leading-none tracking-tight transition-transform duration-150 ${
          flipping ? "scale-y-75 opacity-75" : "scale-y-100 opacity-100"
        } ${accent ? "text-accent" : "text-paper"}`}
      >
        {display === " " ? "\u00A0" : display}
      </span>

      {/* Mechanical split-flap center hinge hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-[2px] -translate-y-1/2 bg-[#060911]"
      />
      {/* Left/right micro pin notches */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 z-20 h-2 w-[3px] -translate-y-1/2 rounded-r-full bg-paper/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 z-20 h-2 w-[3px] -translate-y-1/2 rounded-l-full bg-paper/15"
      />

      {/* Subtle bottom copper rim */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] transition-opacity duration-300 ${
          accent
            ? "bg-accent/70 opacity-100"
            : "bg-accent opacity-0 group-hover:opacity-100"
        }`}
      />
    </button>
  );
}

function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Karachi",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date()),
        );
      } catch {
        setTime("");
      }
    };
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      PKT {time || "--:--"}
    </span>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const inView = useInView(footerRef, { once: true, amount: 0.2 });

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [triggerKey, setTriggerKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const activePhrase = FLAP_PHRASES[phraseIdx];
  const chars = Array.from(activePhrase.padEnd(12, " ").slice(0, 12));

  const cyclePhrase = () => {
    setPhraseIdx((prev) => (prev + 1) % FLAP_PHRASES.length);
    setTriggerKey((k) => k + 1);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    const lenis = (window as Window & { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full overflow-hidden bg-[#080b14] text-paper"
    >
      {/* Subtle architectural navy & copper light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 64% 48% at 50% 0%, rgba(16, 44, 119, 0.34), transparent 72%), radial-gradient(ellipse 40% 34% at 88% 100%, rgba(200, 116, 58, 0.14), transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-8 pt-20 md:px-10 md:pt-24 lg:px-12">
        {/* Top quiet rail */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col items-start justify-between gap-6 border-b border-paper/12 pb-8 lg:flex-row lg:items-center"
        >
          <div className="flex items-center gap-3">
            <div className="relative h-8 w-8 shrink-0">
              <Image
                src="/logo.png"
                alt="Ahmed Ayoub"
                fill
                sizes="32px"
                className="object-contain mix-blend-screen grayscale contrast-[2] invert"
              />
            </div>
            <span className="text-[0.95rem] font-medium text-paper/85">
              Ahmed Ayoub
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[0.9rem] text-paper/55"
          >
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors duration-200 hover:text-paper"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5 text-[0.9rem]">
            <a
              href="https://github.com/AhmedAyoub5757"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-paper/60 transition-colors duration-200 hover:text-accent"
            >
              <span>GitHub</span>
              <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
            </a>
            <a
              href="https://medium.com/@kkahmed5757"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-paper/60 transition-colors duration-200 hover:text-accent"
            >
              <span>Medium</span>
              <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
            </a>
          </div>
        </motion.div>

        {/* Centerpiece: Tactile Mechanical Split-Flap Board */}
        <div className="py-16 md:py-24">
          <div className="mb-5 flex items-center justify-between gap-4">
            <span className="font-body text-[0.7rem] uppercase tracking-[0.22em] text-paper/40">
              Board {String(phraseIdx + 1).padStart(2, "0")} / {String(FLAP_PHRASES.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={cyclePhrase}
              data-cursor="Flip"
              className="group inline-flex cursor-pointer items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-paper/60 transition-colors duration-200 hover:text-accent"
            >
              <RefreshCw
                aria-hidden="true"
                className="size-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-180"
                strokeWidth={1.8}
              />
              <span>Flip board</span>
            </button>
          </div>

          <div
            className="grid grid-cols-6 gap-1.5 sm:gap-2 md:grid-cols-12 md:gap-2.5"
            role="region"
            aria-label={`Split-flap display reading ${activePhrase.trim()}`}
          >
            {chars.map((ch, idx) => (
              <FlapTile
                key={`${idx}-${inView ? "on" : "off"}`}
                target={inView ? ch : " "}
                delay={inView ? idx * 58 : 0}
                triggerKey={triggerKey}
                accent={phraseIdx === 0 && idx >= 7}
              />
            ))}
          </div>

          {/* Minimal oversized email trigger right below the board */}
          <div className="mt-10 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleCopy}
              data-cursor="Copy"
              className="group inline-flex cursor-pointer items-center gap-3 text-left transition-colors duration-300"
            >
              <span className="font-display text-[clamp(1.25rem,2.6vw,2.1rem)] font-medium tracking-[-0.025em] text-paper/90 transition-colors duration-300 group-hover:text-accent">
                {copied ? "Email copied." : EMAIL}
              </span>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-paper/15 text-paper/60 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                {copied ? (
                  <Check className="size-4" strokeWidth={2.2} />
                ) : (
                  <Copy className="size-4" strokeWidth={1.7} />
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              data-cursor="Top"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-paper/18 px-5 py-2.5 text-[0.8rem] font-medium uppercase tracking-[0.14em] text-paper/75 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-ink"
            >
              <span>Top</span>
              <ArrowUp
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </button>
          </div>
        </div>

        {/* Bottom hairline colophon */}
        <div className="flex items-center justify-between gap-4 border-t border-paper/12 pt-5 text-[0.78rem] text-paper/40">
          <span>© {new Date().getFullYear()} Ahmed Ayoub</span>
          <LiveClock />
        </div>
      </div>
    </footer>
  );
}
