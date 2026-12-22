"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowGlyph } from "@/components/icons";

type Article = {
  index: string;
  title: string;
  context: string;
  dek: string;
  date: string;
  readTime: string;
  href: string;
  exit?: boolean;
};

const ARTICLES: Article[] = [
  {
    index: "01",
    date: "Sep 2024",
    readTime: "14 min",
    title: "Building the Future of Web Development",
    context: "A complete journey through frontend mastery",
    dek: "A long-form map of modern frontend — from fundamentals to the habits that make it stick.",
    href: "https://medium.com/@kkahmed5757/building-the-future-of-web-development-a-complete-journey-through-frontend-mastery-7c8bc5dac8a1?sharedUserId=kkahmed5757",
  },
  {
    index: "02",
    date: "Aug 2024",
    readTime: "4 min",
    title: "Building Dynamic UIs",
    context: "Exploring React's essentials and beyond",
    dek: "What React actually buys you once you move past the tutorial stage.",
    href: "https://medium.com/@kkahmed5757/building-dynamic-uis-exploring-reacts-essentials-and-beyond-99dccc72cacc?sharedUserId=kkahmed5757",
  },
  {
    index: "03",
    date: "Aug 2024",
    readTime: "4 min",
    title: "jQuery: The Unsung Hero",
    context: "A retrospective on web development's quiet workhorse",
    dek: "Why the library everyone outgrew is still quietly running half the web.",
    href: "https://medium.com/@kkahmed5757/jquery-the-unsung-hero-of-web-development-a-retrospective-8484f0b7b7fd?sharedUserId=kkahmed5757",
  },
  {
    index: "04",
    date: "Jul 2024",
    readTime: "4 min",
    title: "Tailwind CSS Magic",
    context: "Pro tips and parallax perfection",
    dek: "Utility classes, parallax, and the small habits that keep Tailwind code readable.",
    href: "https://medium.com/@kkahmed5757/tailwind-css-magic-pro-tips-and-parallax-perfection-854d6cca1e7e?sharedUserId=kkahmed5757",
  },
  {
    index: "05",
    date: "Jul 2024",
    readTime: "3 min",
    title: "The Ultimate Guide to Bootstrap",
    context: "A beginner's path through the framework",
    dek: "Grid, components, and utilities — a practical on-ramp to Bootstrap.",
    href: "https://medium.com/@kkahmed5757/the-ultimate-guide-to-bootstrap-for-beginners-2e7d3f175cef?sharedUserId=kkahmed5757",
  },
  {
    index: "06",
    date: "Jun 2024",
    readTime: "4 min",
    title: "Transforming Your Web Designs",
    context: "Essential CSS skills for 2024",
    dek: "Flexbox, transforms, and animation — the CSS that separates fine from good.",
    href: "https://medium.com/@kkahmed5757/transforming-your-web-designs-essential-css-skills-for-2024-c7e47a46cb08?sharedUserId=kkahmed5757",
  },
  {
    index: "07",
    date: "Jun 2024",
    readTime: "4 min",
    title: "Kickstarting Your Frontend Journey",
    context: "Essential HTML and CSS techniques for beginners",
    dek: "Accounts, tools, and the HTML/CSS fundamentals a first project actually needs.",
    href: "https://medium.com/@kkahmed5757/kickstarting-your-frontend-journey-essential-html-and-css-techniques-for-beginners-fbe79ae5ca95?sharedUserId=kkahmed5757",
  },
  {
    index: "08",
    date: "",
    readTime: "",
    title: "Read everything on Medium",
    context: "Every essay, straight from the source.",
    dek: "Opens the full profile in a new tab.",
    href: "https://medium.com/@kkahmed5757",
    exit: true,
  },
];

const UNIT_VH = 90;
const OVERLAP = 0.22;

function frameKeyframes(i: number, total: number) {
  const unit = 1 / total;
  const start = i * unit;
  const end = start + unit;
  const fadeIn = start + unit * OVERLAP;
  const fadeOut = end - unit * OVERLAP;

  if (total === 1) return { input: [0, 1], output: [1, 1] };
  if (i === 0) return { input: [start, fadeOut, end], output: [1, 1, 0] };
  if (i === total - 1) return { input: [start, fadeIn, end], output: [0, 1, 1] };
  return { input: [start, fadeIn, fadeOut, end], output: [0, 1, 1, 0] };
}

function StoryFrame({
  article,
  i,
  total,
  progress,
}: {
  article: Article;
  i: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const { input, output } = frameKeyframes(i, total);
  const start = i / total;
  const end = (i + 1) / total;

  const opacity = useTransform(progress, input, output);
  const blur = useTransform(opacity, [0, 1], [14, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  const y = useTransform(opacity, [0, 1], [30, 0]);
  const scale = useTransform(progress, [start, end], [1, 1.1]);
  const tracking = useTransform(opacity, [0, 1], [0.14, -0.01]);
  const letterSpacing = useMotionTemplate`${tracking}em`;

  return (
    <motion.div style={{ opacity, zIndex: i }} className="absolute inset-0 flex items-center justify-center bg-ink">
      <motion.div style={{ filter, y, scale }} className="mx-auto w-full max-w-5xl px-6 md:px-10">
        <span className="heading block text-display font-display text-paper/10">{article.index}</span>

        {article.date && (
          <p className="mt-2 text-body text-paper/40">
            {article.date} <span className="mx-1.5 text-paper/20">·</span> {article.readTime}
          </p>
        )}

        <motion.h3
          style={{ letterSpacing }}
          className={`heading mt-4 max-w-4xl text-display font-medium ${article.exit ? "text-accent" : "text-paper"}`}
        >
          {article.title}
        </motion.h3>
        <p className="mt-3 max-w-xl text-heading font-medium text-paper/60">{article.context}</p>
        <p className="mt-5 max-w-md text-body text-paper/40">{article.dek}</p>

        <a
          href={article.href}
          target="_blank"
          rel="noreferrer"
          className="group mt-8 inline-flex items-center gap-2 text-body text-paper/80 transition-colors duration-300 hover:text-accent"
        >
          {article.exit ? "Open profile" : "Read on Medium"}
          <span className="transition-transform duration-300 ease-out group-hover:translate-x-1">
            <ArrowGlyph />
          </span>
        </a>
      </motion.div>
    </motion.div>
  );
}

export function WritingStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const barHeight = useTransform(scrollYProgress, [0, 0.06, 0.94, 1], ["0vh", "9vh", "9vh", "0vh"]);
  const [scene, setScene] = useState(1);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(ARTICLES.length - 1, Math.floor(v * ARTICLES.length)) + 1;
    setScene((prev) => (prev === idx ? prev : idx));
  });

  return (
    <section ref={sectionRef} className="relative bg-ink" style={{ height: `${ARTICLES.length * UNIT_VH}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {ARTICLES.map((article, i) => (
          <StoryFrame key={article.index} article={article} i={i} total={ARTICLES.length} progress={scrollYProgress} />
        ))}

        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{ background: "radial-gradient(ellipse at center, rgba(10,14,26,0) 45%, rgba(10,14,26,0.55) 100%)" }}
        />

        <motion.div style={{ height: barHeight }} className="absolute inset-x-0 top-0 z-20 bg-ink" />
        <motion.div style={{ height: barHeight }} className="absolute inset-x-0 bottom-0 z-20 bg-ink" />

        <p className="pointer-events-none absolute left-6 top-6 z-20 font-mono text-[11px] tracking-[0.1em] text-paper/40 md:left-10 md:top-10">
          WRITING
        </p>
        <p className="pointer-events-none absolute bottom-6 left-6 z-20 font-mono text-[11px] tracking-[0.1em] text-paper/40 md:bottom-10 md:left-10">
          SCENE {String(scene).padStart(2, "0")} — {String(ARTICLES.length).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}