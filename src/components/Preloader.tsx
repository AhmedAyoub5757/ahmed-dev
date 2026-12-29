"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

const LIFT_EASE = [0.76, 0, 0.24, 1] as const;

export function Preloader() {
  const [phase, setPhase] = useState<"counting" | "lifting" | "done">("counting");
  const [progress, setProgress] = useState(0);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      setPhase("done");
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const duration = 1100;
    const start = performance.now();
    let rafId = 0;
    let liftTimer: number | null = null;
    let doneTimer: number | null = null;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth exponential ease-out counter
      const eased = 1 - Math.pow(1 - t, 3.2);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        liftTimer = window.setTimeout(() => {
          setPhase("lifting");
          document.body.style.overflow = prevOverflow;
        }, 160);
        doneTimer = window.setTimeout(() => {
          setPhase("done");
        }, 980);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (liftTimer !== null) window.clearTimeout(liftTimer);
      if (doneTimer !== null) window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === "done") return null;

  const isLifting = phase === "lifting";

  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={{
        clipPath: isLifting
          ? "inset(0% 0% 100% 0%)"
          : "inset(0% 0% 0% 0%)",
      }}
      transition={{ duration: 0.78, ease: LIFT_EASE }}
      className="pointer-events-none fixed inset-0 z-[1100] flex flex-col justify-between bg-paper px-[clamp(1.5rem,4vw,4.5rem)] py-10 text-ink"
    >
      {/* Top quiet row with native navy logo */}
      <div className="flex items-center justify-between">
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted">
          Ahmed Ayoub
        </span>
        <Image
          src="/logo.png"
          alt=""
          width={34}
          height={34}
          priority
          className="h-8 w-8 object-contain mix-blend-multiply"
        />
      </div>

      {/* Center sweeping cobalt progress bar */}
      <div className="w-full">
        <div className="relative h-[2px] w-full overflow-hidden bg-ink/10">
          <div
            className="h-full origin-left bg-primary"
            style={{
              transform: `scaleX(${progress / 100})`,
              transition: "transform 80ms linear",
            }}
          />
        </div>
      </div>

      {/* Bottom monumental tabular counter */}
      <div className="flex items-end justify-between gap-4">
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted">
          Portfolio · {year}
        </span>
        <span className="font-display text-[clamp(4.2rem,14vw,11.5rem)] font-medium leading-[0.8] tabular-nums tracking-[-0.06em] text-ink">
          {String(progress).padStart(2, "0")}
          <span className="text-accent">%</span>
        </span>
      </div>
    </motion.div>
  );
}
