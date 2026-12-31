"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(" ");
}

const StoryModeContext = createContext<{ pinned: boolean }>({ pinned: false });

export interface FlowSectionProps {
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  "aria-label"?: string;
}

export const FlowSection: React.FC<FlowSectionProps> = ({
  className,
  id,
  style = {},
  children,
  "aria-label": ariaLabel,
}) => {
  const { pinned } = useContext(StoryModeContext);

  if (!pinned) {
    return (
      <section
        id={id}
        aria-label={ariaLabel}
        className={cx(
          "relative flex min-h-[430px] w-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-ink/10 p-6 shadow-[0_24px_56px_-22px_rgba(10,14,26,0.32)]",
          className,
        )}
        style={style}
      >
        {children}
      </section>
    );
  }

  return (
    <section
      id={id}
      data-flow-section
      aria-label={ariaLabel}
      className={cx("relative min-h-screen w-full overflow-hidden", className)}
    >
      <div
        data-flow-inner
        className="flow-art-container relative flex min-h-screen w-full flex-col justify-between gap-6 px-[4vw] pb-[4vw] pt-[clamp(2rem,8vw,4vw)] will-change-transform"
        style={{ transformOrigin: "bottom left", ...style }}
      >
        {children}
      </div>
    </section>
  );
};

export interface FlowArtProps {
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

const childCount = (children: React.ReactNode) => React.Children.count(children);

const FlowArt: React.FC<FlowArtProps> = ({
  children,
  className,
  "aria-label": ariaLabel = "Story scroll",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [activeCard, setActiveCard] = useState(0);
  const [direction, setDirection] = useState(1);

  const items = React.Children.toArray(children);
  const total = items.length;

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sizeQuery = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setReducedMotion(motionQuery.matches);
      setPinned(sizeQuery.matches);
    };
    update();
    motionQuery.addEventListener("change", update);
    sizeQuery.addEventListener("change", update);
    return () => {
      motionQuery.removeEventListener("change", update);
      sizeQuery.removeEventListener("change", update);
    };
  }, []);

  useGSAP(
    () => {
      if (
        !containerRef.current ||
        reducedMotion ||
        !pinned ||
        !window.matchMedia("(min-width: 768px)").matches
      ) {
        return;
      }

      const sections = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>("[data-flow-section]"),
      );
      if (sections.length === 0) return;

      const triggers: ScrollTrigger[] = [];

      sections.forEach((section, i) => {
        gsap.set(section, { zIndex: i + 1 });

        const inner = section.querySelector<HTMLElement>(".flow-art-container");
        if (!inner) return;

        if (i > 0) {
          gsap.set(inner, { rotation: 22, transformOrigin: "bottom left" });
          const tween = gsap.to(inner, {
            rotation: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top 25%",
              scrub: true,
            },
          });
          if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
        }

        if (i < sections.length - 1) {
          triggers.push(
            ScrollTrigger.create({
              trigger: section,
              start: "bottom bottom",
              end: "bottom top",
              pin: true,
              pinSpacing: false,
            }),
          );
        }
      });

      ScrollTrigger.refresh();

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef, dependencies: [childCount(children), reducedMotion, pinned] },
  );

  const stepCard = (delta: number) => {
    setDirection(delta);
    setActiveCard((prev) => (prev + delta + total) % total);
  };

  if (!pinned) {
    return (
      <StoryModeContext.Provider value={{ pinned: false }}>
        <div
          id="services"
          role="region"
          aria-label={ariaLabel}
          className={cx("w-full overflow-x-clip bg-paper px-5 py-16", className)}
        >
          {/* Compact header & stack controls */}
          <div className="mb-5 flex items-center justify-between gap-4">
            <span className="font-body text-[0.75rem] font-medium uppercase tracking-[0.18em] text-muted tabular-nums">
              {String(activeCard + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepCard(-1)}
                aria-label="Previous service"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-surface text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <ArrowLeft className="size-4" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={() => stepCard(1)}
                aria-label="Next service"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-surface text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <ArrowRight className="size-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Interactive stacked deck */}
          <div className="relative pb-8">
            {/* Underlying deck layers peeking out */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-2 top-4 rounded-2xl bg-ink/12"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2 bottom-5 top-2 rounded-2xl bg-primary/20"
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCard}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55) stepCard(1);
                  else if (info.offset.x > 55) stepCard(-1);
                }}
                initial={{ opacity: 0, x: direction * 36, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -36, scale: 0.97 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 touch-pan-y"
              >
                {items[activeCard]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tap-to-jump pill dots */}
          <div className="mt-2 flex items-center justify-center gap-1.5">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Service ${idx + 1}`}
                onClick={() => {
                  setDirection(idx >= activeCard ? 1 : -1);
                  setActiveCard(idx);
                }}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === activeCard ? "w-6 bg-accent" : "w-1.5 bg-ink/20"
                }`}
              />
            ))}
          </div>
        </div>
      </StoryModeContext.Provider>
    );
  }

  return (
    <StoryModeContext.Provider value={{ pinned }}>
      <div
        ref={containerRef}
        role="region"
        aria-label={ariaLabel}
        className={cx("w-full overflow-x-hidden", className)}
      >
        {children}
      </div>
    </StoryModeContext.Provider>
  );
};

export default FlowArt;
