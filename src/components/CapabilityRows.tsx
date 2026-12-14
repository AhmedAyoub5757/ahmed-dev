"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/TransitionLink";
import ArrowFillButton from "@/components/ui/arrow-fill-button";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ROWS = [
  {
    number: "01",
    title: "Full-Stack Engineering",
    description: "Production-grade applications, built from schema to deploy.",
    stack: ["Next.js", "Node", "PostgreSQL"],
  },
  {
    number: "02",
    title: "Frontend & Motion",
    description: "Interfaces that move with intention, not decoration.",
    stack: ["React", "GSAP", "Motion"],
  },
  {
    number: "03",
    title: "CMS & E-commerce",
    description: "Content and commerce platforms clients can actually run themselves.",
    stack: ["Shopify", "Sanity", "Stripe"],
  },
  {
    number: "04",
    title: "APIs & Integrations",
    description: "Connecting the pieces that make a product actually work end to end.",
    stack: ["REST", "GraphQL", "Webhooks"],
  },
];

function HoverChars({ text }: { text: string }) {
  const words = text.split(" ");
  let charIndex = 0;

  return (
    <>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-flex whitespace-nowrap">
          {Array.from(word).map((char, cIdx) => {
            const delay = charIndex * 12;
            charIndex += 1;
            return (
              <span
                key={`${char}-${cIdx}`}
                style={{ transitionDelay: `${delay}ms` }}
                className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-1"
              >
                {char}
              </span>
            );
          })}
          {wIdx < words.length - 1 && <span className="inline-block w-[0.26em]" />}
        </span>
      ))}
    </>
  );
}

function HoverWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{ transitionDelay: `${idx * 20}ms` }}
          className="mr-[0.28em] inline-block transition-transform duration-300 ease-out group-hover:translate-x-1.5"
        >
          {word}
        </span>
      ))}
    </>
  );
}

export function CapabilityRows() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const head = headRef.current;
      if (head) {
        gsap.set(head, { opacity: 0, y: 20 });
        gsap.to(head, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: head, start: "top 88%", once: true },
        });
      }

      rowRefs.current.forEach((row) => {
        if (!row) return;
        const rule = row.querySelector("[data-rule]");
        const flap = row.querySelector("[data-flap]");
        const number = row.querySelector("[data-number]");

        gsap.set(rule, { scaleX: 0 });
        gsap.set(flap, {
          opacity: 0,
          rotateX: -85,
          y: -14,
          transformOrigin: "50% 0%",
          transformPerspective: 1100,
        });
        gsap.set(number, { opacity: 0, x: -24, filter: "blur(10px)" });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 85%", once: true },
        });

        tl.to(rule, { scaleX: 1, duration: 0.45, ease: "power2.out" })
          .to(
            flap,
            {
              opacity: 1,
              rotateX: 0,
              y: 0,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.15"
          )
          .to(
            number,
            {
              opacity: 1,
              x: 0,
              filter: "blur(0px)",
              duration: 0.65,
              ease: "power3.out",
            },
            "-=0.5"
          );

        gsap.to(number, {
          yPercent: -16,
          ease: "none",
          scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, sectionRef);

    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      ctx.revert();
      window.clearTimeout(t);
    };
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  return (
    <section ref={sectionRef} className="bg-primary text-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div ref={headRef} className="mb-12 md:mb-16">
          <p className="text-body text-paper/60">(What I build)</p>
          <h2 className="mt-2 font-display text-display tracking-tight">Capabilities</h2>
        </div>

        <div style={{ perspective: "1200px" }}>
          {ROWS.map((row, i) => (
            <TransitionLink
              key={row.title}
              href="/projects"
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              onPointerMove={handlePointerMove}
              style={{ "--mx": "50%", "--my": "50%" } as CSSProperties}
              className="group relative isolate block overflow-hidden rounded-xl border-b border-paper/15 px-4 py-8 md:px-6 md:py-10"
            >
              <span
                data-rule
                aria-hidden
                className="absolute inset-x-4 top-0 z-10 h-px origin-left bg-paper/40 md:inset-x-6"
              />

              <span
                aria-hidden
                className="absolute inset-0 z-0 origin-left scale-x-0 bg-paper transition-transform duration-500 ease-out group-hover:scale-x-100"
              />

              <span
                aria-hidden
                style={{
                  background:
                    "radial-gradient(260px circle at var(--mx) var(--my), rgba(255,255,255,0.16), transparent 70%)",
                }}
                className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div
                data-flap
                className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
              >
                <div className="flex items-start gap-6 md:gap-10">
                  <span
                    data-number
                    className="shrink-0 font-display text-display leading-none text-paper/25 transition-all duration-500 group-hover:translate-x-1 group-hover:text-primary/50"
                  >
                    {row.number}
                  </span>

                  <div>
                    <h3 className="font-display text-heading tracking-tight text-paper transition-colors duration-500 group-hover:text-primary">
                      <HoverChars text={row.title} />
                    </h3>

                    <p className="mt-2 max-w-xl text-body text-paper/70 transition-colors duration-500 group-hover:text-ink/70">
                      <HoverWords text={row.description} />
                    </p>

                    <p className="mt-3 text-body text-paper/50 transition-all duration-500 group-hover:translate-x-1 group-hover:text-ink/50">
                      {row.stack.join(" · ")}
                    </p>
                  </div>
                </div>

                <ArrowUpRight className="z-10 hidden size-5 shrink-0 translate-x-3 text-primary opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100 sm:mt-2 sm:block" />
              </div>
            </TransitionLink>
          ))}
        </div>

        <div className="mt-14 md:mt-16">
          <ArrowFillButton
            btnText="See the work"
            href="/projects"
            bgColor="var(--color-paper)"
            textColor="var(--color-primary)"
            fillBgColor="var(--color-primary)"
            fillTextColor="var(--color-paper)"
            hoverFillBgColor="var(--color-primary)"
            hoverFillTextColor="var(--color-paper)"
          />
        </div>
      </div>
    </section>
  );
}