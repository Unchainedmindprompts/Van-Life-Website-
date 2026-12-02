"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type {
  BuilderProfile,
  BuilderServiceModel,
  BuilderState,
} from "@/lib/builders";
import VanVisualHeader from "@/components/VanVisualHeader";
import { SpecIcon, SpecMeterBar } from "@/components/SpecTelemetry";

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
  const [selectedState, setSelectedState] = useState<"All" | BuilderState>("All");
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
    <section className="py-14 px-6 bg-sand-100 text-charcoal-950 border-b border-sand-300">
      <div className="max-w-7xl mx-auto">
        {/* Filter Controls */}
        <div className="bg-white border border-sand-300 rounded-2xl p-5 md:p-6 shadow-xs mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-5 border-b border-sand-200">
            <div>
              <p className="font-display text-[11px] font-bold tracking-[0.25em] uppercase text-earth-800 mb-1">
                Filter Pacific Northwest &amp; Inland West Shops
              </p>
              <h2 className="font-display font-black text-xl md:text-2xl text-charcoal-950">
                {filtered.length} of {builders.length} Verified Builders &amp;
                Specialty Outfitters Shown
              </h2>
            </div>
            {(selectedState !== "All" || selectedService !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSelectedState("All");
                  setSelectedService("All");
                }}
                className="text-xs font-display font-bold tracking-wider uppercase text-earth-800 hover:text-charcoal-950 underline w-fit"
              >
                Reset Filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5">
              <p className="font-display text-[10px] font-bold tracking-widest uppercase text-charcoal-700 mb-2">
                State / Service Corridor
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
                      className={`px-3.5 py-2 rounded-lg font-display font-bold text-xs tracking-wider uppercase border transition-colors ${
                        active
                          ? "bg-charcoal-950 border-charcoal-950 text-sand-100"
                          : "bg-sand-100 border-sand-300 hover:border-earth-600 text-charcoal-800"
                      }`}
                    >
                      {st === "All" ? "All PNW States" : st}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-display text-[10px] font-bold tracking-widest uppercase text-charcoal-700 mb-2">
                Build &amp; Service Model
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
                      className={`px-3 py-2 rounded-lg font-display font-bold text-xs tracking-wide uppercase border transition-colors ${
                        active
                          ? "bg-earth-800 border-earth-800 text-sand-100"
                          : "bg-sand-100 border-sand-300 hover:border-earth-600 text-charcoal-800"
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

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-sand-300 rounded-2xl p-8 text-center">
            <p className="font-display font-bold text-lg text-charcoal-950 mb-2">
              No builders match that exact state + service combination.
            </p>
            <p className="text-sm text-charcoal-700 mb-4">
              Try switching back to All PNW States or All Service Models to view
              adjacent shops in Idaho, Washington, and Oregon.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedState("All");
                setSelectedService("All");
              }}
              className="px-4 py-2 font-display font-bold text-xs tracking-wider uppercase bg-charcoal-950 text-sand-100 rounded-lg"
            >
              Show All {builders.length} Shops
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((b) => (
              <article
                key={b.slug}
                className="group bg-white border border-sand-300 hover:border-earth-600 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <VanVisualHeader
                  modelId={b.visualModelId}
                  fallbackChassis={b.fallbackChassis}
                  aspect="16/9"
                  className="border-b border-sand-200"
                />

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-800">
                      {b.cityDisplay}
                    </span>
                    <span className="font-display text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-forest-900/10 border border-forest-700/35 text-forest-900 shrink-0">
                      {b.primaryState}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl text-charcoal-950 mb-1">
                    <Link
                      href={`/builders/${b.slug}`}
                      className="hover:text-earth-800 transition-colors"
                    >
                      {b.name}
                    </Link>
                  </h3>

                  <p className="text-xs font-semibold text-earth-800 mb-3">
                    {b.role}
                  </p>

                  {/* Normalized kWh Badge + Price */}
                  <div className="bg-sand-100 border border-sand-200 rounded-xl p-3.5 space-y-3 mb-4">
                    <div>
                      <p className="inline-flex items-center gap-1.5 font-display text-[10px] font-bold tracking-widest uppercase text-charcoal-600 mb-0.5">
                        <SpecIcon
                          kind="price"
                          className="w-3.5 h-3.5 text-earth-700"
                        />
                        <span>Published Entry / Build Range</span>
                      </p>
                      <p className="text-sm font-bold text-charcoal-950">
                        {b.startingPriceHeadline}
                      </p>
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

                  <p className="text-xs text-charcoal-700 leading-relaxed line-clamp-3 mb-4">
                    {b.overview}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {b.serviceModels.map((svc) => (
                      <span
                        key={svc}
                        className="text-[10px] font-semibold text-charcoal-800 bg-sand-100 border border-sand-300 px-2 py-0.5 rounded"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-sand-200 flex items-center justify-between gap-3">
                    <Link
                      href={`/builders/${b.slug}`}
                      className="px-4 py-2 rounded-lg font-display font-bold text-xs tracking-wider uppercase bg-charcoal-950 hover:bg-earth-800 text-sand-100 transition-colors"
                    >
                      View Builder Dossier &rarr;
                    </Link>
                    <a
                      href={b.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-display font-bold tracking-wider uppercase text-earth-800 hover:text-charcoal-950 underline"
                    >
                      Shop Site ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
