"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export interface HeroMetricItem {
  value: string;
  label: string;
}

export interface PinnedCurtainHeroProps {
  src: string;
  alt: string;
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  metrics: HeroMetricItem[];
  coordinates?: string;
}

export default function PinnedCurtainHero({
  src,
  alt,
  eyebrow,
  headlineTop,
  headlineAccent,
  description,
  primaryCta,
  secondaryCta,
  metrics,
  coordinates = "47.7180° N · 116.9516° W · POST FALLS, ID",
}: PinnedCurtainHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const isSticky = window.innerWidth >= 768;
      if (!isSticky) {
        el.style.setProperty("--curtain-p", "0");
        el.style.setProperty("--curtain-text-alpha", "1");
        el.style.setProperty("--curtain-text-pe", "auto");
        return;
      }
      const sy = Math.max(0, window.scrollY);
      const vh = Math.max(window.innerHeight, 1);
      const progress = reducedMotion ? 0 : Math.min(1, sy / vh);
      // Dissolve hero words & bottom stats over the first ~190px before the rising sheet reaches them
      const textAlpha = Math.max(0, 1 - sy / 190);
      el.style.setProperty("--curtain-p", progress.toFixed(4));
      el.style.setProperty("--curtain-text-alpha", textAlpha.toFixed(4));
      el.style.setProperty(
        "--curtain-text-pe",
        textAlpha < 0.1 ? "none" : "auto"
      );
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        ["--curtain-p" as string]: "0",
        ["--curtain-text-alpha" as string]: "1",
        ["--curtain-text-pe" as string]: "auto",
      }}
      className="relative md:sticky md:top-0 z-0 min-h-[92vh] md:min-h-screen w-full overflow-hidden bg-basalt-deep flex flex-col justify-end"
    >
      {/* Full-bleed daylight hero photograph with subtle GPU scroll scale */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform:
            "scale3d(calc(1 + (var(--curtain-p, 0) * 0.065)), calc(1 + (var(--curtain-p, 0) * 0.065)), 1)",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 165vw, 100vw"
          quality={95}
          className="object-cover object-[center_42%]"
        />
      </div>

      {/* Localized directional gradients — leaves 60%+ of photograph in vivid natural daylight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(95deg,rgba(15,20,23,0.84)_0%,rgba(15,20,23,0.58)_42%,rgba(15,20,23,0.12)_76%,transparent_100%)]"
        style={{
          opacity: "calc(0.28 + (var(--curtain-text-alpha, 1) * 0.72))",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-basalt-deep/88 via-basalt-deep/40 to-transparent"
      />
      {/* Curtain shadow veil as next Desert Chalk section slides over */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-basalt-deep transition-none"
        style={{
          opacity: "calc(var(--curtain-p, 0) * 0.42)",
        }}
      />

      {/* Foreground Stage Content */}
      <div
        className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-28 pb-10 md:pt-36 md:pb-14 will-change-[transform,opacity]"
        style={{
          opacity: "var(--curtain-text-alpha, 1)",
          pointerEvents: "var(--curtain-text-pe, auto)" as "auto" | "none",
          transform:
            "translate3d(0, calc(var(--curtain-p, 0) * -36px), 0)",
        }}
      >
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="w-8 h-[3px] bg-signal shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-champagne drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-display font-extrabold uppercase text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem] text-chalk leading-[0.94] tracking-[-0.01em] mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
            {headlineTop}
            <span className="block text-champagne">{headlineAccent}</span>
          </h1>

          <p className="text-chalk/95 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mb-8 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3.5">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 font-display font-bold text-sm sm:text-base tracking-[0.18em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-xl shadow-black/40"
            >
              <span>{primaryCta.label}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href={secondaryCta.href}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 font-display font-bold text-sm sm:text-base tracking-[0.18em] uppercase bg-basalt-deep/75 hover:bg-basalt border border-chalk/35 hover:border-champagne text-chalk hover:text-champagne rounded-sm backdrop-blur-xs transition-colors"
            >
              <span>{secondaryCta.label}</span>
            </Link>
          </div>
        </div>

        {/* Bottom Architectural Telemetry Strip */}
        <div className="mt-9 pt-5 border-t border-white/18 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
            {metrics.map((m) => (
              <div key={m.label}>
                <span className="block font-display font-extrabold text-2xl sm:text-3xl text-chalk tracking-tight leading-none">
                  {m.value}
                </span>
                <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-champagne/90 mt-1">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          <div className="hidden xl:flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-chalk/70">
            <span className="inline-block w-2 h-2 rounded-full bg-signal" />
            <span>{coordinates}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
