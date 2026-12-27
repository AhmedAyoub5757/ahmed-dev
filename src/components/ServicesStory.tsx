"use client";

import React from "react";
import FlowArt, { FlowSection } from "@/components/ui/story-scroll";
import ArrowFillButton from "@/components/ui/arrow-fill-button";

function Divider() {
  return <hr className="my-[2vw] border-none border-t border-current/15" />;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-body font-medium uppercase tracking-[0.2em] opacity-80">{children}</p>
  );
}

function Headline({ lines }: { lines: string[] }) {
  return (
    <h2 className="heading text-display font-display uppercase leading-[0.85]">
      {lines.map((line, i) => (
        <React.Fragment key={`${line}-${i}`}>
          {i > 0 && <br />}
          {line}
        </React.Fragment>
      ))}
    </h2>
  );
}

function Statement({ children, align }: { children: React.ReactNode; align?: "right" }) {
  return (
    <p
      className={cx(
        "max-w-[50ch] text-heading font-normal leading-relaxed",
        align === "right" && "ml-auto text-right",
      )}
    >
      {children}
    </p>
  );
}

function FeatureRow({
  items,
}: {
  items: { label: string; body: string }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-x-[3vw] gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <p className="mb-2 text-body font-medium uppercase tracking-wider">{item.label}</p>
          <p className="text-body leading-relaxed opacity-75">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(" ");
}

export function ServicesStory() {
  return (
    <FlowArt aria-label="What I do">
      {/* 01 — Intro */}
      <FlowSection
        id="services"
        aria-label="Intro"
        style={{ backgroundColor: "var(--color-ink)", color: "var(--color-paper)" }}
      >
        <Eyebrow>01 — What I actually do</Eyebrow>
        <Divider />
        <Headline lines={["CODE", "THAT", "SHIPS"]} />
        <Divider />
        <Statement>
          Two years turning product briefs into interfaces people actually use —
          React and Next.js up front, Laravel and Node underneath, motion stitched
          through all of it.
        </Statement>
      </FlowSection>

      {/* 02 — Full-Stack Engineering */}
      <FlowSection
        aria-label="Full-stack engineering"
        style={{ backgroundColor: "var(--color-primary)", color: "var(--color-paper)" }}
      >
        <Eyebrow>02 — Full-stack engineering</Eyebrow>
        <Divider />
        <Headline lines={["END", "TO", "END"]} />
        <Divider />
        <Statement>
          Laravel and PHP for the backbone, Node and Express where APIs need to
          move fast, MySQL, PostgreSQL and MongoDB depending on what the data
          actually looks like.
        </Statement>
        <Divider />
        <FeatureRow
          items={[
            {
              label: "Backend",
              body: "PHP, Laravel, Node.js and Express — REST APIs built to hold up under real traffic.",
            },
            {
              label: "Data",
              body: "MySQL, PostgreSQL via Supabase, and MongoDB, with Redis in front when speed matters.",
            },
            {
              label: "Delivery",
              body: "Git-tracked, Docker-packaged, shipped to Vercel or a VPS depending on what the project needs.",
            },
          ]}
        />
      </FlowSection>

      {/* 03 — Frontend & Motion */}
      <FlowSection
        aria-label="Frontend and motion"
        style={{ backgroundColor: "var(--color-paper)", color: "var(--color-ink)" }}
      >
        <Eyebrow>03 — Frontend & motion</Eyebrow>
        <Divider />
        <Headline lines={["BUILT", "TO FEEL", "ALIVE"]} />
        <Divider />
        <Statement>
          React and Next.js for structure, GSAP and Framer Motion for everything
          that should feel considered instead of static — scroll-triggered
          reveals, page transitions, the small stuff most sites skip.
        </Statement>
        <Divider />
        <FeatureRow
          items={[
            {
              label: "Interface",
              body: "React, Next.js, TypeScript and Tailwind — typed, componentized, built to extend.",
            },
            {
              label: "Motion",
              body: "GSAP with ScrollTrigger, Framer Motion, Lenis and AOS for anything that moves.",
            },
            {
              label: "3D & depth",
              body: "Three.js and React Three Fiber for when a flat screen isn't enough.",
            },
          ]}
        />
      </FlowSection>

      {/* 04 — CMS & E-commerce */}
      <FlowSection
        aria-label="CMS and e-commerce"
        style={{ backgroundColor: "var(--color-accent)", color: "var(--color-paper)" }}
      >
        <Eyebrow>04 — CMS & e-commerce</Eyebrow>
        <Divider />
        <Headline lines={["CONTENT. COMMERCE.", "CONTROL."]} />
        <Divider />
        <Statement>
          WordPress and WooCommerce for teams who need to manage their own
          content, Stripe and Whop where payments need to just work, jQuery and
          DataTables keeping the older parts of the web running smoothly.
        </Statement>
        <Divider />
        <FeatureRow
          items={[
            {
              label: "CMS",
              body: "WordPress, including custom Elementor themes built from scratch.",
            },
            {
              label: "Commerce",
              body: "WooCommerce, Stripe and Whop — checkout flows that don't get in the way.",
            },
            {
              label: "Interaction",
              body: "jQuery, DataTables, Swiper.js and Owl Carousel for sites that need to work everywhere.",
            },
          ]}
        />
      </FlowSection>

      {/* 05 — APIs & Integrations */}
      <FlowSection
        aria-label="APIs and integrations"
        style={{ backgroundColor: "var(--color-surface)", color: "var(--color-ink)" }}
      >
        <Eyebrow>05 — APIs & integrations</Eyebrow>
        <Divider />
        <Headline lines={["WIRED", "TO", "WORK"]} />
        <Divider />
        <Statement>
          Resend for transactional email, third-party APIs wired into checkout,
          auth and data flows — the connective tissue between the parts of a
          product that aren't supposed to be visible.
        </Statement>
        <Divider />
        <FeatureRow
          items={[
            {
              label: "Email & auth",
              body: "Resend for transactional email, wired into whatever the backend needs to trigger.",
            },
            {
              label: "Payments & data",
              body: "Stripe, Whop and custom REST endpoints connecting the frontend to real data.",
            },
            {
              label: "Tooling",
              body: "Postman for testing every endpoint before it ships, Vite and Git keeping the build fast.",
            },
          ]}
        />
      </FlowSection>

      {/* 06 — Closing CTA */}
      <FlowSection
        aria-label="See the work"
        style={{ backgroundColor: "var(--color-ink)", color: "var(--color-paper)" }}
      >
        <Eyebrow>06 — See it in practice</Eyebrow>
        <Divider />
        <Headline lines={["SEE", "THE", "WORK"]} />
        <Divider />
        <Statement>
          Eighteen of these are live right now, built across frontend motion,
          full-stack platforms, PHP and Laravel, WordPress and systems work —
          with forty-seven tools behind all of it, a fair share of them Meta and
          Coursera-certified ground.
        </Statement>
        <div className="mt-auto">
          <ArrowFillButton
            btnText="Browse all projects"
            href="/projects"
            bgColor="var(--color-paper)"
            textColor="var(--color-ink)"
            fillBgColor="var(--color-accent)"
            fillTextColor="var(--color-paper)"
          />
        </div>
      </FlowSection>
    </FlowArt>
  );
}