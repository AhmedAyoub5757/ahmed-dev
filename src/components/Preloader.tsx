"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

const SHUTTER_EASE = [0.76, 0, 0.24, 1] as const;

export function Preloader() {
  const [phase, setPhase] = useState<"counting" | "opening" | "done">("counting");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      setPhase("done");
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const duration = 1150;
    const start = performance.now();
    let rafId = 0;
    let openTimer: number | null = null;
    let doneTimer: number | null = null;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Crisp decelerating curve to 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        openTimer = window.setTimeout(() => {
          setPhase("opening");
          // Unlock scrolling smoothly right as the shutter parts
          document.body.style.overflow = prevOverflow;
        }, 180);

        doneTimer = window.setTimeout(() => {
          setPhase("done");
        }, 1080);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (openTimer !== null) window.clearTimeout(openTimer);
      if (doneTimer !== null) window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === "done") return null;

  const isOpening = phase === "opening";
  const ringCircumference = 2 * Math.PI * 52;
  const ringOffset = ringCircumference * (1 - progress / 100);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1100] overflow-hidden"
    >
      {/* Top shutter half */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isOpening ? "-102%" : "0%" }}
        transition={{ duration: 0.85, ease: SHUTTER_EASE }}
        className="absolute inset-x-0 top-0 h-1/2 bg-ink"
      >
        <div
          className="absolute inset-x-0 bottom-0 h-[2px] origin-center bg-accent"
          style={{
            transform: `scaleX(${isOpening ? 1 : progress / 100})`,
            transition: "transform 120ms linear",
          }}
        />
      </motion.div>

      {/* Bottom shutter half */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isOpening ? "102%" : "0%" }}
        transition={{ duration: 0.85, ease: SHUTTER_EASE }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
      >
        <div
          className="absolute inset-x-0 top-0 h-[2px] origin-center bg-primary"
          style={{
            transform: `scaleX(${isOpening ? 1 : progress / 100})`,
            transition: "transform 120ms linear",
          }}
        />
      </motion.div>

      {/* Center aperture dial + monogram + counter */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{
          opacity: isOpening ? 0 : 1,
          scale: isOpening ? 0.88 : 1,
        }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-7"
      >
        <div className="relative flex h-32 w-32 items-center justify-center">
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="rgba(247, 246, 242, 0.12)"
              strokeWidth="1.25"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#c8743a"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
            />
          </svg>

          <div className="relative h-12 w-12">
            <Image
              src="/logo.png"
              alt=""
              fill
              priority
              sizes="48px"
              className="object-contain mix-blend-screen grayscale contrast-[2] invert"
            />
          </div>
        </div>

        <span className="font-display text-[1.65rem] font-medium leading-none tabular-nums tracking-[0.06em] text-paper">
          {String(progress).padStart(3, "0")}
        </span>
      </motion.div>
    </div>
  );
}
