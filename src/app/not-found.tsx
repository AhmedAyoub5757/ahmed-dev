import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The requested page could not be found.",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-ink px-6 pb-10 pt-28 text-paper md:px-10 lg:px-12">
      {/* Subtle animated atmospheric light & drafting grid */}
      <div
        aria-hidden="true"
        className="nf-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="nf-glow pointer-events-none absolute inset-0"
      />

      {/* Top row */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-paper/15 pt-5 text-[0.72rem] uppercase tracking-[0.2em] text-paper/45">
        <span>Error / 404</span>
        <span>Off the map</span>
      </div>

      {/* Monumental centerpiece */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-col items-start py-12 md:py-16">
        <div className="overflow-hidden">
          <p className="nf-rise font-display text-[clamp(6.5rem,24vw,20rem)] font-medium leading-[0.82] tracking-[-0.06em] text-paper">
            4
            <span className="inline-block text-accent nf-float">0</span>
            4
          </p>
        </div>

        <div className="mt-8 grid w-full grid-cols-1 gap-8 border-t border-paper/15 pt-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <h1 className="font-display text-[clamp(1.65rem,3.2vw,2.75rem)] font-medium leading-[1.05] tracking-[-0.03em] text-paper">
              This route doesn&apos;t exist.
            </h1>
            <p className="mt-3 max-w-md text-body text-paper/55">
              The link may be outdated or the page may have moved. Head back to
              the index or browse the archive instead.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 md:col-span-6 md:justify-end">
            <Link
              href="/"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-paper px-6 text-body font-medium text-ink transition-colors duration-300 hover:bg-accent hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span>Return home</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </Link>
            <Link
              href="/#project-archive"
              className="group inline-flex h-12 items-center gap-3 rounded-full border border-paper/25 px-6 text-body font-medium text-paper transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span>View archive</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom hairline */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-paper/15 pt-5 text-[0.72rem] uppercase tracking-[0.2em] text-paper/35">
        <span>Status</span>
        <span className="tabular-nums text-accent">HTTP 404</span>
      </div>
    </section>
  );
}
