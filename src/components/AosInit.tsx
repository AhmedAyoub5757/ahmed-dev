"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export function AosInit() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    AOS.init({
      duration: reducedMotion ? 0 : 750,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      disable: reducedMotion,
    });
  }, []);

  return null;
}
