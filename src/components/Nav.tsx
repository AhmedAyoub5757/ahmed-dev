"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu as MenuIcon, X } from "lucide-react";
import { TransitionLink } from "./TransitionLink";

type MegaLink = {
  id: string;
  label: string;
  href: string;
  kind: "route" | "anchor" | "external";
  preview: string;
  description: string;
};

const GROUPS: { title: string; links: MegaLink[] }[] = [
  {
    title: "Start here",
    links: [
      {
        id: "home",
        label: "Home",
        href: "/",
        kind: "route",
        preview: "/nav-previews/home.jpeg",
        description: "A quick introduction and a few things in motion.",
      },
      {
        id: "services",
        label: "What I do",
        href: "/#services",
        kind: "anchor",
        preview: "/nav-previews/home.jpeg",
        description: "Product-minded engineering from interface to backend.",
      },
      {
        id: "process",
        label: "How I work",
        href: "/#process",
        kind: "anchor",
        preview: "/nav-previews/home.jpeg",
        description: "A clear, collaborative path from first brief to launch.",
      },
    ],
  },
  {
    title: "Selected work",
    links: [
      {
        id: "archive",
        label: "Browse the archive",
        href: "/#project-archive",
        kind: "anchor",
        preview: "/nav-previews/projects.jpeg",
        description: "Explore projects by discipline and open a project folder.",
      },
      {
        id: "projects",
        label: "All projects",
        href: "/projects",
        kind: "route",
        preview: "/nav-previews/projects.jpeg",
        description: "Browse the complete collection and its case studies.",
      },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      {
        id: "writing",
        label: "Writing",
        href: "https://medium.com/@kkahmed5757",
        kind: "external",
        preview: "/nav-previews/writing.jpeg",
        description: "Notes on the details, tools, and ideas behind the work.",
      },
      {
        id: "contact",
        label: "Get in touch",
        href: "/#contact",
        kind: "anchor",
        preview: "/nav-previews/contact.jpeg",
        description: "Have a project in mind? Let’s make something useful.",
      },
    ],
  },
];

const ALL_LINKS = GROUPS.flatMap((group) => group.links);

export function Nav() {
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(ALL_LINKS[0]);
  const headerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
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

  const renderLink = (link: MegaLink, className: string) => {
    const content = (
      <>
        <span className="site-nav__link-index">
          {String(ALL_LINKS.indexOf(link) + 1).padStart(2, "0")}
        </span>
        <span className="site-nav__link-label">{link.label}</span>
        <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
      </>
    );

    if (link.kind === "route") {
      return (
        <TransitionLink href={link.href} className={className} onClick={() => setOpen(false)}>
          {content}
        </TransitionLink>
      );
    }

    return (
      <a
        href={link.href}
        className={className}
        target={link.kind === "external" ? "_blank" : undefined}
        rel={link.kind === "external" ? "noreferrer" : undefined}
        onClick={() => setOpen(false)}
      >
        {content}
      </a>
    );
  };

  return (
    <header
      ref={headerRef}
      className={`site-nav${open ? " is-open" : ""}`}
      onBlur={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <div className="site-nav__bar">
        <button
          type="button"
          className="site-nav__toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="site-mega-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="site-nav__toggle-label">{open ? "Close" : "Menu"}</span>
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
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-mega-menu"
            className="site-nav__panel"
            role="region"
            aria-label="Explore the site"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97, rotateX: -5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.985, rotateX: 2 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <div className="site-nav__panel-inner">
              <div className="site-nav__preview">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLink.id}
                    className="site-nav__preview-image"
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.06, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, filter: "blur(5px)" }}
                    transition={prefersReducedMotion ? { duration: 0.01 } : { duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span
                      className="site-nav__preview-art"
                      style={{ backgroundImage: `url("${activeLink.preview}")` }}
                      aria-hidden="true"
                    />
                    <span className="site-nav__preview-shade" aria-hidden="true" />
                    <span className="site-nav__preview-index">
                      {(ALL_LINKS.indexOf(activeLink) + 1).toString().padStart(2, "0")}
                      <span> / {ALL_LINKS.length.toString().padStart(2, "0")}</span>
                    </span>
                    <span className="site-nav__preview-caption">
                      <span className="site-nav__eyebrow">Now previewing</span>
                      <strong>{activeLink.label}</strong>
                    </span>
                  </motion.div>
                </AnimatePresence>
                <div className="site-nav__preview-copy">
                  <p>{activeLink.description}</p>
                  <span className="site-nav__preview-rule" aria-hidden="true" />
                </div>
              </div>

              <div className="site-nav__groups">
                {GROUPS.map((group, groupIndex) => (
                  <motion.section
                    key={group.title}
                    className="site-nav__group"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.01 }
                        : { duration: 0.55, delay: 0.12 + groupIndex * 0.09, ease: [0.22, 1, 0.36, 1] }
                    }
                  >
                    <p className="site-nav__eyebrow">{group.title}</p>
                    <ul>
                      {group.links.map((link, index) => (
                        <motion.li
                          key={link.id}
                          initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.01 }
                              : { duration: 0.4, delay: 0.2 + groupIndex * 0.09 + index * 0.06, ease: [0.22, 1, 0.36, 1] }
                          }
                          onMouseEnter={() => setActiveLink(link)}
                          onFocus={() => setActiveLink(link)}
                        >
                          {renderLink(
                            link,
                            `site-nav__link${activeLink.id === link.id ? " is-active" : ""}`,
                          )}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.section>
                ))}
              </div>
            </div>
            <div className="site-nav__panel-footer">
              <span>Navigation / {ALL_LINKS.length.toString().padStart(2, "0")} destinations</span>
              <span>Use the links to explore <span aria-hidden="true">↗</span></span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
