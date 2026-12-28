"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import ArrowFillButton from "@/components/ui/arrow-fill-button";
import { useTransition } from "@/components/TransitionProvider";

type NavItem = {
  index: string;
  label: string;
  href: string;
  sectionId: string;
  previewImage: string;
  previewLabel: string;
  imagePosition?: string;
};

const NAV_ITEMS: NavItem[] = [
  {
    index: "01",
    label: "Home / Top",
    href: "/",
    sectionId: "top",
    previewImage: "/work/php-laravel/launchphase.png",
    previewLabel: "LaunchPhase",
  },
  {
    index: "02",
    label: "Services",
    href: "/#services",
    sectionId: "services",
    previewImage: "/work/frontend-motion/flowrix.png",
    previewLabel: "Flowrix",
  },
  {
    index: "03",
    label: "Selected Work",
    href: "/#project-archive",
    sectionId: "project-archive",
    previewImage: "/work/full-stack-platforms/emberroot.png",
    previewLabel: "Ember & Root",
  },
  {
    index: "04",
    label: "GitHub & Activity",
    href: "/#activity",
    sectionId: "activity",
    previewImage: "/work/frontend-motion/ardor-studio.png",
    previewLabel: "Ardor Studio",
    imagePosition: "center top",
  },
  {
    index: "05",
    label: "Tool Stack",
    href: "/#tools",
    sectionId: "tools",
    previewImage: "/work/full-stack-platforms/school-erp.png",
    previewLabel: "School ERP",
    imagePosition: "top center",
  },
  {
    index: "06",
    label: "Blogs & Contact",
    href: "/#contact",
    sectionId: "contact",
    previewImage: "/hero/3.png",
    previewLabel: "FitRelay",
    imagePosition: "top center",
  },
];

const EXTERNAL_LINKS = [
  {
    label: "GitHub",
    handle: "AhmedAyoub5757",
    href: "https://github.com/AhmedAyoub5757",
  },
  {
    label: "Medium",
    handle: "@kkahmed5757",
    href: "https://medium.com/@kkahmed5757",
  },
] as const;

const EMAIL = "ahmed42.dev@gmail.com";
const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;
const EXIT_EASE = [0.4, 0, 0.2, 1] as const;
const CTA_NO_HOVER_BORDER =
  "transition-[border-color] duration-450 ease-[cubic-bezier(0.785,0.135,0.15,0.86)] hover:border-transparent data-[pressed=true]:border-transparent";

const BACKDROP_VARIANTS = {
  closed: {
    opacity: 0,
    transition: { duration: 0.6, delay: 0.28, ease: EXIT_EASE },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.75, ease: SMOOTH_EASE },
  },
};

const LAYER_ONE_VARIANTS = {
  closed: {
    scaleY: 0,
    transition: { duration: 0.72, delay: 0.22, ease: EXIT_EASE },
  },
  open: {
    scaleY: 1,
    transition: { duration: 0.95, delay: 0, ease: SMOOTH_EASE },
  },
};

const LAYER_TWO_VARIANTS = {
  closed: {
    scaleY: 0,
    transition: { duration: 0.68, delay: 0.11, ease: EXIT_EASE },
  },
  open: {
    scaleY: 1,
    transition: { duration: 1.0, delay: 0.13, ease: SMOOTH_EASE },
  },
};

const DRAWER_VARIANTS = {
  closed: {
    scaleY: 0,
    transition: { duration: 0.66, delay: 0, ease: EXIT_EASE },
  },
  open: {
    scaleY: 1,
    transition: { duration: 1.05, delay: 0.26, ease: SMOOTH_EASE },
  },
};

const CONTENT_VARIANTS = {
  closed: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.24, ease: EXIT_EASE },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay: 0.56, ease: SMOOTH_EASE },
  },
};

export function Nav() {
  const pathname = usePathname();
  const { go } = useTransition();

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const activeItem =
    activeIndex !== null
      ? NAV_ITEMS.find((item) => item.index === activeIndex) ?? null
      : null;

  const closeMenu = useCallback(() => {
    setOpen(false);
    setActiveIndex(null);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeMenu]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleNavClick = useCallback(
    (
      event: MouseEvent<HTMLAnchorElement>,
      href: string,
      sectionId: string,
    ) => {
      closeMenu();

      if (pathname === "/") {
        event.preventDefault();
        if (sectionId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (window.location.hash) {
            window.history.replaceState(null, "", "/");
          }
          return;
        }
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", `#${sectionId}`);
        }
        return;
      }

      event.preventDefault();
      go(href);
    },
    [pathname, go, closeMenu],
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimeoutRef.current = null;
    }, 2000);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[90]">
      {/* Closed Top Chrome Bar (also stays visible above open drawer) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[94] h-20 px-[clamp(1.25rem,4vw,4.5rem)]">
        <div className="relative flex h-full w-full items-center justify-between gap-4">
          {/* Left: bare logo — no border, no background */}
          <a
            href="/"
            aria-label="Back to top"
            onClick={(event) => handleNavClick(event, "/", "top")}
            className="pointer-events-auto inline-flex shrink-0 items-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <Image
              src="/logo.png"
              alt="Logo"
              width={40}
              height={40}
              priority
              className={`h-9 w-9 object-contain transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-10 md:w-10 ${
                open
                  ? "mix-blend-screen grayscale contrast-[2] invert"
                  : "mix-blend-multiply"
              }`}
            />
          </a>

          {/* Right: direct Contact ArrowFillButton + morphing Menu toggle */}
          <div className="pointer-events-auto flex items-center gap-2.5 sm:gap-3">
            <div
              className={`hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:block ${
                open
                  ? "pointer-events-none -translate-y-1 opacity-0"
                  : "opacity-100"
              }`}
              aria-hidden={open}
            >
              <ArrowFillButton
                btnText="Contact"
                href="/#contact"
                onClick={(event) => handleNavClick(event, "/#contact", "contact")}
                tabIndex={open ? -1 : 0}
                bgColor="var(--color-ink)"
                textColor="var(--color-paper)"
                fillBgColor="var(--color-accent)"
                fillTextColor="var(--color-paper)"
                hoverFillBgColor="var(--color-accent)"
                hoverFillTextColor="var(--color-paper)"
                className={`h-10 text-[0.875rem] ${CTA_NO_HOVER_BORDER}`}
              />
            </div>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => {
                if (open) {
                  closeMenu();
                } else {
                  setOpen(true);
                }
              }}
              aria-expanded={open}
              aria-controls="site-drawer"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className={`group inline-flex h-10 min-w-[6.9rem] cursor-pointer items-center justify-between gap-3 rounded-full border px-4 text-[0.72rem] font-medium uppercase tracking-[0.14em] backdrop-blur-md transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                open
                  ? "border-paper/25 bg-paper/10 text-paper hover:border-paper hover:bg-paper hover:text-ink"
                  : "border-ink/15 bg-paper/80 text-ink hover:border-ink hover:bg-ink hover:text-paper"
              }`}
            >
              <span className="relative inline-flex h-4 min-w-[3.5rem] items-center overflow-hidden text-left">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={open ? "close" : "menu"}
                    initial={{ y: open ? 12 : -12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: open ? -12 : 12, opacity: 0 }}
                    transition={{ duration: 0.32, ease: SMOOTH_EASE }}
                    className="block leading-none"
                  >
                    {open ? "Close" : "Menu"}
                  </motion.span>
                </AnimatePresence>
              </span>

              <span
                aria-hidden="true"
                className="relative flex h-3.5 w-4 shrink-0 flex-col items-center justify-center"
              >
                <span
                  className={`block h-[1.5px] w-4 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "translate-y-[0.75px] rotate-45" : "-translate-y-[3px]"
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-4 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "-translate-y-[0.75px] -rotate-45" : "translate-y-[3px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Center / Desktop subtle reading-progress hairline along bottom edge */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-1/2 hidden h-px w-[calc(100%-clamp(2.5rem,8vw,9rem))] -translate-x-1/2 overflow-hidden bg-ink/10 transition-opacity duration-500 md:block ${
            open ? "opacity-0" : "opacity-100"
          }`}
        >
          <motion.div
            className="h-full w-full origin-left bg-accent"
            style={{ scaleX: readingProgress }}
          />
        </div>
      </header>

      {/* Open State: Backdrop + Two Layered Drop Panels + Main 3-Column Drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Click-outside dimmed strip visible below the drawer */}
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              variants={BACKDROP_VARIANTS}
              initial="closed"
              animate="open"
              exit="closed"
              className="pointer-events-auto fixed inset-0 z-[90] cursor-pointer border-0 bg-ink/60 backdrop-blur-[2px]"
            />

            {/* Background wipe layer 1 (accent) */}
            <motion.div
              aria-hidden="true"
              variants={LAYER_ONE_VARIANTS}
              initial="closed"
              animate="open"
              exit="closed"
              style={{ transformOrigin: "top" }}
              className="pointer-events-none fixed inset-x-0 top-0 z-[91] h-[84dvh] min-h-[80svh] max-h-[86dvh] w-screen bg-accent"
            />

            {/* Background wipe layer 2 (primary navy) */}
            <motion.div
              aria-hidden="true"
              variants={LAYER_TWO_VARIANTS}
              initial="closed"
              animate="open"
              exit="closed"
              style={{ transformOrigin: "top" }}
              className="pointer-events-none fixed inset-x-0 top-0 z-[92] h-[84dvh] min-h-[80svh] max-h-[86dvh] w-screen bg-primary"
            />

            {/* Main Drawer Surface */}
            <motion.nav
              id="site-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              variants={DRAWER_VARIANTS}
              initial="closed"
              animate="open"
              exit="closed"
              style={{ transformOrigin: "top" }}
              className="pointer-events-auto fixed inset-x-0 top-0 z-[93] flex h-[84dvh] min-h-[80svh] max-h-[86dvh] w-screen flex-col overflow-y-auto bg-ink text-paper shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
            >
              {/* Subtle ambient navy glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 52% 65% at 72% 38%, rgba(16, 44, 119, 0.36), transparent 72%)",
                }}
              />

              <motion.div
                variants={CONTENT_VARIANTS}
                initial="closed"
                animate="open"
                exit="closed"
                className="relative z-10 mx-auto flex w-full flex-1 flex-col justify-center px-[clamp(1.25rem,4vw,4.5rem)] pb-10 pt-24 md:pb-12 md:pt-24"
              >
                {/* Thin top hairline separating chrome bar from drawer grid */}
                <div className="mb-8 h-px w-full bg-paper/12 md:mb-10" />

                {/* 3-Column Asymmetric Grid: ~45% / ~30% / ~25% */}
                <div className="grid flex-1 grid-cols-1 gap-10 lg:grid-cols-[45fr_30fr_25fr] lg:items-center lg:gap-10 xl:gap-14">
                  {/* Column 1 — Primary Section Index (~45%) */}
                  <div
                    onMouseLeave={() => setActiveIndex(null)}
                    className="flex flex-col justify-center"
                  >
                    <ol className="m-0 list-none border-t border-paper/12 p-0">
                      {NAV_ITEMS.map((item, i) => {
                        const isActive = activeIndex === item.index;
                        const isDimmed = activeIndex !== null && !isActive;

                        return (
                          <motion.li
                            key={item.index}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              transition: {
                                duration: 0.65,
                                delay: 0.54 + i * 0.06,
                                ease: SMOOTH_EASE,
                              },
                            }}
                            exit={{
                              opacity: 0,
                              transition: { duration: 0.18, ease: EXIT_EASE },
                            }}
                            className="border-b border-paper/12"
                          >
                            <a
                              href={item.href}
                              onMouseEnter={() => setActiveIndex(item.index)}
                              onFocus={() => setActiveIndex(item.index)}
                              onBlur={(event) => {
                                if (
                                  !event.currentTarget
                                    .closest("ol")
                                    ?.contains(event.relatedTarget as Node | null)
                                ) {
                                  setActiveIndex(null);
                                }
                              }}
                              onClick={(event) =>
                                handleNavClick(event, item.href, item.sectionId)
                              }
                              className={`group flex w-full items-baseline justify-between gap-4 py-3.5 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent md:py-4 ${
                                isDimmed ? "opacity-35" : "opacity-100"
                              }`}
                            >
                              <span className="flex min-w-0 items-baseline gap-4 md:gap-6">
                                <span
                                  className={`shrink-0 font-body text-[0.72rem] tabular-nums tracking-[0.08em] transition-colors duration-500 ${
                                    isActive
                                      ? "text-accent"
                                      : "text-paper/35 group-hover:text-accent"
                                  }`}
                                >
                                  {item.index}
                                </span>
                                <span className="font-display text-[clamp(1.65rem,3.1vw,3.15rem)] font-medium leading-[0.95] tracking-[-0.04em] text-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                                  {item.label}
                                </span>
                              </span>

                              <ArrowUpRight
                                aria-hidden="true"
                                strokeWidth={1.6}
                                className={`size-5 shrink-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:size-6 ${
                                  isActive
                                    ? "translate-x-0 translate-y-0 text-accent opacity-100"
                                    : "-translate-x-2 translate-y-2 text-paper/45 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-accent group-hover:opacity-100"
                                }`}
                              />
                            </a>
                          </motion.li>
                        );
                      })}
                    </ol>
                  </div>

                  {/* Column 2 — Morphing Visual Plate (~30%) */}
                  <div className="hidden md:block">
                    <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden border border-paper/12 bg-[#0d1322]">
                      <AnimatePresence initial={false}>
                        {activeItem ? (
                          <motion.div
                            key={activeItem.index}
                            initial={{ opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.985 }}
                            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={activeItem.previewImage}
                              alt={activeItem.previewLabel}
                              fill
                              sizes="(min-width: 1024px) 32vw, 48vw"
                              className="object-cover"
                              style={{
                                objectPosition:
                                  activeItem.imagePosition ?? "center center",
                              }}
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/80 to-transparent"
                            />
                            <span className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.16em] text-paper/85">
                              <span>{activeItem.previewLabel}</span>
                              <span className="tabular-nums text-accent">
                                {activeItem.index}
                              </span>
                            </span>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="idle-mark"
                            initial={{ opacity: 0, scale: 1.03 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
                            className="absolute inset-0 flex items-center justify-center bg-[#0d1322]"
                          >
                            <div
                              aria-hidden="true"
                              className="absolute inset-4 border border-paper/8"
                            />
                            <div className="relative h-24 w-24 md:h-28 md:w-28">
                              <Image
                                src="/logo.png"
                                alt=""
                                fill
                                sizes="112px"
                                className="object-contain opacity-90 mix-blend-screen grayscale contrast-[2] invert"
                              />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Column 3 — Direct Actions (~25%) */}
                  <div className="flex flex-col justify-center gap-8 border-t border-paper/12 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                    {/* Direct Email Action */}
                    <div className="space-y-2">
                      <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-paper/40">
                        Email
                      </p>
                      <p className="break-all text-body text-paper">{EMAIL}</p>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="group inline-flex cursor-pointer items-center gap-2 text-[0.85rem] text-paper/70 transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      >
                        {copied ? (
                          <>
                            <Check
                              aria-hidden="true"
                              className="size-3.5 text-accent"
                              strokeWidth={2}
                            />
                            <span className="text-accent">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy
                              aria-hidden="true"
                              className="size-3.5 transition-transform duration-300 group-hover:scale-110"
                              strokeWidth={1.8}
                            />
                            <span>Copy email</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* External Links */}
                    <div className="space-y-3 border-t border-paper/12 pt-6">
                      <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-paper/40">
                        Links
                      </p>
                      <ul className="m-0 flex list-none flex-col gap-3 p-0">
                        {EXTERNAL_LINKS.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-baseline justify-between gap-3 text-body text-paper/80 transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                            >
                              <span>{link.label}</span>
                              <span className="inline-flex items-center gap-1 text-[0.8rem] text-paper/45 transition-colors duration-300 group-hover:text-accent">
                                {link.handle}
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                  strokeWidth={1.8}
                                />
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Primary Action */}
                    <div className="border-t border-paper/12 pt-6">
                      <ArrowFillButton
                        btnText="Contact"
                        href="/#contact"
                        onClick={(event) =>
                          handleNavClick(event, "/#contact", "contact")
                        }
                        bgColor="var(--color-paper)"
                        textColor="var(--color-ink)"
                        fillBgColor="var(--color-accent)"
                        fillTextColor="var(--color-paper)"
                        hoverFillBgColor="var(--color-accent)"
                        hoverFillTextColor="var(--color-paper)"
                        className={CTA_NO_HOVER_BORDER}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
