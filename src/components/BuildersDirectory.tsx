"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type {
  BuilderProfile,
  BuilderServiceModel,
  BuilderState,
} from "@/lib/builders";
import VanVisualHeader from "@/components/VanVisualHeader";
import { SpecMeterBar } from "@/components/SpecTelemetry";
import SideGlideShowcase from "@/components/kinetic/SideGlideShowcase";
import { buildTrackedBuilderUrl } from "@/lib/partner-recommendations";

const STATE_OPTIONS: ("All" | BuilderState)[] = [
  "All",
  "Idaho",
  "Washington",
  "Oregon",
];

const SERVICE_OPTIONS: ("All" | BuilderServiceModel)[] = [
  "All",
  "Authorized Outfitter",
  "Turnkey & Model Series",
  "Bring-Your-Own-Van Conversion",
  "Modular Upfits",
];

export default function BuildersDirectory({
  builders,
}: {
  builders: BuilderProfile[];
}) {
  const [selectedState, setSelectedState] = useState<"All" | BuilderState>(
    "All"
  );
  const [selectedService, setSelectedService] = useState<
    "All" | BuilderServiceModel
  >("All");

  const filtered = useMemo(() => {
    return builders.filter((b) => {
      const stateMatch =
        selectedState === "All" || b.statesServed.includes(selectedState);
      const serviceMatch =
        selectedService === "All" || b.serviceModels.includes(selectedService);
      return stateMatch && serviceMatch;
    });
  }, [builders, selectedState, selectedService]);

  return (
    <section className="relative z-10 py-16 md:py-22 px-6 bg-chalk text-ink border-b border-ink/14 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {/* Sculpted Basalt Command Bar */}
        <div className="bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden shadow-xl mb-12">
          <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
          <div className="p-5 md:p-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-white/12">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.22em] uppercase text-champagne mb-1">
                  Filter Pacific Northwest &amp; Inland West Ateliers
                </p>
                <h2 className="font-display font-extrabold uppercase text-2xl md:text-3xl text-chalk">
                  {filtered.length} of {builders.length} Verified Custom Builders
                  &amp; Outfitters Shown
                </h2>
              </div>
              {(selectedState !== "All" || selectedService !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedState("All");
                    setSelectedService("All");
                  }}
                  className="px-4 py-2 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors w-fit cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5">
                <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-2.5">
                  01 // State &amp; Service Corridor
                </p>
                <div className="flex flex-wrap gap-2">
                  {STATE_OPTIONS.map((st) => {
                    const active = selectedState === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setSelectedState(st)}
                        aria-pressed={active}
                        className={`px-3.5 py-2 rounded-sm font-display font-bold text-xs tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                          active
                            ? "bg-signal border-signal text-chalk"
                            : "bg-basalt-deep border-white/16 hover:border-champagne text-chalk/85"
                        }`}
                      >
                        {st === "All" ? "All PNW States" : st}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-2.5">
                  02 // Build &amp; Service Model
                </p>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((svc) => {
                    const active = selectedService === svc;
                    return (
                      <button
                        key={svc}
                        type="button"
                        onClick={() => setSelectedService(svc)}
                        aria-pressed={active}
                        className={`px-3.5 py-2 rounded-sm font-display font-bold text-xs tracking-[0.13em] uppercase border transition-colors cursor-pointer ${
                          active
                            ? "bg-champagne border-champagne text-basalt-deep"
                            : "bg-basalt-deep border-white/16 hover:border-champagne text-chalk/85"
                        }`}
                      >
                        {svc === "All" ? "All Service Models" : svc}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Atelier Cards Grid */}
        {filtered.length === 0 ? (
          <div className="bg-stone-card border border-ink/16 rounded-sm p-10 text-center">
            <p className="font-display font-extrabold uppercase text-2xl text-ink mb-2">
              No builders match that exact state + service combination.
            </p>
            <p className="text-sm text-ink-muted mb-5">
              Switch back to All PNW States or All Service Models to view
              adjacent shops in Idaho, Washington, and Oregon.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedState("All");
                setSelectedService("All");
              }}
              className="px-5 py-2.5 font-display font-bold text-xs tracking-[0.16em] uppercase bg-signal text-chalk rounded-sm cursor-pointer"
            >
              Show All {builders.length} Shops
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((b, idx) => (
              <SideGlideShowcase
                key={b.slug}
                direction={idx % 2 === 0 ? "left" : "right"}
                distancePx={48}
                className="h-full"
              >
                <article className="group bg-stone-card border border-ink/15 hover:border-ink/40 rounded-sm overflow-hidden shadow-[0_12px_32px_rgba(22,28,31,0.07)] hover:shadow-[0_20px_44px_rgba(22,28,31,0.14)] transition-all flex flex-col h-full">
                  {/* Sculpted Basalt Atelier Crown + 56px × 3px Signal Orange bar sweeping 100% on hover */}
                  <div className="bg-basalt text-chalk">
                    <div className="w-full bg-basalt-mid h-[3px]">
                      <div
                        aria-hidden="true"
                        className="h-[3px] w-[56px] group-hover:w-full bg-signal transition-all duration-500 ease-out"
                      />
                    </div>
                    <div className="px-5 pt-4 pb-3.5 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1">
                          {b.cityDisplay}
                        </span>
                        <h3 className="font-display font-extrabold uppercase text-2xl sm:text-[1.65rem] leading-[0.98] text-chalk group-hover:text-champagne transition-colors">
                          <Link href={`/builders/${b.slug}`}>{b.name}</Link>
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase px-2.5 py-1 bg-alpine/30 border border-alpine-bright/40 text-alpine-bright shrink-0">
                        {b.primaryState}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/builders/${b.slug}`}
                    aria-label={`View custom builder dossier for ${b.name}`}
                    className="block border-b border-ink/12"
                  >
                    <VanVisualHeader
                      modelId={b.visualModelId}
                      fallbackChassis={b.fallbackChassis}
                      aspect="16/9"
                    />
                  </Link>

                  <div className="p-5 flex flex-col flex-1">
                    <p className="font-mono text-[11px] font-semibold tracking-wider uppercase text-signal-ink mb-3">
                      {b.role}
                    </p>

                    {/* Pricing + Normalized Lithium Readout */}
                    <div className="bg-chalk/80 border border-ink/12 rounded-xs p-3.5 space-y-3 mb-4">
                      <div>
                        <span className="block font-mono text-[9px] font-semibold tracking-[0.18em] uppercase text-ink-muted mb-0.5">
                          Published Entry / Build Scope
                        </span>
                        <span className="block font-display font-extrabold text-xl text-ink leading-tight">
                          {b.startingPriceHeadline}
                        </span>
                      </div>

                      <SpecMeterBar
                        label="Normalized Lithium"
                        icon="power"
                        valueText={b.powerBadgeShort}
                        numericValue={b.powerNumericKwh}
                        maxValue={17}
                        tone="forest"
                        surface="light"
                      />
                    </div>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-3 mb-4">
                      {b.overview}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {b.chassisPlatforms.slice(0, 3).map((plat) => (
                        <span
                          key={plat}
                          className="font-mono text-[10px] font-medium text-ink bg-chalk border border-ink/14 px-2 py-0.5"
                        >
                          {plat}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-ink/12 flex items-center justify-between gap-3">
                      <Link
                        href={`/builders/${b.slug}`}
                        className="px-4 py-2.5 rounded-sm font-display font-bold text-xs tracking-[0.16em] uppercase bg-basalt hover:bg-signal text-chalk transition-colors"
                      >
                        Atelier Dossier &rarr;
                      </Link>
                      <a
                        href={buildTrackedBuilderUrl(
                          b.websiteUrl,
                          `directory-${b.slug}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs font-semibold text-signal-ink hover:text-ink underline"
                      >
                        Shop Site ↗
                      </a>
                    </div>
                  </div>
                </article>
              </SideGlideShowcase>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
