"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { TransitionLink } from "./TransitionLink";

const LINKS = [
  { label: "Home", href: "/", preview: "/nav-previews/home.jpg" },
  { label: "Projects", href: "/projects", preview: "/nav-previews/projects.jpg" },
  { label: "Writing", href: "https://medium.com/@yourhandle", preview: "/nav-previews/writing.jpg", external: true },
  { label: "Contact", href: "/#contact", preview: "/nav-previews/contact.jpg" },
];

export function Nav() {
  const [active, setActive] = useState<(typeof LINKS)[number] | null>(null);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <TransitionLink href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="Logo" width={28} height={28} />
        </TransitionLink>

        <nav className="flex items-center gap-7 text-body">
          {LINKS.map((link) => (
            <TransitionLink
              key={link.label}
              href={link.href}
              external={link.external}
              className="relative text-ink/80 transition-colors hover:text-primary"
              onMouseEnter={() => setActive(link)}
              onMouseLeave={() => setActive(null)}
            >
              {link.label}
            </TransitionLink>
          ))}
        </nav>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="pointer-events-none absolute right-6 top-20 h-28 w-44 overflow-hidden rounded-md border border-hairline bg-surface shadow-sm md:right-10"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <motion.img
              key={active.label}
              layoutId="nav-preview-image"
              src={active.preview}
              alt=""
              className="h-full w-full object-cover"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}