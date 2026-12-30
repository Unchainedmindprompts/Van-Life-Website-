"use client";

import { useMemo, useState } from "react";
import type { StreetPriceIntelligence } from "@/lib/street-pricing";
import BuyerConciergeCard from "@/components/BuyerConciergeCard";

function fmtUsd(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

export default function StreetPriceAndPdiCockpit({
  intel,
  showConcierge = true,
  embedded = false,
}: {
  intel: StreetPriceIntelligence;
  showConcierge?: boolean;
  embedded?: boolean;
}) {
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, boolean>>(
    () => {
      const init: Record<string, boolean> = {};
      for (const item of intel.addOns) {
        if (!item.includedStandard) init[item.id] = false;
      }
      return init;
    }
  );

  function toggleAddOn(id: string) {
    setSelectedAddOns((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const optionalSelectedTotal = intel.addOns.reduce((sum, item) => {
    if (item.includedStandard) return sum;
    return selectedAddOns[item.id] ? sum + item.costUsd : sum;
  }, 0);

  const trailReadyLow = intel.estimatedStreetLowUsd + optionalSelectedTotal;
  const trailReadyHigh = intel.estimatedStreetHighUsd + optionalSelectedTotal;

  const streetBandLabel =
    trailReadyLow === trailReadyHigh
      ? fmtUsd(trailReadyLow)
      : `${fmtUsd(trailReadyLow)}–${fmtUsd(trailReadyHigh)}`;

  const selectedAddOnLabels = useMemo(
    () =>
      intel.addOns
        .filter((item) => !item.includedStandard && selectedAddOns[item.id])
        .map((item) => `${item.label} (+${fmtUsd(item.costUsd)})`),
    [intel.addOns, selectedAddOns]
  );

  return (
    <div className={embedded ? "space-y-5" : "mb-14 space-y-6"}>
      {/* ─── 3-Band Street-Price & Trail-Ready Cost Configurator ─── */}
      <div
        className={
          embedded
            ? "bg-basalt text-chalk overflow-hidden"
            : "bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-xl"
        }
      >
        {!embedded && (
          <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
        )}
        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-white/14">
            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-champagne mb-1">
                Real Transaction Intelligence · {intel.typicalDiscountBandLabel}
              </p>
              <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk">
                MSRP vs. Real Street Price &amp; Trail-Ready Estimator
              </h3>
            </div>
            <span
              className={`font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-xs border ${
                intel.architecture === "factory-direct-net"
                  ? "bg-alpine/30 border-alpine-bright text-alpine-bright"
                  : "bg-champagne/18 border-champagne/55 text-champagne"
              }`}
            >
              {intel.architectureBadge}
            </span>
          </div>

          {/* 3 Price Bands */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div className="bg-basalt-deep border border-white/14 rounded-xs p-4">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/60 mb-1">
                01 // Published Base Baseline
              </span>
              <span className="block font-display font-extrabold text-3xl text-chalk">
                {fmtUsd(intel.publishedBaseUsd)}
              </span>
              <span className="block font-mono text-[11px] text-chalk/65 mt-1">
                Before freight, tax &amp; options
              </span>
            </div>

            <div className="bg-basalt-deep border border-champagne/45 rounded-xs p-4">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-champagne mb-1">
                02 // Typical New Street Band
              </span>
              <span className="block font-display font-extrabold text-3xl text-champagne">
                {intel.estimatedStreetLowUsd === intel.estimatedStreetHighUsd
                  ? fmtUsd(intel.estimatedStreetLowUsd)
                  : `${fmtUsd(intel.estimatedStreetLowUsd)}–${fmtUsd(intel.estimatedStreetHighUsd)}`}
              </span>
              <span className="block font-mono text-[11px] text-chalk/75 mt-1">
                {intel.architecture === "factory-direct-net"
                  ? "Firm direct / See-Through price"
                  : "Typical negotiated dealer range"}
              </span>
            </div>

            <div className="bg-alpine/22 border border-alpine-bright/55 rounded-xs p-4">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-alpine-bright mb-1">
                03 // Configured Trail-Ready Est.
              </span>
              <span className="block font-display font-extrabold text-3xl text-chalk">
                {trailReadyLow === trailReadyHigh
                  ? fmtUsd(trailReadyLow)
                  : `${fmtUsd(trailReadyLow)}–${fmtUsd(trailReadyHigh)}`}
              </span>
              <span className="block font-mono text-[11px] text-alpine-bright mt-1">
                {optionalSelectedTotal > 0
                  ? `Includes +${fmtUsd(optionalSelectedTotal)} selected upgrades`
                  : "Base street band (toggle upgrades below)"}
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-chalk/80 leading-relaxed mb-6">
            {intel.pricingGuidance}
          </p>

          {/* Trail-Ready Upgrade Checkboxes (Highlighting Factory-Included Hardware at $0!) */}
          <div className="border-t border-white/14 pt-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-champagne mb-3">
              Compare True Trail-Ready Cost (Factory-Standard Items Marked $0):
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {intel.addOns.map((item) => {
                const active = item.includedStandard || Boolean(selectedAddOns[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={item.includedStandard}
                    onClick={() => !item.includedStandard && toggleAddOn(item.id)}
                    className={`text-left p-3.5 rounded-xs border transition-colors ${
                      item.includedStandard
                        ? "bg-alpine/18 border-alpine-bright/45 cursor-default"
                        : active
                          ? "bg-signal/20 border-signal cursor-pointer"
                          : "bg-basalt-deep border-white/14 hover:border-champagne/60 cursor-pointer"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-display font-bold uppercase text-sm text-chalk">
                        {item.label}
                      </span>
                      <span
                        className={`font-mono text-xs font-bold shrink-0 px-2 py-0.5 rounded-xs ${
                          item.includedStandard
                            ? "bg-alpine text-chalk"
                            : active
                              ? "bg-signal text-chalk"
                              : "bg-basalt text-champagne"
                        }`}
                      >
                        {item.includedStandard
                          ? "$0 · Included"
                          : active
                            ? `+${fmtUsd(item.costUsd)} ✓`
                            : `+${fmtUsd(item.costUsd)}`}
                      </span>
                    </div>
                    <p className="text-xs text-chalk/75 leading-snug">
                      {item.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Inline Buyer Questions & Builder Intros Strip */}
          {showConcierge && (
            <div className="mt-6">
              <BuyerConciergeCard
                modelSlug={intel.modelId}
                modelDisplayName={intel.displayName}
                streetBandLabel={streetBandLabel}
                selectedAddOnLabels={selectedAddOnLabels}
                sourceRoute={`/models/${intel.modelId}`}
                defaultExpanded={false}
                defaultIntent="vetted-fulfillment-match"
              />
            </div>
          )}
        </div>
      </div>

      {/* ─── Progressive <details> Lot-Ready Pre-Delivery Inspection (PDI) Checklist ─── */}
      <details
        className={`group bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-xs ${
          embedded ? "mx-5 mb-5 sm:mx-7 sm:mb-7" : ""
        }`}
      >
        <summary className="cursor-pointer list-none px-6 py-4 flex items-center justify-between gap-4 hover:bg-sand-warm/50 transition-colors">
          <div>
            <span className="block font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-signal-ink">
              Bring This To The Dealership Lot
            </span>
            <span className="font-display font-extrabold uppercase text-xl text-ink">
              {intel.displayName} Pre-Delivery &amp; Used Inspection Checklist (4 Critical Checks)
            </span>
          </div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-signal-ink shrink-0">
            Open Checklist +
          </span>
        </summary>
        <div className="px-6 pb-6 pt-2 border-t border-ink/12 grid grid-cols-1 md:grid-cols-2 gap-4">
          {intel.pdiChecklist.map((row) => (
            <div
              key={row.zone}
              className="bg-chalk border border-ink/14 rounded-xs p-4"
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-signal-ink mb-1.5">
                {row.zone}
              </p>
              <p className="text-sm text-ink/90 leading-relaxed">{row.check}</p>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}
