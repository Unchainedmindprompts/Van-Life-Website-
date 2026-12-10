"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

export interface SideGlideShowcaseProps {
  direction?: "left" | "right";
  distancePx?: number;
  className?: string;
  children: ReactNode;
}

export default function SideGlideShowcase({
  direction = "left",
  distancePx = 64,
  className = "",
  children,
}: SideGlideShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      el.style.setProperty("--glide-p", "1");
      return;
    }

    let rafId = 0;
    let active = false;

    const compute = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = Math.max(window.innerHeight, 1);
      // Progress moves smoothly 0 -> 1 as card travels from bottom edge of viewport up to 68% height
      const startY = vh * 0.98;
      const endY = vh * 0.56;
      const raw = (startY - rect.top) / Math.max(startY - endY, 1);
      const clamped = Math.min(1, Math.max(0, raw));
      const eased = 1 - Math.pow(1 - clamped, 2.4);
      el.style.setProperty("--glide-p", eased.toFixed(4));
    };

    const onScroll = () => {
      if (!active) return;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        active = Boolean(entry?.isIntersecting);
        if (active) compute();
      },
      { rootMargin: "120px 0px 120px 0px" }
    );

    observer.observe(el);
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const signedOffset = direction === "left" ? -distancePx : distancePx;

  return (
    <div
      ref={containerRef}
      style={{
        ["--glide-p" as string]: "1",
        transform: `translate3d(calc((1 - var(--glide-p, 1)) * ${signedOffset}px), 0, 0)`,
        opacity: "calc(0.45 + (0.55 * var(--glide-p, 1)))",
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
