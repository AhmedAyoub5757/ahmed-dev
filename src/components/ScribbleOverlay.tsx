"use client";

import { motion } from "motion/react";
import { useTransition } from "./TransitionProvider";
import { SCRIBBLE_PATH, TRANSITION_DURATION } from "@/lib/transition";

export function ScribbleOverlay() {
  const { phase } = useTransition();
  const active = phase !== "idle";
  const covering = phase === "covering";
  const revealing = phase === "revealing";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[999] overflow-hidden"
      aria-hidden
    >
      {/* Solid sweep — guarantees full, gap-free coverage */}
      <motion.div
        className="absolute inset-0 bg-primary"
        style={{ transformOrigin: covering ? "bottom" : "top" }}
        initial={{ scaleY: 0 }}
        animate={{
          scaleY: active && !revealing ? 1 : revealing ? 0 : 0,
        }}
        transition={{ duration: TRANSITION_DURATION, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Decorative scribble line drawn on top, for the hand-drawn feel */}
      {active && (
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1600 900"
          preserveAspectRatio="none"
        >
          <motion.path
            d={SCRIBBLE_PATH}
            fill="none"
            style={{ stroke: "var(--color-accent)" }}
            strokeWidth={10}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.9 }}
            animate={{
              pathLength: revealing ? 0 : 1,
              opacity: phase === "covered" ? 0 : 0.9,
            }}
            transition={{ duration: TRANSITION_DURATION, ease: "easeInOut" }}
          />
        </svg>
      )}
    </div>
  );
}