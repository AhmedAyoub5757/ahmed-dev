"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // As the user scrolls into the band, the central aperture smoothly opens up.
  const apertureWidth = useTransform(scrollYProgress, [0.08, 0.48], ["38%", "100%"]);
  const apertureHeight = useTransform(scrollYProgress, [0.08, 0.48], [110, 280]);
  const apertureRadius = useTransform(scrollYProgress, [0.08, 0.48], [999, 28]);
  const innerScale = useTransform(scrollYProgress, [0.08, 0.6], [1.22, 1]);
  const wordLeftX = useTransform(scrollYProgress, [0.1, 0.5], [14, 0]);
  const wordRightX = useTransform(scrollYProgress, [0.1, 0.5], [-14, 0]);

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("contact");
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative w-full overflow-hidden bg-paper py-24 text-ink md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12">
        {/* Top quiet hairline divider separating dark Essay Shelf from paper */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mb-14 h-px w-full origin-left bg-hairline md:mb-20"
        />

        {/* Quiet typographic lead-in */}
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 md:mb-14">
          <motion.span
            style={{ x: wordLeftX }}
            className="font-display text-[clamp(2.4rem,5.4vw,4.8rem)] font-medium leading-none tracking-[-0.04em] text-ink will-change-transform"
          >
            Have something
          </motion.span>
          <motion.span
            style={{ x: wordRightX }}
            className="font-display text-[clamp(2.4rem,5.4vw,4.8rem)] font-medium leading-none tracking-[-0.04em] text-muted/60 will-change-transform"
          >
            worth shipping?
          </motion.span>
        </div>

        {/* Scroll-expanding tactile window aperture */}
        <div className="flex justify-center">
          <motion.a
            href="#contact"
            onClick={scrollToContact}
            data-cursor="Write"
            style={{
              width: apertureWidth,
              height: apertureHeight,
              borderRadius: apertureRadius,
            }}
            className="group relative flex min-w-[260px] cursor-pointer items-center justify-center overflow-hidden bg-ink shadow-[0_32px_90px_-36px_rgba(10,14,26,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {/* Living layered gradient horizon inside the aperture */}
            <motion.div
              aria-hidden="true"
              style={{ scale: innerScale }}
              className="absolute inset-0 will-change-transform"
            >
              <div
                className="h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                style={{
                  background: [
                    "radial-gradient(ellipse 68% 92% at 24% 110%, rgba(200, 116, 58, 0.72), transparent 64%)",
                    "radial-gradient(ellipse 72% 85% at 78% 12%, rgba(26, 63, 158, 0.88), transparent 66%)",
                    "radial-gradient(ellipse 55% 65% at 52% 52%, rgba(16, 44, 119, 0.52), transparent 72%)",
                    "#080c17",
                  ].join(","),
                }}
              />
              {/* Whisper-thin drafting reticle */}
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(247,246,242,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(247,246,242,0.16) 1px, transparent 1px)",
                  backgroundSize: "56px 56px",
                  maskImage:
                    "radial-gradient(ellipse 62% 72% at 50% 50%, #000 10%, transparent 78%)",
                }}
              />
            </motion.div>

            {/* Centered crisp action pill */}
            <div className="relative z-10 flex items-center gap-3 rounded-full border border-paper/25 bg-ink/35 px-6 py-3 text-paper backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-paper group-hover:bg-paper group-hover:text-ink md:px-8 md:py-4">
              <span className="font-display text-[clamp(1.05rem,1.6vw,1.35rem)] font-medium tracking-[-0.02em]">
                Start a brief
              </span>
              <ArrowDownRight
                aria-hidden="true"
                className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 md:size-5"
                strokeWidth={1.8}
              />
            </div>
          </motion.a>
        </div>

        {/* Bottom quiet hairline */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
          className="mt-14 h-px w-full origin-right bg-hairline md:mt-20"
        />
      </div>
    </section>
  );
}
