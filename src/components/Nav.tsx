"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { PointerEvent } from "react";
import { ArrowUpRight, Menu as MenuIcon, X } from "lucide-react";
import { TransitionLink } from "./TransitionLink";

type NavDestination = {
  id: string;
  label: string;
  href: string;
  kind: "route" | "anchor" | "external";
  image: string;
  note: string;
};

const DESTINATIONS: NavDestination[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    kind: "route",
    image: "/hero/1.png",
    note: "A starting point.",
  },
  {
    id: "services",
    label: "Services",
    href: "/#services",
    kind: "anchor",
    image: "/work/frontend-motion/flowrix.png",
    note: "What I can build with you.",
  },
  {
    id: "process",
    label: "Process",
    href: "/#process",
    kind: "anchor",
    image: "/work/full-stack-platforms/school-erp.png",
    note: "From first sketch to shipped.",
  },
  {
    id: "archive",
    label: "Archive",
    href: "/#project-archive",
    kind: "anchor",
    image: "/work/frontend-motion/ardor-studio.png",
    note: "Browse by discipline.",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects",
    kind: "route",
    image: "/work/php-laravel/launchphase.png",
    note: "Every project, in one place.",
  },
  {
    id: "writing",
    label: "Writing",
    href: "https://medium.com/@kkahmed5757",
    kind: "external",
    image: "/work/full-stack-platforms/emberroot.png",
    note: "Notes from the work.",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact",
    kind: "anchor",
    image: "/work/wordpress-cms/burned-out.png",
    note: "Start a conversation.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const previousScrollY = useRef(0);
  const prefersReducedMotion = useReducedMotion();
  const pointerXTarget = useMotionValue(0);
  const pointerYTarget = useMotionValue(0);
  const pointerX = useSpring(pointerXTarget, { stiffness: 100, damping: 24 });
  const pointerY = useSpring(pointerYTarget, { stiffness: 100, damping: 24 });
  const activeDestination = DESTINATIONS[activeIndex];

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - previousScrollY.current;

      if (open || currentY < 96) setHidden(false);
      else if (delta > 8) setHidden(true);
      else if (delta < -5) setHidden(false);

      previousScrollY.current = currentY;
    };

    previousScrollY.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsidePointer = (event: globalThis.PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerXTarget.set((event.clientX / window.innerWidth - 0.5) * 12);
    pointerYTarget.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 10);
  };

  const closeMenu = () => setOpen(false);

  return (
    <header
      ref={headerRef}
      className="site-nav"
      onBlur={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <motion.div
        className="site-nav__bar"
        aria-hidden={hidden && !open}
        inert={hidden && !open}
        animate={{ y: hidden && !open ? "-160%" : "0%" }}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.42, ease: EASE }}
      >
        <TransitionLink href="/" className="site-nav__brand" aria-label="Home" onClick={closeMenu}>
          <Image src="/logo.png" alt="" width={38} height={38} priority />
        </TransitionLink>
        <button
          type="button"
          className="site-nav__toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="site-mega-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="site-nav__toggle-icon" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "open"}
                initial={prefersReducedMotion ? false : { opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.22 }}
              >
                {open ? <X size={17} /> : <MenuIcon size={17} />}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-mega-menu"
            className="site-nav__panel"
            role="region"
            aria-label="Site navigation"
            onPointerMove={handlePointerMove}
            onPointerLeave={() => {
              pointerXTarget.set(0);
              pointerYTarget.set(0);
            }}
            initial={
              prefersReducedMotion
                ? false
                : { clipPath: "inset(0 0 100% 0)", opacity: 0, y: -18 }
            }
            animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0 0 100% 0)", opacity: 0, y: -12 }
            }
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.68, ease: EASE }}
          >
            <div className="site-nav__canvas">
              <div className="site-nav__canvas-head">
                <span className="site-nav__canvas-mark">NAV / 0{DESTINATIONS.length}</span>
                <span className="site-nav__canvas-hint">Move through the work</span>
              </div>

              <nav className="site-nav__rail" aria-label="Explore sections">
                {DESTINATIONS.map((destination, index) => {
                  const linkContent = (
                    <>
                      <span className="site-nav__tile-image">
                        <motion.span
                          className="site-nav__tile-image-parallax"
                          style={{ x: pointerX, y: pointerY }}
                        >
                          <Image
                            src={destination.image}
                            alt=""
                            fill
                            sizes="(max-width: 767px) 76vw, 24vw"
                            priority={index < 3}
                          />
                        </motion.span>
                      </span>
                      <span className="site-nav__tile-shade" aria-hidden="true" />
                      <span className="site-nav__tile-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="site-nav__tile-title">{destination.label}</span>
                      <span className="site-nav__tile-arrow" aria-hidden="true">
                        <ArrowUpRight size={17} strokeWidth={1.7} />
                      </span>
                    </>
                  );
                  const className = `site-nav__tile${activeIndex === index ? " is-active" : ""}`;
                  const events = {
                    onMouseEnter: () => setActiveIndex(index),
                    onFocus: () => setActiveIndex(index),
                    onClick: closeMenu,
                  };

                  return (
                    <motion.div
                      key={destination.id}
                      className="site-nav__tile-wrap"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { duration: 0.55, delay: 0.08 + index * 0.055, ease: EASE }
                      }
                      onMouseEnter={events.onMouseEnter}
                    >
                      {destination.kind === "route" ? (
                        <TransitionLink href={destination.href} className={className} onClick={events.onClick} onFocus={events.onFocus}>
                          {linkContent}
                        </TransitionLink>
                      ) : (
                        <a
                          href={destination.href}
                          className={className}
                          target={destination.kind === "external" ? "_blank" : undefined}
                          rel={destination.kind === "external" ? "noreferrer" : undefined}
                          onClick={events.onClick}
                          onFocus={events.onFocus}
                        >
                          {linkContent}
                        </a>
                      )}
                    </motion.div>
                  );
                })}
              </nav>

              <div className="site-nav__canvas-foot" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeDestination.id}
                    className="site-nav__active-note"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(3px)" }}
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.32, ease: EASE }}
                  >
                    <span>{String(activeIndex + 1).padStart(2, "0")}</span>
                    <strong>{activeDestination.label}</strong>
                    <i>{activeDestination.note}</i>
                  </motion.div>
                </AnimatePresence>
                <span className="site-nav__canvas-foot-mark">AH / 2026</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
