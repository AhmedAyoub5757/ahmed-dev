"use client";

import { ToolWheel, type ToolWheelItem } from "@/components/ui/tool-wheel";
import { clashDisplay, switzer } from "@/app/fonts";
import {
  siBootstrap,
  siClaude,
  siCursor,
  siDocker,
  siExpress,
  siFramer,
  siGit,
  siGithub,
  siGithubcopilot,
  siGsap,
  siHostinger,
  siHtml5,
  siJquery,
  siLaravel,
  siLaragon,
  siLucide,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siReact,
  siRedis,
  siResend,
  siStripe,
  siSwiper,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  siWoocommerce,
  siXampp,
  siCss,
  siJavascript,
} from "simple-icons";

const CLOUD = "M7.2 19.5a5.1 5.1 0 0 1-.9-10.1A6.4 6.4 0 0 1 18.4 8.7a5.4 5.4 0 0 1-.9 10.8Z";
const WHOP = "M2 4h4l2 11 4-7 4 7 2-11h4l-3.5 16h-4L12 14l-2.5 6h-4Z";
const DATA_TABLES = "M3 4h18v16H3Zm2 2v3h4V6Zm6 0v3h8V6ZM5 11v3h4v-3Zm6 0v3h8v-3ZM5 16v2h4v-2Zm6 0v2h8v-2Z";
const API = "M3 3h7v7H3Zm11 11h7v7h-7Zm-4-8h4v2h-4Zm3 2h2v6h-2Zm-5 2h2v6H8Zm2 4h4v2h-4Z";
const ZUSTAND = "M12 2a3 3 0 0 0-3 3v1H6a3 3 0 0 0-3 3v7a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V9a3 3 0 0 0-3-3h-3V5a3 3 0 0 0-3-3Zm-1 4V5a1 1 0 0 1 2 0v1Zm-2 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z";
const RECHARTS = "M3 3h2v18H3Zm0 16h18v2H3Zm4-5h3v5H7Zm5-5h3v10h-3Zm5-5h3v15h-3Z";
const LENIS = "M2 9c3-4 6-4 10 0s7 4 10 0v3c-3 4-6 4-10 0s-7-4-10 0Zm0 6c3-4 6-4 10 0s7 4 10 0v3c-3 4-6 4-10 0s-7-4-10 0Z";
const AOS = "M3 10h12l-4-4 2-2 8 7-8 7-2-2 4-4H3Zm0 10h9v2H3Z";
const GOOGLE_STITCH = "M4 4h6v6H4Zm10 0h6v6h-6ZM4 14h6v6H4Zm10 0h6v6h-6Z";

const items: ToolWheelItem[] = [
  { label: "Stripe", path: siStripe.path },
  { label: "Whop", path: WHOP },
  { label: "WooCommerce", path: siWoocommerce.path },
  { label: "jQuery", path: siJquery.path },
  { label: "DataTables", path: DATA_TABLES },
  { label: "Swiper.js & Owl Carousel", path: siSwiper.path },
  { label: "Lucide React", path: siLucide.path },
  { label: "PHP", path: siPhp.path },
  { label: "Laravel", path: siLaravel.path },
  { label: "Node.js", path: siNodedotjs.path },
  { label: "Express.js", path: siExpress.path },
  { label: "REST APIs", path: API },
  { label: "MySQL", path: siMysql.path },
  { label: "PostgreSQL (Supabase)", path: siPostgresql.path },
  { label: "MongoDB (Mongoose)", path: siMongodb.path },
  { label: "Redis", path: siRedis.path },
  { label: "Resend", path: siResend.path },
  { label: "React.js", path: siReact.path },
  { label: "Next.js", path: siNextdotjs.path },
  { label: "TypeScript", path: siTypescript.path },
  { label: "JavaScript (ES6+)", path: siJavascript.path },
  { label: "HTML5", path: siHtml5.path },
  { label: "CSS3", path: siCss.path },
  { label: "Tailwind CSS", path: siTailwindcss.path },
  { label: "Bootstrap", path: siBootstrap.path },
  { label: "Zustand", path: ZUSTAND },
  { label: "Recharts", path: RECHARTS },
  { label: "GSAP (ScrollTrigger)", path: siGsap.path },
  { label: "Framer Motion", path: siFramer.path },
  { label: "Lenis", path: LENIS },
  { label: "AOS", path: AOS },
  { label: "Three.js", path: siThreedotjs.path },
  { label: "React Three Fiber", path: siReact.path },
  { label: "Git", path: siGit.path },
  { label: "GitHub", path: siGithub.path },
  { label: "Docker", path: siDocker.path },
  { label: "Vercel", path: siVercel.path },
  { label: "Hostinger", path: siHostinger.path },
  { label: "InMotion Hosting", path: CLOUD },
  { label: "Vite", path: siVite.path },
  { label: "Postman", path: siPostman.path },
  { label: "Laragon", path: siLaragon.path },
  { label: "XAMPP", path: siXampp.path },
  { label: "Claude Code", path: siClaude.path },
  { label: "Cursor", path: siCursor.path },
  { label: "GitHub Copilot", path: siGithubcopilot.path },
  { label: "Google Stitch", path: GOOGLE_STITCH },
];

export function ToolsWheelSection() {
  return (
    <section id="tools" className="mx-auto w-full max-w-7xl px-6 pb-24 md:px-10 md:pb-32 lg:px-12" data-aos="fade-up">
      <div className="relative h-[420px] w-full sm:h-[480px] lg:h-[560px]">
        <ToolWheel
          items={items}
          interval={2.4}
          eyebrow="STACK"
          title="Every tool in the stack."
          subtitle="From frontend motion to full-stack platforms and infrastructure — the tools behind everything on this page."
          markImage="/logo.png"
          background="var(--color-paper)"
          surface="var(--color-surface)"
          color="var(--color-ink)"
          mutedColor="var(--color-muted)"
          accent="var(--color-accent)"
          signal="var(--color-primary)"
          lineColor="var(--color-hairline)"
          frame={false}
          font={clashDisplay.style.fontFamily}
          uiFont={switzer.style.fontFamily}
          style={{ width: "100%", height: "100%", minHeight: 0 }}
        />
      </div>
    </section>
  );
}