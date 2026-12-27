"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { TransitionLink } from "@/components/TransitionLink";

const LINKS = [
  {
    label: "Email",
    value: "ahmed42.dev@gmail.com",
    href: "mailto:ahmed42.dev@gmail.com",
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ahmed-ayoub-dev",
    href: "https://www.linkedin.com/in/ahmed-ayoub-dev",
    external: true,
  },
  {
    label: "Writing",
    value: "medium.com/@kkahmed5757",
    href: "https://medium.com/@kkahmed5757",
    external: true,
  },
] as const;

const HEADLINE_LINES = [
  { text: "Good software doesn’t", muted: false },
  { text: "announce itself.", muted: false },
  { text: "It just holds up under load.", muted: true },
] as const;

// Slower, weighted editorial ease
const EASE = [0.19, 1, 0.22, 1] as const;

function Hairline({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      className="h-px w-full origin-left bg-white/10"
    />
  );
}

function MaskedLine({
  text,
  muted,
  delay,
}: {
  text: string;
  muted: boolean;
  delay: number;
}) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        initial={{ y: "105%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.05, delay, ease: EASE }}
        className={`block ${muted ? "text-white/35" : "text-paper"}`}
      >
        {text}
      </motion.span>
    </span>
  );
}

function FooterLink({
  label,
  value,
  href,
  external,
  index,
  isDimmed,
  onHoverStart,
  onHoverEnd,
}: (typeof LINKS)[number] & {
  index: number;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  return (
    <div>
      <Hairline delay={0.35 + index * 0.12} />

      <motion.a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        onFocus={onHoverStart}
        onBlur={onHoverEnd}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, delay: 0.45 + index * 0.12, ease: EASE }}
        className={`group relative flex flex-col gap-1 py-6 transition-opacity duration-500 ease-out sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 md:py-7 ${
          isDimmed ? "opacity-35" : "opacity-100"
        }`}
      >
        <span className="text-body tabular-nums text-white/35 transition-colors duration-500 group-hover:text-white/70">
          {String(index + 1).padStart(2, "0")} &nbsp; {label}
        </span>

        <span className="heading relative w-fit text-heading font-medium text-paper transition-colors duration-500 group-hover:text-accent">
          {value}
          <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />
        </span>
      </motion.a>
    </div>
  );
}

export function Footer() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className="relative min-h-screen w-full"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <footer id="contact" className="sticky bottom-0 flex min-h-screen w-full flex-col justify-between bg-ink px-6 py-12 text-paper md:px-12 md:py-16 lg:px-16">
        {/* Top index bar */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95, ease: EASE }}
            className="flex items-center justify-between pb-6"
          >
            <TransitionLink href="/" className="group flex items-center gap-3">
              <span
                aria-hidden="true"
                className="heading flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-[0.75rem] font-medium text-accent transition-colors duration-500 group-hover:border-accent"
              >
                A
              </span>
              <span className="text-body text-white/70 transition-colors duration-500 group-hover:text-paper">
                Ahmed Ayoub
              </span>
            </TransitionLink>

            <span className="text-body text-white/35">Colophon / Contact</span>
          </motion.div>

          <Hairline delay={0.05} />
        </div>

        {/* Main closing statement */}
        <div className="my-auto py-20 md:py-24">
          <h2 className="heading max-w-5xl text-[clamp(2.25rem,5.5vw,5.25rem)] leading-[1.06] font-medium tracking-[-0.03em]">
            {HEADLINE_LINES.map((line, index) => (
              <MaskedLine
                key={line.text}
                text={line.text}
                muted={line.muted}
                delay={0.15 + index * 0.14}
              />
            ))}
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.0, delay: 0.65, ease: EASE }}
            className="mt-8 max-w-xl text-body leading-relaxed text-white/50"
          >
            Every project above shipped end to end—from architecture and
            interfaces to the quiet bugs nobody else sees. If you care about how
            things are built, write to me.
          </motion.p>
        </div>

        {/* Bottom: 3 links + copyright */}
        <div className="w-full">
          <div>
            {LINKS.map((link, index) => (
              <FooterLink
                key={link.label}
                {...link}
                index={index}
                isDimmed={hoveredIndex !== null && hoveredIndex !== index}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
              />
            ))}
            <Hairline delay={0.7} />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.85, ease: EASE }}
            className="flex flex-col justify-between gap-2 pt-6 text-body text-white/30 sm:flex-row sm:items-center"
          >
            <p>© {new Date().getFullYear()} Ahmed Ayoub. All rights reserved.</p>
            <p>Built from scratch.</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
