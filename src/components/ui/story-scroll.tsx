"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";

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
      <motion.section
        id={id}
        aria-label={ariaLabel}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cx("relative w-full overflow-hidden px-6 py-20", className)}
        style={style}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6">{children}</div>
      </motion.section>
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