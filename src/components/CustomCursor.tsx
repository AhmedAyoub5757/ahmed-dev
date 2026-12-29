"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [label, setLabel] = useState("");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const coreX = useSpring(rawX, { stiffness: 950, damping: 46, mass: 0.22 });
  const coreY = useSpring(rawY, { stiffness: 950, damping: 46, mass: 0.22 });
  const frameX = useSpring(rawX, { stiffness: 360, damping: 32, mass: 0.45 });
  const frameY = useSpring(rawY, { stiffness: 360, damping: 32, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const INTERACTIVE_SELECTOR =
      "a, button, [role='button'], [role='tab'], input, textarea, select, label";

    const updateTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setInteractive(false);
        setLabel("");
        return;
      }

      const labeled = target.closest("[data-cursor]");
      if (labeled) {
        const text = labeled.getAttribute("data-cursor") ?? "";
        if (text) {
          setInteractive(true);
          setLabel(text);
          return;
        }
      }

      setInteractive(Boolean(target.closest(INTERACTIVE_SELECTOR)));
      setLabel("");
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      updateTarget(e.target);
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const hasLabel = label.length > 0;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1000] overflow-hidden"
    >
      {/* Trailing architectural diamond / corner-bracket frame or micro-tag */}
      <motion.div
        style={{ x: frameX, y: frameY }}
        animate={{
          width: hasLabel ? "auto" : interactive ? 34 : 18,
          height: hasLabel ? 26 : interactive ? 34 : 18,
          rotate: hasLabel ? 0 : interactive ? 0 : 45,
          scale: pressed ? 0.84 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center ${
          hasLabel
            ? "rounded-[4px] border border-paper/20 bg-ink px-2.5 shadow-[0_6px_20px_rgba(10,14,26,0.28)]"
            : ""
        }`}
      >
        {hasLabel ? (
          <span className="whitespace-nowrap font-body text-[0.62rem] font-medium uppercase tracking-[0.14em] text-paper">
            {label} <span className="text-accent">↗</span>
          </span>
        ) : (
          <span className="relative block h-full w-full">
            {/* Crisp four corner brackets */}
            <span
              className={`absolute left-0 top-0 h-2 w-2 border-l-[1.5px] border-t-[1.5px] transition-colors duration-200 ${
                interactive ? "border-accent" : "border-accent/85"
              }`}
            />
            <span
              className={`absolute right-0 top-0 h-2 w-2 border-r-[1.5px] border-t-[1.5px] transition-colors duration-200 ${
                interactive ? "border-accent" : "border-accent/85"
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-2 w-2 border-b-[1.5px] border-l-[1.5px] transition-colors duration-200 ${
                interactive ? "border-accent" : "border-accent/85"
              }`}
            />
            <span
              className={`absolute bottom-0 right-0 h-2 w-2 border-b-[1.5px] border-r-[1.5px] transition-colors duration-200 ${
                interactive ? "border-accent" : "border-accent/85"
              }`}
            />
          </span>
        )}
      </motion.div>

      {/* Sharp center copper diamond point */}
      <motion.div
        style={{ x: coreX, y: coreY }}
        animate={{
          scale: hasLabel ? 0 : pressed ? 1.5 : 1,
          opacity: visible && !hasLabel ? 1 : 0,
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-accent shadow-[0_0_0_1px_rgba(247,246,242,0.75)]"
      />
    </div>
  );
}
