'use client'

/**
 * Exploded Stack: an isometric ceramic stack (pure SVG) that springs apart into five plates, each linked by a
 * connector to a card with a title, a line of outputs, an icon and up to three app marks. Opens on hover (tap on
 * touch), on click, or stays open; tilts toward the cursor, floats, and honours prefers-reduced-motion.
 *
 * Dependencies: react, motion, lucide-react.
 *
 * Usage:
 * <ExplodedStack label="How it works" stages={[{ title: 'Sources', outputs: 'Apps · Data', icon: 'cable' }, …]} />
 */
import { createContext, useContext, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import type { ComponentProps, CSSProperties, MouseEvent, PointerEvent, ReactElement, ReactNode, SVGProps } from 'react'

// Third-party Imports
import type { AnimationPlaybackControls, MotionValue } from 'motion/react'
import { animate, domAnimation, LazyMotion, m, useInView, useMotionValue, useSpring, useTransform } from 'motion/react'
import {
  Cable,
  ChartNoAxesColumnIncreasing,
  Cloud,
  Code,
  Database,
  FilePen,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow
} from 'lucide-react'

type ClassValue = string | false | null | undefined

/** Joins class names, skipping empty ones */
const cn = (...classes: ClassValue[]) => classes.filter(Boolean).join(' ')

/** The small mark beside a stage's outputs */
export type ExplodedStackIcon =
  | 'cable'
  | 'file-pen'
  | 'workflow'
  | 'chart'
  | 'database'
  | 'shield'
  | 'server'
  | 'cloud'
  | 'layers'
  | 'sparkles'
  | 'users'
  | 'code'
  | 'none'

/** A built-in brand mark shown on a stage's card */
export type ExplodedStackApp =
  | 'none'
  | 'slack'
  | 'github'
  | 'salesforce'
  | 'google-slides'
  | 'notion'
  | 'google-drive'
  | 'zapier'
  | 'airtable'
  | 'openai'
  | 'gemini'
  | 'claude'
  | 'google-sheets'
  | 'google-analytics'
/** The mark raised on the top plate */
export type ExplodedStackMark = 'leaves' | 'ring' | 'hexagon' | 'spark' | 'bolt' | 'shield' | 'none'

/** How the stack comes apart: hovering the core (a tap on touch), a click, or always apart */
export type ExplodedStackTrigger = 'hover' | 'click' | 'open'

/** One stage: a plate of the stack and the card beside it */
export interface ExplodedStackStage {
  /** The card's title. */
  title?: string

  /** The line under the title. Empty hides it. */
  outputs?: string

  /** The mark beside the outputs (not shown on the middle, main card). Default: none. */
  icon?: ExplodedStackIcon

  /** First app mark on the card. Default: none. */
  firstApp?: ExplodedStackApp

  /** Second app mark on the card. Default: none. */
  secondApp?: ExplodedStackApp

  /** Third app mark on the card. Default: none. */
  thirdApp?: ExplodedStackApp
}

/** The cards' typeface. The component does not load fonts: add the font to your app. */
export interface ExplodedStackFont {
  /** CSS font family name. Empty inherits the surrounding font (your theme's sans font). */
  fontFamily?: string
}

/** Props for ExplodedStack. It fills its container's width up to `maxWidth` and keeps a 1060:700 aspect ratio. */
export interface ExplodedStackProps extends Omit< ComponentProps< 'div'>, 'color' | 'children'> {
  /** Surface behind the stack. Any CSS colour. Default `transparent` (sits on your page). */
  backgroundColor?: string

  /** Seam light, top-plate mark, connector nodes and card icons. Any CSS colour. Default `#ff7a2f`. */
  accentColor?: string

  /** Lit top faces of the ceramic plates. Any CSS colour. Default `#ffffff`. */
  plateColor?: string

  /** Colour the plates' sides, edges and shadows darken toward. Any CSS colour. Default `#7c7566`. */
  plateShadeColor?: string

  /** Fill of the stage cards. Any CSS colour. Default: `--color-card` at 82% opacity. */
  cardColor?: string

  /** Card titles, and the GitHub and OpenAI marks. Any CSS colour. Default `var(--color-foreground)`. */
  textColor?: string

  /** Card numbers and outputs. Any CSS colour. Default `var(--color-muted-foreground)`. */
  mutedColor?: string

 /**
   * Up to five stages, bottom plate to top; the third is the main one. A missing stage leaves its plate without a
   * card. Default `[]`.
   */
  stages?: ExplodedStackStage[]

  /** Tag on the main (third) card. Empty hides it. Default `''`. */
  mainTag?: string

  /** Cards' and plate numbers' typeface. Default: inherited font. */
  font?: ExplodedStackFont

  /** Accessible name of the stack's toggle and of the stage list. Default `'Exploded stack'`. */
  label?: string

  /** How the stack comes apart: `hover` (tap on touch), `click` toggles, `open` stays apart. Default `'hover'`. */
  trigger?: ExplodedStackTrigger

  /** Cycles a highlighted "active" stage automatically while nothing is hovered. Default `true`. */
  autoCycle?: boolean

  /** Seconds spent on each stage before the highlight moves to the next one. Default `2.2`. */
  autoCycleInterval?: number

  /** Tilt toward the cursor, in degrees; 0 for none. Default `3.5`. */
  tilt?: number

  /** Vertical float distance, in px; 0 holds still. Default `10`. */
  floatDistance?: number

  /** Seconds for one float, up or down. Default `6.5`. */
  floatDuration?: number

  /** Stiffness of the spring that opens the stack; higher is quicker. Default `105`. */
  stiffness?: number

  /** Damping of that spring; higher settles with less bounce. Default `25`. */
  damping?: number

  /** Delay between neighbouring plates, as a share of the opening (0–0.15); 0 moves them together. Default `0.05`. */
  stagger?: number

  /** Seconds for a bead to run from a card to its plate while open. Default `1.6`. */
  beadDuration?: number

  /** Seconds a bead rests at its plate before running again. Default `1.4`. */
  beadPause?: number

  /** Beads run along the connectors while open. Default `true`. */
  showBeads?: boolean

  /** Stage numbers engraved on the plates. Default `true`. */
  showNumbers?: boolean

  /** Soft shadow under the stack. Default `true`. */
  showShadow?: boolean

  /** Strength of the seam's glow and the main plate's light, 0–100; 0 turns it off. Default `100`. */
  glow?: number
/** Seconds for one breath of the seam's glow. Default `9.6`. */
  pulseDuration?: number

  /** Widest the component grows, in px; it scales down to fit narrower containers. Default `1060`. */
  maxWidth?: number

  /** Mark raised on the top plate. Default `'leaves'`. */
  mark?: ExplodedStackMark

  /** Forces reduced motion on (`true`) or off (`false`). Default: follows `prefers-reduced-motion`. */
  reducedMotion?: boolean
}

/* ---------------------------------------------------------------------------------------------- */
/* Isometric geometry, in a 1000-unit artboard                                                      */
/* ---------------------------------------------------------------------------------------------- */

const ISO_X = 0.866
const ISO_Y = 0.5
const CX = 500

type SlabType = {
  // Half the side of the square footprint
  half: number

  // Corner radius of the footprint
  radius: number

  // Screen y of the top face's centre
  top: number

  // Vertical thickness
  depth: number
}

type Point = [number, number]

// The stack at rest, bottom to top, with the lit seam between the base and mid slabs
const BASE: SlabType = { half: 168, radius: 40, top: 475, depth: 34 }
const SEAM_GAP = 9
const MID: SlabType = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 }
const CAP: SlabType = { half: 101, radius: 28, top: MID.top - 14, depth: 14 }
const SEAM: SlabType = { half: MID.half - 2, radius: MID.radius - 2, top: MID.top + MID.depth - 1, depth: SEAM_GAP + 1 }

const project = (x: number, y: number, cx = CX, cy = 500): Point => [cx + (x - y) * ISO_X, cy + (x + y) * ISO_Y]

// A rounded square in plane coordinates, walked once around
const footprint = (half: number, radius: number, steps = 14): Point[] => {
  const r = Math.min(radius, half)
  const c = half - r
  const pts: Point[] = []
for (const [ox, oy, start] of [
    [c, c, 0],
    [-c, c, 90],
    [-c, -c, 180],
    [c, -c, 270]
  ]) {
    for (let i = 0; i <= steps; i++) {
      const a = ((start + (90 * i) / steps) * Math.PI) / 180

      pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)])
    }
  }

  return pts
}

const toPath = (pts: Point[]) => `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`

const topPath = (slab: SlabType, inset = 0, dy = 0) => {
  const radius = Math.max(slab.radius - inset, 1)

  return toPath(footprint(slab.half - inset, radius).map(([x, y]) => project(x, y, CX, slab.top + dy)))
}

// A vertically extruded convex shape is the convex hull of its top and bottom outlines
const hull = (points: Point[]): Point[] => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const cross = (o: Point, a: Point, b: Point) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

  const build = (list: Point[]) => {
    const out: Point[] = []

    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop()
      out.push(p)
    }

    out.pop()

    return out
  }

  return [...build(pts), ...build([...pts].reverse())]
}

const bodyPath = (slab: SlabType) => {
  const outline = footprint(slab.half, slab.radius)
  const upper = outline.map(([x, y]) => project(x, y, CX, slab.top))
  const lower = outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth))

  return toPath(hull([...upper, ...lower]))
}

// A point on one of the two visible side faces: u runs along the face, v down its thickness
const facePoint = (slab: SlabType, side: 'left' | 'right', u: number, v: number): Point => {
  const [x, y] =
    side === 'left'
      ? project(-slab.half + 2 * slab.half * u, slab.half, CX, slab.top)
      : project(slab.half, slab.half - 2 * slab.half * u, CX, slab.top)

  return [x, y + slab.depth * v]
}

// Lays a local rectangle onto a side face, or onto a top plane
const FACE_MATRIX = {
  left: `${ISO_X} ${ISO_Y} 0 1`,
  right: `${ISO_X} ${-ISO_Y} 0 1`,
  top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`
}

/* ---------------------------------------------------------------------------------------------- */
/* The exploded layout                                                                             */
/* ---------------------------------------------------------------------------------------------- */

// The five plates, bottom to top, cut from the three slabs so that together they are the resting object exactly
const PLATES: SlabType[] = [
  { ...BASE, top: BASE.top + 17, depth: 17 },
  { ...BASE, top: BASE.top, depth: 17 },
  MID,
  { ...CAP, top: CAP.top + 7, depth: 7 },
  { ...CAP, top: CAP.top, depth: 7 }
]

const MAIN = 2
// Spacing of the plates once apart, the main plate's extra lift, and the top plate's height, in artboard units
const GAP = 94
const MAIN_LIFT = 12
const TOP_PLATE_Y = 230

// Each plate's size once apart, as a share of its stacked size: every corner ends the same distance from the centre
const SCALES = [0.63, 0.62, 0.7, 1.07, 1.06]

// Extra side thickness each plate grows once apart, so the thin cap plates read as solid
const SKIRT = [0, 4, 0, 10, 10]

const TARGET_TOPS = PLATES.map((_, i) => TOP_PLATE_Y + (PLATES.length - 1 - i) * GAP - (i === MAIN ? MAIN_LIFT : 0))
const TRAVEL = PLATES.map((slab, i) => TARGET_TOPS[i] - slab.top)

// Bottom to top, the cards alternate sides, starting on the right
const SIDES = ['right', 'left', 'right', 'left', 'right'] as const

// The cards, in % of the artboard's width per side; the inner edge clears the opened plates' corners
const CARD_BOX = { left: { edge: -2, width: 31 }, right: { edge: 0, width: 29 } }

// Cards start this many px toward the core and ease out to this many px past their spot
const CARD_REST_INSET = 10
const CARD_OUTWARD = 2

const clamp = (v: number) => Math.min(1, Math.max(0, v))

// One plate's progress: the main plate leads and the others follow at a stagger
const plateProgress = (i: number, p: number, stagger: number) => {
  const delay = Math.abs(i - MAIN) * stagger

  return clamp((p - delay) / (1 - delay))
}

// Screen x of a plate's side corner tip once apart, and the height of that corner
const tipX = (i: number) => {
  const { half, radius } = PLATES[i]

  return CX + (SIDES[i] === 'right' ? 1 : -1) * 0.866 * (2 * half - 0.586 * radius) * SCALES[i]
}

const cornerY = (i: number) => TARGET_TOPS[i] + PLATES[i].depth / 2

// The perspective, in px, of the layers the plates and the cards tilt in
const PERSPECTIVE = 1400

const cardInnerEdge = (i: number) => {
  const { edge, width } = CARD_BOX[SIDES[i]]

  return SIDES[i] === 'left' ? (edge + width) * 10 : (100 - edge - width) * 10
}

/**
 * The part of the artboard that is drawn: the stack apart, its cards and the shadow, with room for the float and
 * tilt. The component's box is this window; everything inside is placed in the 1000-unit artboard.
 */
const VIEW = { x: -30, y: 90, width: 1060, height: 700 }

const BOARD_STYLE = {
  left: `${(-VIEW.x / VIEW.width) * 100}%`,
  top: `${(-VIEW.y / VIEW.height) * 100}%`,
  width: `${(1000 / VIEW.width) * 100}%`
}

/* ---------------------------------------------------------------------------------------------- */
/* Defaults                                                                                        */
/* ---------------------------------------------------------------------------------------------- */

const DEFAULT_CARD_COLOR = 'color-mix(in oklab, var(--color-card, #ffffff) 82%, transparent)'

const STAGE_COUNT = 5

const DEFAULT_FONT: ExplodedStackFont = {}

const ICONS = {
  cable: Cable,
  'file-pen': FilePen,
  workflow: Workflow,
  chart: ChartNoAxesColumnIncreasing,
  database: Database,
  shield: ShieldCheck,
  server: Server,
  cloud: Cloud,
  layers: Layers,
  sparkles: Sparkles,
  users: Users,
  code: Code
}

/* ---------------------------------------------------------------------------------------------- */
/* App marks, from Iconify's open logo sets                                                        */
/* ---------------------------------------------------------------------------------------------- */

type LogoProps = SVGProps< SVGSVGElement>

// The Slack brand mark, from Iconify's open logo sets, in its own colours.
const SlackLogo = (props: LogoProps) => {
  return (
    <svg viewBox='0 0 256 256' aria-hidden {...props}>
      <path
        fill='#e01e5a'
        d='M53.841 161.32c0 14.832-11.987 26.82-26.819 26.82S.203 176.152.203 161.32c0-14.831 11.987-26.818 26.82-26.818H53.84zm13.41 0c0-14.831 11.987-26.818 26.819-26.818s26.819 11.987 26.819 26.819v67.047c0 14.832-11.987 26.82-26.82 26.82c-14.83 0-26.818-11.988-26.818-26.82z'
      />
      <path
        fill='#36c5f0'
        d='M94.07 53.638c-14.832 0-26.82-11.987-26.82-26.819S79.239 0 94.07 0s26.819 11.987 26.819 26.819v26.82zm0 13.613c14.832 0 26.819 11.987 26.819 26.819s-11.987 26.819-26.82 26.819H26.82C11.987 120.889 0 108.902 0 94.069c0-14.83 11.987-26.818 26.819-26.818z'
      />
      <path
        fill='#2eb67d'
        d='M201.55 94.07c0-14.832 11.987-26.82 26.818-26.82s26.82 11.988 26.82 26.82s-11.988 26.819-26.82 26.819H201.55zm-13.41 0c0 14.832-11.988 26.819-26.82 26.819c-14.831 0-26.818-11.987-26.818-26.82V26.82C134.502 11.987 146.489 0 161.32 0s26.819 11.987 26.819 26.819z'
      />
      <path
        fill='#ecb22e'
        d='M161.32 201.55c14.832 0 26.82 11.987 26.82 26.818s-11.988 26.82-26.82 26.82c-14.831 0-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831 0-26.818-11.988-26.818-26.82c0-14.831 11.987-26.818 26.819-26.818h67.25c14.832 0 26.82 11.987 26.82 26.819s-11.988 26.819-26.82 26.819z'
      />
    </svg>
  )
}
// The GitHub brand mark, from Iconify's open logo sets, in the text colour (near-black, light after dark).
const GithubLogo = (props: LogoProps) => {
  return (
    <svg viewBox='0 0 256 250' aria-hidden {...props}>
      <path
        fill='currentColor'
        d='M128.001 0C57.317 0 0 57.307 0 128.001c0 56.554 36.676 104.535 87.535 121.46c6.397 1.185 8.746-2.777 8.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61 7.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902 19.621 13.19 19.621 13.19c11.417 19.568 29.945 13.911 37.249 10.64c1.149-8.272 4.466-13.92 8.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975 5-25.394 13.188-34.358c-1.329-3.224-5.71-16.242 1.24-33.874c0 0 10.749-3.44 35.21 13.121c10.21-2.836 21.16-4.258 32.038-4.307c10.878.049 21.837 1.47 32.066 4.307c24.431-16.56 35.165-13.12 35.165-13.12c6.967 17.63 2.584 30.65 1.255 33.873c8.207 8.964 13.173 20.383 13.173 34.358c0 49.163-29.944 59.988-58.447 63.157c4.591 3.972 8.682 11.762 8.682 23.704c0 17.126-.148 30.91-.148 35.126c0 3.407 2.304 7.398 8.792 6.14C219.37 232.5 256 184.537 256 128.002C256 57.307 198.691 0 128.001 0m-80.06 182.34c-.282.636-1.283.827-2.194.39c-.929-.417-1.45-1.284-1.15-1.922c.276-.655 1.279-.838 2.205-.399c.93.418 1.46 1.293 1.139 1.931m6.296 5.618c-.61.566-1.804.303-2.614-.591c-.837-.892-.994-2.086-.375-2.66c.63-.566 1.787-.301 2.626.591c.838.903 1 2.088.363 2.66m4.32 7.188c-.785.545-2.067.034-2.86-1.104c-.784-1.138-.784-2.503.017-3.05c.795-.547 2.058-.055 2.861 1.075c.782 1.157.782 2.522-.019 3.08m7.304 8.325c-.701.774-2.196.566-3.29-.49c-1.119-1.032-1.43-2.496-.726-3.27c.71-.776 2.213-.558 3.315.49c1.11 1.03 1.45 2.505.701 3.27m9.442 2.81c-.31 1.003-1.75 1.459-3.199 1.033c-1.448-.439-2.395-1.613-2.103-2.626c.301-1.01 1.747-1.484 3.207-1.028c1.446.436 2.396 1.602 2.095 2.622m10.744 1.193c.036 1.055-1.193 1.93-2.715 1.95c-1.53.034-2.769-.82-2.786-1.86c0-1.065 1.202-1.932 2.733-1.958c1.522-.03 2.768.818 2.768 1.868m10.555-.405c.182 1.03-.875 2.088-2.387 2.37c-1.485.271-2.861-.365-3.05-1.386c-.184-1.056.893-2.114 2.376-2.387c1.514-.263 2.868.356 3.061 1.403'
      />
    </svg>
  )
}
// The Salesforce brand mark, from Iconify's open logo sets, in its own colours.
const SalesforceLogo = (props: LogoProps) => {
  return (
    <svg viewBox='0 0 256 180' aria-hidden {...props}>
      <path
        fill='#00a1e0'
        d='M106.553 19.651c8.248-8.594 19.731-13.924 32.43-13.924c16.883 0 31.612 9.414 39.455 23.389a54.5 54.5 0 0 1 22.3-4.74c30.449 0 55.134 24.9 55.134 55.615c0 30.719-24.685 55.62-55.134 55.62a54.7 54.7 0 0 1-10.86-1.083c-6.908 12.321-20.07 20.645-35.178 20.645a40.1 40.1 0 0 1-17.632-4.058c-7.002 16.47-23.316 28.019-42.33 28.019c-19.8 0-36.674-12.529-43.152-30.1c-2.83.602-5.763.915-8.772.915c-23.574 0-42.686-19.308-42.686-43.13a43.2 43.2 0 0 1 21.345-37.36a49.4 49.4 0 0 1-4.088-19.727C17.385 22.336 39.626.128 67.06.128c16.106 0 30.42 7.658 39.494 19.523'
      />
      <path
        fill='#fff'
        d='M37.17 92.956c-.16.419.058.506.11.58c.48.349.968.6 1.46.88c2.609 1.385 5.071 1.79 7.647 1.79c5.246 0 8.503-2.79 8.503-7.283v-.087c0-4.153-3.676-5.662-7.126-6.75l-.448-.147c-2.601-.845-4.845-1.573-4.845-3.286v-.09c0-1.465 1.311-2.544 3.344-2.544c2.259 0 4.94.75 6.667 1.705c0 0 .506.328.692-.164c.102-.262.976-2.615 1.068-2.87c.098-.277-.077-.481-.255-.59c-1.971-1.2-4.696-2.019-7.516-2.019l-.525.004c-4.801 0-8.153 2.9-8.153 7.057v.087c0 4.383 3.698 5.803 7.162 6.794l.558.172c2.524.775 4.7 1.442 4.7 3.22v.087c0 1.625-1.414 2.835-3.695 2.835c-.885 0-3.708-.018-6.758-1.946c-.368-.215-.583-.371-.867-.542c-.15-.095-.524-.26-.688.236zm76.8 0c-.16.419.058.506.11.58c.48.349.968.6 1.46.88c2.608 1.385 5.071 1.79 7.647 1.79c5.246 0 8.503-2.79 8.503-7.283v-.087c0-4.153-3.676-5.662-7.126-6.75l-.448-.147c-2.601-.845-4.846-1.573-4.846-3.286v-.09c0-1.465 1.312-2.544 3.345-2.544c2.259 0 4.94.75 6.667 1.705c0 0 .506.328.692-.164c.102-.262.976-2.615 1.067-2.87c.099-.277-.076-.481-.255-.59c-1.97-1.2-4.696-2.019-7.515-2.019l-.525.004c-4.802 0-8.153 2.9-8.153 7.057v.087c0 4.383 3.697 5.803 7.162 6.794l.557.172c2.525.775 4.704 1.442 4.704 3.22v.087c0 1.625-1.418 2.835-3.698 2.835a12.4 12.4 0 0 1-6.758-1.946c-.368-.215-.587-.364-.863-.542c-.095-.062-.54-.234-.693.236zm52.429-8.799c0 2.54-.474 4.54-1.406 5.953c-.922 1.4-2.317 2.08-4.263 2.08c-1.949 0-3.337-.677-4.244-2.08c-.918-1.41-1.384-3.413-1.384-5.953c0-2.535.466-4.532 1.384-5.93c.907-1.385 2.295-2.059 4.244-2.059c1.946 0 3.34.674 4.266 2.058c.93 1.4 1.403 3.396 1.403 5.931m4.379-4.707c-.43-1.453-1.1-2.735-1.993-3.803c-.893-1.071-2.022-1.93-3.363-2.557c-1.337-.623-2.918-.94-4.692-.94c-1.778 0-3.359.317-4.696.94c-1.34.626-2.47 1.486-3.366 2.557c-.889 1.071-1.56 2.354-1.993 3.803c-.426 1.447-.64 3.028-.64 4.707c0 1.68.214 3.265.64 4.707c.434 1.45 1.1 2.732 1.997 3.804a9.4 9.4 0 0 0 3.362 2.535c1.34.609 2.918.918 4.696.918c1.774 0 3.352-.31 4.692-.918a9.4 9.4 0 0 0 3.363-2.535c.893-1.068 1.563-2.35 1.993-3.804c.43-1.446.645-3.03.645-4.707c0-1.675-.215-3.26-.645-4.707m35.959 12.063c-.145-.426-.557-.266-.557-.266c-.637.244-1.315.47-2.036.583a16 16 0 0 1-2.401.171c-2.12 0-3.804-.63-5.01-1.876c-1.209-1.246-1.887-3.26-1.88-5.986c.008-2.48.606-4.346 1.68-5.767c1.068-1.413 2.692-2.138 4.86-2.138c1.807 0 3.184.207 4.627.663c0 0 .346.15.51-.303c.382-1.063.667-1.825 1.075-2.994c.116-.332-.168-.474-.27-.514c-.568-.222-1.909-.583-2.922-.736c-.947-.145-2.054-.222-3.286-.222c-1.84 0-3.479.313-4.882.94c-1.399.623-2.586 1.483-3.526 2.554s-1.654 2.353-2.131 3.803c-.474 1.446-.714 3.035-.714 4.714c0 3.632.98 6.569 2.914 8.718c1.938 2.157 4.85 3.253 8.645 3.253c2.244 0 4.547-.455 6.2-1.107c0 0 .318-.153.18-.521zm7.663-9.788c.207-1.41.597-2.583 1.198-3.497c.907-1.388 2.291-2.15 4.237-2.15c1.945 0 3.231.765 4.153 2.15c.612.914.878 2.138.983 3.497zm14.743-3.1c-.372-1.403-1.294-2.82-1.898-3.468c-.955-1.028-1.887-1.746-2.813-2.146a10.8 10.8 0 0 0-4.248-.86c-1.85 0-3.53.31-4.892.95c-1.366.642-2.514 1.516-3.414 2.606c-.9 1.085-1.577 2.379-2.007 3.847c-.434 1.46-.652 3.053-.652 4.732c0 1.709.226 3.3.674 4.732c.451 1.443 1.173 2.715 2.15 3.767c.972 1.06 2.225 1.891 3.726 2.47c1.49.576 3.3.875 5.38.871c4.281-.015 6.537-.969 
7.465-1.483c.164-.09.321-.251.124-.71l-.969-2.714c-.145-.405-.557-.255-.557-.255c-1.06.393-2.568 1.1-6.084 1.093c-2.299-.004-4.004-.682-5.071-1.742c-1.097-1.085-1.632-2.68-1.727-4.932l14.824.014s.39-.007.43-.386c.014-.16.51-3.046-.441-6.386m-133.46 3.1c.211-1.41.597-2.583 1.199-3.497c.907-1.388 2.291-2.15 4.236-2.15c1.946 0 3.232.765 4.157 2.15c.609.914.875 2.138.98 3.497zm14.74-3.1c-.372-1.403-1.29-2.82-1.895-3.468c-.954-1.028-1.887-1.746-2.812-2.146a10.8 10.8 0 0 0-4.248-.86c-1.847 0-3.53.31-4.892.95c-1.367.642-2.514 1.516-3.414 2.606c-.9 1.085-1.577 2.379-2.007 3.847c-.43 1.46-.652 3.053-.652 4.732c0 1.709.225 3.3.674 4.732c.451 1.443 1.173 2.715 2.149 3.767c.973 1.06 2.226 1.891 3.727 2.47c1.49.576 3.3.875 5.38.871c4.281-.015 6.536-.969 7.465-1.483c.164-.09.32-.251.124-.71l-.965-2.714c-.15-.405-.561-.255-.561-.255c-1.06.393-2.565 1.1-6.088 1.093c-2.295-.004-4-.682-5.067-1.742c-1.097-1.085-1.633-2.68-1.727-4.932l14.823.014s.39-.007.43-.386c.015-.16.51-3.046-.444-6.386M63.642 91.431c-.58-.462-.66-.579-.856-.878c-.292-.455-.441-1.104-.441-1.927c0-1.304.43-2.24 1.322-2.87c-.01.003 1.275-1.112 4.3-1.072c2.123.03 4.021.343 4.021.343v6.74h.004s-1.884.404-4.004.531c-3.017.182-4.357-.87-4.346-.867m5.898-10.415c-.601-.044-1.38-.07-2.313-.07c-1.272 0-2.5.16-3.65.47a9.5 9.5 0 0 0-3.097 1.436a7.15 7.15 0 0 0-2.15 2.444c-.524.977-.79 2.128-.79 3.417c0 1.312.225 2.452.677 3.385a6.1 6.1 0 0 0 1.935 2.317c.823.601 1.84 1.042 3.02 1.308c1.162.266 2.48.4 3.923.4c1.52 0 3.035-.123 4.503-.375a94 94 0 0 0 3.734-.721c.492-.117 1.039-.266 1.039-.266c.368-.091.338-.485.338-.485l-.007-13.555c0-2.973-.794-5.177-2.357-6.543c-1.555-1.363-3.847-2.051-6.809-2.051c-1.11 0-2.9.153-3.97.368c0 0-3.24.626-4.573 1.668c0 0-.291.182-.131.59l1.05 2.82c.13.364.484.24.484.24s.113-.043.244-.12c2.852-1.552 6.459-1.504 6.459-1.504c1.603 0 2.834.32 3.665.958c.809.619 1.22 1.555 1.22 3.53v.626c-1.275-.182-2.444-.287-2.444-.287m119.56-7.639a.4.4 0 0 0-.223-.532c-.251-.098-1.512-.364-2.485-.426c-1.861-.113-2.896.2-3.821.616c-.918.415-1.938 1.085-2.507 1.847v-1.804c0-.251-.178-.451-.426-.451h-3.8c-.247 0-.426.2-.426.451v22.11c0 .248.204.452.452.452h3.894a.45.45 0 0 0 .448-.452V84.142c0-1.482.164-2.962.492-3.89c.32-.919.758-1.654 1.297-2.183a4.55 4.55 0 0 1 1.833-1.1c.688-.211 1.45-.28 1.989-.28c.776 0 1.628.2 1.628.2c.284.033.445-.142.54-.4c.254-.678.976-2.708 1.114-3.112'
      />
    </svg>
  )
}

/**
 * The Google Slides brand mark, from Iconify's open logo sets, in its own colours. Its ids are
 * per instance: the same logo appears in hidden and visible cards at once.
 */
const GoogleSlidesLogo = (props: LogoProps) => {
  // Hooks
  const uid = useId().replace(/[^\w-]/g, '')

  return (
    <svg viewBox='0 0 73 100' aria-hidden {...props}>
      <defs>
        <path
          id={`${uid}SVGLqcj4blC`}
          fill='#fff'
          d='M44.823 0h-38.1C3.026 0 0 3.026 0 6.723v85.165c0 3.697 3.026 6.723 6.723 6.723h58.27c3.699 0 6.724-3.026 6.724-6.723V26.894z'
        />
      </defs>
      <mask
        id={`${uid}SVGOJaYrdyS`}
        width='72'
        height='99'
        x='0'
        y='0'
        maskUnits='userSpaceOnUse'
        style={{ maskType: 'alpha' }}
      >
        <use href={`#${uid}SVGLqcj4blC`} />
      </mask>
      <g fill='none'>
        <g mask={`url(#${uid}SVGOJaYrdyS)`}>
          <path
            fill='#f4b400'
            d='M44.823 0h-38.1C3.026 0 0 3.026 0 6.723v85.165c0 3.697 3.026 6.723 6.723 6.723h58.27c3.699 0 6.724-3.026 6.724-6.723V26.894L56.03 15.688z'
          />
        </g>
        <g mask={`url(#${uid}SVGOJaYrdyS)`}>
          <path
            fill='#f1f1f1'
            d='M50.426 44.823H21.291a3.37 3.37 0 0 0-3.362 3.362V77.32a3.37 3.37 0 0 0 3.362 3.362h29.135a3.37 3.37 0 0 0 3.362-3.362V48.185a3.37 3.37 0 0 0-3.362-3.362m-1.12 25.774H22.412V54.909h26.894z'
          />
        </g>
        <g mask={`url(#${uid}SVGOJaYrdyS)`}>
          <path fill={`url(#${uid}SVGHjkXJesw)`} d='M46.79 24.927L71.717 49.85V26.894z' />
        </g>
        <g mask={`url(#${uid}SVGOJaYrdyS)`}>
          <path fill='#fada80' d='M44.823 0v20.17a6.72 6.72 0 0 0 6.724 6.724h20.17z' />
        </g>
        <g mask={`url(#${uid}SVGOJaYrdyS)`}>
          <path fill='#fff' fillOpacity='.1' d='M44.823 0v.56l26.334 26.334h.56z' />
        </g>
        <g mask={`url(#${uid}SVGOJaYrdyS)`}>
          <path
            fill='#fff'
            fillOpacity='.2'
            d='M6.723 0C3.026 0 0 3.026 0 6.723v.56C0 3.587 3.026.56 6.723.56h38.1V0z'
          />
        </g>
<g mask={`url(#${uid}SVGOJaYrdyS)`}>
          <path
            fill='#bf360c'
            fillOpacity='.2'
            d='M64.994 98.05H6.724C3.025 98.05 0 95.026 0 91.328v.56c0 3.698 3.026 6.724 6.723 6.724h58.27c3.699 0 6.724-3.026 6.724-6.723v-.56c0 3.697-3.025 6.723-6.723 6.723'
          />
        </g>
        <g mask={`url(#${uid}SVGOJaYrdyS)`}>
          <path
            fill='#bf360c'
            fillOpacity='.1'
            d='M51.547 26.894a6.72 6.72 0 0 1-6.724-6.723v.56a6.72 6.72 0 0 0 6.724 6.723h20.17v-.56z'
          />
        </g>
        <path
          fill={`url(#${uid}SVG6dpJadoi)`}
          d='M44.823 0h-38.1C3.026 0 0 3.026 0 6.723v85.165c0 3.697 3.026 6.723 6.723 6.723h58.27c3.699 0 6.724-3.026 6.724-6.723V26.894z'
        />
        <defs>
          <radialGradient
            id={`${uid}SVG6dpJadoi`}
            cx='0'
            cy='0'
            r='1'
            gradientTransform='translate(2.272 1.96)scale(115.643)'
            gradientUnits='userSpaceOnUse'
          >
            <stop stopColor='#fff' stopOpacity='.1' />
            <stop offset='1' stopColor='#fff' stopOpacity='0' />
          </radialGradient>
          <linearGradient
            id={`${uid}SVGHjkXJesw`}
            x1='59.255'
            x2='59.255'
            y1='27.067'
            y2='49.852'
            gradientUnits='userSpaceOnUse'
          >
            <stop stopColor='#bf360c' stopOpacity='.2' />
            <stop offset='1' stopColor='#bf360c' stopOpacity='.02' />
          </linearGradient>
        </defs>
      </g>
    </svg>
  )
}// The Notion brand mark, from Iconify's open logo sets, in its own colours.
const NotionLogo = (props: LogoProps) => {
  return (
    <svg viewBox='0 0 256 268' aria-hidden {...props}>
      <path
        fill='#fff'
        d='M16.092 11.538L164.09.608c18.179-1.56 22.85-.508 34.28 7.801l47.243 33.282C253.406 47.414 256 48.975 256 55.207v182.527c0 11.439-4.155 18.205-18.696 19.24L65.44 267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826 213.814C2.586 205.487 0 199.254 0 191.97V29.726c0-9.352 4.155-17.153 16.092-18.188'
      />
      <path d='M164.09.608L16.092 11.538C4.155 12.573 0 20.374 0 29.726v162.245c0 7.284 2.585 13.516 8.826 21.843l34.789 45.237c5.715 7.284 10.912 8.844 21.825 8.327l171.864-10.404c14.532-1.035 18.696-7.801 18.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37 8.409C186.94.1 182.27-.952 164.09.608M69.327 52.22c-14.033.945-17.216 1.159-25.186-5.323L23.876 30.778c-2.06-2.086-1.026-4.69 4.163-5.207l142.274-10.395c11.947-1.043 18.17 3.12 22.842 6.758l24.401 17.68c1.043.525 3.638 3.637.517 3.637L71.146 52.095zm-16.36 183.954V81.222c0-6.767 2.077-9.887 8.3-10.413L230.02 60.93c5.724-.517 8.31 3.12 8.31 9.879v153.917c0 6.767-1.044 12.49-10.387 13.008l-161.487 9.361c-9.343.517-13.489-2.594-13.489-10.921M212.377 89.53c1.034 4.681 0 9.362-4.681 9.897l-7.783 1.542v114.404c-6.758 3.637-12.981 5.715-18.18 5.715c-8.308 0-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1 3.646s0 9.362-12.989 9.362l-35.814 2.077c-1.043-2.086 0-7.284 3.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68 1.55-11.439 8.826-11.965l38.426-2.585l52.958 81.113v-71.76l-13.498-1.552c-1.043-5.733 3.111-9.896 8.3-10.404z' />
    </svg>
  )
}

/**
 * The Google Drive brand mark, from Iconify's open logo sets, in its own colours. Its ids are
 * per instance: the same logo appears in hidden and visible cards at once.
 */
const GoogleDriveLogo = (props: LogoProps) => {
  // Hooks
  const uid = useId().replace(/[^\w-]/g, '')

return (
    <svg viewBox='0 0 256 238' aria-hidden {...props}>
      <defs>
        <linearGradient id={`${uid}SVGjzk6ueva`} x1='86.924%' x2='7.63%' y1='94.294%' y2='45.952%'>
          <stop offset='9%' stopColor='#ffe921' />
          <stop offset='100%' stopColor='#fec700' />
        </linearGradient>
        <linearGradient id={`${uid}SVGb0f7AcFJ`} x1='99.538%' x2='23.437%' y1='93.901%' y2='54.033%'>
          <stop offset='15%' stopColor='#a9a8ff' />
          <stop offset='33%' stopColor='#6d97ff' />
          <stop offset='48%' stopColor='#3186ff' />
        </linearGradient>
        <linearGradient id={`${uid}SVGxMwz6dYk`} x1='87.128%' x2='-.639%' y1='51.518%' y2='93.078%'>
          <stop offset='55%' stopColor='#0ebc5f' />
          <stop offset='85%' stopColor='#78c9ff' />
        </linearGradient>
        <path
          id={`${uid}SVGAiIt3btS`}
          d='M77.303 29.27c22.531-39.026 78.863-39.027 101.394 0l69.373 120.158c22.531 39.027-5.633 87.81-50.698 87.81H58.628c-45.065 0-73.23-48.783-50.698-87.81z'
        />
      </defs>
      <mask id={`${uid}SVG6FLXsceq`} fill='#fff'>
        <use href={`#${uid}SVGAiIt3btS`} />
      </mask>
      <g mask={`url(#${uid}SVG6FLXsceq)`}>
        <path
          fill={`url(#${uid}SVGjzk6ueva)`}
          d='M341.719 295.937H200.166l-29.293-50.735l70.777-122.589z'
          transform='translate(-42.87 -58.67)'
        />
        <path
          fill={`url(#${uid}SVGb0f7AcFJ)`}
          d='m0 295.916l100.069-173.325v.003l-29.282 50.723h58.57l70.783 122.596l-200.138.001z'
          transform='translate(-42.87 -58.67)'
        />
        <path
          fill={`url(#${uid}SVGxMwz6dYk)`}
          d='m170.881 0l70.781 122.6l-29.286 50.726H70.812z'
          transform='translate(-42.87 -58.67)'
        />
      </g>
    </svg>
  )
}

// The Zapier brand mark, from Iconify's open logo sets, in its own colours.
const ZapierLogo = (props: LogoProps) => {
  return (
    <svg viewBox='0 0 256 256' aria-hidden {...props}>
      <path
        fill='#FF4A00'
        d='M128.08 0c7.231.013 14.343.624 21.256 1.78V76.3l52.831-52.696a128.425 128.425 0 0 1 16.34 13.789a128.468 128.468 0 0 1 13.84 16.312L179.513 106.4h74.715A127.58 127.58 0 0 1 256 127.587v.173c0 7.226-.613 14.306-1.772 21.2H179.5l52.847 52.682a129.615 129.615 0 0 1-13.824 16.312h-.015a128.254 128.254 0 0 1-16.326 13.789l-52.846-52.696v74.52a130.321 130.321 0 0 1-21.243 1.781h-.186a130.26 130.26 0 0 1-21.23-1.78v-74.52l-52.831 52.695a128.401 128.401 0 0 1-30.18-30.1L76.5 148.96H1.785A126.984 126.984 0 0 1 0 127.72v-.371c.012-1.875.135-4.166.311-6.536l.055-.713c.522-6.671 1.419-13.7 1.419-13.7H76.5L23.666 53.705a126.265 126.265 0 0 1 13.81-16.286l.026-.026a127.746 127.746 0 0 1 16.344-13.789L106.677 76.3V1.78A130.278 130.278 0 0 1 127.933 0h.147Zm-.013 95.76h-.122a76.718 76.718 0 0 0-27.034 4.902a76.662 76.662 0 0 0-4.915 26.952v.12a76.383 76.383 0 0 0 4.927 26.951a76.608 76.608 0 0 0 27.022 4.902h.122c9.51 0 18.617-1.74 27.022-4.902a76.146 76.146 0 0 0 4.915-26.952v-.12c0-9.484-1.747-18.57-4.915-26.951a76.614 76.614 0 0 0-27.022-4.902Z'
      />
    </svg>
  )
}

// The Airtable brand mark, from Iconify's open logo sets, in its own colours.
const AirtableLogo = (props: LogoProps) => {
  return (
    <svg viewBox='0 0 256 215' aria-hidden {...props}>
      <path
        fill='#ffbf00'
        d='M114.259 2.701L18.86 42.176c-5.305 2.195-5.25 9.73.089 11.847l95.797 37.989a35.54 35.54 0 0 0 26.208 0l95.799-37.99c5.337-2.115 5.393-9.65.086-11.846L141.442 2.7a35.55 35.55 0 0 0-27.183 0'
      />
      <path
        fill='#26b5f8'
        d='M136.35 112.757v94.902c0 4.514 4.55 7.605 8.746 5.942l106.748-41.435a6.39 6.39 0 0 0 4.035-5.941V71.322c0-4.514-4.551-7.604-8.747-5.941l-106.748 41.434a6.39 6.39 0 0 0-4.035 5.942'
      />
      <path
        fill='#ed3049'
        d='m111.423 117.654l-31.68 15.296l-3.217 1.555L9.65 166.548C5.411 168.593 0 165.504 0 160.795V71.72c0-1.704.874-3.175 2.046-4.283a7.3 7.3 0 0 1 1.618-1.213c1.598-.959 3.878-1.215 5.816-.448l101.41 40.18c5.155 2.045 5.56 9.268.533 11.697'
      />
      <path
        fillOpacity='.25'
        d='m111.423 117.654l-31.68 15.296L2.045 67.438a7.3 7.3 0 0 1 1.618-1.213c1.598-.959 3.878-1.215 5.816-.448l101.41 40.18c5.155 2.045 5.56 9.268.533 11.697'
      />
    </svg>
  )
}
// The OpenAI brand mark, from Iconify's open logo sets, in the text colour (near-black, light after dark).
const OpenaiLogo = (props: LogoProps) => {
  return (
    <svg viewBox='0 0 256 260' fill='currentColor' aria-hidden {...props}>
      <path d='M239.184 106.203a64.72 64.72 0 0 0-5.576-53.103C219.452 28.459 191 15.784 163.213 21.74A65.586 65.586 0 0 0 52.096 45.22a64.72 64.72 0 0 0-43.23 31.36c-14.31 24.602-11.061 55.634 8.033 76.74a64.67 64.67 0 0 0 5.525 53.102c14.174 24.65 42.644 37.324 70.446 31.36a64.72 64.72 0 0 0 48.754 21.744c28.481.025 53.714-18.361 62.414-45.481a64.77 64.77 0 0 0 43.229-31.36c14.137-24.558 10.875-55.423-8.083-76.483m-97.56 136.338a48.4 48.4 0 0 1-31.105-11.255l1.535-.87l51.67-29.825a8.6 8.6 0 0 0 4.247-7.367v-72.85l21.845 12.636c.218.111.37.32.409.563v60.367c-.056 26.818-21.783 48.545-48.601 48.601M37.158 197.93a48.35 48.35 0 0 1-5.781-32.589l1.534.921l51.722 29.826a8.34 8.34 0 0 0 8.441 0l63.181-36.425v25.221a.87.87 0 0 1-.358.665l-52.335 30.184c-23.257 13.398-52.97 5.431-66.404-17.803M23.549 85.38a48.5 48.5 0 0 1 25.58-21.333v61.39a8.29 8.29 0 0 0 4.195 7.316l62.874 36.272l-21.845 12.636a.82.82 0 0 1-.767 0L41.353 151.53c-23.211-13.454-31.171-43.144-17.804-66.405zm179.466 41.695l-63.08-36.63L161.73 77.86a.82.82 0 0 1 .768 0l52.233 30.184a48.6 48.6 0 0 1-7.316 87.635v-61.391a8.54 8.54 0 0 0-4.4-7.213m21.742-32.69l-1.535-.922l-51.619-30.081a8.39 8.39 0 0 0-8.492 0L99.98 99.808V74.587a.72.72 0 0 1 .307-.665l52.233-30.133a48.652 48.652 0 0 1 72.236 50.391zM88.061 139.097l-21.845-12.585a.87.87 0 0 1-.41-.614V65.685a48.652 48.652 0 0 1 79.757-37.346l-1.535.87l-51.67 29.825a8.6 8.6 0 0 0-4.246 7.367zm11.868-25.58L128.067 97.3l28.188 16.218v32.434l-28.086 16.218l-28.188-16.218z' />
    </svg>
  )
}

// The Gemini brand mark, from Iconify's open logo sets, in its own colours.
const GeminiLogo = (props: LogoProps) => {
  return (
    <svg viewBox='0 0 16 16' aria-hidden {...props}>
      <path
        fill='#448aff'
        d='M15 8.014A7.457 7.457 0 0 0 8.014 15h-.028A7.456 7.456 0 0 0 1 8.014v-.028A7.456 7.456 0 0 0 7.986 1h.028A7.457 7.457 0 0 0 15 7.986z'
      />
    </svg>
  )
}

// The Claude brand mark, from Iconify's open logo sets, in its own colours.
const ClaudeLogo = (props: LogoProps) => {
  return (
    <svg viewBox='0 0 256 257' aria-hidden {...props}>
      <path
        fill='#d97757'
        d='m50.228 170.321l50.357-28.257l.843-2.463l-.843-1.361h-2.462l-8.426-.518l-28.775-.778l-24.952-1.037l-24.175-1.296l-6.092-1.297L0 125.796l.583-3.759l5.12-3.434l7.324.648l16.202 1.101l24.304 1.685l17.629 1.037l26.118 2.722h4.148l.583-1.685l-1.426-1.037l-1.101-1.037l-25.147-17.045l-27.22-18.017l-14.258-10.37l-7.713-5.25l-3.888-4.925l-1.685-10.758l7-7.713l9.397.649l2.398.648l9.527 7.323l20.35 15.75L94.817 91.9l3.889 3.24l1.555-1.102l.195-.777l-1.75-2.917l-14.453-26.118l-15.425-26.572l-6.87-11.018l-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0l10.63 1.426l4.472 3.888l6.61 15.101l10.694 23.786l16.591 32.34l4.861 9.592l2.592 8.879l.973 2.722h1.685v-1.556l1.36-18.211l2.528-22.36l2.463-28.776l.843-8.1l4.018-9.722l7.971-5.25l6.222 2.981l5.12 7.324l-.713 4.73l-3.046 19.768l-5.962 30.98l-3.889 20.739h2.268l2.593-2.593l10.499-13.934l17.628-22.036l7.778-8.749l9.073-9.657l5.833-4.601h11.018l8.1 12.055l-3.628 12.443l-11.342 14.388l-9.398 12.184l-13.48 18.147l-8.426 14.518l.778 1.166l2.01-.194l30.46-6.481l16.462-2.982l19.637-3.37l8.88 4.148l.971 4.213l-3.5 8.62l-20.998 5.184l-24.628 4.926l-36.682 8.685l-.454.324l.519.648l16.526 1.555l7.065.389h17.304l32.21 2.398l8.426 5.574l5.055 6.805l-.843 5.184l-12.962 6.611l-17.498-4.148l-40.83-9.721l-14-3.5h-1.944v1.167l11.666 11.406l21.387 19.314l26.767 24.887l1.36 6.157l-3.434 4.86l-3.63-.518l-23.526-17.693l-9.073-7.972l-20.545-17.304h-1.36v1.814l4.73 6.935l25.017 37.59l1.296 11.536l-1.814 3.76l-6.481 2.268l-7.13-1.297l-14.647-20.544l-15.1-23.138l-12.185-20.739l-1.49.843l-7.194 77.448l-3.37 3.953l-7.778 2.981l-6.48-4.925l-3.436-7.972l3.435-15.749l4.148-20.544l3.37-16.333l3.046-20.285l1.815-6.74l-.13-.454l-1.49.194l-15.295 20.999l-23.267 31.433l-18.406 19.702l-4.407 1.75l-7.648-3.954l.713-7.064l4.277-6.286l25.47-32.405l15.36-20.092l9.917-11.6l-.065-1.686h-.583L44.07 198.125l-12.055 1.555l-5.185-4.86l.648-7.972l2.463-2.593l20.35-13.999z'
      />
    </svg>
  )
}

/**
 * The Google Sheets brand mark, from Iconify's open logo sets, in its own colours. Its ids are
 * per instance: the same logo appears in hidden and visible cards at once.
 */
const GoogleSheetsLogo = (props: LogoProps) => {
  // Hooks
  const uid = useId().replace(/[^\w-]/g, '')

  return (
    <svg viewBox='0 0 74 100' aria-hidden {...props}>
      <defs>
        <path
          id={`${uid}SVGIGBbGcaJ`}
          fill='#fff'
          d='M45.398 1.43H7.867c-3.643 0-6.623 2.98-6.623 6.624v83.893c0 3.642 2.98 6.623 6.623 6.623h57.4c3.643 0 6.624-2.98 6.624-6.623V27.923z'
        />
      </defs>
      <mask
        id={`${uid}SVGeu8TmevZ`}
        width='71'
        height='98'
        x='1'
        y='1'
        maskUnits='userSpaceOnUse'
        style={{ maskType: 'alpha' }}
      >
<use href={`#${uid}SVGIGBbGcaJ`} />
      </mask>
      <g fill='none'>
        <g mask={`url(#${uid}SVGeu8TmevZ)`}>
          <path
            fill='#0f9d58'
            d='M45.398 1.43H7.867c-3.643 0-6.623 2.98-6.623 6.624v83.893c0 3.642 2.98 6.623 6.623 6.623h57.4c3.643 0 6.624-2.98 6.624-6.623V27.923L56.436 16.884z'
          />
        </g>
        <g mask={`url(#${uid}SVGeu8TmevZ)`}>
          <path
            fill='#f1f1f1'
            d='M18.905 48.896v32.012H54.23V48.896zM34.36 76.493H23.321v-5.52h11.038zm0-8.831H23.321v-5.52h11.038zm0-8.831H23.321v-5.52h11.038zm15.454 17.662H38.775v-5.52h11.038zm0-8.831H38.775v-5.52h11.038zm0-8.831H38.775v-5.52h11.038z'
          />
        </g>
        <g mask={`url(#${uid}SVGeu8TmevZ)`}>
          <path fill={`url(#${uid}SVGoPMCPXuN)`} d='m47.335 25.986l24.556 24.55V27.922z' />
        </g>
        <g mask={`url(#${uid}SVGeu8TmevZ)`}>
          <path fill='#87ceac' d='M45.398 1.43V21.3a6.62 6.62 0 0 0 6.623 6.623h19.87z' />
        </g>
        <g mask={`url(#${uid}SVGeu8TmevZ)`}>
          <path
            fill='#fff'
            fillOpacity='.2'
            d='M7.867 1.43c-3.643 0-6.623 2.98-6.623 6.624v.551c0-3.642 2.98-6.623 6.623-6.623h37.531V1.43z'
          />
        </g>
        <g mask={`url(#${uid}SVGeu8TmevZ)`}>
          <path
            fill='#263238'
            fillOpacity='.2'
            d='M65.267 98.018h-57.4c-3.643 0-6.623-2.98-6.623-6.623v.552c0 3.642 2.98 6.623 6.623 6.623h57.4c3.643 0 6.624-2.98 6.624-6.623v-.552c0 3.642-2.98 6.623-6.624 6.623'
          />
        </g>
        <g mask={`url(#${uid}SVGeu8TmevZ)`}>
          <path
            fill='#263238'
            fillOpacity='.1'
            d='M52.021 27.923a6.62 6.62 0 0 1-6.623-6.623v.552a6.62 6.62 0 0 0 6.623 6.623h19.87v-.552z'
          />
        </g>
        <path
          fill={`url(#${uid}SVGXgG8ibSI)`}
          d='M45.398 1.43H7.867c-3.643 0-6.623 2.98-6.623 6.624v83.893c0 3.642 2.98 6.623 6.623 6.623h57.4c3.643 0 6.624-2.98 6.624-6.623V27.923z'
        />
        <defs>
          <radialGradient
            id={`${uid}SVGXgG8ibSI`}
            cx='0'
            cy='0'
            r='1'
            gradientTransform='translate(3.482 3.361)scale(113.917)'
            gradientUnits='userSpaceOnUse'
          >
            <stop stopColor='#fff' stopOpacity='.1' />
            <stop offset='1' stopColor='#fff' stopOpacity='0' />
          </radialGradient>
<linearGradient
            id={`${uid}SVGoPMCPXuN`}
            x1='59.614'
            x2='59.614'
            y1='28.093'
            y2='50.539'
            gradientUnits='userSpaceOnUse'
          >
            <stop stopColor='#263238' stopOpacity='.2' />
            <stop offset='1' stopColor='#263238' stopOpacity='.02' />
          </linearGradient>
        </defs>
      </g>
    </svg>
  )
}

// The Google Analytics brand mark, from Iconify's open logo sets, in its own colours.
const GoogleAnalyticsLogo = (props: LogoProps) => {
  return (
    <svg viewBox='0 0 256 284' aria-hidden {...props}>
      <path
        fill='#f9ab00'
        d='M256.003 247.933a35.224 35.224 0 0 1-39.376 35.161c-18.044-2.67-31.266-18.371-30.826-36.606V36.845C185.365 18.591 198.62 2.881 216.687.24a35.22 35.22 0 0 1 39.316 35.16z'
      />
      <path
        fill='#e37400'
        d='M35.101 213.193c19.386 0 35.101 15.716 35.101 35.101c0 19.386-15.715 35.101-35.101 35.101S0 267.68 0 248.295s15.715-35.102 35.101-35.102m92.358-106.387c-19.477 1.068-34.59 17.406-34.137 36.908v94.285c0 25.588 11.259 41.122 27.755 44.433a35.16 35.16 0 0 0 42.146-34.56V142.089a35.22 35.22 0 0 0-35.764-35.282'
      />
    </svg>
  )
}

// Names read out for the app marks, which are drawn as decorative SVG
const APP_NAMES: Record< Exclude< ExplodedStackApp, 'none'>, string> = {
  slack: 'Slack',
  github: 'GitHub',
  salesforce: 'Salesforce',
  'google-slides': 'Google Slides',
  notion: 'Notion',
  'google-drive': 'Google Drive',
  zapier: 'Zapier',
  airtable: 'Airtable',
  openai: 'OpenAI',
  gemini: 'Gemini',
  claude: 'Claude',
  'google-sheets': 'Google Sheets',
  'google-analytics': 'Google Analytics'
}
const LOGOS: Record< Exclude< ExplodedStackApp, 'none'>, (props: LogoProps) => ReactElement> = {
  slack: SlackLogo,
  github: GithubLogo,
  salesforce: SalesforceLogo,
  'google-slides': GoogleSlidesLogo,
  notion: NotionLogo,
  'google-drive': GoogleDriveLogo,
  zapier: ZapierLogo,
  airtable: AirtableLogo,
  openai: OpenaiLogo,
  gemini: GeminiLogo,
  claude: ClaudeLogo,
  'google-sheets': GoogleSheetsLogo,
  'google-analytics': GoogleAnalyticsLogo
}

/* ---------------------------------------------------------------------------------------------- */
/* Paint: every shade of the ceramic and the light, derived from three colours                     */
/* ---------------------------------------------------------------------------------------------- */

// Motion keeps the inline colours an `m` element mounted with, so those read the live paint through these
const ACCENT = 'var(--es-accent)'

const mix = (a: string, share: number, b: string) => `color-mix(in srgb, ${a} ${share}%, ${b})`

const createPaint = (
  accent: string,
  plate: string,
  shade: string,
  uid: string,
  numbers = true,
  glow = 1,
  mark: ExplodedStackMark = 'leaves'
) => {
  // A ceramic tone: `share` % of the way from the lit plate colour to the shade
  const tone = (share: number) => mix(shade, share, plate)

  return {
    accent,
    shade,
    numbers,
    glow,
    mark,
    sides: [tone(11), tone(19), tone(30), tone(23)],
    bevelEnd: tone(21),
    topEnd: tone(12),
    inlayStart: tone(15),
    edge: tone(38),
    bevelStroke: tone(30),
    groove: tone(29),
    inlayStroke: tone(28),
    panel: tone(67),
    hole: [tone(30), tone(11)],
    holeStroke: tone(41),
    number: tone(40),
    shine: mix(plate, 85, 'white'),
    slot: [mix(shade, 77, 'black'), mix(shade, 87, 'white')],
    cast: mix(shade, 88, 'black'),
    floor: [mix(shade, 90, 'white'), mix(shade, 76, 'black')],
    wire: tone(38),
    dot: tone(66),
    seam: [mix(accent, 45, 'white'), accent, mix(accent, 70, 'white')],
    logoTop: [mix(accent, 62, 'white'), mix(accent, 90, 'white'), mix(accent, 96, 'black')],
    logoSides: [70, 76, 82, 86, 90, 94].map(share => mix(accent, share, 'black')),
    logoRim: mix(accent, 35, 'white'),
    mainNumber: mix(accent, 85, 'white'),
    id: (name: string) => `${uid}-${name}`,
    url: (name: string) => `url(#${uid}-${name})`
  }
}

type Paint = ReturnType< typeof createPaint>

const PaintContext = createContext< Paint | null>(null)

const usePaint = () => useContext(PaintContext)!

/* ---------------------------------------------------------------------------------------------- */
/* Ceramic parts                                                                                   */
/* ---------------------------------------------------------------------------------------------- */

const Defs = () => {
  const p = usePaint()

  return (
    <defs>
      <linearGradient id={p.id('side')} x1='0' y1='0' x2='1' y2='0'>
        <stop offset='0' style={{ stopColor: p.sides[0] }} />
        <stop offset='0.46' style={{ stopColor: p.sides[1] }} />
        <stop offset='0.5' style={{ stopColor: p.sides[2] }} />
        <stop offset='1' style={{ stopColor: p.sides[3] }} />
      </linearGradient>
      <linearGradient id={p.id('side-shade')} x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0.45' style={{ stopColor: p.shade, stopOpacity: 0 }} />
        <stop offset='1' style={{ stopColor: p.shade, stopOpacity: 0.16 }} />
      </linearGradient>
      <linearGradient id={p.id('bevel')} x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' style={{ stopColor: p.shine }} />
        <stop offset='1' style={{ stopColor: p.bevelEnd }} />
      </linearGradient>
      <linearGradient id={p.id('top')} x1='0.1' y1='0' x2='0.9' y2='1'>
        <stop offset='0' style={{ stopColor: p.shine }} />
        <stop offset='1' style={{ stopColor: p.topEnd }} />
      </linearGradient>
      <linearGradient id={p.id('inlay')} x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' style={{ stopColor: p.inlayStart }} />
        <stop offset='1' style={{ stopColor: p.shine }} />
      </linearGradient>
      <linearGradient id={p.id('seam')} x1='0' y1='0' x2='1' y2='0'>
        <stop offset='0' style={{ stopColor: p.seam[0] }} />
        <stop offset='0.5' style={{ stopColor: p.seam[1] }} />
        <stop offset='1' style={{ stopColor: p.seam[2] }} />
      </linearGradient>
      <linearGradient id={p.id('slot')} x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0' style={{ stopColor: p.slot[0] }} />
        <stop offset='1' style={{ stopColor: p.slot[1] }} />
      </linearGradient>
      <linearGradient id={p.id('logo-top')} x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' style={{ stopColor: p.logoTop[0] }} />
        <stop offset='0.55' style={{ stopColor: p.logoTop[1] }} />
        <stop offset='1' style={{ stopColor: p.logoTop[2] }} />
      </linearGradient>
      <clipPath id={p.id('mark-clip')}>
        <Mark fill='#000' />
      </clipPath>
      <radialGradient id={p.id('hole')} cx='0.5' cy='0.4' r='0.7'>
        <stop offset='0' style={{ stopColor: p.hole[0] }} />
        <stop offset='1' style={{ stopColor: p.hole[1] }} />
      </radialGradient>
      <filter id={p.id('blur-sm')} x='-40%' y='-40%' width='180%' height='180%'>
        <feGaussianBlur stdDeviation='3.5' />
      </filter>
      <filter id={p.id('blur-glow')} x='-40%' y='-40%' width='180%' height='180%'>
        <feGaussianBlur stdDeviation='9' />
      </filter>
      <filter id={p.id('blur-spill')} x='-40%' y='-40%' width='180%' height='180%'>
        <feGaussianBlur stdDeviation='18' />
      </filter>
      <filter id={p.id('blur-lg')} x='-30%' y='-30%' width='160%' height='160%'>
        <feGaussianBlur stdDeviation='26' />
      </filter>
    </defs>
  )
}
// One leaf of the mark: a square with two opposite corners fully round, turned four times
const LEAF = 'M11 0H19A3 3 0 0 1 22 3V11A11 11 0 0 1 11 22H3A3 3 0 0 1 0 19V11A11 11 0 0 1 11 0Z'

const Leaves = ({ fill, stroke }: { fill: string; stroke?: string }) => {
  return (
    <>
      {[0, 90, 180, 270].map(turn => (
        <path
          key={turn}
          d={LEAF}
          transform={`rotate(${turn}) translate(-25 -25)`}
          style={{ fill, stroke }}
          strokeWidth={stroke ? 0.6 : undefined}
        />
      ))}
    </>
  )
}

/**
 * The other marks, each drawn in the same 50-unit box as the leaves. An `upright` one has a top and bottom, so it is
 * turned to read upright on the plate; a cut-out shape uses the even-odd rule for its hole.
 */
const MARKS: Record< Exclude< ExplodedStackMark, 'leaves' | 'none'>, { d: string; upright?: boolean }> = {
  ring: { d: 'M0 -24A24 24 0 1 1 0 24A24 24 0 1 1 0 -24ZM0 -11A11 11 0 1 0 0 11A11 11 0 1 0 0 -11Z' },
  hexagon: {
    d: 'M0 -25L21.65 -12.5V12.5L0 25L-21.65 12.5V-12.5ZM0 -10L-8.66 -5V5L0 10L8.66 5V-5Z'
  },
  spark: { d: 'M0 -25C2 -8 8 -2 25 0C8 2 2 8 0 25C-2 8 -8 2 -25 0C-8 -2 -2 -8 0 -25Z' },
  bolt: { d: 'M6 -26L-19 5H-2L-7 26L19 -7H2Z', upright: true },
  shield: { d: 'M0 -24L19 -17V-2C19 11 11 20 0 25C-11 20 -19 11 -19 -2V-17Z', upright: true }
}

// The mark the paint names, in the leaves' box
const Mark = ({ fill, stroke }: { fill: string; stroke?: string }) => {
  const p = usePaint()

  if (p.mark === 'none') return null
  if (p.mark === 'leaves') return <Leaves fill={fill} stroke={stroke} />

  const { d, upright } = MARKS[p.mark]

  return (
    <path
      d={d}
      transform={upright ? 'rotate(-45)' : undefined}
      fillRule='evenodd'
      clipRule='evenodd'
      style={{ fill, stroke }}
      strokeWidth={stroke ? 0.6 : undefined}
    />
  )
}

type FaceMarkProps = {
  slab: SlabType
  side: 'left' | 'right'
  u: number
  v: number
  w: number
  h: number
  glow?: boolean
}

// A slot cut into a side face, or with `glow` a small lit window
const FaceMark = ({ slab, side, u, v, w, h, glow = false }: FaceMarkProps) => {
  const p = usePaint()
  const [x, y] = facePoint(slab, side, u, v)

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}>
      {glow && (
        <rect
          x={-w / 2 - 2}
          y={-h / 2 - 3}
          width={w + 4}
          height={h + 6}
          rx={h}
          style={{ fill: p.accent }}
          filter={p.url('blur-sm')}
          opacity='0.75'
        />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} style={{ fill: glow ? p.accent : p.url('slot') }} />
    </g>
  )
}

// A thin panel line running along a side face
const PanelLine = ({ slab, side, v }: { slab: SlabType; side: 'left' | 'right'; v: number }) => {
  const p = usePaint()
  const [x1, y1] = facePoint(slab, side, 0.14, v)
  const [x2, y2] = facePoint(slab, side, 0.86, v)

  return <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: p.panel }} strokeWidth='0.9' opacity='0.55' />
}

// A round fastener sunk into a top face
const Fastener = ({ slab, x, y }: { slab: SlabType; x: number; y: number }) => {
  const p = usePaint()
  const [px, py] = project(x, y, CX, slab.top)

  return (
    <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <circle r='6.5' style={{ fill: p.url('hole'), stroke: p.holeStroke }} strokeWidth='1' />
    </g>
  )
}

const SlabBody = ({ slab }: { slab: SlabType }) => {
  const p = usePaint()
  const d = bodyPath(slab)

  return (
    <g>
      <path d={d} style={{ fill: p.url('side') }} />
      <path d={d} style={{ fill: p.url('side-shade') }} />
      <path d={d} style={{ fill: 'none', stroke: p.edge }} strokeWidth='1' opacity='0.85' />
    </g>
  )
}

const SlabTop = ({ slab, groove }: { slab: SlabType; groove?: number }) => {
  const p = usePaint()

  return (
    <g>
      <path d={topPath(slab)} style={{ fill: p.url('bevel'), stroke: p.bevelStroke }} strokeWidth='1' />
      <path d={topPath(slab, 4.5)} style={{ fill: p.url('top'), stroke: p.shine }} strokeWidth='1' />
      {groove !== undefined && (
        <path d={topPath(slab, groove)} style={{ fill: 'none', stroke: p.groove }} strokeWidth='1.2' />
      )}
    </g>
  )
}

// The recessed panel on the cap's top face
const Inlay = ({ slab }: { slab: SlabType }) => {
  const p = usePaint()

return (
    <>
      <path d={topPath(slab, 19)} style={{ fill: p.url('inlay'), stroke: p.inlayStroke }} strokeWidth='1.2' />
      <path d={topPath(slab, 20.5)} style={{ fill: 'none', stroke: p.shine }} strokeWidth='1' opacity='0.9' />
    </>
  )
}

const LOGO_SCALE = 1.42

// The mark as a small solid standing on the cap: a stepped extrusion, a lit top face and a soft contact shadow
const CoreLogo = ({ y }: { y: number }) => {
  const p = usePaint()
  const plane = (lift: number) => `translate(${CX} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(${LOGO_SCALE})`

  if (p.mark === 'none') return null

  return (
    <g>
      <g transform={`${plane(0)} translate(2.4 2.4)`} opacity='0.22' filter={p.url('blur-sm')}>
        <Mark fill={p.cast} />
      </g>
      {p.logoSides.map((fill, k) => (
        <g key={k} transform={plane(k)}>
          <Mark fill={fill} />
        </g>
      ))}
      <g transform={plane(p.logoSides.length)}>
        <rect
          x='-27'
          y='-27'
          width='54'
          height='54'
          style={{ fill: p.url('logo-top') }}
          clipPath={p.url('mark-clip')}
        />
        <Mark fill='none' stroke={p.logoRim} />
      </g>
    </g>
  )
}

// The slots and lines on the base slab's sides
const BaseMarks = () => {
  return (
    <>
      {[0.5, 0.58, 0.66].map(u => (
        <FaceMark key={u} slab={BASE} side='right' u={u} v={0.62} w={4.5} h={4.5} />
      ))}
      {[0.32, 0.4].map(u => (
        <FaceMark key={u} slab={BASE} side='left' u={u} v={0.62} w={4.5} h={4.5} />
      ))}
    </>
  )
}

// The mid slab's slots, panel lines, lit window and fasteners
const MidMarks = ({ pulse }: { pulse: MotionValue< number> }) => {
  return (
    <>
      <PanelLine slab={MID} side='left' v={0.78} />
      <PanelLine slab={MID} side='right' v={0.78} />
      <FaceMark slab={MID} side='left' u={0.62} v={0.42} w={34} h={7.5} />
      <FaceMark slab={MID} side='left' u={0.34} v={0.42} w={5} h={5} />
      <FaceMark slab={MID} side='left' u={0.42} v={0.42} w={5} h={5} />
      <FaceMark slab={MID} side='right' u={0.44} v={0.42} w={5} h={5} />
      <FaceMark slab={MID} side='right' u={0.52} v={0.42} w={5} h={5} />
      <FaceMark slab={MID} side='right' u={0.68} v={0.42} w={22} h={4.5} />
      <m.g style={{ opacity: pulse }}>
        <FaceMark slab={MID} side='left' u={0.2} v={0.42} w={7} h={2.6} glow />
      </m.g>
      <Fastener slab={MID} x={0} y={-MID.half + 28} />
      <Fastener slab={MID} x={-MID.half + 28} y={0} />
      <Fastener slab={MID} x={MID.half - 28} y={0} />
      <Fastener slab={MID} x={0} y={MID.half - 28} />
    </>
  )
}

// Light from the seam spilling onto the tray and out along its edge, breathing with `pulse`
const SeamLight = ({ pulse }: { pulse: MotionValue< number> }) => {
  const p = usePaint()

return (
    <>
      <g opacity={p.glow}>
        <m.g style={{ opacity: pulse }}>
          <path
            d={topPath(MID, 4, BASE.top - MID.top)}
            style={{ fill: p.accent }}
            opacity='0.24'
            filter={p.url('blur-spill')}
          />
          <path d={bodyPath(SEAM)} style={{ fill: p.accent }} opacity='0.6' filter={p.url('blur-glow')} />
        </m.g>
      </g>
      <path d={bodyPath(SEAM)} style={{ fill: p.url('seam') }} />
    </>
  )
}

// The core at rest: base, mid and cap slabs, the lit seam between base and mid, and the mark on the cap
const RestCore = ({ pulse }: { pulse: MotionValue< number> }) => {
  return (
    <g>
      <SlabBody slab={BASE} />
      <SlabTop slab={BASE} groove={10} />
      <PanelLine slab={BASE} side='left' v={0.3} />
      <PanelLine slab={BASE} side='right' v={0.3} />
      <BaseMarks />
      <SeamLight pulse={pulse} />
      <SlabBody slab={MID} />
      <SlabTop slab={MID} groove={11} />
      <MidMarks pulse={pulse} />
      <SlabBody slab={CAP} />
      <SlabTop slab={CAP} />
      <Inlay slab={CAP} />
      <CoreLogo y={CAP.top} />
    </g>
  )
}

type PlateProps = {
  index: number
  progress: MotionValue< number>
  stagger: MotionValue< number>
  children: ReactNode
}
// One plate of the exploded view: it rises, resizes and casts a soft shadow on the plate below as they part
const Plate = ({ index, progress, stagger, children }: PlateProps) => {
  const p = usePaint()
  const apart = useTransform([progress, stagger], ([v, s]: number[]) => plateProgress(index, v, s))
  const y = useTransform(apart, v => TRAVEL[index] * v)
  const scale = useTransform(apart, v => 1 + (SCALES[index] - 1) * v)
  const shadow = useTransform(apart, v => v * 0.16)
  const slab = PLATES[index]

  return (
    <m.g style={{ y, scale }}>
      {index > 0 && (
        <m.path
          d={topPath(slab, -6, slab.depth + 34)}
          filter={p.url('blur-spill')}
          style={{ fill: 'var(--es-cast)', opacity: shadow }}
        />
      )}
      {SKIRT[index] > 0 && (
        <m.g style={{ opacity: apart }}>
          <SlabBody slab={{ ...slab, top: slab.top + slab.depth - 1, depth: SKIRT[index] + 1 }} />
        </m.g>
      )}
      {children}
    </m.g>
  )
}

// The stage number engraved into a plate's top face near its front corner
const PlateNumber = ({ slab, n }: { slab: SlabType; n: number }) => {
  const p = usePaint()
  const k = slab.half * 0.56
  const [x, y] = project(k, k, CX, slab.top)
  const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`
  const label = String(n).padStart(2, '0')

  if (!p.numbers) return null

  const text = {
    textAnchor: 'middle' as const,
    dominantBaseline: 'central' as const,
    fontSize: 25,
    fontWeight: 500,
    letterSpacing: 2.5
  }

  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden>
      <text {...text} transform={`translate(0 0.9) ${plane}`} style={{ fill: p.shine }} opacity='0.95'>
        {label}
      </text>
      <text {...text} transform={plane} style={{ fill: n === MAIN + 1 ? p.mainNumber : p.number }}>
        {label}
      </text>
    </g>
  )
}

// The light coming up on the main plate as it opens: a ring and a core in its plane
const MainEmphasis = ({ progress }: { progress: MotionValue< number> }) => {
  const p = usePaint()
  const on = useTransform(progress, v => clamp((v - 0.5) / 0.4))
  const rim = useTransform(on, v => v * 0.9)
  const halo = useTransform(on, v => v * 0.55)
  const spill = useTransform(on, v => v * 0.55 * 0.35)

  return (
    <g transform={`translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)`} opacity={p.glow}>
      <m.circle r='86' filter={p.url('blur-spill')} style={{ fill: ACCENT, opacity: spill }} />
      <m.circle r='56' strokeWidth='1.4' style={{ fill: 'none', stroke: ACCENT, opacity: rim }} />
      <m.circle r='38' strokeWidth='1' strokeDasharray='3 6' style={{ fill: 'none', stroke: ACCENT, opacity: halo }} />
      <m.circle r='9' style={{ fill: ACCENT, opacity: rim }} />
    </g>
  )
}

type ExplodedCoreProps = {
  progress: MotionValue< number>
  stagger: MotionValue< number>
  pulse: MotionValue< number>
}

// The core taken apart into its five stage plates, driven by `progress`
const ExplodedCore = ({ progress, stagger, pulse }: ExplodedCoreProps) => {
  const p = usePaint()
  const strongGlow = useTransform(progress, v => clamp((v - 0.4) / 0.5) * 0.6)

return (
    <g>
      <Plate index={0} progress={progress} stagger={stagger}>
        <SlabBody slab={PLATES[0]} />
        <SlabTop slab={PLATES[0]} groove={10} />
        <PlateNumber slab={PLATES[0]} n={1} />
        <BaseMarks />
      </Plate>
      <Plate index={1} progress={progress} stagger={stagger}>
        <SlabBody slab={PLATES[1]} />
        <SlabTop slab={PLATES[1]} groove={10} />
        <PlateNumber slab={PLATES[1]} n={2} />
        <PanelLine slab={BASE} side='left' v={0.3} />
        <PanelLine slab={BASE} side='right' v={0.3} />
      </Plate>
      <Plate index={MAIN} progress={progress} stagger={stagger}>
        <SeamLight pulse={pulse} />
        <g opacity={p.glow}>
          <m.path d={bodyPath(SEAM)} filter={p.url('blur-glow')} style={{ fill: ACCENT, opacity: strongGlow }} />
        </g>
        <path d={bodyPath(SEAM)} style={{ fill: p.url('seam') }} />
        <SlabBody slab={MID} />
        <SlabTop slab={MID} groove={11} />
        <PlateNumber slab={MID} n={3} />
        <MidMarks pulse={pulse} />
        <MainEmphasis progress={progress} />
      </Plate>
      <Plate index={3} progress={progress} stagger={stagger}>
        <SlabBody slab={PLATES[3]} />
        <SlabTop slab={PLATES[3]} />
        <Inlay slab={PLATES[3]} />
        <PlateNumber slab={PLATES[3]} n={4} />
      </Plate>
      <Plate index={4} progress={progress} stagger={stagger}>
        <SlabBody slab={PLATES[4]} />
        <SlabTop slab={PLATES[4]} />
        <Inlay slab={CAP} />
        <CoreLogo y={CAP.top} />
      </Plate>
    </g>
  )
}

// The soft contact shadow under the core, on the floor below the base slab
const FLOOR: SlabType = { ...BASE, top: BASE.top + BASE.depth + 30 }

const CoreShadow = () => {
  const p = usePaint()

  return (
    <g>
      <path d={topPath(FLOOR, -14)} filter={p.url('blur-lg')} style={{ fill: p.floor[0] }} opacity='0.2' />
      <path d={topPath(FLOOR, 6)} filter={p.url('blur-glow')} style={{ fill: p.floor[1] }} opacity='0.22' />
    </g>
  )
}

// The artboard points a stage's connector runs between: the corner of its plate and the node at its card
const plateEndX = (i: number) => tipX(i) + (SIDES[i] === 'right' ? 7 : -7)
const nodeEndX = (i: number) => cardInnerEdge(i) - (SIDES[i] === 'right' ? 10 : -10)

type ConnectorProps = {
  index: number
  progress: MotionValue< number>
  lit: boolean
  running: boolean
  beadDuration: number
  beadPause: number
  showBead: boolean
}
// Card → node → hairline → the corner of its plate, with a bead running the line while the stack is open
const Connector = ({ index, progress, lit, running, beadDuration, beadPause, showBead }: ConnectorProps) => {
  const p = usePaint()
  const main = index === MAIN
  const show = useTransform(progress, [0.55, 0.9], [0, 1])
  const t = useMotionValue(0)
  const endX = plateEndX(index)
  const nodeX = nodeEndX(index)
  const y = cornerY(index)
  const beadX = useTransform(t, k => nodeX + (endX - nodeX) * k)
  const beadOpacity = useTransform([t, show], ([k, s]: number[]) => s * Math.sin(Math.PI * k))

  useEffect(() => {
    if (!running || !showBead) return

    const controls = animate(t, [0, 1], {
      duration: beadDuration,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatDelay: beadPause,
      delay: 0.5 + index * 0.25
    })

    return () => {
      controls.stop()
      t.set(0)
    }
  }, [running, showBead, beadDuration, beadPause, index, t])

  return (
    <m.g style={{ opacity: show }}>
      <line x1={endX} x2={nodeX} y1={y} y2={y} style={{ stroke: p.wire }} strokeWidth='1' />
      <m.line
        x1={endX}
        x2={nodeX}
        y1={y}
        y2={y}
        strokeWidth='1.2'
        style={{ stroke: ACCENT }}
        initial={false}
        animate={{ opacity: lit ? 0.9 : 0 }}
        transition={{ duration: 0.25 }}
      />
      <circle cx={endX} cy={y} r='2.6' style={{ fill: p.dot }} />
      <m.circle
        cx={nodeX}
        cy={y}
        r={main ? 10 : 8}
        style={{ fill: ACCENT }}
        initial={false}
        animate={{ opacity: lit || main ? 0.22 : 0.12 }}
        transition={{ duration: 0.25 }}
      />
      <circle cx={nodeX} cy={y} r='3.6' style={{ fill: p.accent }} />
      {showBead && <m.circle cx={beadX} cy={y} r='2.6' style={{ fill: ACCENT, opacity: beadOpacity }} />}
    </m.g>
  )
}

/* ---------------------------------------------------------------------------------------------- */
/* Cards                                                                                           */
/* ---------------------------------------------------------------------------------------------- */

type CardColors = { accent: string; text: string; muted: string; card: string }

type CardBodyProps = {
  stage: ExplodedStackStage
  index: number
  mainTag: string
  colors: CardColors
  nowrap: boolean
}

/**
 * Number and icon each centred in a box one line tall, title and outputs beside them, the apps on the right. The
 * main card swaps its icon for a tag and puts its apps in tiles on a row of their own. Sized in em.
 */
const CardBody = ({ stage, index, mainTag, colors, nowrap }: CardBodyProps) => {
  const main = index === MAIN
  const Icon = !main && stage.icon && stage.icon !== 'none' ? ICONS[stage.icon] : null

  const apps = [stage.firstApp, stage.secondApp, stage.thirdApp].filter(
    (app): app is Exclude< ExplodedStackApp, 'none'> => !!app && app !== 'none'
  )

  const logos = apps.length > 0 && (
    <div
      role='img'
      aria-label={apps.map(app => APP_NAMES[app]).join(', ')}
      className={cn(
        'flex shrink-0 items-center @max-[678px]/visual:hidden',
        main ? 'mt-[0.75em] justify-end gap-[0.45em]' : 'col-start-3 row-span-2 row-start-1 gap-[0.3em] self-center'
      )}
    >
      {apps.map((app, k) => {
        const Logo = LOGOS[app]

        return main ? (
          <span
            key={k}
            className='grid size-[2.15em] place-items-center rounded-[0.6em] border shadow-[0_1px_2px_rgb(60_50_40/0.06)]'
            style={{ borderColor: mix(colors.text, 14, 'transparent'), backgroundColor: colors.card }}
          >
            <Logo className='size-[1.2em]' />
          </span>
        ) : (
          <Logo key={k} className='size-[1.45em]' />
        )
      })}
    </div>
  )

  return (
    <div className='grid grid-cols-[1.35em_minmax(0,1fr)_auto] items-start gap-x-[0.5em]'>
      <span
        className='col-start-1 row-start-1 flex h-[1.64em] items-center text-[0.8em] font-medium tabular-nums'
        style={{ color: colors.muted }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <div
        className={cn(
          'col-start-2 row-start-1 flex flex-wrap items-baseline justify-between gap-x-[0.6em]',
          main && 'col-span-2'
        )}
      >
        <p
          className={cn(
            'm-0 text-[1.05em] leading-[1.25] font-semibold tracking-[-0.015em]',
            nowrap && 'whitespace-nowrap'
          )}
          style={{ color: colors.text }}
        >
          {stage.title}
        </p>
        {main && mainTag && (
          <span
            className='shrink-0 text-[0.72em] font-semibold tracking-[0.12em] uppercase'
            style={{ color: colors.accent }}
          >
            {mainTag}
          </span>
        )}
      </div>
      {Icon && (
        <span className='col-start-1 row-start-2 mt-[0.4em] flex h-[1.276em] items-center'>
          <Icon className='size-[1.25em]' style={{ color: colors.accent }} strokeWidth={1.7} aria-hidden />
        </span>
      )}
      <div className={cn('col-start-2 row-start-2 mt-[0.4em]', main && 'col-span-2')}>
        {stage.outputs && (
          <p className='m-0 text-[0.88em] leading-[1.45]' style={{ color: colors.muted }}>
            {stage.outputs}
          </p>
        )}
        {main && logos}
      </div>
      {!main && logos}
    </div>
  )
}

const cardStyle = (colors: CardColors, lit: boolean) => ({
  color: colors.text,
  backgroundColor: colors.card,
  borderColor: lit ? mix(colors.accent, 35, 'transparent') : mix(colors.text, 6, 'transparent'),
  boxShadow: `0 1px 2px rgb(60 50 40 / 0.04), ${
    lit ? `0 18px 38px -18px ${mix(colors.accent, 40, 'transparent')}` : '0 14px 34px -18px rgb(90 78 62 / 0.3)'
  }, inset 0 1px 0 rgb(255 255 255 / 0.12)`
})

type StageCardProps = {
  stage: ExplodedStackStage
  index: number
  progress: MotionValue< number>
  open: boolean
  lit: boolean
  mainTag: string
  colors: CardColors
  onHover: (index: number | null) => void
}

// One card beside its plate: hidden at rest, it fades in and eases outward as the stack opens, in whole pixels
const StageCard = ({ stage, index, progress, open, lit, mainTag, colors, onHover }: StageCardProps) => {
  const side = SIDES[index]
  const dir = side === 'left' ? -1 : 1
  const opacity = useTransform(progress, [0.35, 0.9], [0, 1])
  const x = useTransform(progress, v => Math.round(dir * (CARD_OUTWARD * clamp(v) - CARD_REST_INSET * (1 - clamp(v)))))
  const { edge, width } = CARD_BOX[side]

  return (
    <li
      className='absolute flex h-0 flex-col justify-center'
      style={{
        top: `${cornerY(index) / 10}%`,
        left: `${side === 'left' ? edge : 100 - edge - width}%`,
        width: `${width}%`
      }}
    >
      <m.div
        onPointerEnter={event => {
          if (event.pointerType === 'mouse') onHover(index)
        }}
        onPointerLeave={() => onHover(null)}
        className={cn(
          'rounded-[1.3em] border px-[0.9em] py-[0.85em] transition-[border-color,box-shadow] duration-300',
          open && 'pointer-events-auto'
        )}
        style={{ opacity, x, ...cardStyle(colors, lit) }}
      >
        <CardBody stage={stage} index={index} mainTag={mainTag} colors={colors} nowrap />
      </m.div>
    </li>
  )
}

/* ---------------------------------------------------------------------------------------------- */
/* Browser state                                                                                   */
/* ---------------------------------------------------------------------------------------------- */

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

const subscribeReducedMotion = (onChange: () => void) => {
  const list = window.matchMedia(REDUCED_MOTION)

  list.addEventListener('change', onChange)

  return () => list.removeEventListener('change', onChange)
}

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches

// False on the server and during hydration, so the markup always matches
const getServerReducedMotion = () => false

const subscribeVisibility = (onChange: () => void) => {
  document.addEventListener('visibilitychange', onChange)

  return () => document.removeEventListener('visibilitychange', onChange)
}

const getPageVisible = () => !document.hidden

const getServerPageVisible = () => true

/* ---------------------------------------------------------------------------------------------- */
/* The component                                                                                   */
/* ---------------------------------------------------------------------------------------------- */

function ExplodedStack({
  backgroundColor = 'transparent',
  accentColor = '#ff7a2f',
  plateColor = '#ffffff',
  plateShadeColor = '#7c7566',
  cardColor = DEFAULT_CARD_COLOR,
  textColor = 'var(--color-foreground, #171717)',
  mutedColor = 'var(--color-muted-foreground, #74716c)',
  stages = [],
  mainTag = '',
  font = DEFAULT_FONT,
  label = 'Exploded stack',
  trigger = 'hover',
  autoCycle = true,
  autoCycleInterval = 2.2,
  tilt = 3.5,
  floatDistance = 10,
  floatDuration = 6.5,
  stiffness = 105,
  damping = 25,
  stagger = 0.05,
  beadDuration = 1.6,
  beadPause = 1.4,
  showBeads = true,
  showNumbers = true,
  showShadow = true,
  glow = 100,
  pulseDuration = 9.6,
  maxWidth = 1060,
  mark = 'leaves',
  reducedMotion,
  className,
  style,
  ...props
}: ExplodedStackProps) {
  // States
  const [opened, setOpened] = useState(false)
  const [hovered, setHovered] = useState< number | null>(null)
  const [autoIndex, setAutoIndex] = useState(0)
  const hoveredRef = useRef< number | null>(null)

  // Refs
  const visualRef = useRef< HTMLDivElement>(null)
  const plateFloatRef = useRef< HTMLDivElement>(null)
  const cardFloatRef = useRef< HTMLDivElement>(null)
  const pointerType = useRef('mouse')

  // Hooks
  const uid = useId().replace(/[^\w-]/g, '')
  const prefersReduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getServerReducedMotion)
  const reduce = reducedMotion ?? prefersReduced
  const listId = `${uid}-stages`
  const pageVisible = useSyncExternalStore(subscribeVisibility, getPageVisible, getServerPageVisible)
  const onScreen = useInView(visualRef, { initial: true, margin: '40px' })

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 })
  const y = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 })
  const tiltValue = useMotionValue(tilt)
  const staggerValue = useMotionValue(stagger)
  const pulse = useMotionValue(1)

  // 0 = stacked, 1 = apart: one spring drives the plates, connectors, cards and shadow together
  const target = useMotionValue(trigger === 'open' ? 1 : 0)
  const progress = useSpring(target, reduce ? { duration: 0.01 } : { stiffness, damping, mass: 1 })

  // Open, the stack also leans back a little, which is where its extra depth comes from
  const rotateY = useTransform([x, tiltValue], ([v, d]: number[]) => v * d)
  const rotateX = useTransform([y, tiltValue, progress], ([v, d, p]: number[]) => v * -d + p * 4)
  const restOpacity = useTransform(progress, [0, 0.04], [1, 0])
  const explodedOpacity = useTransform(progress, [0, 0.03], [0, 1])
  const shadowOpacity = useTransform(progress, [0, 1], [1, 0.55])

  // Vars
  const open = trigger === 'open' || opened
  const running = onScreen && pageVisible && !reduce

  const paint = createPaint(
    accentColor,
    plateColor,
    plateShadeColor,
    uid,
    showNumbers,
    Math.min(1, Math.max(0, glow / 100)),
    mark
  )
  const colors = { accent: accentColor, text: textColor, muted: mutedColor, card: cardColor }
  const activeIndex = hovered ?? (autoCycle ? autoIndex : null)
  const stackPaintVars = { '--es-accent': accentColor, '--es-cast': paint.cast } as CSSProperties
  // Always five plates; a stage that isn't given leaves its plate without a card
  const list: (ExplodedStackStage | undefined)[] = Array.from({ length: STAGE_COUNT }, (_, i) => stages[i])

  useEffect(() => {
    tiltValue.set(tilt)
    staggerValue.set(stagger)
  }, [tilt, stagger, tiltValue, staggerValue])

  useEffect(() => {
    target.set(open ? 1 : 0)
  }, [open, target])

  // The float and the seam's breathing: slow loops that hold still off screen, in a hidden tab and for reduced motion
  useEffect(() => {
    if (!running) return

    const loops: AnimationPlaybackControls[] = [
      animate(pulse, [pulse.get(), 0.78, 1], { duration: pulseDuration, ease: 'easeInOut', repeat: Infinity })
    ]

    return () => loops.forEach(loop => loop.stop())
  }, [running, pulseDuration, pulse])

  useEffect(() => {
    hoveredRef.current = hovered
  }, [hovered])

  // Auto-advances which stage reads as "active" while nothing is actually hovered
  useEffect(() => {
    if (!running || !autoCycle || !open) return

    const id = window.setInterval(() => {
      if (hoveredRef.current !== null) return
      setAutoIndex(i => (i + 1) % STAGE_COUNT)
    }, Math.max(0.4, autoCycleInterval) * 1000)

    return () => window.clearInterval(id)
  }, [running, autoCycle, autoCycleInterval, open])

  /**
   * The float: the plates and the cards bob on one shared timeline, run by the browser's compositor as a CSS
   * keyframe would be, so the two layers stay locked together and the cards' text glides instead of shimmering
   */
  useEffect(() => {
    const layers = [plateFloatRef.current, cardFloatRef.current].filter(el => el !== null)

    if (reduce || floatDistance <= 0 || typeof layers[0]?.animate !== 'function') return

    const keyframes = [{ transform: 'translateY(0px)' }, { transform: `translateY(${-floatDistance}px)` }]

    const timing: KeyframeAnimationOptions = {
      duration: floatDuration * 1000,
      easing: 'ease-in-out',
      direction: 'alternate',
      iterations: Infinity
    }

    const floats = layers.map(el => el.animate(keyframes, timing))
    const start = document.timeline.currentTime

    floats.forEach(float => (float.startTime = start))

    return () => floats.forEach(float => float.cancel())
  }, [reduce, floatDistance, floatDuration])

  // The float holds still off screen and in a hidden tab
  useEffect(() => {
    const layers = [plateFloatRef.current, cardFloatRef.current]

    layers.forEach(el => el?.getAnimations().forEach(float => (running ? float.play() : float.pause())))
  }, [running, reduce, floatDistance, floatDuration])

  useEffect(() => {
    if (reduce) pulse.set(1)
  }, [reduce, pulse])

  const handlePointerMove = (event: PointerEvent< HTMLDivElement>) => {
    if (reduce || event.pointerType !== 'mouse') return

    const box = event.currentTarget.getBoundingClientRect()

    px.set(((event.clientX - box.left) / box.width - 0.5) * 2)
    py.set(((event.clientY - box.top) / box.height - 0.5) * 2)
  }

  const handlePointerLeave = () => {
    px.set(0)
    py.set(0)
    if (trigger === 'hover') setOpened(false)
  }

  // Hovering a card lights its connector and, in hover mode, opens the stack as the core does
  const handleCardHover = (index: number | null) => {
    setHovered(index)
    if (index !== null && trigger === 'hover' && !reduce) setOpened(true)
  }
// A mouse opens it by hovering the core; touch, keyboard and click mode toggle it instead
  const handleCoreClick = (event: MouseEvent< HTMLButtonElement>) => {
    if (trigger === 'click' || reduce || event.detail === 0 || pointerType.current !== 'mouse') setOpened(v => !v)
  }

  return (
    <div
      {...props}
      data-slot='exploded-stack'
      className={cn('@container relative mx-auto w-full', className)}
      style={{
        maxWidth,
        backgroundColor,
        ...stackPaintVars,
        fontFamily: font.fontFamily ? `"${font.fontFamily}", var(--font-sans, ui-sans-serif), system-ui, sans-serif` : undefined,
        ...style
      }}
    >
      <PaintContext.Provider value={paint}>
        <LazyMotion features={domAnimation}>
          <div
            ref={visualRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className='@container/visual relative aspect-[1060/700] w-full'
          >
            {/* The artboard overflows the visible box; only its toggle and cards take the pointer, so leaving the box closes */}
            <div className='pointer-events-none absolute aspect-square' style={BOARD_STYLE}>
              {showShadow && (
                <m.svg
                  aria-hidden
                  viewBox='0 0 1000 1000'
                  className='pointer-events-none absolute inset-0 size-full overflow-visible'
                  style={{ opacity: shadowOpacity }}
                >
                  <CoreShadow />
                </m.svg>
              )}

              {trigger !== 'open' && (
                <button
                  type='button'
                  aria-expanded={open}
                  aria-controls={listId}
                  aria-label={label}
                  data-slot='exploded-stack-trigger'
                  onPointerDown={event => {
                    pointerType.current = event.pointerType
                  }}
                  onPointerEnter={event => {
                    if (trigger === 'hover' && event.pointerType === 'mouse' && !reduce) setOpened(true)
                  }}
                  onClick={handleCoreClick}
                  onBlur={() => setOpened(false)}
                  onKeyDown={event => {
                    if (event.key === 'Escape') setOpened(false)
                  }}
                  className={cn(
                    'pointer-events-auto absolute top-[30%] left-[22%] h-[44%] w-[56%] rounded-[3rem] bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring',
                    trigger === 'hover' ? 'cursor-default' : 'cursor-pointer'
                  )}
                />
              )}

{/* The plates and their connectors tilt toward the cursor and float */}
              <div className='pointer-events-none absolute inset-0' style={{ perspective: PERSPECTIVE }}>
                <m.div className='absolute inset-0' style={{ rotateX, rotateY }}>
                  <div ref={plateFloatRef} className='absolute inset-0'>
                    <svg aria-hidden viewBox='0 0 1000 1000' className='absolute inset-0 size-full overflow-visible'>
                      <Defs />
                      <m.g style={{ opacity: restOpacity }}>
                        <RestCore pulse={pulse} />
                      </m.g>
                      <m.g style={{ opacity: explodedOpacity }}>
                        <ExplodedCore progress={progress} stagger={staggerValue} pulse={pulse} />
                      </m.g>
                      <g className='hidden @[512px]/visual:inline'>
                        {PLATES.map((_, i) => (
                          <Connector
                            key={i}
                            index={i}
                            progress={progress}
                            lit={activeIndex === i}
                            running={open && running}
                            beadDuration={beadDuration}
                            beadPause={beadPause}
                            showBead={showBeads}
                          />
                        ))}
                      </g>
                    </svg>
                  </div>
                </m.div>
              </div>

              {/* The cards ride the same tilt and float in a layer of their own, above the plates */}
              <div className='pointer-events-none absolute inset-0' style={{ perspective: PERSPECTIVE }}>
                <m.div className='absolute inset-0' style={{ rotateX, rotateY }}>
                  <div ref={cardFloatRef} className='absolute inset-0'>
                    <ul
                      id={listId}
                      aria-label={label}
                      aria-hidden={!open}
                      className='absolute inset-0 m-0 hidden list-none p-0 text-[clamp(10px,1.604cqw,15px)] @[512px]/visual:block'
                    >
                      {list.map((stage, i) =>
                        stage ? (
                        <StageCard
                          key={i}
                          stage={stage}
                          index={i}
                          progress={progress}
                          open={open}
                          lit={activeIndex === i}
                          mainTag={mainTag}
                          colors={colors}
                          onHover={handleCardHover}
                        />
                        ) : null
                      )}
                    </ul>
                  </div>
                </m.div>
              </div>
            </div>
          </div>

{/**
           * Too narrow for cards beside the plates: they sit below the stack as a list that scrolls within about two
           * and a half cards' height, so the component stays short enough for a phone screen
           */}
          {stages.length > 0 && (
          <ul
            aria-label={label}
            className='m-0 grid max-h-[16em] [scrollbar-width:none] list-none grid-cols-1 gap-2.5 overflow-y-auto overscroll-contain p-0 text-[13px] @[400px]:grid-cols-2 @[512px]:hidden [&::-webkit-scrollbar]:hidden'
          >
            {list.map((stage, i) =>
              stage ? (
                <li key={i} className='rounded-[1.3em] border px-[1.05em] py-[0.95em]' style={cardStyle(colors, false)}>
                  <CardBody stage={stage} index={i} mainTag={mainTag} colors={colors} nowrap={false} />
                </li>
              ) : null
            )}
          </ul>
          )}
        </LazyMotion>
      </PaintContext.Provider>
    </div>
  )
}

export { ExplodedStack }
export default ExplodedStack