"use client";

import ExplodedStack from "@/components/ui/exploded-stack";
import { switzer } from "@/app/fonts";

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
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
      <div className="max-w-xl">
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
      </div>

      <div className="mt-16">
        <ExplodedStack
          label="How I ship a project"
          stages={STAGES}
          mainTag="Core build"
          mark="hexagon"
          trigger="open"
          autoCycle
          autoCycleInterval={2.4}
          backgroundColor="transparent"
          accentColor="var(--color-accent)"
          plateColor="var(--color-surface)"
          plateShadeColor="var(--color-muted)"
          cardColor="color-mix(in oklab, var(--color-surface) 90%, transparent)"
          textColor="var(--color-ink)"
          mutedColor="var(--color-muted)"
          font={{ fontFamily: switzer.style.fontFamily }}
        />
      </div>
    </section>
  );
}