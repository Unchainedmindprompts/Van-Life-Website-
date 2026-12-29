"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export interface TerrainPillarRigLink {
  label: string;
  href: string;
}

export interface TerrainPillarItem {
  index: string;
  title: string;
  subtitle: string;
  specTag: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  rigs: TerrainPillarRigLink[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ExpandingTerrainRailProps {
  eyebrow: string;
  heading: string;
  intro: string;
  pillars: TerrainPillarItem[];
}

export default function ExpandingTerrainRail({
  eyebrow,
  heading,
  intro,
  pillars,
}: ExpandingTerrainRailProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative z-10 bg-chalk text-ink py-20 md:py-24 border-b border-ink/14">
      <div className="max-w-7xl mx-auto px-6 mb-10 md:mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-ink leading-[0.96] tracking-tight">
              {heading}
            </h2>
          </div>
          <p className="text-ink-muted text-base md:text-lg leading-relaxed max-w-xl">
            {intro}
          </p>
        </div>
      </div>

      {/* Full-Bleed 4-Panel OGroup Expanding Architectural Strip */}
      <div className="w-full bg-basalt-deep p-[2px]">
        <div
          className="flex flex-col lg:flex-row w-full gap-[2px] lg:h-[clamp(480px,43vw,620px)]"
          role="group"
          aria-label="Four Pillars of Modern Van and 4x4 Expedition Life"
        >
          {pillars.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            const panelId = `terrain-panel-${pillar.index}`;
            const tabId = `terrain-tab-${pillar.index}`;

            return (
              <article
                key={pillar.index}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                style={{
                  flexGrow: isActive ? 2.55 : 1,
                }}
                className={`group relative overflow-hidden bg-basalt cursor-pointer select-none flex flex-col justify-between min-h-[300px] sm:min-h-[340px] lg:min-h-0 lg:basis-0 transition-[flex-grow] duration-600 ease-[cubic-bezier(0.2,0.65,0.3,1)] motion-reduce:transition-none`}
              >
                {/* Daylight Backcountry Photograph */}
                <Image
                  src={pillar.imageSrc}
                  alt={pillar.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  quality={85}
                  className={`object-cover transition-[transform,filter] duration-700 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "scale-[1.03] brightness-100"
                      : "scale-100 brightness-[0.82] group-hover:brightness-95"
                  }`}
                  style={{
                    objectPosition: pillar.objectPosition ?? "center center",
                  }}
                />

                {/* Localized Directional Left/Bottom Scrim — preserves natural sky & terrain */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-[linear-gradient(180deg,rgba(15,20,23,0.45)_0%,rgba(15,20,23,0.12)_35%,rgba(15,20,23,0.88)_100%)]"
                      : "bg-[linear-gradient(180deg,rgba(15,20,23,0.52)_0%,rgba(15,20,23,0.22)_40%,rgba(15,20,23,0.9)_100%)]"
                  }`}
                />

                {/* Top Index & Telemetry Tag */}
                <div className="relative z-10 p-5 sm:p-6 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] text-champagne bg-basalt-deep/80 border border-white/15 px-2.5 py-1">
                    {pillar.index}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-semibold tracking-[0.18em] uppercase px-2.5 py-1 bg-basalt-deep/80 border border-white/15 text-chalk transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "lg:opacity-0"
                    }`}
                  >
                    {pillar.specTag}
                  </span>
                </div>

                {/* Bottom Expanding Story & Rig Links (100% SSR Rendered in DOM) */}
                <div className="relative z-10 p-5 sm:p-7">
                  {/* Sharp 3px Campfire Signal Kinetic Bar */}
                  <div
                    aria-hidden="true"
                    className={`h-[3px] bg-signal mb-4 transition-all duration-500 ease-out ${
                      isActive ? "w-20" : "w-7 group-hover:w-12"
                    }`}
                  />

                  <h3 className="m-0">
                    <button
                      type="button"
                      id={tabId}
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onFocus={() => setActiveIndex(idx)}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIndex(idx);
                      }}
                      className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-xs cursor-pointer"
                    >
                      <span className="block font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1">
                        {pillar.subtitle}
                      </span>
                      <span className="block font-display font-extrabold uppercase text-2xl sm:text-3xl lg:text-4xl text-chalk leading-[0.98] tracking-tight">
                        {pillar.title}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={tabId}
                    inert={!isActive ? true : undefined}
                    className={`overflow-hidden transition-[max-height,opacity,margin] duration-500 ease-out motion-reduce:transition-none ${
                      isActive
                        ? "max-h-72 opacity-100 mt-3.5"
                        : "max-h-0 opacity-0 mt-0"
                    }`}
                  >
                    <p className="text-chalk/90 text-sm sm:text-base leading-relaxed max-w-xl mb-4">
                      {pillar.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      {pillar.rigs.map((rig) => (
                        <Link
                          key={rig.href}
                          href={rig.href}
                          onClick={(e) => e.stopPropagation()}
                          className="font-mono text-[11px] font-medium tracking-wide px-2.5 py-1 bg-basalt-deep/85 hover:bg-signal text-chalk border border-white/20 hover:border-signal transition-colors"
                        >
                          {rig.label}
                        </Link>
                      ))}
                    </div>

                    <Link
                      href={pillar.ctaHref}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 font-display font-bold text-sm tracking-[0.18em] uppercase text-champagne hover:text-chalk transition-colors"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
