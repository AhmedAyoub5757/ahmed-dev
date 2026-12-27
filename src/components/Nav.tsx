"use client";

import Image from "next/image";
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
        <span>{link.label}</span>
        <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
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
        <TransitionLink
          href="/"
          className="site-nav__brand"
          aria-label="Ahmed Ayoub home"
          onClick={() => setOpen(false)}
        >
          <Image src="/logo.png" alt="" width={34} height={34} />
          <span>
            AHMED <b>AYOUB</b>
          </span>
        </TransitionLink>

        <div className="site-nav__actions">
          <span className="site-nav__availability">
            <i aria-hidden="true" />
            Available for projects
          </span>
          <button
            type="button"
            className="site-nav__toggle"
            aria-expanded={open}
            aria-controls="site-mega-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? "Close" : "Explore"}</span>
            {open ? <X size={17} aria-hidden="true" /> : <MenuIcon size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-mega-menu"
            className="site-nav__panel"
            role="region"
            aria-label="Explore the site"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: -16, clipPath: "inset(0 0 100% 0 round 0 0 1.2rem 1.2rem)" }
            }
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0 round 0 0 1.2rem 1.2rem)" }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10, clipPath: "inset(0 0 100% 0 round 0 0 1.2rem 1.2rem)" }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <div className="site-nav__panel-inner">
              <div className="site-nav__preview">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLink.id}
                    className="site-nav__preview-image"
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.035 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                    transition={prefersReducedMotion ? { duration: 0.01 } : { duration: 0.28, ease: "easeOut" }}
                  >
                    <Image
                      src={activeLink.preview}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 90vw, 35vw"
                      priority
                    />
                    <span className="site-nav__preview-index">
                      {(ALL_LINKS.indexOf(activeLink) + 1).toString().padStart(2, "0")}
                      <span> / {ALL_LINKS.length.toString().padStart(2, "0")}</span>
                    </span>
                  </motion.div>
                </AnimatePresence>
                <div className="site-nav__preview-copy">
                  <p className="site-nav__eyebrow">Take a closer look</p>
                  <h2>{activeLink.label}</h2>
                  <p>{activeLink.description}</p>
                </div>
              </div>

              <div className="site-nav__groups">
                {GROUPS.map((group, groupIndex) => (
                  <section key={group.title} className="site-nav__group">
                    <p className="site-nav__eyebrow">
                      {String(groupIndex + 1).padStart(2, "0")} / {group.title}
                    </p>
                    <ul>
                      {group.links.map((link, index) => (
                        <motion.li
                          key={link.id}
                          initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.01 }
                              : { duration: 0.3, delay: 0.08 + index * 0.045 }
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
                  </section>
                ))}
              </div>
            </div>
            <div className="site-nav__panel-footer">
              <span>Thoughtful products. Built to hold up.</span>
              <span>Scroll to explore <b aria-hidden="true">↓</b></span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
