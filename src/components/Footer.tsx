"use client";

import { useEffect, useRef, useState } from "react";
import TuckPileFooter from "@/components/ui/tuck-pile-footer";

export function Footer() {
  const innerRef = useRef<HTMLDivElement>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number | null>(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const update = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      if (h > 0) setMeasuredHeight(h);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scrollToTop = () => {
    const lenis = (window as Window & { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    /* Measured height ensures the entire footer is always 100% scrollable with zero clipping */
    <div
      className="relative w-full"
      style={{
        height: measuredHeight ? `${measuredHeight}px` : undefined,
        clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)",
      }}
    >
      <div
        ref={innerRef}
        className="relative w-full lg:fixed lg:inset-x-0 lg:bottom-0"
      >
        <TuckPileFooter height="auto" onLogoClick={scrollToTop} />
      </div>
    </div>
  );
}
