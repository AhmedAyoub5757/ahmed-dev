"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

type Article = {
  index: string;
  title: string;
  topic: string;
  excerpt: string;
  date: string;
  readTime: string;
  href: string;
  tone: string;
  textTone: string;
  accentTone: string;
  barWidth: string;
};

const ARTICLES: Article[] = [
  {
    index: "01",
    date: "Sep 2024",
    readTime: "14 min",
    topic: "Frontend",
    title: "Building the Future of Web Development",
    excerpt:
      "A long-form map of modern frontend engineering — from core fundamentals to the discipline that keeps production interfaces fast and readable.",
    href: "https://medium.com/@kkahmed5757/building-the-future-of-web-development-a-complete-journey-through-frontend-mastery-7c8bc5dac8a1?sharedUserId=kkahmed5757",
    tone: "#102c77",
    textTone: "#f7f6f2",
    accentTone: "#e09c6d",
    barWidth: "100%",
  },
  {
    index: "02",
    date: "Aug 2024",
    readTime: "4 min",
    topic: "React",
    title: "Building Dynamic UIs",
    excerpt:
      "What React actually buys you once you move past tutorials and start structuring real interactive interfaces.",
    href: "https://medium.com/@kkahmed5757/building-dynamic-uis-exploring-reacts-essentials-and-beyond-99dccc72cacc?sharedUserId=kkahmed5757",
    tone: "#f7f6f2",
    textTone: "#0a0e1a",
    accentTone: "#c8743a",
    barWidth: "34%",
  },
  {
    index: "03",
    date: "Aug 2024",
    readTime: "4 min",
    topic: "History",
    title: "jQuery: The Unsung Hero",
    excerpt:
      "Why the quiet workhorse everyone claims to have outgrown is still quietly powering a huge share of the web.",
    href: "https://medium.com/@kkahmed5757/jquery-the-unsung-hero-of-web-development-a-retrospective-8484f0b7b7fd?sharedUserId=kkahmed5757",
    tone: "#c8743a",
    textTone: "#f7f6f2",
    accentTone: "#0a0e1a",
    barWidth: "34%",
  },
  {
    index: "04",
    date: "Jul 2024",
    readTime: "4 min",
    topic: "CSS",
    title: "Tailwind CSS Magic",
    excerpt:
      "Utility patterns, parallax craft, and the small habits that keep Tailwind templates clean and readable.",
    href: "https://medium.com/@kkahmed5757/tailwind-css-magic-pro-tips-and-parallax-perfection-854d6cca1e7e?sharedUserId=kkahmed5757",
    tone: "#161d30",
    textTone: "#f7f6f2",
    accentTone: "#c8743a",
    barWidth: "34%",
  },
  {
    index: "05",
    date: "Jul 2024",
    readTime: "3 min",
    topic: "Layout",
    title: "The Ultimate Guide to Bootstrap",
    excerpt:
      "Grid systems, layout primitives, and components — a practical, direct on-ramp.",
    href: "https://medium.com/@kkahmed5757/the-ultimate-guide-to-bootstrap-for-beginners-2e7d3f175cef?sharedUserId=kkahmed5757",
    tone: "#e6e3db",
    textTone: "#0a0e1a",
    accentTone: "#102c77",
    barWidth: "24%",
  },
  {
    index: "06",
    date: "Jun 2024",
    readTime: "4 min",
    topic: "Styling",
    title: "Transforming Your Web Designs",
    excerpt:
      "Flexbox, transforms, and restrained animation — the CSS details that separate fine from polished.",
    href: "https://medium.com/@kkahmed5757/transforming-your-web-designs-essential-css-skills-for-2024-c7e47a46cb08?sharedUserId=kkahmed5757",
    tone: "#1f3c88",
    textTone: "#f7f6f2",
    accentTone: "#e6a77c",
    barWidth: "34%",
  },
  {
    index: "07",
    date: "Jun 2024",
    readTime: "4 min",
    topic: "Basics",
    title: "Kickstarting Your Frontend Journey",
    excerpt:
      "Tools, structure, and the foundational HTML and CSS patterns your first real project needs.",
    href: "https://medium.com/@kkahmed5757/kickstarting-your-frontend-journey-essential-html-and-css-techniques-for-beginners-fbe79ae5ca95?sharedUserId=kkahmed5757",
    tone: "#0d1220",
    textTone: "#f7f6f2",
    accentTone: "#c8743a",
    barWidth: "34%",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function WritingStory() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="blogs"
      className="relative w-full overflow-hidden bg-ink py-24 text-paper md:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-12">
        {/* Quiet editorial masthead */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mb-12 grid grid-cols-12 items-end gap-x-6 gap-y-5 lg:mb-14 lg:gap-x-8"
        >
          <div className="col-span-12 md:col-span-7">
            <p className="text-body text-paper/45">(Reading room)</p>
            <h2 className="mt-2 font-display text-display font-medium leading-[0.94] tracking-[-0.04em] text-paper">
              The essay shelf
            </h2>
          </div>

          <div className="col-span-12 flex items-center justify-between gap-4 md:col-span-5 md:justify-end">
            <span className="font-body text-[0.8rem] tabular-nums text-paper/40">
              {String(activeIdx + 1).padStart(2, "0")} / {String(ARTICLES.length).padStart(2, "0")}
            </span>
            <a
              href="https://medium.com/@kkahmed5757"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Read"
              className="group inline-flex items-center gap-1.5 border-b border-paper/25 pb-1 text-body text-paper/80 transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <span>Medium</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </a>
          </div>
        </motion.div>

        {/* Desktop: Interactive expanding book-spine shelf */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: EASE }}
          className="hidden h-[500px] w-full gap-2 lg:flex xl:h-[540px]"
          role="tablist"
          aria-label="Published essays"
        >
          {ARTICLES.map((article, i) => {
            const isActive = i === activeIdx;

            return (
              <div
                key={article.index}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => setActiveIdx(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(i);
                  } else if (e.key === "ArrowRight") {
                    setActiveIdx((prev) => (prev + 1) % ARTICLES.length);
                  } else if (e.key === "ArrowLeft") {
                    setActiveIdx(
                      (prev) => (prev - 1 + ARTICLES.length) % ARTICLES.length,
                    );
                  }
                }}
                style={{
                  backgroundColor: article.tone,
                  color: article.textTone,
                  flexGrow: isActive ? 6.2 : 0.72,
                  flexBasis: 0,
                  transition:
                    "flex-grow 700ms cubic-bezier(0.22, 1, 0.36, 1), filter 350ms ease",
                }}
                className="group relative flex h-full min-w-[68px] cursor-pointer overflow-hidden border border-paper/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {/* Collapsed spine view */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-between py-7 transition-opacity duration-300 ${
                    isActive
                      ? "pointer-events-none opacity-0"
                      : "opacity-100 delay-150"
                  }`}
                >
                  <span
                    className="font-body text-[0.72rem] font-medium tabular-nums tracking-[0.12em] opacity-70"
                    style={{ color: article.textTone }}
                  >
                    {article.index}
                  </span>

                  <span
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                    className="max-h-[300px] overflow-hidden text-ellipsis whitespace-nowrap font-display text-[1.05rem] font-medium tracking-[-0.015em] opacity-90 transition-transform duration-300 group-hover:-translate-y-1"
                  >
                    {article.title}
                  </span>

                  <span
                    className="h-2 w-2 rounded-full opacity-80"
                    style={{ backgroundColor: article.accentTone }}
                  />
                </div>

                {/* Expanded open-folio cover view */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key={article.index}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.42, delay: 0.14, ease: EASE }}
                      className="flex h-full w-full min-w-[440px] flex-col justify-between p-10 xl:p-12"
                    >
                      {/* Top folio metadata */}
                      <div className="flex items-center justify-between border-b border-current/15 pb-5 text-[0.72rem] uppercase tracking-[0.2em]">
                        <span className="font-medium opacity-75">
                          No. {article.index} — {article.topic}
                        </span>
                        <span className="tabular-nums opacity-65">
                          {article.date} · {article.readTime}
                        </span>
                      </div>

                      {/* Main title + excerpt */}
                      <div className="my-auto py-8">
                        <h3 className="max-w-lg font-display text-[clamp(2rem,3.4vw,3.35rem)] font-medium leading-[0.98] tracking-[-0.035em]">
                          {article.title}
                        </h3>
                        <p className="mt-5 max-w-md text-body leading-relaxed opacity-75">
                          {article.excerpt}
                        </p>

                        {/* Relative read-length bar */}
                        <div className="mt-8 max-w-xs">
                          <div className="mb-2 flex justify-between text-[0.68rem] uppercase tracking-[0.16em] opacity-55">
                            <span>Length</span>
                            <span className="tabular-nums">{article.readTime}</span>
                          </div>
                          <div className="h-[2px] w-full bg-current/15">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: 0.75,
                                delay: 0.25,
                                ease: EASE,
                              }}
                              style={{
                                width: article.barWidth,
                                backgroundColor: article.accentTone,
                              }}
                              className="h-full origin-left"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Bottom action */}
                      <div className="flex items-center justify-between border-t border-current/15 pt-5">
                        <a
                          href={article.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="Open"
                          onClick={(e) => e.stopPropagation()}
                          className="group/read inline-flex items-center gap-3 text-body font-medium transition-opacity duration-200 hover:opacity-80"
                        >
                          <span className="border-b border-current pb-0.5">
                            Read essay on Medium
                          </span>
                          <span
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover/read:rotate-45"
                            style={{
                              backgroundColor: article.accentTone,
                              color:
                                article.accentTone === "#0a0e1a"
                                  ? "#f7f6f2"
                                  : "#0a0e1a",
                            }}
                          >
                            <ArrowUpRight className="size-4" strokeWidth={2} />
                          </span>
                        </a>

                        <span className="font-display text-[3.5rem] font-medium leading-none tabular-nums tracking-[-0.06em] opacity-15">
                          {article.index}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

        {/* Mobile / Tablet: stacked tactile accordion folios */}
        <div className="flex flex-col gap-2 lg:hidden">
          {ARTICLES.map((article, i) => {
            const isActive = i === activeIdx;

            return (
              <div
                key={article.index}
                style={{ backgroundColor: article.tone, color: article.textTone }}
                className="overflow-hidden border border-paper/10"
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  aria-expanded={isActive}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="flex min-w-0 items-baseline gap-3">
                    <span className="shrink-0 text-[0.72rem] tabular-nums opacity-65">
                      {article.index}
                    </span>
                    <span className="truncate font-display text-[1.15rem] font-medium tracking-[-0.02em]">
                      {article.title}
                    </span>
                  </span>
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: article.accentTone }}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-current/15 px-5 pb-6 pt-4">
                        <p className="text-[0.72rem] uppercase tracking-[0.16em] opacity-60">
                          {article.topic} · {article.date} · {article.readTime}
                        </p>
                        <p className="mt-3 text-[0.95rem] leading-relaxed opacity-80">
                          {article.excerpt}
                        </p>
                        <a
                          href={article.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-2 border-b border-current pb-0.5 text-[0.92rem] font-medium"
                        >
                          <span>Read on Medium</span>
                          <ArrowUpRight className="size-4" strokeWidth={1.8} />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
