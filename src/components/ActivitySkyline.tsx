"use client";

import { motion } from "motion/react";
import ContributionSkyline, { type ContributionDay } from "@/components/ui/contribution-skyline";

// Light navy tint → mid navy → rust for your heaviest days, echoing the
// accent-for-peaks pattern used elsewhere on the site.
const PALETTE = ["#c7d2ea", "#8aa0d6", "#3f5fa8", "#c8743a"];
const EASE = [0.22, 1, 0.36, 1] as const;

export function ActivitySkyline({ data }: { data?: ContributionDay[] }) {
  return (
    <section id="activity" className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10 md:py-32 lg:px-12">
      <div className="mb-10 md:mb-14">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-body text-muted"
        >
          (Daily output)
        </motion.p>
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.06, ease: EASE }}
            className="mt-2 font-display text-display tracking-tight text-ink"
          >
            Still building
          </motion.h2>
        </div>
      </div>

      <ContributionSkyline data={data} palette={PALETTE} defaultView="3d" unit="contribution" />
    </section>
  );
}