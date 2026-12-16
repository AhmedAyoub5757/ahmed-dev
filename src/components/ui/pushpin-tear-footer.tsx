"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";

function makeTearClip(seed: number) {
  let value = seed >>> 0;
  const random = () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let next = value;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
  const points = ["0 0", "100% 0", "100% 82%"];
  const steps = 28;
  for (let i = steps; i >= 0; i--) {
    const x = (i / steps) * 100;
    const peak = 1 - Math.abs(x - 50) / 50;
    const y = 82 + peak * 3 + random() * 5;
    points.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
  }
  return `polygon(${points.join(",")})`;
}

export function PushpinTearFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [tearSeed, setTearSeed] = useState(7);
  const tearClip = useMemo(() => makeTearClip(tearSeed), [tearSeed]);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="poster-footer"
      data-revealed={revealed}
      aria-labelledby="poster-footer-title"
    >
      <div className="poster-footer__photo" aria-hidden="true">
        <Image
          src="/footer-background.jpg"
          alt=""
          fill
          sizes="100vw"
          className="poster-footer__photo-image"
        />
      </div>
      <div className="poster-footer__shade" aria-hidden="true" />

      <div className="poster-footer__poster" style={{ "--footer-poster-tear": tearClip } as CSSProperties}>
        <div className="poster-footer__poster-content">
          <div className="poster-footer__brand">
            <span className="poster-footer__logo">
              <Image src="/logo.png" alt="" width={54} height={54} />
            </span>
            <span>
              <strong>Ahmed Ayoub</strong>
              <small>Developer · Portfolio</small>
            </span>
          </div>

          <div className="poster-footer__message">
            <p className="poster-footer__eyebrow">A THOUGHTFUL ENDING</p>
            <h2 id="poster-footer-title">Thanks for making it this far.</h2>
            <p className="poster-footer__description">
              I build useful, considered digital experiences from first idea to final detail.
            </p>
            <div className="poster-footer__actions">
              <a href="/projects" className="poster-footer__button">
                Explore my work <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://github.com/AhmedAyoub5757"
                target="_blank"
                rel="noreferrer"
                className="poster-footer__text-link"
              >
                Find me on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="poster-footer__flaps" aria-hidden="true">
        <span className="poster-footer__flap poster-footer__flap--left" />
        <span className="poster-footer__flap poster-footer__flap--center" />
        <span className="poster-footer__flap poster-footer__flap--right" />
      </div>

      <button
        key={tearSeed}
        type="button"
        className="poster-footer__pin"
        onClick={() => setTearSeed((seed) => seed + 1)}
        aria-label="Pull the pin to tear the poster again"
        title="Pull the pin to tear again"
      >
        <svg viewBox="0 0 80 160" aria-hidden="true">
          <defs>
            <linearGradient id="footer-pin-metal" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#747b89" />
              <stop offset=".42" stopColor="#fff" />
              <stop offset=".7" stopColor="#a8afba" />
              <stop offset="1" stopColor="#596170" />
            </linearGradient>
            <radialGradient id="footer-pin-head" cx=".35" cy=".25" r=".8">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".28" stopColor="#e9a978" />
              <stop offset="1" stopColor="#9b4e23" />
            </radialGradient>
            <filter id="footer-pin-shadow" x="-60%" y="-30%" width="220%" height="180%">
              <feDropShadow dx="1" dy="4" stdDeviation="3" floodColor="#07132e" floodOpacity=".42" />
            </filter>
          </defs>
          <g filter="url(#footer-pin-shadow)">
            <path d="M37 67h6l-1.6 85h-2.8z" fill="url(#footer-pin-metal)" />
            <path d="M24 49h32v11a16 7 0 0 1-32 0z" fill="#a95427" />
            <ellipse cx="40" cy="49" rx="16" ry="7" fill="#e69a63" />
            <path d="M15 22v18a25 11 0 0 0 50 0V22z" fill="#b66031" />
            <ellipse cx="40" cy="22" rx="25" ry="11" fill="url(#footer-pin-head)" />
            <ellipse cx="31" cy="18" rx="9" ry="3" fill="#fff" opacity=".72" />
          </g>
        </svg>
      </button>

      <div className="poster-footer__outro">
        <p>Good work starts with a good conversation.</p>
        <a href="https://github.com/AhmedAyoub5757" target="_blank" rel="noreferrer">
          Let’s connect <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="poster-footer__bottom">
        <span>© Ahmed Ayoub</span>
        <nav aria-label="Footer navigation">
          <a href="/">Home</a>
          <a href="/projects">Work</a>
          <a href="#top">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  );
}
