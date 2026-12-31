"use client";

import { InfiniteRibbon } from "@/components/ui/infinite-ribbon";

export function MarqueeRibbonSection() {
  return (
    <section
      aria-label="Craft highlights"
      className="relative w-full overflow-x-clip bg-[#e8ebf3] py-12 md:py-16"
    >
      <div className="relative flex min-h-[120px] flex-col items-center justify-center md:min-h-[150px]">
        <InfiniteRibbon
          duration={38}
          rotation={2.5}
          repeat={4}
          className="border-y border-paper/15 bg-primary font-display text-[0.95rem] font-medium uppercase tracking-[0.14em] text-paper shadow-[0_12px_32px_-12px_rgba(10,14,26,0.35)] md:text-[1.15rem]"
        >
          <span>Full-stack platforms</span>
          <span aria-hidden="true" className="text-accent">·</span>
          <span>Interfaces in motion</span>
          <span aria-hidden="true" className="text-accent">·</span>
          <span>Laravel &amp; Next.js</span>
          <span aria-hidden="true" className="text-accent">·</span>
          <span>Built to hold up</span>
          <span aria-hidden="true" className="text-accent">·</span>
        </InfiniteRibbon>

        <InfiniteRibbon
          duration={42}
          reverse
          rotation={-2.5}
          repeat={4}
          className="-mt-3 border-y border-ink/15 bg-accent font-display text-[0.95rem] font-medium uppercase tracking-[0.14em] text-ink shadow-[0_12px_32px_-12px_rgba(10,14,26,0.28)] md:-mt-4 md:text-[1.15rem]"
        >
          <span>18 live builds</span>
          <span aria-hidden="true" className="text-paper">·</span>
          <span>Clean APIs &amp; schemas</span>
          <span aria-hidden="true" className="text-paper">·</span>
          <span>60fps scroll craft</span>
          <span aria-hidden="true" className="text-paper">·</span>
          <span>Shipped end to end</span>
          <span aria-hidden="true" className="text-paper">·</span>
        </InfiniteRibbon>
      </div>
    </section>
  );
}
