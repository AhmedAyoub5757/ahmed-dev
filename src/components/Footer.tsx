"use client";

import { useEffect, useRef, useState } from "react";
import TuckPileFooter from "@/components/ui/tuck-pile-footer";

export function Footer() {
  const innerRef = useRef<HTMLDivElement>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number | null>(null);
  const [canPinCurtain, setCanPinCurtain] = useState(false);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const update = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      if (h > 0) {
        setMeasuredHeight(h);
        // Only pin as a fixed curtain on desktop when the footer fits inside the viewport,
        // so the top of the footer is never clipped on shorter laptops.
        setCanPinCurtain(window.innerWidth >= 1024 && h <= window.innerHeight);
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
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
    <div
      className="relative w-full"
      style={{
        height: canPinCurtain && measuredHeight ? `${measuredHeight}px` : undefined,
        clipPath: canPinCurtain
          ? "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)"
          : undefined,
      }}
    >
      <div
        ref={innerRef}
        className={
          canPinCurtain
            ? "fixed inset-x-0 bottom-0 w-full"
            : "relative w-full"
        }
      >
        <TuckPileFooter height="auto" onLogoClick={scrollToTop} />
      </div>
    </div>
  );
}
