"use client";

import { useEffect } from "react";
import Lenis from "lenis";

const SCROLL_EASE = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: SCROLL_EASE,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.1,
    });

    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    // Pause Lenis automatically whenever body scroll is locked (drawer/preloader).
    const observer = new MutationObserver(() => {
      if (document.body.style.overflow === "hidden") {
        lenis.stop();
      } else {
        lenis.start();
      }
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });

    // Global smooth animated jump for every in-page anchor link.
    const handleAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.target === "_blank") return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      let hash = "";
      if (rawHref.startsWith("#") && rawHref.length > 1) {
        hash = rawHref.slice(1);
      } else if (rawHref.startsWith("/#") && window.location.pathname === "/") {
        hash = rawHref.slice(2);
      } else if (rawHref === "#" || (rawHref === "/" && window.location.pathname === "/")) {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.25, easing: SCROLL_EASE });
        if (window.location.hash) {
          window.history.replaceState(null, "", "/");
        }
        return;
      }

      if (!hash) return;
      const section = document.getElementById(hash);
      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section, {
        offset: -72,
        duration: 1.25,
        easing: SCROLL_EASE,
      });
      window.history.replaceState(null, "", `#${hash}`);
    };

    document.addEventListener("click", handleAnchorClick);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("click", handleAnchorClick);
      observer.disconnect();
      delete (window as Window & { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);

  return null;
}
