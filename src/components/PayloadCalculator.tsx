"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  calculatePayloadPlan,
  FRESH_WATER_LBS_PER_GAL,
  getPayloadProfile,
  PAYLOAD_PROFILES,
} from "@/lib/payload-calculator";

const SCENARIO_PRESETS = [
  {
    id: "couple-weekend",
    label: "2 Adults · 100% Water · Light Gear",
    adults: 2,
    avgWeight: 180,
    kidsPets: 55,
    waterPct: 100,
    gear: 200,
    bikes: 0,
    upfits: 0,
  },
  {
    id: "family-four-ebikes",
    label: "4 Travelers · 100% Water · 2 E-Bikes",
    adults: 4,
    avgWeight: 175,
    kidsPets: 0,
    waterPct: 100,
    gear: 260,
    bikes: 165,
    upfits: 0,
  },
  {
    id: "overland-armored",
    label: "2 Adults · Full Water · Bumper/Winch/Rack",
    adults: 2,
    avgWeight: 185,
    kidsPets: 65,
    waterPct: 100,
    gear: 280,
    bikes: 150,
    upfits: 295,
  },
] as const;

export default function PayloadCalculator() {
  const searchParams = useSearchParams();
  const urlModelParam = searchParams.get("model");
  const initialUrlModel =
    urlModelParam && getPayloadProfile(urlModelParam)
      ? urlModelParam
      : "winnebago-revel";

  const [selectedModelOverride, setSelectedModelOverride] = useState<
    string | null
  >(null);
  const activeModelId = selectedModelOverride ?? initialUrlModel;
  const activeProfile =
    getPayloadProfile(activeModelId) ?? PAYLOAD_PROFILES[0];

  const [occcOverrides, setOcccOverrides] = useState<Record<string, number>>(
    {}
  );
  const doorStickerOcccLbs =
    occcOverrides[activeProfile.id] ?? activeProfile.defaultStickerOcccLbs;

  const [adultsCount, setAdultsCount] = useState(2);
  const [avgAdultWeightLbs, setAvgAdultWeightLbs] = useState(180);
  const [kidsAndPetsLbs, setKidsAndPetsLbs] = useState(55);
  const [waterFillPct, setWaterFillPct] = useState(100);
  const [gearFoodToolsLbs, setGearFoodToolsLbs] = useState(220);
  const [bikesRackTongueLbs, setBikesRackTongueLbs] = useState(0);
  const [aftermarketUpfitsLbs, setAftermarketUpfitsLbs] = useState(0);

  const plan = calculatePayloadPlan({
    modelId: activeProfile.id,
    doorStickerOcccLbs,
    adultsCount,
    avgAdultWeightLbs,
    kidsAndPetsLbs,
    waterFillPct,
    gearFoodToolsLbs,
    bikesRackTongueLbs,
    aftermarketUpfitsLbs,
  });

  const classBModels = PAYLOAD_PROFILES.filter(
    (p) => p.vehicleType === "class-b-van"
  );
  const crossoverModels = PAYLOAD_PROFILES.filter(
    (p) => p.vehicleType === "crossover-truck"
  );

  const barPct = Math.min(100, Math.max(4, plan.utilizationPct));
  const statusStyles =
    plan.status === "overweight"
      ? {
          badge: "bg-red-950/90 border-red-500 text-red-200",
          label: "OVER GVWR / OCCC CEILING",
          bar: "bg-red-500",
          topRule: "bg-red-500",
          panel: "border-red-500/70 bg-basalt-deep",
          marginColor: "text-red-300",
        }
      : plan.status === "caution"
        ? {
            badge: "bg-signal/20 border-signal text-champagne",
            label: "NEAR MAX GVWR (85–100%)",
            bar: "bg-signal",
            topRule: "bg-signal",
            panel: "border-signal/70 bg-basalt-deep",
            marginColor: "text-champagne",
          }
        : {
            badge: "bg-alpine/30 border-alpine-bright/60 text-alpine-bright",
            label: "SAFE PAYLOAD MARGIN",
            bar: "bg-alpine-bright",
            topRule: "bg-alpine-bright",
            panel: "border-alpine-bright/45 bg-basalt-deep",
            marginColor: "text-alpine-bright",
          };

  return (
    <div
      id="payload-calculator"
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-basalt text-chalk shadow-2xl"
    >
      <div className="h-[3px] w-full bg-signal" />

      <div className="p-5 sm:p-8 lg:p-10">
        {/* Top Cockpit Bar */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-6 mb-7 border-b border-white/12">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="inline-block h-2 w-2 rounded-full bg-signal" />
              <p className="font-mono text-[11px] font-semibold tracking-[0.22em] uppercase text-champagne">
                Expedition Instrument Cockpit · OCCC &amp; Wet-Weight Gauge
              </p>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-chalk leading-none">
              Real Camper Van Payload &amp; 4-Sleeper Weight Calculator
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SCENARIO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setAdultsCount(preset.adults);
                  setAvgAdultWeightLbs(preset.avgWeight);
                  setKidsAndPetsLbs(preset.kidsPets);
                  setWaterFillPct(preset.waterPct);
                  setGearFoodToolsLbs(preset.gear);
                  setBikesRackTongueLbs(preset.bikes);
                  setAftermarketUpfitsLbs(preset.upfits);
                }}
                className="px-3.5 py-2 rounded-lg bg-basalt-deep hover:bg-basalt-mid border border-white/15 hover:border-signal text-[11px] font-mono font-semibold uppercase tracking-wider text-chalk transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Tactile Instrument Controls */}
          <div className="lg:col-span-7 space-y-5">
            {/* 1. Model Selector */}
            <div className="bg-basalt-deep border border-white/12 rounded-xl p-4 sm:p-5">
              <label
                htmlFor="payload-model-select"
                className="block font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne mb-2.5"
              >
                01 / Select Verified Class B Van or 4x4 Crossover ({PAYLOAD_PROFILES.length} Models)
              </label>
              <select
                id="payload-model-select"
                value={activeProfile.id}
                onChange={(e) => setSelectedModelOverride(e.target.value)}
                className="w-full rounded-lg bg-basalt border border-white/20 text-chalk px-4 py-3 text-sm font-medium focus:outline-none focus:border-signal transition-colors"
              >
                <optgroup label="Class B Camper Vans (19 Verified)">
                  {classBModels.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.displayName} ({m.gvwrDisplay} GVWR ·{" "}
                      {m.freshWaterDisplay} water)
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Compact 4x4 Class C Crossovers & Expedition Trucks (8 Verified)">
                  {crossoverModels.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.displayName} ({m.gvwrDisplay} GVWR ·{" "}
                      {m.freshWaterDisplay} water)
                    </option>
                  ))}
                </optgroup>
              </select>
              <div className="flex flex-wrap items-center justify-between gap-2 mt-3 text-xs font-mono text-chalk/70">
                <span>
                  CHASSIS:{" "}
                  <strong className="text-chalk">{activeProfile.chassis}</strong>{" "}
                  · {activeProfile.drive}
                </span>
                <span>
                  VERIFIED GVWR:{" "}
                  <strong className="text-champagne">
                    {activeProfile.gvwrDisplay}
                  </strong>
                </span>
              </div>
            </div>

            {/* 2. Yellow Door-Jamb OCCC Sticker Input */}
            <div className="bg-basalt-deep border border-white/12 rounded-xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label
                  htmlFor="occc-slider"
                  className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne"
                >
                  02 / Door-Jamb Yellow Sticker OCCC Capacity
                </label>
                <div className="flex items-center gap-2.5">
                  <span
                    className={`text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded border ${
                      activeProfile.publishedOcccLbs !== null
                        ? "bg-alpine/30 border-alpine-bright/50 text-alpine-bright"
                        : "bg-basalt border-white/15 text-chalk/80"
                    }`}
                  >
                    {activeProfile.publishedOcccLbs !== null
                      ? "OEM-Published Payload"
                      : "Adjustable Estimate"}
                  </span>
                  <span className="font-mono font-bold text-lg text-chalk">
                    {doorStickerOcccLbs.toLocaleString("en-US")} lbs
                  </span>
                </div>
              </div>
              <input
                id="occc-slider"
                type="range"
                min={600}
                max={5500}
                step={25}
                value={doorStickerOcccLbs}
                onChange={(e) =>
                  setOcccOverrides((prev) => ({
                    ...prev,
                    [activeProfile.id]: Number(e.target.value),
                  }))
                }
                className="w-full accent-signal cursor-pointer"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs text-chalk/70">
                <span>{activeProfile.typicalOcccBandNote}</span>
                {occcOverrides[activeProfile.id] !== undefined && (
                  <button
                    type="button"
                    onClick={() =>
                      setOcccOverrides((prev) => {
                        const next = { ...prev };
                        delete next[activeProfile.id];
                        return next;
                      })
                    }
                    className="font-mono text-xs text-signal hover:text-champagne underline shrink-0 cursor-pointer"
                  >
                    Reset to{" "}
                    {activeProfile.defaultStickerOcccLbs.toLocaleString("en-US")}{" "}
                    lbs
                  </button>
                )}
              </div>
            </div>

            {/* 3. Occupants & Fresh Water */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-basalt-deep border border-white/12 rounded-xl p-4 sm:p-5 space-y-3.5">
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne">
                  03 / Passengers &amp; Dogs
                </p>
                <div>
                  <div className="flex justify-between text-xs text-chalk/80 mb-1.5">
                    <label htmlFor="adults-slider">Adult Travelers</label>
                    <span className="font-mono font-bold text-chalk">
                      {adultsCount} ({adultsCount * avgAdultWeightLbs} lbs)
                    </span>
                  </div>
                  <input
                    id="adults-slider"
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={adultsCount}
                    onChange={(e) => setAdultsCount(Number(e.target.value))}
                    className="w-full accent-signal cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-chalk/80 mb-1.5">
                    <label htmlFor="adult-weight-slider">
                      Avg. Adult Weight
                    </label>
                    <span className="font-mono font-bold text-chalk">
                      {avgAdultWeightLbs} lbs
                    </span>
                  </div>
                  <input
                    id="adult-weight-slider"
                    type="range"
                    min={110}
                    max={280}
                    step={5}
                    value={avgAdultWeightLbs}
                    onChange={(e) =>
                      setAvgAdultWeightLbs(Number(e.target.value))
                    }
                    className="w-full accent-signal cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-chalk/80 mb-1.5">
                    <label htmlFor="kids-pets-slider">Kids &amp; Dogs</label>
                    <span className="font-mono font-bold text-chalk">
                      {kidsAndPetsLbs} lbs
                    </span>
                  </div>
                  <input
                    id="kids-pets-slider"
                    type="range"
                    min={0}
                    max={400}
                    step={10}
                    value={kidsAndPetsLbs}
                    onChange={(e) => setKidsAndPetsLbs(Number(e.target.value))}
                    className="w-full accent-signal cursor-pointer"
                  />
                </div>
              </div>

              <div className="bg-basalt-deep border border-white/12 rounded-xl p-4 sm:p-5 space-y-3.5 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne mb-2">
                    04 / Fresh Water ({FRESH_WATER_LBS_PER_GAL} lbs/gal)
                  </p>
                  <p className="text-xs text-chalk/75 leading-relaxed mb-3">
                    {activeProfile.displayName} holds{" "}
                    <strong className="text-chalk">
                      {activeProfile.freshWaterDisplay}
                    </strong>{" "}
                    ({activeProfile.fullFreshWaterLbs} lbs at 100% full).
                  </p>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[0, 25, 50, 75, 100].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => setWaterFillPct(pct)}
                        className={`py-2.5 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer border ${
                          waterFillPct === pct
                            ? "bg-signal border-signal text-white shadow-md"
                            : "bg-basalt border-white/15 text-chalk/80 hover:border-signal"
                        }`}
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-2 border-t border-white/10 text-xs flex justify-between items-center">
                  <span className="text-chalk/70">Loaded tank weight:</span>
                  <strong className="font-mono text-sm text-champagne">
                    {plan.waterGallonsLoaded} gal · {plan.freshWaterWeightLbs}{" "}
                    lbs
                  </strong>
                </div>
              </div>
            </div>

            {/* 5. Gear, E-Bikes & Post-Sticker Upfits */}
            <div className="bg-basalt-deep border border-white/12 rounded-xl p-4 sm:p-5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne mb-3.5">
                05 / Expedition Gear, Hitch Rack &amp; Post-Sticker Armor
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <div className="flex justify-between text-xs text-chalk/80 mb-1.5">
                    <label htmlFor="gear-slider">Food &amp; Camp Gear</label>
                    <span className="font-mono font-bold text-chalk">
                      {gearFoodToolsLbs} lbs
                    </span>
                  </div>
                  <input
                    id="gear-slider"
                    type="range"
                    min={0}
                    max={800}
                    step={20}
                    value={gearFoodToolsLbs}
                    onChange={(e) =>
                      setGearFoodToolsLbs(Number(e.target.value))
                    }
                    className="w-full accent-signal cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-chalk/80 mb-1.5">
                    <label htmlFor="bikes-slider">Bikes / Hitch Tongue</label>
                    <span className="font-mono font-bold text-chalk">
                      {bikesRackTongueLbs} lbs
                    </span>
                  </div>
                  <input
                    id="bikes-slider"
                    type="range"
                    min={0}
                    max={600}
                    step={15}
                    value={bikesRackTongueLbs}
                    onChange={(e) =>
                      setBikesRackTongueLbs(Number(e.target.value))
                    }
                    className="w-full accent-signal cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs text-chalk/80 mb-1.5">
                    <label htmlFor="upfits-slider">Armor / Winch / Mods</label>
                    <span className="font-mono font-bold text-chalk">
                      {aftermarketUpfitsLbs} lbs
                    </span>
                  </div>
                  <input
                    id="upfits-slider"
                    type="range"
                    min={0}
                    max={700}
                    step={15}
                    value={aftermarketUpfitsLbs}
                    onChange={(e) =>
                      setAftermarketUpfitsLbs(Number(e.target.value))
                    }
                    className="w-full accent-signal cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Payload Telemetry Readout */}
          <div
            className={`lg:col-span-5 relative overflow-hidden rounded-2xl border p-5 sm:p-7 flex flex-col justify-between ${statusStyles.panel}`}
          >
            <div
              className={`absolute top-0 inset-x-0 h-[3px] ${statusStyles.topRule}`}
            />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span
                  className={`font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 rounded border ${statusStyles.badge}`}
                >
                  {statusStyles.label}
                </span>
                <span className="font-mono text-xs font-bold text-chalk/80">
                  {plan.utilizationPct}% OF OCCC
                </span>
              </div>

              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-chalk leading-none mb-1.5">
                {activeProfile.displayName}
              </h3>
              <p className="font-mono text-xs text-champagne mb-5">
                {activeProfile.priceRange} · Sleeps{" "}
                {activeProfile.sleepsDisplay} · GVWR:{" "}
                {activeProfile.gvwrDisplay}
              </p>

              {/* Monumental Telemetry Pair */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl bg-basalt border border-white/10 p-3.5">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/60">
                    Loaded Payload
                  </span>
                  <span className="block font-display font-black text-3xl text-chalk leading-none mt-1">
                    {plan.totalPayloadUsedLbs.toLocaleString("en-US")}{" "}
                    <span className="text-sm font-mono font-semibold text-chalk/60">
                      lbs
                    </span>
                  </span>
                </div>
                <div className="rounded-xl bg-basalt border border-white/10 p-3.5">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/60">
                    {plan.remainingMarginLbs < 0
                      ? "Over Limit"
                      : "Payload Reserve"}
                  </span>
                  <span
                    className={`block font-display font-black text-3xl leading-none mt-1 ${statusStyles.marginColor}`}
                  >
                    {plan.remainingMarginLbs < 0 ? "-" : "+"}
                    {Math.abs(plan.remainingMarginLbs).toLocaleString(
                      "en-US"
                    )}{" "}
                    <span className="text-sm font-mono font-semibold">lbs</span>
                  </span>
                </div>
              </div>

              {/* Visual Utilization Meter */}
              <div className="h-3 w-full rounded-full bg-basalt border border-white/15 overflow-hidden mb-5">
                <div
                  className={`h-full transition-all duration-200 ${statusStyles.bar}`}
                  style={{ width: `${barPct}%` }}
                />
              </div>

              {/* Line-Item Weight Ledger */}
              <div className="bg-basalt border border-white/12 rounded-xl p-4 space-y-2 text-xs mb-5">
                <div className="flex justify-between text-chalk/75">
                  <span>
                    Occupants &amp; Dogs ({adultsCount} adults + kids/pets)
                  </span>
                  <strong className="font-mono text-chalk">
                    {plan.occupantsTotalLbs.toLocaleString("en-US")} lbs
                  </strong>
                </div>
                <div className="flex justify-between text-chalk/75">
                  <span>
                    Fresh Water ({plan.waterGallonsLoaded} gal @ {waterFillPct}
                    %)
                  </span>
                  <strong className="font-mono text-chalk">
                    {plan.freshWaterWeightLbs.toLocaleString("en-US")} lbs
                  </strong>
                </div>
                <div className="flex justify-between text-chalk/75">
                  <span>Gear, Bikes/Hitch &amp; Post-Sticker Mods</span>
                  <strong className="font-mono text-chalk">
                    {plan.cargoAndUpfitsLbs.toLocaleString("en-US")} lbs
                  </strong>
                </div>
                <div className="border-t border-white/12 pt-2.5 flex justify-between font-mono font-bold text-chalk">
                  <span>TOTAL OCCC USED</span>
                  <span className="text-champagne">
                    {plan.totalPayloadUsedLbs.toLocaleString("en-US")} /{" "}
                    {plan.effectiveOcccLbs.toLocaleString("en-US")} lbs
                  </span>
                </div>
                {plan.estimatedLoadedWeightLbs !== null && (
                  <div className="flex justify-between font-mono text-[11px] text-chalk/60 pt-1">
                    <span>Est. CAT-Scale Weight vs. GVWR</span>
                    <span>
                      ~{plan.estimatedLoadedWeightLbs.toLocaleString("en-US")} /{" "}
                      {activeProfile.gvwrLbs?.toLocaleString("en-US")} lbs
                    </span>
                  </div>
                )}
              </div>

              <p className="text-sm text-chalk font-medium leading-relaxed mb-4">
                {plan.headlineVerdict}
              </p>

              <ul className="space-y-2 text-xs text-chalk/75 leading-relaxed mb-6">
                {plan.engineeringNotes.map((note, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-signal font-bold shrink-0">▪</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-4 border-t border-white/12">
              <Link
                href={`/models/${activeProfile.id}`}
                className="px-4 py-2.5 rounded-lg bg-signal hover:bg-signal-hover text-white font-display text-xs font-bold uppercase tracking-wider transition-colors"
              >
                {activeProfile.name} Dossier &rarr;
              </Link>
              <Link
                href="/systems/van-suspension"
                className="px-4 py-2.5 rounded-lg bg-basalt hover:bg-basalt-mid border border-white/18 text-chalk font-display text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Fix Sag &amp; Sway
              </Link>
              <Link
                href={`/compare?vans=${activeProfile.id},winnebago-ekko-22a`}
                className="px-4 py-2.5 rounded-lg bg-basalt hover:bg-basalt-mid border border-white/18 text-chalk font-display text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Compare DRW Rivals
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
