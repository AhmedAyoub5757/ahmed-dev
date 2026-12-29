"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type StageId = "sketch" | "blueprint" | "build" | "polish" | "launch";

const STAGES: {
  id: StageId;
  num: string;
  title: string;
  note: string;
  body: string;
}[] = [
  {
    id: "sketch",
    num: "01",
    title: "Cut the brief down",
    note: "first things first",
    body: "We strip away the noise, agree on what success looks like, and sketch the flow on paper before writing a line of code.",
  },
  {
    id: "blueprint",
    num: "02",
    title: "Wire the blueprint",
    note: "zero guesswork",
    body: "Data schema, routes, API shape, and visual direction lock together early so design and engineering move as one piece.",
  },
  {
    id: "build",
    num: "03",
    title: "Build in live slices",
    note: "real previews",
    body: "React and Next.js up front, Laravel or Node underneath. You see working screens evolving every week instead of a black box.",
  },
  {
    id: "polish",
    num: "04",
    title: "Tune the feel",
    note: "feels alive",
    body: "Easing curves, scroll timing, mobile edge cases, and speed checks — the last ten percent that makes software feel effortless.",
  },
  {
    id: "launch",
    num: "05",
    title: "Ship it clean",
    note: "holds up under load",
    body: "Smooth deployment, tidy repository, and clear handoff notes so your product stays easy to grow long after launch day.",
  },
];

/* Hand-drawn paper-cut / ink illustrations in ink, cobalt navy, paper & copper */
function StageIllustration({ id, active }: { id: StageId; active: boolean }) {
  const accent = active ? "#c8743a" : "#102c77";

  if (id === "sketch") {
    return (
      <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[260px]" aria-hidden="true">
        {/* Soft offset paper shadow */}
        <path d="M36 42 L182 32 L192 152 L46 162 Z" fill="#e6e3da" />
        {/* Open notebook card */}
        <path d="M28 36 L174 26 L184 146 L38 156 Z" fill="#ffffff" stroke="#0a0e1a" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M101 31 L111 151" stroke="#0a0e1a" strokeWidth="1.8" strokeDasharray="4 4" opacity=".45" />
        {/* Handwritten lines */}
        <path d="M48 64 L88 61 M50 82 L84 79 M52 100 L90 97" stroke="#0a0e1a" strokeWidth="2.2" strokeLinecap="round" opacity=".5" />
        {/* Wireframe circle & star doodle */}
        <circle cx="138" cy="76" r="18" fill={accent} fillOpacity=".15" stroke={accent} strokeWidth="2.2" />
        <path d="M124 116 L160 113 M126 130 L152 128" stroke="#0a0e1a" strokeWidth="2.2" strokeLinecap="round" opacity=".7" />
        {/* Floating pencil */}
        <g transform="rotate(-28 176 96)">
          <rect x="162" y="34" width="14" height="96" rx="2" fill="#c8743a" stroke="#0a0e1a" strokeWidth="2.2" />
          <path d="M162 130 L169 148 L176 130 Z" fill="#f7f6f2" stroke="#0a0e1a" strokeWidth="2" />
          <path d="M167 142 L169 148 L171 142 Z" fill="#0a0e1a" />
          <rect x="162" y="28" width="14" height="10" rx="2" fill="#0a0e1a" />
        </g>
        {/* Little spark */}
        <path d="M18 68 L22 56 L26 68 L38 72 L26 76 L22 88 L18 76 L6 72 Z" fill={accent} />
      </svg>
    );
  }

  if (id === "blueprint") {
    return (
      <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[260px]" aria-hidden="true">
        {/* Back navy blueprint sheet */}
        <path d="M44 26 L196 36 L186 158 L34 148 Z" fill="#102c77" stroke="#0a0e1a" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Subtle blueprint grid */}
        <g stroke="#f7f6f2" strokeWidth="1" opacity=".2">
          <path d="M68 30 L58 148 M104 32 L94 150 M140 34 L130 152 M174 36 L164 154" />
          <path d="M42 62 L192 72 M40 96 L190 106 M38 130 L188 140" />
        </g>
        {/* Connected schema boxes */}
        <rect x="58" y="48" width="44" height="28" rx="4" fill="#f7f6f2" stroke="#0a0e1a" strokeWidth="2" />
        <rect x="128" y="64" width="46" height="30" rx="4" fill="#c8743a" stroke="#0a0e1a" strokeWidth="2" />
        <rect x="76" y="106" width="58" height="30" rx="4" fill="#f7f6f2" stroke="#0a0e1a" strokeWidth="2" />
        <path d="M102 62 L128 76 M102 76 L102 106 M151 94 L134 118" fill="none" stroke="#f7f6f2" strokeWidth="2.2" strokeLinecap="round" />
        {/* Copper push-pin */}
        <circle cx="118" cy="24" r="9" fill={accent} stroke="#0a0e1a" strokeWidth="2.2" />
        <circle cx="115" cy="21" r="2.5" fill="#f7f6f2" />
      </svg>
    );
  }

  if (id === "build") {
    return (
      <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[260px]" aria-hidden="true">
        {/* Paper shadow */}
        <rect x="34" y="40" width="174" height="120" rx="8" fill="#e6e3da" />
        {/* Chunky ink editor window */}
        <rect x="26" y="30" width="174" height="120" rx="8" fill="#0a0e1a" stroke="#0a0e1a" strokeWidth="2.4" />
        <path d="M26 56 L200 56" stroke="#f7f6f2" strokeWidth="1.5" opacity=".2" />
        <circle cx="42" cy="43" r="4" fill="#c8743a" />
        <circle cx="56" cy="43" r="4" fill="#f7f6f2" opacity=".6" />
        <circle cx="70" cy="43" r="4" fill="#102c77" />
        {/* Code lines */}
        <path d="M44 76 L88 76" stroke="#c8743a" strokeWidth="4" strokeLinecap="round" />
        <path d="M98 76 L142 76" stroke="#f7f6f2" strokeWidth="4" strokeLinecap="round" opacity=".75" />
        <path d="M58 96 L124 96" stroke="#6f92e8" strokeWidth="4" strokeLinecap="round" />
        <path d="M58 116 L154 116" stroke="#f7f6f2" strokeWidth="4" strokeLinecap="round" opacity=".45" />
        <path d="M44 134 L72 134" stroke="#c8743a" strokeWidth="4" strokeLinecap="round" />
        {/* Floating curly brace badge */}
        <g transform="rotate(8 198 54)">
          <circle cx="198" cy="54" r="24" fill={accent} stroke="#0a0e1a" strokeWidth="2.2" />
          <text x="198" y="61" textAnchor="middle" fill="#f7f6f2" fontSize="22" fontWeight="600" fontFamily="monospace">
            {"</>"}
          </text>
        </g>
      </svg>
    );
  }

  if (id === "polish") {
    return (
      <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[260px]" aria-hidden="true">
        {/* Soft curve card */}
        <path d="M24 38 L192 28 L198 150 L30 160 Z" fill="#ffffff" stroke="#0a0e1a" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Faint axes */}
        <path d="M52 130 L172 122 M52 130 L48 52" stroke="#0a0e1a" strokeWidth="1.6" opacity=".25" strokeLinecap="round" />
        {/* Crisp bezier spring curve */}
        <path d="M52 128 C78 128 84 48 168 48" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        {/* Control handles */}
        <path d="M52 128 L96 125 M168 48 L120 50" stroke="#102c77" strokeWidth="1.8" strokeDasharray="4 4" />
        <circle cx="96" cy="125" r="5" fill="#f7f6f2" stroke="#102c77" strokeWidth="2.2" />
        <circle cx="120" cy="50" r="5" fill="#f7f6f2" stroke="#102c77" strokeWidth="2.2" />
        {/* Floating magnifier stamp */}
        <g transform="translate(154 114) rotate(-14)">
          <circle cx="0" cy="0" r="22" fill="#f7f6f2" fillOpacity=".7" stroke="#0a0e1a" strokeWidth="2.6" />
          <path d="M16 16 L34 34" stroke="#0a0e1a" strokeWidth="6" strokeLinecap="round" />
          <path d="M-8 -4 L-2 2 L10 -10" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <text x="58" y="64" fill="#0a0e1a" fontSize="14" fontFamily="'Gochi Hand', cursive" opacity=".7">
          60 fps
        </text>
      </svg>
    );
  }

  // launch
  return (
    <svg viewBox="0 0 240 190" className="h-auto w-full max-w-[260px]" aria-hidden="true">
      {/* Dashed curved launch trail */}
      <path d="M22 162 C72 152 104 128 134 90" fill="none" stroke={accent} strokeWidth="2.6" strokeDasharray="6 7" strokeLinecap="round" />
      {/* Little clouds */}
      <path d="M28 164 C28 152 44 148 52 156 C58 144 76 146 80 158 C88 158 92 168 82 170 L32 170 Z" fill="#e6e3da" stroke="#0a0e1a" strokeWidth="2" strokeLinejoin="round" />
      {/* Paper rocket */}
      <g transform="translate(148 64) rotate(36)">
        {/* Exhaust puff */}
        <path d="M-8 38 C-4 58 8 58 10 38 Z" fill="#c8743a" stroke="#0a0e1a" strokeWidth="2" />
        {/* Fins */}
        <path d="M-16 18 L-28 38 L-10 34 Z" fill="#102c77" stroke="#0a0e1a" strokeWidth="2" strokeLinejoin="round" />
        <path d="M16 18 L28 38 L10 34 Z" fill="#102c77" stroke="#0a0e1a" strokeWidth="2" strokeLinejoin="round" />
        {/* Body */}
        <path d="M0 -42 C18 -20 18 14 14 36 L-14 36 C-18 14 -18 -20 0 -42 Z" fill="#f7f6f2" stroke="#0a0e1a" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Nose cone */}
        <path d="M0 -42 C10 -30 13 -18 14 -10 L-14 -10 C-13 -18 -10 -30 0 -42 Z" fill={accent} stroke="#0a0e1a" strokeWidth="2.2" />
        {/* Window */}
        <circle cx="0" cy="8" r="7" fill="#102c77" stroke="#0a0e1a" strokeWidth="2" />
        <circle cx="-2" cy="6" r="2" fill="#f7f6f2" />
      </g>
      {/* Sparkles */}
      <path d="M196 34 L199 24 L202 34 L212 37 L202 40 L199 50 L196 40 L186 37 Z" fill={accent} />
      <circle cx="94" cy="46" r="4" fill="#102c77" />
    </svg>
  );
}

/** Smooth cubic-bezier S-curve path threading directly through every node center */
function buildSnakePath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return "";
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midY = (p0.y + p1.y) * 0.5;
    d += ` C ${p0.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

export function HowIShip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const activePathRef = useRef<SVGPathElement>(null);
  const beaconRef = useRef<SVGGElement>(null);

  const [svgSize, setSvgSize] = useState({ w: 0, h: 0 });
  const [pathD, setPathD] = useState("");
  const [activeCount, setActiveCount] = useState(1);

  // Measure actual DOM node positions so the snaking path locks 100% accurately
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const tRect = track.getBoundingClientRect();
      if (tRect.width < 10 || tRect.height < 10) return;

      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i < STAGES.length; i++) {
        const node = nodeRefs.current[i];
        if (!node) continue;
        const nRect = node.getBoundingClientRect();
        pts.push({
          x: nRect.left - tRect.left + nRect.width * 0.5,
          y: nRect.top - tRect.top + nRect.height * 0.5,
        });
      }

      if (pts.length >= 2) {
        setSvgSize({ w: tRect.width, h: tRect.height });
        setPathD(buildSnakePath(pts));
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    const lateTimer = window.setTimeout(measure, 400);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(lateTimer);
    };
  }, []);

  // Scroll tracking across the exact timeline track (never runs out early on 3->4 or 4->5!)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 72%", "end 62%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const syncDraw = (progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));
    const path = activePathRef.current;
    const beacon = beaconRef.current;

    if (path) {
      const total = path.getTotalLength();
      path.style.strokeDasharray = `${total}`;
      path.style.strokeDashoffset = `${total * (1 - clamped)}`;

      if (beacon && total > 0) {
        const pt = path.getPointAtLength(total * clamped);
        beacon.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
      }
    }

    // Light up each stage as the drawn line actually reaches it
    const reached = Math.min(
      STAGES.length,
      Math.max(1, Math.floor(clamped * (STAGES.length - 1) + 1.12)),
    );
    setActiveCount((prev) => (prev === reached ? prev : reached));
  };

  useMotionValueEvent(smoothProgress, "change", syncDraw);

  useEffect(() => {
    syncDraw(smoothProgress.get());
  }, [pathD, smoothProgress]);

  return (
    <section
      id="process"
      className="relative w-full overflow-hidden bg-paper py-24 text-ink md:py-32"
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Gochi+Hand&display=swap"
      />

      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12">
        {/* Bold editorial masthead */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mb-16 grid grid-cols-12 items-end gap-x-6 gap-y-6 md:mb-24 lg:gap-x-8"
        >
          <div className="col-span-12 lg:col-span-8">
            <p className="text-body text-muted">(How I ship)</p>
            <h2 className="mt-2 font-display text-display font-medium leading-[0.94] tracking-[-0.04em] text-ink">
              Five steps from <span className="text-accent">sketch</span> to shipped.
            </h2>
          </div>
          <p className="col-span-12 max-w-xs text-body text-muted lg:col-span-4 lg:justify-self-end">
            Scroll down and follow the line — every real project I deliver moves
            along this exact path.
          </p>
        </motion.div>

        {/* Scroll-linked dynamic SVG path + alternating illustrated stages */}
        <div ref={trackRef} className="relative py-4">
          {svgSize.w > 0 && pathD && (
            <svg
              aria-hidden="true"
              width={svgSize.w}
              height={svgSize.h}
              viewBox={`0 0 ${svgSize.w} ${svgSize.h}`}
              className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
            >
              {/* Soft dashed guide line */}
              <path
                d={pathD}
                fill="none"
                stroke="rgba(10, 14, 26, 0.14)"
                strokeWidth="2.5"
                strokeDasharray="6 9"
                strokeLinecap="round"
              />
              {/* Live scroll-drawn copper line */}
              <path
                ref={activePathRef}
                d={pathD}
                fill="none"
                stroke="#c8743a"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Traveling beacon riding the tip of the scroll line */}
              <g ref={beaconRef}>
                <circle r="13" fill="rgba(200, 116, 58, 0.22)" />
                <circle r="6" fill="#c8743a" stroke="#f7f6f2" strokeWidth="2" />
              </g>
            </svg>
          )}

          <ol className="relative z-10 m-0 flex list-none flex-col gap-20 p-0 md:gap-28">
            {STAGES.map((stage, i) => {
              const flip = i % 2 === 1;
              const isLit = i < activeCount;

              return (
                <li
                  key={stage.id}
                  className="grid grid-cols-12 items-center gap-x-6 gap-y-8 md:gap-x-8"
                >
                  {/* Illustration side */}
                  <motion.div
                    initial={{ opacity: 0, y: 28, rotate: flip ? 2.5 : -2.5 }}
                    whileInView={{ opacity: 1, y: 0, rotate: flip ? 1 : -1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.78, ease: EASE }}
                    className={`col-span-12 flex justify-center md:col-span-5 ${
                      flip ? "md:order-3 md:justify-start" : "md:order-1 md:justify-end"
                    }`}
                  >
                    <StageIllustration id={stage.id} active={isLit} />
                  </motion.div>

                  {/* Center measured node circle — exact anchor for the snaking line */}
                  <div className="col-span-12 flex justify-center md:order-2 md:col-span-2">
                    <span
                      ref={(el) => {
                        nodeRefs.current[i] = el;
                      }}
                      className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-[0.95rem] font-medium tabular-nums transition-all duration-500 md:h-14 md:w-14 ${
                        isLit
                          ? "scale-105 border-accent bg-accent text-paper shadow-[0_12px_28px_-10px_rgba(200,116,58,0.65)]"
                          : "border-ink/20 bg-paper text-ink/50"
                      }`}
                    >
                      {stage.num}
                    </span>
                  </div>

                  {/* Raw editorial copy (no card box, no AI slop!) */}
                  <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
                    className={`col-span-12 text-center md:col-span-5 ${
                      flip
                        ? "md:order-1 md:text-right"
                        : "md:order-3 md:text-left"
                    }`}
                  >
                    <p
                      style={{ fontFamily: "'Gochi Hand', cursive" }}
                      className={`text-[1.2rem] transition-colors duration-500 ${
                        isLit ? "text-accent" : "text-muted/60"
                      }`}
                    >
                      {stage.note}
                    </p>
                    <h3 className="mt-1 font-display text-[clamp(1.8rem,3.2vw,2.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink">
                      {stage.title}
                    </h3>
                    <p
                      className={`mt-3 max-w-sm text-body leading-relaxed text-muted max-md:mx-auto ${
                        flip ? "md:ml-auto" : ""
                      }`}
                    >
                      {stage.body}
                    </p>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
