"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type StageId = "sketch" | "blueprint" | "build" | "polish" | "launch";

const STAGES: {
  id: StageId;
  num: string;
  title: string;
  note: string;
  body: string;
  meta: string;
}[] = [
  {
    id: "sketch",
    num: "01",
    title: "Cut the brief down",
    note: "first things first",
    body: "We strip away the noise, agree on what success looks like, and sketch the flow on paper before writing a line of code.",
    meta: "Discovery · Scope · Flow",
  },
  {
    id: "blueprint",
    num: "02",
    title: "Wire the blueprint",
    note: "zero guesswork",
    body: "Data schema, routes, API shape, and visual direction lock together early so design and engineering move as one piece.",
    meta: "Schema · Routes · System",
  },
  {
    id: "build",
    num: "03",
    title: "Build in live slices",
    note: "real previews",
    body: "React and Next.js up front, Laravel or Node underneath. You see working screens evolving every week instead of a black box.",
    meta: "Frontend · API · Database",
  },
  {
    id: "polish",
    num: "04",
    title: "Tune the feel",
    note: "feels alive",
    body: "Easing curves, scroll timing, mobile edge cases, and speed checks — the last ten percent that makes software feel effortless.",
    meta: "Motion · QA · Performance",
  },
  {
    id: "launch",
    num: "05",
    title: "Ship it clean",
    note: "holds up under load",
    body: "Smooth deployment, tidy repository, and clear handoff notes so your product stays easy to grow long after launch day.",
    meta: "Deploy · Docs · Handoff",
  },
];

const drawT = (delay: number, duration = 0.72) => ({
  pathLength: { duration, delay, ease: EASE },
  opacity: { duration: 0.22, delay },
});

/* Upgraded multi-layered hand-drawn illustrations with secondary loops */
function StageIllustration({ id, active }: { id: StageId; active: boolean }) {
  const accent = active ? "#c8743a" : "#102c77";
  const vp = { once: true, amount: 0.25 } as const;

  if (id === "sketch") {
    return (
      <motion.svg
        viewBox="0 0 260 200"
        initial="hidden"
        whileInView="visible"
        viewport={vp}
        className="h-auto w-full max-w-[290px] overflow-visible"
        aria-hidden="true"
      >
        {/* Subtle coffee ring margin doodle */}
        <motion.circle
          cx="224"
          cy="158"
          r="20"
          fill="none"
          stroke="#c8743a"
          strokeWidth="1.5"
          strokeDasharray="18 6 8 4"
          opacity=".28"
          variants={{ hidden: { scale: 0.6, opacity: 0 }, visible: { scale: 1, opacity: 0.28, transition: { duration: 0.8, delay: 0.6 } } }}
        />
        {/* Offset paper shadow */}
        <motion.path
          d="M36 44 L188 32 L198 156 L46 168 Z"
          fill="#e6e3da"
          variants={{ hidden: { opacity: 0, x: -10, y: 10 }, visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.6, ease: EASE } } }}
        />
        {/* Open notebook */}
        <motion.path
          d="M28 36 L180 24 L190 148 L38 160 Z"
          fill="#ffffff"
          stroke="#0a0e1a"
          strokeWidth="2.4"
          strokeLinejoin="round"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 1, transition: drawT(0.05, 0.85) } }}
        />
        {/* Binding rings */}
        {[46, 70, 94, 118, 142].map((y, idx) => (
          <motion.circle
            key={y}
            cx={104 + idx * 2}
            cy={y}
            r="3"
            fill="#f7f6f2"
            stroke="#0a0e1a"
            strokeWidth="1.6"
            variants={{ hidden: { scale: 0 }, visible: { scale: 1, transition: { delay: 0.35 + idx * 0.05 } } }}
          />
        ))}
        {/* Hand-drawn sticky note tucked under top-left */}
        <motion.path
          d="M12 18 L52 14 L56 54 L16 58 Z"
          fill="#c8743a"
          stroke="#0a0e1a"
          strokeWidth="2"
          strokeLinejoin="round"
          style={{ transformOrigin: "34px 36px" }}
          variants={{ hidden: { opacity: 0, rotate: -18, scale: 0.7 }, visible: { opacity: 1, rotate: -6, scale: 1, transition: { duration: 0.55, delay: 0.5, ease: EASE } } }}
        />
        <path d="M22 30 L44 28 M23 40 L40 38" stroke="#f7f6f2" strokeWidth="1.8" strokeLinecap="round" opacity=".8" />
        {/* Sketch lines */}
        {["M48 76 L88 73", "M50 96 L84 93", "M52 116 L90 113"].map((d, idx) => (
          <motion.path
            key={d}
            d={d}
            stroke="#0a0e1a"
            strokeWidth="2.2"
            strokeLinecap="round"
            variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 0.55, transition: drawT(0.45 + idx * 0.12, 0.42) } }}
          />
        ))}
        {/* Idea circle & crosshair */}
        <motion.circle
          cx="144"
          cy="78"
          r="20"
          fill={accent}
          fillOpacity=".14"
          stroke={accent}
          strokeWidth="2.2"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 1, transition: drawT(0.55, 0.65) } }}
        />
        <motion.path
          d="M132 78 L156 76 M144 64 L145 90"
          stroke={accent}
          strokeWidth="1.5"
          strokeDasharray="3 3"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 0.7, transition: { delay: 0.8 } } }}
        />
        <motion.path
          d="M126 120 L166 117 M128 134 L156 132"
          stroke="#0a0e1a"
          strokeWidth="2.2"
          strokeLinecap="round"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 0.75, transition: drawT(0.75, 0.48) } }}
        />
        {/* Animated sketching pencil */}
        <motion.g
          style={{ transformOrigin: "184px 148px" }}
          variants={{ hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.35, ease: EASE } } }}
          animate={active ? { rotate: [-26, -33, -23, -26], x: [0, 3, -2, 0] } : { rotate: -28 }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="177" y="34" width="14" height="96" rx="2" fill="#c8743a" stroke="#0a0e1a" strokeWidth="2.2" />
          <path d="M177 130 L184 148 L191 130 Z" fill="#f7f6f2" stroke="#0a0e1a" strokeWidth="2" />
          <path d="M182 142 L184 148 L186 142 Z" fill="#0a0e1a" />
          <rect x="177" y="28" width="14" height="10" rx="2" fill="#0a0e1a" />
        </motion.g>
        {/* Twinkling spark doodles */}
        <motion.path
          d="M210 38 L214 26 L218 38 L230 42 L218 46 L214 58 L210 46 L198 42 Z"
          fill={accent}
          style={{ transformOrigin: "214px 42px" }}
          animate={active ? { scale: [0.8, 1.2, 0.8], rotate: [0, 14, 0] } : { scale: 0.8 }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M14 148 C24 140 30 156 42 148"
          fill="none"
          stroke="#102c77"
          strokeWidth="2"
          strokeLinecap="round"
          variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: drawT(0.95, 0.5) } }}
        />
      </motion.svg>
    );
  }

  if (id === "blueprint") {
    return (
      <motion.svg
        viewBox="0 0 260 200"
        initial="hidden"
        whileInView="visible"
        viewport={vp}
        className="h-auto w-full max-w-[290px] overflow-visible"
        aria-hidden="true"
      >
        {/* Ruler edge peeking underneath */}
        <motion.g
          variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.45, ease: EASE } } }}
        >
          <rect x="26" y="154" width="206" height="22" rx="3" fill="#e6e3da" stroke="#0a0e1a" strokeWidth="2" />
          {[42, 62, 82, 102, 122, 142, 162, 182, 202, 222].map((x, idx) => (
            <line key={x} x1={x} y1="154" x2={x} y2={idx % 2 === 0 ? "166" : "162"} stroke="#0a0e1a" strokeWidth="1.5" />
          ))}
        </motion.g>
        {/* Back navy blueprint */}
        <motion.path
          d="M42 26 L210 38 L200 158 L32 146 Z"
          fill="#102c77"
          stroke="#0a0e1a"
          strokeWidth="2.4"
          strokeLinejoin="round"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 1, transition: drawT(0.05, 0.85) } }}
        />
        <motion.g
          stroke="#f7f6f2"
          strokeWidth="1"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 0.22, transition: { duration: 0.6, delay: 0.35 } } }}
        >
          <path d="M68 30 L58 148 M104 32 L94 150 M140 34 L130 152 M176 36 L166 154" />
          <path d="M40 62 L206 74 M38 96 L204 108 M36 130 L202 142" />
        </motion.g>
        {/* Compass arc */}
        <motion.path
          d="M150 144 A 42 42 0 0 1 192 98"
          fill="none"
          stroke="#c8743a"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: drawT(0.8, 0.6) } }}
        />
        {/* Connected schema boxes */}
        <motion.rect
          x="58" y="48" width="48" height="28" rx="4" fill="#f7f6f2" stroke="#0a0e1a" strokeWidth="2"
          variants={{ hidden: { scale: 0, opacity: 0 }, visible: { scale: 1, opacity: 1, transition: { duration: 0.45, delay: 0.4, ease: EASE } } }}
          style={{ transformOrigin: "82px 62px" }}
        />
        <motion.rect
          x="136" y="64" width="52" height="30" rx="4" fill="#c8743a" stroke="#0a0e1a" strokeWidth="2"
          variants={{ hidden: { scale: 0, opacity: 0 }, visible: { scale: 1, opacity: 1, transition: { duration: 0.45, delay: 0.56, ease: EASE } } }}
          style={{ transformOrigin: "162px 79px" }}
        />
        <motion.rect
          x="78" y="106" width="60" height="30" rx="4" fill="#f7f6f2" stroke="#0a0e1a" strokeWidth="2"
          variants={{ hidden: { scale: 0, opacity: 0 }, visible: { scale: 1, opacity: 1, transition: { duration: 0.45, delay: 0.72, ease: EASE } } }}
          style={{ transformOrigin: "108px 121px" }}
        />
        <motion.path
          d="M106 62 L136 76 M106 76 L106 106 M162 94 L138 118"
          fill="none"
          stroke="#f7f6f2"
          strokeWidth="2.2"
          strokeLinecap="round"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 1, transition: drawT(0.78, 0.55) } }}
        />
        {/* Live data pulse traveling across the schema */}
        {active && (
          <motion.circle
            r="4.5"
            fill="#f7f6f2"
            animate={{ cx: [106, 136, 162, 138, 106], cy: [62, 76, 94, 118, 76] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        {/* Pin drops in smoothly */}
        <motion.g
          variants={{ hidden: { y: -24, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.55, delay: 0.85, ease: EASE } } }}
        >
          <circle cx="122" cy="24" r="10" fill={accent} stroke="#0a0e1a" strokeWidth="2.2" />
          <circle cx="119" cy="21" r="2.8" fill="#f7f6f2" />
        </motion.g>
      </motion.svg>
    );
  }

  if (id === "build") {
    return (
      <motion.svg
        viewBox="0 0 260 200"
        initial="hidden"
        whileInView="visible"
        viewport={vp}
        className="h-auto w-full max-w-[290px] overflow-visible"
        aria-hidden="true"
      >
        <motion.rect
          x="36" y="42" width="180" height="126" rx="8" fill="#e6e3da"
          variants={{ hidden: { opacity: 0, x: -10, y: 10 }, visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.5, ease: EASE } } }}
        />
        <motion.rect
          x="26" y="30" width="180" height="126" rx="8" fill="#0a0e1a" stroke="#0a0e1a" strokeWidth="2.4"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 1, transition: drawT(0.05, 0.72) } }}
        />
        <path d="M26 56 L206 56" stroke="#f7f6f2" strokeWidth="1.5" opacity=".2" />
        <circle cx="42" cy="43" r="4" fill="#c8743a" />
        <circle cx="56" cy="43" r="4" fill="#f7f6f2" opacity=".6" />
        <circle cx="70" cy="43" r="4" fill="#102c77" />
        {/* Self-typing code lines */}
        {[
          { d: "M46 78 L92 78", c: "#c8743a", o: 1 },
          { d: "M104 78 L154 78", c: "#f7f6f2", o: 0.78 },
          { d: "M60 98 L134 98", c: "#6f92e8", o: 1 },
          { d: "M60 118 L164 118", c: "#f7f6f2", o: 0.48 },
          { d: "M46 138 L78 138", c: "#c8743a", o: 1 },
        ].map((line, idx) => (
          <motion.path
            key={line.d}
            d={line.d}
            stroke={line.c}
            strokeWidth="4.2"
            strokeLinecap="round"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: { pathLength: 1, opacity: line.o, transition: drawT(0.3 + idx * 0.13, 0.38) },
            }}
          />
        ))}
        {/* Blinking cursor */}
        <motion.rect
          x="86" y="132" width="7" height="12" rx="1" fill="#c8743a"
          animate={active ? { opacity: [1, 1, 0, 0] } : { opacity: 0.4 }}
          transition={{ duration: 0.9, repeat: Infinity }}
        />
        {/* Floating UI preview chip tucked bottom-left */}
        <motion.g
          variants={{ hidden: { scale: 0, opacity: 0 }, visible: { scale: 1, opacity: 1, transition: { duration: 0.5, delay: 0.75, ease: EASE } } }}
          animate={active ? { y: [-2, 3, -2] } : { y: 0 }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="8" y="132" width="66" height="44" rx="6" fill="#f7f6f2" stroke="#0a0e1a" strokeWidth="2" />
          <rect x="16" y="142" width="24" height="24" rx="4" fill="#102c77" />
          <path d="M46 146 L66 146 M46 156 L60 156" stroke="#0a0e1a" strokeWidth="2.4" strokeLinecap="round" />
        </motion.g>
        {/* Floating rocking </> badge */}
        <motion.g
          style={{ transformOrigin: "210px 52px" }}
          variants={{ hidden: { scale: 0, opacity: 0 }, visible: { scale: 1, opacity: 1, transition: { duration: 0.55, delay: 0.65, ease: EASE } } }}
          animate={active ? { y: [-4, 5, -4], rotate: [4, 12, 4] } : { y: 0, rotate: 8 }}
          transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="210" cy="52" r="25" fill={accent} stroke="#0a0e1a" strokeWidth="2.2" />
          <text x="210" y="59" textAnchor="middle" fill="#f7f6f2" fontSize="20" fontWeight="600" fontFamily="monospace">
            {"</>"}
          </text>
        </motion.g>
      </motion.svg>
    );
  }

  if (id === "polish") {
    return (
      <motion.svg
        viewBox="0 0 260 200"
        initial="hidden"
        whileInView="visible"
        viewport={vp}
        className="h-auto w-full max-w-[290px] overflow-visible"
        aria-hidden="true"
      >
        <motion.path
          d="M32 46 L204 34 L210 160 L38 172 Z"
          fill="#e6e3da"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.5 } } }}
        />
        <motion.path
          d="M24 38 L196 26 L202 152 L30 164 Z"
          fill="#ffffff"
          stroke="#0a0e1a"
          strokeWidth="2.4"
          strokeLinejoin="round"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 1, transition: drawT(0.05, 0.78) } }}
        />
        <motion.path
          d="M52 134 L176 124 M52 134 L48 52"
          stroke="#0a0e1a"
          strokeWidth="1.6"
          strokeLinecap="round"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 0.25, transition: drawT(0.3, 0.5) } }}
        />
        {/* Sweeping bezier curve drawing itself */}
        <motion.path
          d="M52 132 C80 132 86 48 174 48"
          fill="none"
          stroke={accent}
          strokeWidth="4.2"
          strokeLinecap="round"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 1, transition: drawT(0.45, 0.85) } }}
        />
        {/* Secondary echo spring wave */}
        <motion.path
          d="M52 132 C98 128 112 72 174 68"
          fill="none"
          stroke="#102c77"
          strokeWidth="1.6"
          strokeDasharray="4 5"
          opacity=".45"
          variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: drawT(0.75, 0.75) } }}
        />
        {/* Riding bead along the curve */}
        {active && (
          <motion.circle
            r="5"
            fill="#102c77"
            stroke="#f7f6f2"
            strokeWidth="1.8"
            animate={{ cx: [52, 86, 128, 174, 52], cy: [132, 92, 54, 48, 132] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <motion.path
          d="M52 132 L98 128 M174 48 L122 50"
          stroke="#102c77"
          strokeWidth="1.8"
          strokeDasharray="4 4"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.4, delay: 0.7 } } }}
        />
        <motion.circle cx="98" cy="128" r="5" fill="#f7f6f2" stroke="#102c77" strokeWidth="2.2" variants={{ hidden: { scale: 0 }, visible: { scale: 1, transition: { delay: 0.78 } } }} />
        <motion.circle cx="122" cy="50" r="5" fill="#f7f6f2" stroke="#102c77" strokeWidth="2.2" variants={{ hidden: { scale: 0 }, visible: { scale: 1, transition: { delay: 0.88 } } }} />
        {/* Drifting magnifier stamp */}
        <motion.g
          animate={active ? { x: [158, 168, 154, 158], y: [112, 102, 118, 112], rotate: [-14, -6, -16, -14] } : { x: 162, y: 114, rotate: -14 }}
          transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="0" cy="0" r="24" fill="#f7f6f2" fillOpacity=".82" stroke="#0a0e1a" strokeWidth="2.6" />
          <path d="M17 17 L36 36" stroke="#0a0e1a" strokeWidth="6.5" strokeLinecap="round" />
          <motion.path
            d="M-9 -4 L-2 3 L11 -11"
            fill="none"
            stroke={accent}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: drawT(0.95, 0.45) } }}
          />
        </motion.g>
        <text x="58" y="64" fill="#0a0e1a" fontSize="14" fontFamily="'Gochi Hand', cursive" opacity=".7">
          60 fps
        </text>
      </motion.svg>
    );
  }

  // launch
  return (
    <motion.svg
      viewBox="0 0 260 200"
      initial="hidden"
      whileInView="visible"
      viewport={vp}
      className="h-auto w-full max-w-[290px] overflow-visible"
      aria-hidden="true"
    >
      {/* Orbiting subtle ring */}
      <motion.ellipse
        cx="154"
        cy="82"
        rx="66"
        ry="24"
        fill="none"
        stroke="#102c77"
        strokeWidth="1.4"
        strokeDasharray="5 6"
        opacity=".3"
        transform="rotate(-18 154 82)"
        variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: drawT(0.55, 0.85) } }}
      />
      <motion.path
        d="M24 166 C78 154 114 130 144 92"
        fill="none"
        stroke={accent}
        strokeWidth="2.8"
        strokeDasharray="6 7"
        strokeLinecap="round"
        variants={{ hidden: { pathLength: 0, opacity: 0 }, visible: { pathLength: 1, opacity: 1, transition: drawT(0.1, 0.9) } }}
      />
      {/* Drifting clouds */}
      <motion.path
        d="M24 168 C24 156 42 152 50 160 C56 148 76 150 80 162 C88 162 94 172 82 174 L30 174 Z"
        fill="#e6e3da"
        stroke="#0a0e1a"
        strokeWidth="2"
        strokeLinejoin="round"
        animate={active ? { x: [-5, 7, -5] } : { x: 0 }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M174 158 C174 148 188 146 194 152 C200 142 216 144 218 154 C224 154 228 162 218 164 L178 164 Z"
        fill="#f7f6f2"
        stroke="#0a0e1a"
        strokeWidth="1.8"
        strokeLinejoin="round"
        animate={active ? { x: [5, -6, 5] } : { x: 0 }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Paper rocket */}
      <motion.g
        variants={{ hidden: { opacity: 0, x: -28, y: 28 }, visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.9, delay: 0.25, ease: EASE } } }}
      >
        <motion.g
          transform="translate(156 68) rotate(36)"
          animate={active ? { y: [-5, 5, -5], x: [3, -3, 3] } : { y: 0 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.path
            d="M-9 38 C-4 62 9 62 11 38 Z"
            fill="#c8743a"
            stroke="#0a0e1a"
            strokeWidth="2"
            style={{ transformOrigin: "1px 38px" }}
            animate={active ? { scaleY: [0.8, 1.3, 0.88, 1.18, 0.8] } : { scaleY: 0.85 }}
            transition={{ duration: 0.68, repeat: Infinity, ease: "easeInOut" }}
          />
          <path d="M-16 18 L-28 38 L-10 34 Z" fill="#102c77" stroke="#0a0e1a" strokeWidth="2" strokeLinejoin="round" />
          <path d="M16 18 L28 38 L10 34 Z" fill="#102c77" stroke="#0a0e1a" strokeWidth="2" strokeLinejoin="round" />
          <path d="M0 -44 C18 -22 18 14 14 36 L-14 36 C-18 14 -18 -22 0 -44 Z" fill="#f7f6f2" stroke="#0a0e1a" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M0 -44 C10 -32 13 -18 14 -10 L-14 -10 C-13 -18 -10 -32 0 -44 Z" fill={accent} stroke="#0a0e1a" strokeWidth="2.2" />
          <circle cx="0" cy="8" r="7" fill="#102c77" stroke="#0a0e1a" strokeWidth="2" />
          <circle cx="-2" cy="6" r="2" fill="#f7f6f2" />
        </motion.g>
      </motion.g>
      {/* Twinkling stars */}
      <motion.path
        d="M214 32 L217 22 L220 32 L230 35 L220 38 L217 48 L214 38 L204 35 Z"
        fill={accent}
        style={{ transformOrigin: "217px 35px" }}
        animate={active ? { scale: [0.68, 1.25, 0.68], rotate: [0, 20, 0] } : { scale: 0.72 }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="90"
        cy="44"
        r="4.5"
        fill="#102c77"
        animate={active ? { scale: [0.7, 1.35, 0.7] } : { scale: 1 }}
        transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="58"
        cy="82"
        r="3"
        fill={accent}
        animate={active ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.5 }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}

/**
 * Generates an organic, free-flowing hand-drawn path with wide sweeping
 * asymmetric bends & soft counter-curves (not a straight line or zig-zag).
 */
function buildOrganicPath(points: { x: number; y: number }[], width: number): string {
  if (points.length < 2) return "";

  const isWide = width >= 720;
  const amp = isWide ? Math.min(340, width * 0.3) : Math.min(110, width * 0.28);

  const bends = [
    { d1: -1.18, d2: 0.84, y1: 0.22, y2: 0.78 },
    { d1: 1.22, d2: -0.76, y1: 0.26, y2: 0.72 },
    { d1: -0.96, d2: 1.24, y1: 0.2, y2: 0.8 },
    { d1: 1.12, d2: -1.08, y1: 0.28, y2: 0.76 },
  ];

  const p0 = points[0];
  let d = `M ${(p0.x - (isWide ? 220 : 62)).toFixed(1)} ${(p0.y - 96).toFixed(1)}`;
  d += ` C ${(p0.x - (isWide ? 90 : 28)).toFixed(1)} ${(p0.y - 110).toFixed(1)}, ${(p0.x + (isWide ? 72 : 26)).toFixed(1)} ${(p0.y - 44).toFixed(1)}, ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`;

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const dy = b.y - a.y;
    const cfg = bends[i % bends.length];

    const c1x = Math.max(16, Math.min(width - 16, a.x + cfg.d1 * amp));
    const c1y = a.y + dy * cfg.y1;
    const c2x = Math.max(16, Math.min(width - 16, b.x + cfg.d2 * amp));
    const c2y = a.y + dy * cfg.y2;

    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }

  const pLast = points[points.length - 1];
  d += ` C ${(pLast.x + (isWide ? 80 : 26)).toFixed(1)} ${(pLast.y + 48).toFixed(1)}, ${(pLast.x + (isWide ? 185 : 52)).toFixed(1)} ${(pLast.y + 18).toFixed(1)}, ${(pLast.x + (isWide ? 240 : 76)).toFixed(1)} ${(pLast.y + 92).toFixed(1)}`;

  return d;
}

/** Per-stage row with subtle opposing scroll parallax */
function StageRow({
  stage,
  index,
  active,
  setNodeRef,
}: {
  stage: (typeof STAGES)[number];
  index: number;
  active: boolean;
  setNodeRef: (el: HTMLSpanElement | null) => void;
}) {
  const rowRef = useRef<HTMLLIElement>(null);
  const flip = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const artY = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const copyY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <li
      ref={rowRef}
      className="grid grid-cols-12 items-center gap-x-6 gap-y-8 md:gap-x-8"
    >
      {/* Illustration with scroll parallax + playful hover tilt */}
      <motion.div
        style={{ y: artY }}
        whileHover={{ scale: 1.05, rotate: flip ? -2.2 : 2.2 }}
        transition={{ duration: 0.45, ease: EASE }}
        className={`col-span-12 flex justify-center will-change-transform md:col-span-5 ${
          flip ? "md:order-3 md:justify-start" : "md:order-1 md:justify-end"
        }`}
      >
        <StageIllustration id={stage.id} active={active} />
      </motion.div>

      {/* Staggered organic node anchor */}
      <div
        className={`col-span-12 flex justify-center md:order-2 md:col-span-2 ${
          index === 1
            ? "md:translate-x-7"
            : index === 2
              ? "md:-translate-x-8"
              : index === 3
                ? "md:translate-x-6"
                : ""
        }`}
      >
        <span
          ref={setNodeRef}
          className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-[0.95rem] font-medium tabular-nums transition-all duration-500 md:h-14 md:w-14 ${
            active
              ? "scale-110 border-accent bg-accent text-paper shadow-[0_14px_30px_-10px_rgba(200,116,58,0.72)]"
              : "border-ink/20 bg-paper text-ink/50"
          }`}
        >
          {active && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-full border border-accent/35"
            />
          )}
          {stage.num}
        </span>
      </div>

      {/* Editorial copy with animated copper underline */}
      <motion.div
        style={{ y: copyY }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.78, delay: 0.08, ease: EASE }}
        className={`col-span-12 text-center will-change-transform md:col-span-5 ${
          flip ? "md:order-1 md:text-right" : "md:order-3 md:text-left"
        }`}
      >
        <p
          style={{ fontFamily: "'Gochi Hand', cursive" }}
          className={`text-[1.25rem] transition-colors duration-500 ${
            active ? "text-accent" : "text-muted/60"
          }`}
        >
          {stage.note}
        </p>

        <h3 className="relative mt-1 inline-block font-display text-[clamp(1.85rem,3.3vw,2.85rem)] font-medium leading-[1.04] tracking-[-0.035em] text-ink">
          {stage.title}
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ scaleX: active ? 1 : 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className={`pointer-events-none absolute inset-x-0 -bottom-1 h-[2.5px] bg-accent/80 ${
              flip ? "origin-left md:origin-right" : "origin-left"
            }`}
          />
        </h3>

        <p
          className={`mt-4 max-w-sm text-body leading-relaxed text-muted max-md:mx-auto ${
            flip ? "md:ml-auto" : ""
          }`}
        >
          {stage.body}
        </p>

        <p className="mt-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink/45">
          {stage.meta}
        </p>
      </motion.div>
    </li>
  );
}

export function HowIShip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glowPathRef = useRef<SVGPathElement>(null);
  const mainPathRef = useRef<SVGPathElement>(null);
  const echoPathRef = useRef<SVGPathElement>(null);
  const beaconRef = useRef<SVGGElement>(null);

  const [svgSize, setSvgSize] = useState({ w: 0, h: 0 });
  const [pathD, setPathD] = useState("");
  const [activeCount, setActiveCount] = useState(1);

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
        setPathD(buildOrganicPath(pts, tRect.width));
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    const lateTimer = window.setTimeout(measure, 420);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(lateTimer);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 74%", "end 58%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 30,
    restDelta: 0.001,
  });

  const syncDraw = (progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));
    const echoClamped = Math.max(0, Math.min(1, clamped - 0.04));
    const mainPath = mainPathRef.current;
    const glowPath = glowPathRef.current;
    const echoPath = echoPathRef.current;
    const beacon = beaconRef.current;

    if (mainPath) {
      try {
        const total = mainPath.getTotalLength();
        if (Number.isFinite(total) && total > 0) {
          mainPath.style.strokeDasharray = `${total}`;
          mainPath.style.strokeDashoffset = `${total * (1 - clamped)}`;

          if (glowPath) {
            glowPath.style.strokeDasharray = `${total}`;
            glowPath.style.strokeDashoffset = `${total * (1 - clamped)}`;
          }
          if (echoPath) {
            echoPath.style.strokeDasharray = `${total}`;
            echoPath.style.strokeDashoffset = `${total * (1 - echoClamped)}`;
          }
          if (beacon) {
            const pt = mainPath.getPointAtLength(total * clamped);
            beacon.setAttribute(
              "transform",
              `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`,
            );
          }
        }
      } catch {
        // Ignore SVG measurement errors before layout settles
      }
    }

    const reached = Math.min(
      STAGES.length,
      Math.max(1, Math.floor(clamped * STAGES.length + 0.35)),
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
        {/* Masthead with live chapter counter */}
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

          <div className="col-span-12 flex flex-col gap-2 lg:col-span-4 lg:items-end">
            <span className="font-display text-[1.85rem] font-medium leading-none tabular-nums tracking-[-0.04em] text-ink">
              <span className="text-accent">
                {String(activeCount).padStart(2, "0")}
              </span>
              <span className="text-ink/25"> / 05</span>
            </span>
            <p className="max-w-xs text-body text-muted lg:text-right">
              Scroll to draw the path and watch every stage sketch itself in.
            </p>
          </div>
        </motion.div>

        {/* Scroll-linked multi-layer organic SVG path + illustrated stages */}
        <div ref={trackRef} className="relative py-12">
          {svgSize.w > 0 && pathD && (
            <svg
              aria-hidden="true"
              width={svgSize.w}
              height={svgSize.h}
              viewBox={`0 0 ${svgSize.w} ${svgSize.h}`}
              className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible opacity-20 transition-opacity duration-300 md:opacity-100"
            >
              {/* Layer 1: Faint dashed pencil guide */}
              <path
                d={pathD}
                fill="none"
                stroke="rgba(10, 14, 26, 0.12)"
                strokeWidth="2.2"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
              {/* Layer 2: Soft wide highlighter ribbon */}
              <path
                ref={glowPathRef}
                d={pathD}
                fill="none"
                stroke="rgba(200, 116, 58, 0.16)"
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Layer 3: Delayed secondary navy pencil echo */}
              <path
                ref={echoPathRef}
                d={pathD}
                fill="none"
                stroke="rgba(16, 44, 119, 0.35)"
                strokeWidth="1.4"
                strokeLinecap="round"
                transform="translate(5, 3)"
              />
              {/* Layer 4: Primary sharp copper ink line */}
              <path
                ref={mainPathRef}
                d={pathD}
                fill="none"
                stroke="#c8743a"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Live traveling copper pen-nib beacon */}
              <g ref={beaconRef}>
                <circle r="17" fill="rgba(200, 116, 58, 0.16)" />
                <circle r="10" fill="rgba(200, 116, 58, 0.28)" />
                <circle r="5.5" fill="#c8743a" stroke="#f7f6f2" strokeWidth="2.2" />
              </g>
            </svg>
          )}

          <ol className="relative z-10 m-0 flex list-none flex-col gap-24 p-0 md:gap-32">
            {STAGES.map((stage, i) => (
              <StageRow
                key={stage.id}
                stage={stage}
                index={i}
                active={i < activeCount}
                setNodeRef={(el) => {
                  nodeRefs.current[i] = el;
                }}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
