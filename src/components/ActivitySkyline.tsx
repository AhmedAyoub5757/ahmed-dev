"use client";

import ContributionSkyline, { type ContributionDay } from "@/components/ui/contribution-skyline";

// Light navy tint → mid navy → rust for your heaviest days, echoing the
// accent-for-peaks pattern used elsewhere on the site.
const PALETTE = ["#c7d2ea", "#8aa0d6", "#3f5fa8", "#c8743a"];

export function ActivitySkyline({ data }: { data?: ContributionDay[] }) {
  return (
    <section id="activity" className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10 md:py-32 lg:px-12">
      <div className="mb-10 md:mb-14" data-aos="fade-up">
        <p className="text-body text-muted">(A year of shipping)</p>
        <h2 className="mt-2 text-display font-display tracking-tight text-ink">Still building</h2>
      </div>

      <ContributionSkyline data={data} palette={PALETTE} defaultView="3d" unit="contribution" />
    </section>
  );
}