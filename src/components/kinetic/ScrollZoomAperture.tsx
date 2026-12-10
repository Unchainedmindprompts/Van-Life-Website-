"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export interface ApertureStat {
  value: string;
  label: string;
  detail: string;
}

export interface ScrollZoomApertureProps {
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  eyebrow: string;
  heading: string;
  description: string;
  stats: ApertureStat[];
  ctaLabel: string;
  ctaHref: string;
}

export default function ScrollZoomAperture({
  imageSrc,
  imageAlt,
  objectPosition = "center 48%",
  eyebrow,
  heading,
  description,
  stats,
  ctaLabel,
  ctaHref,
}: ScrollZoomApertureProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      el.style.setProperty("--aperture-p", "1");
      return;
    }

    let rafId = 0;
    let active = false;

    const computeProgress = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = Math.max(window.innerHeight, 1);
      // Center distance normalized: 1.0 when section center aligns with viewport center,
      // smoothly tapering down to 0 as it enters from bottom or exits out the top.
      const sectionCenter = rect.top + rect.height * 0.5;
      const viewportCenter = vh * 0.5;
      const maxDist = vh * 0.72 + rect.height * 0.28;
      const dist = Math.abs(sectionCenter - viewportCenter);
      const raw = 1 - Math.min(1, dist / Math.max(maxDist, 1));
      // Smoothstep easing so peak holds cleanly in the middle of the scroll
      const eased = Math.min(1, raw * 1.18);
      const smooth = eased * eased * (3 - 2 * eased);
      el.style.setProperty("--aperture-p", smooth.toFixed(4));
    };

    const onScroll = () => {
      if (!active) return;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeProgress);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        active = Boolean(entry?.isIntersecting);
        if (active) {
          computeProgress();
        }
      },
      { rootMargin: "160px 0px 160px 0px" }
    );

    observer.observe(el);
    computeProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ ["--aperture-p" as string]: "1" }}
      className="relative z-10 bg-sand-warm py-14 md:py-22 overflow-hidden border-b border-ink/14"
    >
      <div
        className="mx-auto w-full will-change-transform"
        style={{
          transform:
            "scale3d(calc(0.86 + (var(--aperture-p, 1) * 0.14)), calc(0.86 + (var(--aperture-p, 1) * 0.14)), 1)",
        }}
      >
        <div className="relative min-h-[520px] md:min-h-[620px] w-full overflow-hidden bg-basalt-deep border-y border-white/15 shadow-2xl flex flex-col justify-between">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 165vw, 100vw"
            quality={95}
            className="object-cover"
            style={{ objectPosition }}
          />

          {/* Localized Left & Bottom Directional Scrim — leaves desert/mountain sky bright */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(15,20,23,0.85)_0%,rgba(15,20,23,0.52)_46%,rgba(15,20,23,0.08)_82%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-basalt-deep/92 via-basalt-deep/52 to-transparent"
          />

          {/* Top Editorial Frame */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 pt-10 sm:pt-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
                  {eyebrow}
                </span>
              </div>
              <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-chalk leading-[0.95] tracking-tight mb-4 drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)]">
                {heading}
              </h2>
              <p className="text-chalk/90 text-base sm:text-lg leading-relaxed max-w-xl mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                {description}
              </p>
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 font-display font-bold text-sm tracking-[0.18em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-lg shadow-black/40"
              >
                <span>{ctaLabel}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Monumental OGroup-Scale Telemetry Numerals */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 pb-10 sm:pb-12 mt-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-white/20">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <span className="block font-display font-extrabold text-4xl sm:text-6xl md:text-[4.25rem] text-chalk leading-[0.9] tracking-tight">
                    {stat.value}
                  </span>
                  <span className="block font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne mt-2">
                    {stat.label}
                  </span>
                  <span className="block text-xs text-chalk/75 mt-1">
                    {stat.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
