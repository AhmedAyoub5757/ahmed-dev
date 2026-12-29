"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as RPointerEvent,
} from "react";

/**
 * TuckPileFooter — adapted from 21st.dev/@kedhareswer/tuck-pile-footer
 * Customized to the portfolio's ink / navy / paper / rust-copper palette,
 * Clash Display + Switzer fonts, and a full set of hand-drawn chalk sketch
 * cards + punched note tucked behind the link panel.
 */

export interface TuckLink {
  label: string;
  href: string;
  external?: boolean;
  current?: boolean;
  badge?: string;
}

export interface TuckColumn {
  title: string;
  links: TuckLink[];
}

export interface TuckPileFooterProps {
  headline?: [string, string];
  intro?: string;
  note?: string[];
  email?: string;
  logoSrc?: string;
  columns?: TuckColumn[];
  tagline?: [string, string, string];
  height?: string;
  onLogoClick?: () => void;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_COLUMNS: TuckColumn[] = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/#services" },
      { label: "Archive", href: "/#project-archive" },
      { label: "Process", href: "/#process" },
      { label: "Writing", href: "/#blogs" },
      { label: "Activity", href: "/#activity" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Selected Work",
    links: [
      { label: "Flowrix", href: "/projects/flowrix" },
      { label: "Ardor Studio", href: "/projects/ardor-studio" },
      { label: "School ERP", href: "/projects/school-erp" },
      { label: "Fit Relay", href: "/projects/fit-relay" },
      { label: "EmberRoot", href: "/projects/emberroot" },
      { label: "Launchphase", href: "/projects/launchphase" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "All projects", href: "/projects", badge: "18" },
      { label: "GitHub", href: "https://github.com/AhmedAyoub5757", external: true },
      { label: "Medium", href: "https://medium.com/@kkahmed5757", external: true },
      { label: "Email", href: "mailto:ahmed42.dev@gmail.com" },
    ],
  },
];

// #region pile
export type CardKind =
  | "sketch-arch"
  | "sketch-motion"
  | "note"
  | "sketch-hero"
  | "sketch-terminal"
  | "sketch-api";

export interface PileCard {
  id: string;
  kind: CardKind;
  label: string;
  cx: number;
  ncx: number;
  rest: number;
  nrest: number;
  lift: number;
  nlift: number;
  rr: number;
  lr: number;
  dx: number;
  z: number;
}

export const PILE: PileCard[] = [
  { id: "arch", kind: "sketch-arch", label: "Chalk sketch of system architecture", cx: 0.137, ncx: 0.17, rest: 0.7, nrest: 0.62, lift: 1.46, nlift: 1.4, rr: 3, lr: -3, dx: 0, z: 1 },
  { id: "motion", kind: "sketch-motion", label: "Chalk sketch of easing curve", cx: 0.268, ncx: 0.31, rest: 0.44, nrest: 0.38, lift: 1.44, nlift: 1.36, rr: -14, lr: -5, dx: 0, z: 2 },
  { id: "note", kind: "note", label: "Handwritten note with email sticker underneath", cx: 0.44, ncx: 0.46, rest: 0.78, nrest: 0.94, lift: 1.46, nlift: 1.5, rr: 3, lr: 4, dx: 0, z: 3 },
  { id: "hero", kind: "sketch-hero", label: "Chalk sketch of a hero layout", cx: 0.565, ncx: 0.6, rest: 0.54, nrest: 0.48, lift: 1.6, nlift: 1.45, rr: -3, lr: 5, dx: 0.02, z: 5 },
  { id: "terminal", kind: "sketch-terminal", label: "Chalk sketch of terminal build output", cx: 0.703, ncx: 0.73, rest: 0.9, nrest: 0.82, lift: 1.78, nlift: 1.55, rr: -4, lr: 5, dx: 0.12, z: 4 },
  { id: "api", kind: "sketch-api", label: "Chalk sketch of REST API response", cx: 0.872, ncx: 0.8, rest: 0.68, nrest: 0.58, lift: 1.46, nlift: 1.4, rr: 9, lr: 12, dx: -0.05, z: 6 },
];

export function leanFor(offset: number, cw: number) {
  const o = Math.max(-1, Math.min(1, offset));
  return { tilt: o * 2.4, shift: o * cw * 0.035 };
}

export function nextPin(pinned: number | null, clicked: number): number | null {
  return pinned === clicked ? null : clicked;
}
// #endregion

const CSS =
  ".tpf-root{position:relative;box-sizing:border-box;width:100%;display:flex;flex-direction:column;overflow-x:clip;container-type:inline-size;" +
  "font-family:var(--font-body),ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased;--cw:clamp(108px,14.4cqw,200px)}" +
  ".tpf-root *,.tpf-root *::before,.tpf-root *::after{box-sizing:border-box}" +
  ".tpf-top{position:relative;flex:1 0 auto;display:flex;flex-direction:column;min-height:calc(var(--cw) * 1.98)}" +
  ".tpf-copy{position:relative;z-index:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,38%);gap:28px;padding:38px clamp(24px,4vw,48px) 0}" +
  ".tpf-h{margin:0;font-family:var(--font-display),ui-sans-serif,sans-serif;font-weight:500;font-size:clamp(28px,3.1vw,46px);line-height:1.06;letter-spacing:-0.035em;color:#f7f6f2}" +
  ".tpf-h span{display:block}" +
  ".tpf-h span:last-child{color:#c8743a}" +
  ".tpf-p{margin:0;max-width:440px;font-size:clamp(14px,1.08vw,16px);line-height:1.58;color:rgba(247,246,242,0.58);font-weight:400}" +
  ".tpf-stage{position:relative;flex:1 0 auto;min-height:calc(var(--cw) * 1.16);clip-path:inset(-200vh -200vw 0 -200vw);z-index:1}" +
  ".tpf-card{--cx:var(--wcx);--rest:var(--wrest);--lift:var(--wlift);position:absolute;left:calc(var(--cx) * 100% - var(--cw) / 2);" +
  "bottom:calc((var(--rest) - 1.6) * var(--cw));width:var(--cw);height:calc(var(--cw) * 1.6);margin:0;padding:0;border:0;background:none;" +
  "cursor:pointer;z-index:var(--z);transform:translate(0,0) rotate(calc(var(--rr) * 1deg));" +
  "transition:transform .62s cubic-bezier(.22,.8,.24,1),opacity .5s ease;-webkit-tap-highlight-color:transparent;outline:none}" +
  ".tpf-root:not(.is-in) .tpf-card{transform:translate(0,calc((var(--rest) + .12) * var(--cw))) rotate(calc(var(--rr) * 1deg))}" +
  ".tpf-root.is-intro .tpf-card{transition-duration:.78s;transition-delay:calc(var(--i) * 95ms + 120ms)}" +
  ".tpf-card.is-up{z-index:30;transform:translate(calc(var(--dx) * var(--cw) + var(--shift,0px)),calc((var(--rest) - var(--lift)) * var(--cw))) rotate(calc(var(--lr) * 1deg + var(--tilt,0deg)))}" +
  ".tpf-card.is-settling{z-index:20}" +
  ".tpf-face{position:absolute;inset:0;display:block;padding:0;border-radius:3px;overflow:hidden;" +
  "box-shadow:inset 0 0 0 1px rgba(247,246,242,.09),0 14px 32px -10px rgba(0,0,0,.78);transition:box-shadow .6s ease}" +
  ".tpf-card.is-up .tpf-face{box-shadow:inset 0 0 0 1px rgba(200,116,58,.38),0 28px 54px -14px rgba(0,0,0,.88)}" +
  ".tpf-card:focus-visible .tpf-face{outline:2px solid #c8743a;outline-offset:4px}" +
  ".tpf-sketch .tpf-face svg{display:block;width:100%;height:100%;max-width:none}" +
  ".tpf-note .tpf-face{background:#111829}" +
  ".tpf-holes{position:absolute;left:8%;right:8%;top:calc(var(--cw) * .05);display:flex;justify-content:space-between}" +
  ".tpf-holes i{display:block;width:calc(var(--cw) * .032);height:calc(var(--cw) * .032);border-radius:50%;background:#070a12;box-shadow:inset 0 1px 1px rgba(0,0,0,.85)}" +
  ".tpf-hand{position:absolute;left:8%;right:6%;top:calc(var(--cw) * .2);margin:0;transform:rotate(3deg);transform-origin:0 0;" +
  "font-family:'Gochi Hand','Comic Sans MS',cursive;font-size:calc(var(--cw) * .06);line-height:1.72;color:#f7f6f2;text-align:left}" +
  ".tpf-hand span{display:block;white-space:nowrap}" +
  ".tpf-sticker{position:absolute;z-index:31;left:calc(var(--cx) * 100% - var(--cw) * .42);width:calc(var(--cw) * .62);height:calc(var(--cw) * .62);" +
  "bottom:calc(var(--cw) * -.72);display:block;transform:translate(0,0) rotate(-14deg);transition:transform .55s cubic-bezier(.3,1.35,.5,1);" +
  "--cx:var(--wcx);outline:none;-webkit-tap-highlight-color:transparent}" +
  ".tpf-sticker.is-up{transform:translate(0,calc(var(--cw) * -.84)) rotate(-6deg);transition-delay:.12s}" +
  ".tpf-sticker.is-up:hover{transform:translate(0,calc(var(--cw) * -.92)) rotate(4deg);transition-delay:0s}" +
  ".tpf-sticker svg{display:block;width:100%;height:100%;max-width:none;overflow:visible;filter:drop-shadow(0 8px 14px rgba(0,0,0,.6))}" +
  ".tpf-sticker:focus-visible svg{outline:2px solid #c8743a;outline-offset:4px;border-radius:8px}" +
  ".tpf-bottom{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:24px;" +
  "padding:30px clamp(24px,4vw,48px);background:#0a0e1a;border-top:1px solid rgba(247,246,242,.08)}" +
  ".tpf-brand{display:flex;align-items:center;gap:16px;min-width:0}" +
  ".tpf-mark{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;color:#f7f6f2;text-decoration:none;outline:none;border-radius:4px;border:0;background:none;padding:0;cursor:pointer;transition:transform .35s ease}" +
  ".tpf-mark:hover{transform:scale(1.06)}" +
  ".tpf-mark:focus-visible{outline:2px solid #c8743a;outline-offset:4px}" +
  ".tpf-tag{margin:0;font-family:var(--font-display),ui-sans-serif,sans-serif;font-weight:500;font-size:clamp(15px,1.3vw,19px);line-height:1.2;letter-spacing:-0.015em;color:#f7f6f2}" +
  ".tpf-goodbye{margin:2px 0 0;font-size:13px;line-height:1.4;color:rgba(247,246,242,0.48)}" +
  ".tpf-bottom-right{display:flex;flex-direction:column;align-items:flex-end;gap:4px;text-align:right}" +
  ".tpf-bottom-links{display:flex;align-items:center;gap:14px;font-size:12.5px;color:rgba(247,246,242,0.62)}" +
  ".tpf-bottom-links a{color:inherit;text-decoration:none;transition:color .25s ease}" +
  ".tpf-bottom-links a:hover{color:#c8743a}" +
  ".tpf-copy-line{margin:0;font-size:12px;line-height:1.4;color:rgba(247,246,242,0.38);letter-spacing:0.01em;white-space:nowrap}" +
  ".tpf-col{min-width:0}" +
  ".tpf-ct{margin:0 0 14px;font-size:10.5px;line-height:14px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:rgba(247,246,242,0.4)}" +
  ".tpf-ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}" +
  ".tpf-a{position:relative;display:inline-flex;align-items:center;gap:7px;padding:2px 0;font-size:14.5px;line-height:19px;color:rgba(247,246,242,0.85);text-decoration:none;" +
  "outline:none;border-radius:2px;transition:color .3s ease}" +
  ".tpf-a>b{font-weight:inherit;position:relative}" +
  ".tpf-a>b::after{content:'';position:absolute;left:0;right:0;bottom:-2px;height:1px;background:#c8743a;transform:scaleX(0);transform-origin:100% 50%;" +
  "transition:transform .45s cubic-bezier(.22,.8,.24,1)}" +
  ".tpf-a:hover,.tpf-a:focus-visible{color:#f7f6f2}" +
  ".tpf-a:hover>b::after,.tpf-a:focus-visible>b::after{transform:scaleX(1);transform-origin:0 50%}" +
  ".tpf-a:focus-visible{outline:2px solid #c8743a;outline-offset:3px}" +
  ".tpf-a[aria-current]{color:rgba(247,246,242,0.45)}.tpf-a[aria-current]>b::after{transform:scaleX(1);opacity:.6}" +
  ".tpf-badge{display:inline-grid;place-items:center;min-width:18px;height:16px;padding:0 5px;border-radius:999px;background:#102c77;color:#f7f6f2;font-size:10px;line-height:1;font-weight:500}" +
  ".tpf-copy,.tpf-bottom .tpf-col,.tpf-brand{transition:opacity .7s ease,transform .7s cubic-bezier(.22,.8,.24,1)}" +
  ".tpf-root:not(.is-in) .tpf-copy,.tpf-root:not(.is-in) .tpf-bottom .tpf-col,.tpf-root:not(.is-in) .tpf-brand{opacity:0;transform:translateY(14px)}" +
  ".tpf-bottom .tpf-col,.tpf-brand{transition-delay:calc(var(--i) * 80ms + 250ms)}" +
  "@container (max-width: 900px){.tpf-copy{grid-template-columns:minmax(0,1fr) minmax(0,46%);padding:36px 24px 0}.tpf-bottom{padding:44px 24px 32px}" +
  ".tpf-ul{gap:4px}.tpf-ct{margin-bottom:10px}}" +
  "@container (max-width: 759px){.tpf-root{--cw:clamp(98px,28cqw,172px)}" +
  ".tpf-card{--cx:var(--ncx);--rest:var(--nrest);--lift:var(--nlift)}.tpf-sticker{--cx:var(--ncx)}" +
  ".tpf-top{min-height:0}.tpf-copy{grid-template-columns:1fr;gap:14px;padding:42px 20px 0}.tpf-note{z-index:7}.tpf-p{max-width:none}" +
  ".tpf-stage{min-height:calc(var(--cw) * 1.48)}.tpf-hand{font-size:max(9.5px,calc(var(--cw) * .07));line-height:1.55;left:7%;right:3%;top:calc(var(--cw) * .16)}" +
  ".tpf-bottom{flex-direction:column;align-items:flex-start;gap:16px;padding:28px 20px}" +
  ".tpf-bottom-right{align-items:flex-start;text-align:left}" +
  ".tpf-brand{gap:12px}}" +
  "@media (prefers-reduced-motion: reduce){.tpf-card,.tpf-sticker,.tpf-copy,.tpf-bottom .tpf-col,.tpf-brand,.tpf-a>b::after,.tpf-face{transition:none!important}}";

/* 1 — System architecture chalk sketch */
function SketchArch() {
  return (
    <svg viewBox="0 0 200 320" aria-hidden="true" style={{ background: "#0e1526" }}>
      <g fill="none" stroke="#f7f6f2" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" opacity=".88">
        <path d="M28 34 L172 32 L174 78 L26 80 Z" />
        <path d="M26 116 L90 114 L92 164 L28 166 Z" />
        <path d="M110 116 L172 115 L173 163 L111 165 Z" />
        <path d="M56 204 L146 202 L147 254 L54 256 Z" />
        <path d="M62 80 L58 114 M138 80 L142 114" />
        <path d="M60 166 L82 202 M140 165 L120 202" />
      </g>
      <circle cx="152" cy="56" r="10" fill="none" stroke="#c8743a" strokeWidth="2" />
      <path d="M147 56 L151 60 L158 51" fill="none" stroke="#c8743a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <g fontFamily="'Gochi Hand','Comic Sans MS',cursive" fill="#f7f6f2">
        <text x="42" y="62" fontSize="18">client ui</text>
        <text x="42" y="146" fontSize="17">api</text>
        <text x="122" y="146" fontSize="16" opacity=".8">auth</text>
        <text x="72" y="236" fontSize="18">postgres</text>
        <text x="34" y="294" fontSize="18" fill="#c8743a" transform="rotate(-2 34 294)">end to end ✓</text>
      </g>
    </svg>
  );
}

/* 2 — Motion & easing curve chalk sketch */
function SketchMotion() {
  return (
    <svg viewBox="0 0 200 320" aria-hidden="true" style={{ background: "#141a2b" }}>
      <g fill="none" stroke="#f7f6f2" strokeWidth="1.5" strokeLinecap="round" opacity=".32">
        <path d="M28 50 L28 190 L172 190" />
        <path d="M28 96 L172 96 M28 143 L172 143" strokeDasharray="4 7" />
        <path d="M76 50 L76 190 M124 50 L124 190" strokeDasharray="4 7" />
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 188 C58 188 70 58 172 56" stroke="#c8743a" strokeWidth="3.2" />
        <path d="M28 188 L74 188 M172 56 L112 56" stroke="#f7f6f2" strokeWidth="1.5" strokeDasharray="3 5" opacity=".7" />
        <circle cx="74" cy="188" r="5" fill="#141a2b" stroke="#f7f6f2" strokeWidth="2" />
        <circle cx="112" cy="56" r="5" fill="#141a2b" stroke="#c8743a" strokeWidth="2" />
        <path d="M28 242 C46 218 64 266 84 242 C104 218 122 266 142 242 C156 226 168 246 174 240" stroke="#f7f6f2" strokeWidth="2" opacity=".75" />
      </g>
      <g fontFamily="'Gochi Hand','Comic Sans MS',cursive" fill="#f7f6f2">
        <text x="34" y="42" fontSize="16" opacity=".8">ease-out</text>
        <text x="128" y="210" fontSize="15" opacity=".65">60 fps</text>
        <text x="30" y="294" fontSize="18" fill="#c8743a" transform="rotate(-3 30 294)">feels alive</text>
      </g>
    </svg>
  );
}

/* 4 — Hero layout chalk sketch */
function SketchHero() {
  return (
    <svg viewBox="0 0 200 320" aria-hidden="true" style={{ background: "#0e172a" }}>
      <g fill="none" stroke="#f7f6f2" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" opacity=".88">
        <path d="M22 26 L176 24 L178 128 L24 130 Z" />
        <path d="M22 40 L177 38" />
        <circle cx="31" cy="32" r="2" />
        <circle cx="39" cy="32" r="2" />
        <path d="M38 62 L118 60 M38 74 L96 73" strokeWidth="3.2" />
        <path d="M38 96 L72 95 L72 110 L38 111 Z" />
        <path d="M128 58 L164 57 L165 116 L130 117 Z M130 117 L164 58" />
        <path d="M100 140 C98 162 102 178 98 196 M90 186 L98 198 L107 187" />
      </g>
      <g fill="none" stroke="#f7f6f2" strokeWidth="1.6" strokeLinecap="round" opacity=".48">
        <path d="M46 64 C60 60 70 66 84 62" />
      </g>
      <ellipse cx="62" cy="236" rx="44" ry="24" fill="none" stroke="#f7f6f2" strokeWidth="2" transform="rotate(-6 62 236)" opacity=".9" />
      <ellipse cx="148" cy="226" rx="34" ry="20" fill="none" stroke="#c8743a" strokeWidth="2" transform="rotate(4 148 226)" opacity=".95" />
      <path d="M122 212 L176 244 M176 210 L122 242" stroke="#c8743a" strokeWidth="2.4" strokeLinecap="round" opacity=".95" />
      <g fontFamily="'Gochi Hand','Comic Sans MS',cursive" fill="#f7f6f2">
        <text x="38" y="242" fontSize="17" transform="rotate(-6 62 236)">helix v2</text>
        <text x="130" y="231" fontSize="15" opacity=".7">v1</text>
        <text x="110" y="162" fontSize="13" opacity=".8">scroll</text>
        <text x="30" y="292" fontSize="19" fill="#c8743a" transform="rotate(-3 30 292)">ship it &#8594;</text>
      </g>
    </svg>
  );
}

/* 5 — Hand-drawn terminal build chalk sketch */
function SketchTerminal() {
  return (
    <svg viewBox="0 0 200 320" aria-hidden="true" style={{ background: "#0d1424" }}>
      <g fill="none" stroke="#f7f6f2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity=".86">
        <path d="M22 40 L178 38 L176 238 L24 240 Z" />
        <path d="M22 64 L178 62" />
        <circle cx="34" cy="52" r="2.4" fill="#c8743a" stroke="none" />
        <circle cx="46" cy="52" r="2.4" />
        <circle cx="58" cy="52" r="2.4" opacity=".5" />
        {/* Prompt chevron */}
        <path d="M36 96 L48 106 L36 116" stroke="#c8743a" strokeWidth="2.6" />
        {/* Command lines */}
        <path d="M58 106 L138 104" strokeWidth="2.6" />
        <path d="M36 142 L116 140" opacity=".6" />
        <path d="M36 164 L152 162" opacity=".45" />
        <path d="M36 186 L98 184" opacity=".6" />
        {/* Success check circle */}
        <circle cx="46" cy="214" r="9" stroke="#c8743a" strokeWidth="2" />
        <path d="M41 214 L45 218 L51 209" stroke="#c8743a" strokeWidth="2" />
      </g>
      <g fontFamily="'Gochi Hand','Comic Sans MS',cursive" fill="#f7f6f2">
        <text x="64" y="220" fontSize="16">built clean</text>
        <text x="32" y="286" fontSize="19" fill="#c8743a" transform="rotate(-2 32 286)">zero errors ✓</text>
      </g>
    </svg>
  );
}

/* 6 — Hand-drawn REST API / JSON response chalk sketch */
function SketchApi() {
  return (
    <svg viewBox="0 0 200 320" aria-hidden="true" style={{ background: "#111a2e" }}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Top method pill sketch */}
        <path d="M26 36 L82 34 L82 64 L26 66 Z" stroke="#c8743a" strokeWidth="2.2" />
        <path d="M96 50 L172 48" stroke="#f7f6f2" strokeWidth="2.4" opacity=".82" />
        {/* Big curly brace left */}
        <path d="M44 92 C32 92 32 108 32 126 C32 142 22 148 22 150 C22 152 32 158 32 174 C32 192 32 208 44 208" stroke="#c8743a" strokeWidth="2.4" />
        {/* Big curly brace right */}
        <path d="M156 92 C168 92 168 108 168 126 C168 142 178 148 178 150 C178 152 168 158 168 174 C168 192 168 208 156 208" stroke="#c8743a" strokeWidth="2.4" />
        {/* Key-value chalk bars */}
        <path d="M56 122 L88 121" stroke="#f7f6f2" strokeWidth="2.6" opacity=".88" />
        <path d="M98 121 L142 120" stroke="#c8743a" strokeWidth="2.6" />
        <path d="M56 152 L96 151" stroke="#f7f6f2" strokeWidth="2.4" opacity=".7" />
        <path d="M106 151 L138 150" stroke="#f7f6f2" strokeWidth="2.4" opacity=".48" />
        <path d="M56 182 L82 181" stroke="#f7f6f2" strokeWidth="2.4" opacity=".7" />
        <path d="M92 181 L144 180" stroke="#f7f6f2" strokeWidth="2.4" opacity=".55" />
        {/* Underline doodle */}
        <path d="M28 242 C72 238 126 246 172 240" stroke="#f7f6f2" strokeWidth="1.6" opacity=".35" />
      </g>
      <g fontFamily="'Gochi Hand','Comic Sans MS',cursive" fill="#f7f6f2">
        <text x="36" y="56" fontSize="16" fill="#c8743a">GET</text>
        <text x="34" y="282" fontSize="19" transform="rotate(-2 34 282)">200 ok · live</text>
        <text x="36" y="302" fontSize="13" opacity=".55">json &#8599;</text>
      </g>
    </svg>
  );
}

function Sticker() {
  const cup = "M40 46 L104 46 L97 118 C96 126 90 130 82 130 L62 130 C54 130 48 126 47 118 Z";
  return (
    <svg viewBox="0 0 150 150" aria-hidden="true">
      <g stroke="#f7f6f2" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" fill="#f7f6f2">
        <path d={cup} />
        <path d="M104 62 C122 60 124 92 101 96" fill="none" />
        <path d="M14 84 L64 70 L74 108 L24 122 Z" />
        <path d="M64 32 C58 24 68 18 62 8 M84 32 C78 24 88 18 82 8" fill="none" />
      </g>
      <g stroke="#0a0e1a" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
        <path d={cup} fill="#f7f6f2" />
        <path d="M40 46 C56 52 88 52 104 46" fill="none" />
        <path d="M104 62 C122 60 124 92 101 96" fill="none" />
        <circle cx="64" cy="70" r="3.6" fill="#0a0e1a" />
        <circle cx="86" cy="70" r="3.6" fill="#0a0e1a" />
        <path d="M66 84 C72 92 80 92 86 84" fill="none" />
        <path d="M64 32 C58 24 68 18 62 8 M84 32 C78 24 88 18 82 8" fill="none" strokeWidth="2.6" />
        <path d="M14 84 L64 70 L74 108 L24 122 Z" fill="#ffffff" />
        <path d="M14 84 L46 100 L64 70" fill="none" />
      </g>
      <circle cx="48" cy="96" r="4.6" fill="#c8743a" />
    </svg>
  );
}

function renderCardArt(kind: CardKind, note: string[]) {
  switch (kind) {
    case "sketch-arch":
      return <SketchArch />;
    case "sketch-motion":
      return <SketchMotion />;
    case "sketch-hero":
      return <SketchHero />;
    case "sketch-terminal":
      return <SketchTerminal />;
    case "sketch-api":
      return <SketchApi />;
    case "note":
      return (
        <>
          <span className="tpf-holes" aria-hidden="true">
            {Array.from({ length: 9 }, (_, k) => (
              <i key={k} />
            ))}
          </span>
          <span className="tpf-hand" aria-hidden="true">
            {note.map((l, k) => (
              <span key={k}>{l}</span>
            ))}
          </span>
        </>
      );
  }
}

export function TuckPileFooter({
  headline = ["Good software doesn’t", "announce itself."],
  intro = "Full-stack platforms, considered interfaces, and motion built to hold up under real traffic. Hover any sketch below — lift the note if you want to send a mail straight away.",
  note = ["Ahmed Ayoub", "Full-stack · PKT", "Lift me, there is", "a letter for you"],
  email = "ahmed42.dev@gmail.com",
  logoSrc = "/logo.png",
  columns = DEFAULT_COLUMNS,
  tagline = ["It just holds up", "under load.", "Built from scratch."],
  height = "auto",
  onLogoClick,
  className,
  style,
}: TuckPileFooterProps) {
  const root = useRef<HTMLElement | null>(null);
  const stage = useRef<HTMLDivElement | null>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [inView, setInView] = useState(false);
  const [arriving, setArriving] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const [settling, setSettling] = useState<number[]>([]);
  const [year, setYear] = useState(2026);
  const timers = useRef<Map<number, number>>(new Map());
  const prevUp = useRef<Set<number>>(new Set());

  useEffect(() => {
    setYear(new Date().getFullYear());
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setInView(true);
      setArriving(false);
      return;
    }
    let t = 0;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
          t = window.setTimeout(() => setArriving(false), 1500);
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  const isUp = (i: number) => inView && (hover === i || focus === i || pinned === i);

  const upKey = PILE.map((_, i) => (isUp(i) ? 1 : 0)).join("");
  useEffect(() => {
    const now = new Set<number>();
    PILE.forEach((_, i) => {
      if (upKey[i] === "1") now.add(i);
    });
    prevUp.current.forEach((i) => {
      if (now.has(i)) return;
      setSettling((s) => (s.includes(i) ? s : [...s, i]));
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const old = timers.current.get(i);
      if (old) window.clearTimeout(old);
      timers.current.set(
        i,
        window.setTimeout(() => {
          setSettling((s) => s.filter((x) => x !== i));
          timers.current.delete(i);
        }, 60),
      );
    });
    now.forEach((i) => {
      const old = timers.current.get(i);
      if (old) window.clearTimeout(old);
      timers.current.delete(i);
      const el = cards.current[i];
      if (el) {
        el.style.setProperty("--tilt", "0deg");
        el.style.setProperty("--shift", "0px");
      }
    });
    if (now.size) setSettling((s) => s.filter((x) => !now.has(x)));
    prevUp.current = now;
  }, [upKey]);

  useEffect(() => {
    const map = timers.current;
    return () => map.forEach((t) => window.clearTimeout(t));
  }, []);

  const onMove = (e: RPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const i = hover ?? pinned;
    if (i == null) return;
    const el = cards.current[i];
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cw = el.offsetWidth;
    const { tilt, shift } = leanFor((e.clientX - (r.left + r.width / 2)) / cw, cw);
    el.style.setProperty("--tilt", tilt.toFixed(2) + "deg");
    el.style.setProperty("--shift", shift.toFixed(1) + "px");
  };

  const enter = (i: number) => (e: RPointerEvent) => {
    if (e.pointerType === "mouse") setHover(i);
  };
  const leave = (i: number) => (e: RPointerEvent) => {
    if (e.pointerType === "mouse") setHover((h) => (h === i ? null : h));
  };

  const noteIndex = PILE.findIndex((c) => c.kind === "note");
  const noteUp = isUp(noteIndex);
  const rootCls = [
    "tpf-root",
    inView ? "is-in" : "",
    inView && arriving ? "is-intro" : "",
    className || "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <footer
      ref={root}
      className={rootCls}
      style={{
        minHeight: height,
        background: "#070a12",
        color: "#f7f6f2",
        ...style,
      }}
      aria-label="Site footer"
    >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Gochi+Hand&display=swap"
      />
      <style>{CSS}</style>

      <div className="tpf-top">
        <div className="tpf-copy">
          <h2 className="tpf-h">
            <span>{headline[0]}</span>
            <span>{headline[1]}</span>
          </h2>
          <p className="tpf-p">{intro}</p>
        </div>

        <div className="tpf-stage" ref={stage} onPointerMove={onMove}>
          {PILE.map((c, i) => {
            const vars = {
              "--wcx": c.cx,
              "--ncx": c.ncx,
              "--wrest": c.rest,
              "--nrest": c.nrest,
              "--wlift": c.lift,
              "--nlift": c.nlift,
              "--rr": c.rr,
              "--lr": c.lr,
              "--dx": c.dx,
              "--z": c.z,
              "--i": i,
            } as CSSProperties;
            const up = isUp(i);
            const cls = [
              "tpf-card",
              c.kind === "note" ? "tpf-note" : "tpf-sketch",
              up ? "is-up" : "",
              !up && settling.includes(i) ? "is-settling" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <button
                key={c.id}
                type="button"
                ref={(el) => {
                  cards.current[i] = el;
                }}
                className={cls}
                style={vars}
                aria-pressed={pinned === i}
                aria-label={c.label}
                data-cursor={c.kind === "note" ? "Lift" : "View"}
                onPointerEnter={enter(i)}
                onPointerLeave={leave(i)}
                onFocus={() => setFocus(i)}
                onBlur={() => setFocus((f) => (f === i ? null : f))}
                onClick={() => setPinned((p) => nextPin(p, i))}
                onTransitionEnd={(e) => {
                  if (
                    e.target === e.currentTarget &&
                    e.propertyName === "transform" &&
                    !e.currentTarget.classList.contains("is-up")
                  ) {
                    setSettling((s) => (s.includes(i) ? s.filter((x) => x !== i) : s));
                  }
                }}
              >
                <span className="tpf-face">{renderCardArt(c.kind, note)}</span>
              </button>
            );
          })}

          <a
            className={"tpf-sticker" + (noteUp ? " is-up" : "")}
            style={{ "--wcx": PILE[noteIndex].cx, "--ncx": PILE[noteIndex].ncx } as CSSProperties}
            href={"mailto:" + email}
            aria-label={"Email Ahmed Ayoub at " + email}
            data-cursor="Mail"
            tabIndex={noteUp ? 0 : -1}
            onPointerEnter={enter(noteIndex)}
            onPointerLeave={leave(noteIndex)}
            onFocus={() => setFocus(noteIndex)}
            onBlur={() => setFocus((f) => (f === noteIndex ? null : f))}
          >
            <Sticker />
          </a>
        </div>
      </div>

      <div className="tpf-bottom">
        <div className="tpf-brand" style={{ "--i": 0 } as CSSProperties}>
          <button
            type="button"
            className="tpf-mark"
            onClick={onLogoClick}
            aria-label="Back to top"
            data-cursor="Top"
          >
            <Image
              src={logoSrc}
              alt="Ahmed Ayoub"
              width={32}
              height={32}
              className="h-7 w-7 object-contain mix-blend-screen grayscale contrast-[2] invert md:h-8 md:w-8"
            />
          </button>

          <div>
            <p className="tpf-tag">{tagline.slice(0, 2).join(" ")}</p>
            <p className="tpf-goodbye">
              Thanks for scrolling all the way down — see you in the inbox.
            </p>
          </div>
        </div>

        <div className="tpf-bottom-right">
          <div className="tpf-bottom-links">
            <a href={"mailto:" + email}>{email}</a>
            <a
              href="https://github.com/AhmedAyoub5757"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://medium.com/@kkahmed5757"
              target="_blank"
              rel="noopener noreferrer"
            >
              Medium
            </a>
          </div>
          <p className="tpf-copy-line">© {year} Ahmed Ayoub</p>
        </div>
      </div>
    </footer>
  );
}

export default TuckPileFooter;
