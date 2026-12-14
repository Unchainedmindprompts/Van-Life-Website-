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
  distancePx = 40,
  className = "",
  children,
}: SideGlideShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      el.style.setProperty("--glide-p", "1");
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      el.style.setProperty("--glide-p", "1");
      return;
    }

    el.style.setProperty("--glide-p", "0");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          el.style.setProperty("--glide-p", "1");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const signedOffset = direction === "left" ? -distancePx : distancePx;

  return (
    <div
      ref={containerRef}
      style={{
        ["--glide-p" as string]: "1",
        transform: `translate3d(calc((1 - var(--glide-p, 1)) * ${signedOffset}px), 0, 0)`,
        opacity: "calc(0.5 + (0.5 * var(--glide-p, 1)))",
      }}
      className={`transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none ${className}`}
    >
      {children}
    </div>
  );
}
