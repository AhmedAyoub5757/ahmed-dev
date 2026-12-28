"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorMode = "default" | "interactive" | "label";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Tight inner dot + calm trailing outer ring
  const dotX = useSpring(rawX, { stiffness: 900, damping: 45, mass: 0.25 });
  const dotY = useSpring(rawY, { stiffness: 900, damping: 45, mass: 0.25 });
  const ringX = useSpring(rawX, { stiffness: 280, damping: 30, mass: 0.55 });
  const ringY = useSpring(rawY, { stiffness: 280, damping: 30, mass: 0.55 });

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
      "a, button, [role='button'], input, textarea, select, label";

    const updateTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setMode("default");
        setLabel("");
        return;
      }

      const labeled = target.closest("[data-cursor]");
      if (labeled) {
        const text = labeled.getAttribute("data-cursor") ?? "";
        if (text) {
          setMode("label");
          setLabel(text);
          return;
        }
      }

      if (target.closest(INTERACTIVE_SELECTOR)) {
        setMode("interactive");
        setLabel("");
        return;
      }

      setMode("default");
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

  const isLabel = mode === "label" && label.length > 0;
  const isInteractive = mode === "interactive";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1000] overflow-hidden"
    >
      {/* Trailing ring / contextual label */}
      <motion.div
        className="fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-300"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isLabel ? 78 : isInteractive ? 44 : 28,
          height: isLabel ? 32 : isInteractive ? 44 : 28,
          scale: pressed ? 0.86 : 1,
          opacity: visible ? 1 : 0,
          backgroundColor: isLabel
            ? "var(--color-accent)"
            : isInteractive
              ? "rgba(200, 116, 58, 0.14)"
              : "rgba(10, 14, 26, 0)",
          borderColor: isLabel
            ? "var(--color-accent)"
            : isInteractive
              ? "rgba(200, 116, 58, 0.72)"
              : "rgba(200, 116, 58, 0.45)",
        }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span
          className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-paper"
          animate={{ opacity: isLabel ? 1 : 0, scale: isLabel ? 1 : 0.8 }}
          transition={{ duration: 0.18 }}
        >
          {label}
        </motion.span>
      </motion.div>

      {/* Precision inner dot */}
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: isLabel ? 0 : pressed ? 0.65 : 1,
          opacity: visible && !isLabel ? 1 : 0,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      />
    </div>
  );
}
