"use client";

import { useRef } from "react";
import ExplodedStack from "@/components/ui/exploded-stack";
import { switzer } from "@/app/fonts";
import { motion, useInView, useReducedMotion } from "motion/react";

const STAGES = [
  {
    title: "Discovery & Planning",
    outputs: "Scope · Requirements · Timeline",
    icon: "users" as const,
    firstApp: "slack" as const,
    secondApp: "google-sheets" as const,
    thirdApp: "gemini" as const,
  },
  {
    title: "Design & Architecture",
    outputs: "Structure · Data model · UI direction",
    icon: "layers" as const,
    firstApp: "openai" as const,
  },
  {
    title: "Build & Development",
    outputs: "Components · APIs · Database",
    icon: "code" as const,
    firstApp: "github" as const,
    secondApp: "claude" as const,
  },
  {
    title: "Testing & Refinement",
    outputs: "QA · Performance · Client feedback",
    icon: "shield" as const,
    firstApp: "slack" as const,
  },
  {
    title: "Launch & Handoff",
    outputs: "Deployment · Docs · Support",
    icon: "cloud" as const,
    firstApp: "google-sheets" as const,
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function HowIShip() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  // Starts stacked together; once scrolled into view each layer springs apart sequentially.
  const isInView = useInView(sectionRef, { once: true, amount: 0.28 });

  return (
    <section
      ref={sectionRef}
      id="process"
      className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10 md:py-32 lg:px-12"
    >
      <div className="grid grid-cols-12 items-center gap-x-6 gap-y-12 lg:gap-x-8">
        <div className="col-span-12 lg:col-span-4">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <p className="text-body text-muted">(Process)</p>
            <h2
              className="mt-2 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-ink"
              style={{ textWrap: "balance" }}
            >
              How I ship a project.
            </h2>
            <p className="mt-4 max-w-sm text-body text-muted">
              Five stages, ground up — every plate lifts apart in sequence from
              discovery through launch.
            </p>
          </motion.div>

          {/* Animated per-layer index matching the 5 exploded plates */}
          <ol className="mt-8 m-0 list-none border-t border-hairline p-0">
            {STAGES.map((stage, i) => (
              <motion.li
                key={stage.title}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                animate={
                  isInView || prefersReducedMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -14 }
                }
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : 0.18 + i * 0.11,
                  ease: EASE,
                }}
                className="group flex items-baseline justify-between gap-4 border-b border-hairline py-3"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-body text-[0.72rem] tabular-nums text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-body font-medium text-ink">
                    {stage.title}
                  </span>
                </span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={
                    isInView || prefersReducedMotion
                      ? { scaleX: 1 }
                      : { scaleX: 0 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : 0.34 + i * 0.11,
                    ease: EASE,
                  }}
                  className="hidden h-px w-8 origin-left bg-accent/60 sm:block"
                />
              </motion.li>
            ))}
          </ol>
        </div>

        <motion.div
          className="col-span-12 lg:col-span-8"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 40, scale: 0.96 }}
          animate={
            isInView || prefersReducedMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 40, scale: 0.96 }
          }
          transition={{ duration: 0.95, ease: EASE }}
        >
          <ExplodedStack
            label="How I ship a project"
            stages={STAGES}
            mainTag="Core build"
            mark="hexagon"
            trigger={isInView || prefersReducedMotion ? "open" : "hover"}
            autoCycle
            autoCycleInterval={2.2}
            stagger={0.14}
            stiffness={82}
            damping={21}
            backgroundColor="transparent"
            accentColor="var(--color-accent)"
            plateColor="var(--color-surface)"
            plateShadeColor="var(--color-muted)"
            cardColor="color-mix(in oklab, var(--color-surface) 92%, transparent)"
            textColor="var(--color-ink)"
            mutedColor="var(--color-muted)"
            font={{ fontFamily: switzer.style.fontFamily }}
          />
        </motion.div>
      </div>
    </section>
  );
}
