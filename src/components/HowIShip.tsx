"use client";

import ExplodedStack from "@/components/ui/exploded-stack";
import { switzer } from "@/app/fonts";
import { motion, useReducedMotion } from "motion/react";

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

export function HowIShip() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 xl:gap-12">
        <motion.div
          className="max-w-xl md:col-span-4"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-body text-muted">Process</p>
          <h2
            className="heading mt-2 text-heading font-medium text-ink"
            style={{ textWrap: "balance" }}
          >
            How I ship a project.
          </h2>
          <p className="mt-3 text-body text-muted">
            Five stages, ground up — the same process behind every one of the
            eighteen projects live right now.
          </p>
        </motion.div>

        <motion.div
          className="mt-6 md:col-span-8 md:mt-0"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <ExplodedStack
            label="How I ship a project"
            stages={STAGES}
            mainTag="Core build"
            mark="hexagon"
            trigger="open"
            autoCycle
            autoCycleInterval={2.4}
            stagger={0.15}
            backgroundColor="transparent"
            accentColor="var(--color-accent)"
            plateColor="var(--color-surface)"
            plateShadeColor="var(--color-muted)"
            cardColor="color-mix(in oklab, var(--color-surface) 90%, transparent)"
            textColor="var(--color-ink)"
            mutedColor="var(--color-muted)"
            font={{ fontFamily: switzer.style.fontFamily }}
          />
        </motion.div>
      </div>
    </section>
  );
}