"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export interface PageHeroBannerProps {
  breadcrumbLabel: string;
  parentCrumb?: {
    label: string;
    href: string;
  };
  eyebrow: string;
  title: string;
  subtitle: ReactNode;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  textSide?: "left" | "right";
  size?: "standard" | "compact";
  unoptimized?: boolean;
  children?: ReactNode;
}

export default function PageHeroBanner({
  breadcrumbLabel,
  parentCrumb,
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  objectPosition = "center center",
  textSide = "left",
  size = "standard",
  unoptimized = false,
  children,
}: PageHeroBannerProps) {
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const isSticky = window.innerWidth >= 768;
      if (!isSticky) {
        el.style.setProperty("--hero-p", "0");
        el.style.setProperty("--hero-text-alpha", "1");
        el.style.setProperty("--hero-text-pe", "auto");
        return;
      }
      const sy = Math.max(0, window.scrollY);
      const h = Math.max(el.offsetHeight, 360);
      const progress = reducedMotion ? 0 : Math.min(1, sy / h);
      // Dissolve hero words quickly over the first ~155px so the rising sheet never slices through text
      const textAlpha = Math.max(0, 1 - sy / 155);
      el.style.setProperty("--hero-p", progress.toFixed(4));
      el.style.setProperty("--hero-text-alpha", textAlpha.toFixed(4));
      el.style.setProperty("--hero-text-pe", textAlpha < 0.1 ? "none" : "auto");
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

  const sizeCls =
    size === "compact"
      ? "pt-28 pb-12 md:pt-32 md:pb-16 min-h-[360px] md:min-h-[430px]"
      : "pt-28 pb-14 md:pt-36 md:pb-20 min-h-[430px] md:min-h-[540px]";

  // Feather-light directional gradient behind text only — leaves 60%+ of photography vivid in natural daylight
  const directionalScrimCls =
    textSide === "right"
      ? "bg-[linear-gradient(95deg,rgba(15,20,23,0.82)_0%,rgba(15,20,23,0.52)_48%,rgba(15,20,23,0.14)_100%)] md:bg-[linear-gradient(265deg,rgba(15,20,23,0.86)_0%,rgba(15,20,23,0.54)_44%,rgba(15,20,23,0.08)_78%,transparent_100%)]"
      : "bg-[linear-gradient(95deg,rgba(15,20,23,0.86)_0%,rgba(15,20,23,0.54)_44%,rgba(15,20,23,0.08)_78%,transparent_100%)]";

  const contentAlignCls =
    textSide === "right" ? "max-w-2xl md:ml-auto" : "max-w-3xl";

  return (
    <header
      ref={headerRef}
      style={{
        ["--hero-p" as string]: "0",
        ["--hero-text-alpha" as string]: "1",
        ["--hero-text-pe" as string]: "auto",
      }}
      className={`sv-curtain-hero relative md:sticky md:top-0 z-0 flex items-end px-6 border-b border-white/14 overflow-hidden bg-basalt-deep ${sizeCls}`}
    >
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform:
            "scale3d(calc(1 + (var(--hero-p, 0) * 0.055)), calc(1 + (var(--hero-p, 0) * 0.055)), 1)",
        }}
      >
        <Image
          src={unoptimized ? `${imageSrc}?v=4k3` : imageSrc}
          alt={imageAlt}
          fill
          priority
          quality={95}
          unoptimized={unoptimized}
          sizes="(min-width: 1024px) 165vw, 100vw"
          className="object-cover"
          style={{ objectPosition }}
        />
      </div>

      {/* Localized directional scrim keeps headline effortless to read while leaving terrain & sky bright */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${directionalScrimCls}`}
        style={{
          opacity: "calc(0.28 + (var(--hero-text-alpha, 1) * 0.72))",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-basalt-deep/75 via-basalt-deep/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-basalt-deep"
        style={{ opacity: "calc(var(--hero-p, 0) * 0.38)" }}
      />

      <div
        className="relative z-10 w-full max-w-7xl mx-auto will-change-[transform,opacity]"
        style={{
          opacity: "var(--hero-text-alpha, 1)",
          pointerEvents: "var(--hero-text-pe, auto)" as "auto" | "none",
          transform: "translate3d(0, calc(var(--hero-p, 0) * -28px), 0)",
        }}
      >
        <div className={contentAlignCls}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-chalk/80 mb-5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
          >
            <Link href="/" className="hover:text-champagne transition-colors">
              Home
            </Link>
            <span className="text-white/35">/</span>
            {parentCrumb && (
              <>
                <Link
                  href={parentCrumb.href}
                  className="hover:text-champagne transition-colors"
                >
                  {parentCrumb.label}
                </Link>
                <span className="text-white/35">/</span>
              </>
            )}
            <span className="text-champagne font-semibold">
              {breadcrumbLabel}
            </span>
          </nav>

          {/* 52px × 3px Campfire Signal Orange bar + JetBrains Mono kicker */}
          <div className="inline-flex items-center gap-3.5 mb-3.5">
            <span
              aria-hidden="true"
              className="w-[52px] h-[3px] bg-signal shrink-0"
            />
            <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              {eyebrow}
            </p>
          </div>

          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-chalk leading-[0.95] tracking-tight mb-4 drop-shadow-[0_3px_16px_rgba(0,0,0,0.85)]">
            {title}
          </h1>

          <div className="text-chalk/95 text-base md:text-lg leading-relaxed max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {subtitle}
          </div>

          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </header>
  );
}
