"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import  ArrowFillButton  from "@/components/ui/arrow-fill-button";
import { ArrowGlyph } from "@/components/icons";

type Article = {
  index: string;
  title: string;
  context: string;
  dek: string;
  date: string;
  readTime: string;
  href: string;
};

const ARTICLES: Article[] = [
  {
    index: "01",
    title: "Building the Future of Web Development",
    context: "A complete journey through frontend mastery",
    dek: "A long-form map of modern frontend — from fundamentals to the habits that make it stick.",
    date: "Sep 2024",
    readTime: "14 min",
    href: "https://medium.com/@kkahmed5757/building-the-future-of-web-development-a-complete-journey-through-frontend-mastery-7c8bc5dac8a1?sharedUserId=kkahmed5757",
  },
  {
    index: "02",
    title: "Building Dynamic UIs",
    context: "Exploring React's essentials and beyond",
    dek: "What React actually buys you once you move past the tutorial stage.",
    date: "Aug 2024",
    readTime: "4 min",
    href: "https://medium.com/@kkahmed5757/building-dynamic-uis-exploring-reacts-essentials-and-beyond-99dccc72cacc?sharedUserId=kkahmed5757",
  },
  {
    index: "03",
    title: "jQuery: The Unsung Hero",
    context: "A retrospective on web development's quiet workhorse",
    dek: "Why the library everyone outgrew is still quietly running half the web.",
    date: "Aug 2024",
    readTime: "4 min",
    href: "https://medium.com/@kkahmed5757/jquery-the-unsung-hero-of-web-development-a-retrospective-8484f0b7b7fd?sharedUserId=kkahmed5757",
  },
  {
    index: "04",
    title: "Tailwind CSS Magic",
    context: "Pro tips and parallax perfection",
    dek: "Utility classes, parallax, and the small habits that keep Tailwind code readable.",
    date: "Jul 2024",
    readTime: "4 min",
    href: "https://medium.com/@kkahmed5757/tailwind-css-magic-pro-tips-and-parallax-perfection-854d6cca1e7e?sharedUserId=kkahmed5757",
  },
  {
    index: "05",
    title: "The Ultimate Guide to Bootstrap",
    context: "A beginner's path through the framework",
    dek: "Grid, components, and utilities — a practical on-ramp to Bootstrap.",
    date: "Jul 2024",
    readTime: "3 min",
    href: "https://medium.com/@kkahmed5757/the-ultimate-guide-to-bootstrap-for-beginners-2e7d3f175cef?sharedUserId=kkahmed5757",
  },
  {
    index: "06",
    title: "Transforming Your Web Designs",
    context: "Essential CSS skills for 2024",
    dek: "Flexbox, transforms, and animation — the CSS that separates fine from good.",
    date: "Jun 2024",
    readTime: "4 min",
    href: "https://medium.com/@kkahmed5757/transforming-your-web-designs-essential-css-skills-for-2024-c7e47a46cb08?sharedUserId=kkahmed5757",
  },
  {
    index: "07",
    title: "Kickstarting Your Frontend Journey",
    context: "Essential HTML and CSS techniques for beginners",
    dek: "Accounts, tools, and the HTML/CSS fundamentals a first project actually needs.",
    date: "Jun 2024",
    readTime: "4 min",
    href: "https://medium.com/@kkahmed5757/kickstarting-your-frontend-journey-essential-html-and-css-techniques-for-beginners-fbe79ae5ca95?sharedUserId=kkahmed5757",
  },
];

function ArticleTile({ article, ghostX }: { article: Article; ghostX: MotionValue<number> }) {
  return (
    <a
      href={article.href}
      target="_blank"
      rel="noreferrer"
      className="group relative w-[78vw] flex-none snap-start sm:w-[420px] lg:w-[440px]"
    >
      <motion.span
        aria-hidden="true"
        style={{ x: ghostX }}
        className="heading pointer-events-none block select-none text-display font-display text-muted/20"
      >
        {article.index}
      </motion.span>

      <p className="mt-2 text-body text-muted">
        {article.date} <span className="mx-1.5 text-muted/50">·</span> {article.readTime}
      </p>

      <h3
        className="heading mt-5 origin-left text-heading font-medium text-ink transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:text-primary"
        style={{ textWrap: "balance" }}
      >
        {article.title}
      </h3>
      <p className="mt-2 text-body text-muted" style={{ textWrap: "balance" }}>
        {article.context}
      </p>

      <p className="mt-6 max-w-[34ch] text-body text-muted">{article.dek}</p>

      <span className="relative mt-8 inline-flex items-center gap-2 text-body text-ink">
        Read on Medium
        <ArrowGlyph />
        <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
      </span>
    </a>
  );
}

export function WritingRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: railRef });
  const ghostX = useTransform(scrollXProgress, [0, 1], [40, -40]);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-body text-muted">Writing</p>
          <h2 className="heading mt-2 max-w-xl text-heading font-medium text-ink" style={{ textWrap: "balance" }}>
            Longform notes, posted between builds.
          </h2>
          <p className="mt-3 max-w-lg text-body text-muted">
            Seven essays on frontend craft — from first HTML tags to parallax
            polish — written as the stack itself kept evolving.
          </p>
        </div>
        <ArrowFillButton
          label="All essays on Medium"
          href="https://medium.com/@kkahmed5757"
          target="_blank"
        />
      </div>

      <div
        ref={railRef}
        className="no-scrollbar mt-16 flex snap-x snap-mandatory gap-10 overflow-x-auto pb-4 md:gap-14"
      >
        {ARTICLES.map((article) => (
          <ArticleTile key={article.index} article={article} ghostX={ghostX} />
        ))}
      </div>

      <div className="relative mt-2 h-[2px] w-full bg-hairline">
        <motion.div
          className="absolute inset-y-0 left-0 w-full bg-primary"
          style={{ scaleX: scrollXProgress, transformOrigin: "0% 50%" }}
        />
      </div>
    </section>
  );
}