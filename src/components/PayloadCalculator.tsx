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

  // Track custom OCCC override keyed by modelId so switching models automatically resets to that model's baseline without useEffect!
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
          badge: "bg-red-950/80 border-red-500 text-red-300",
          label: "Over OCCC / GVWR Ceiling",
          bar: "bg-red-500",
          panel: "border-red-500/70 bg-red-950/25",
        }
      : plan.status === "caution"
        ? {
            badge: "bg-amber-950/80 border-amber-500 text-amber-300",
            label: "Near Max GVWR (85–100% Utilized)",
            bar: "bg-amber-500",
            panel: "border-amber-500/70 bg-amber-950/25",
          }
        : {
            badge: "bg-forest-900/70 border-forest-500 text-forest-300",
            label: "Within OCCC Payload Margin",
            bar: "bg-forest-500",
            panel: "border-forest-600/60 bg-charcoal-900/90",
          };

  return (
    <div
      id="payload-calculator"
      className="rounded-2xl border border-charcoal-700 bg-charcoal-900 p-5 sm:p-8 shadow-xl"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 pb-6 mb-6 border-b border-charcoal-800">
        <div>
          <p className="font-display text-xs font-bold tracking-[0.22em] uppercase text-earth-400 mb-1.5">
            Interactive OCCC &amp; Wet-Weight Engineering Tool
          </p>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-sand-100">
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
              className="px-3 py-2 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 hover:border-earth-500 text-[11px] font-display font-bold uppercase tracking-wider text-sand-200 transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Model Selector + OCCC Slider + Load Inputs */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Model Selector */}
          <div className="bg-charcoal-950/80 border border-charcoal-700 rounded-xl p-4">
            <label
              htmlFor="payload-model-select"
              className="block font-display text-xs font-bold tracking-wider uppercase text-earth-300 mb-2"
            >
              1. Select Verified Class B Van or 4x4 Crossover (27 Models)
            </label>
            <select
              id="payload-model-select"
              value={activeProfile.id}
              onChange={(e) => setSelectedModelOverride(e.target.value)}
              className="w-full rounded-lg bg-charcoal-900 border border-charcoal-600 text-sand-100 px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-earth-500"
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
            <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5 text-xs text-sand-400">
              <span>
                Chassis: <strong className="text-sand-200">{activeProfile.chassis}</strong> ·{" "}
                {activeProfile.drive}
              </span>
              <span>
                Verified GVWR:{" "}
                <strong className="text-earth-300">{activeProfile.gvwrDisplay}</strong>
              </span>
            </div>
          </div>

          {/* 2. Yellow Door-Jamb OCCC Sticker Input */}
          <div className="bg-charcoal-950/80 border border-charcoal-700 rounded-xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label
                htmlFor="occc-slider"
                className="font-display text-xs font-bold tracking-wider uppercase text-earth-300"
              >
                2. Door-Jamb Yellow Sticker OCCC Capacity
              </label>
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                    activeProfile.publishedOcccLbs !== null
                      ? "bg-forest-900/60 border-forest-600 text-forest-300"
                      : "bg-charcoal-800 border-charcoal-600 text-sand-300"
                  }`}
                >
                  {activeProfile.publishedOcccLbs !== null
                    ? "OEM-Published Payload"
                    : "Adjustable Typical Estimate"}
                </span>
                <span className="font-display font-black text-base text-sand-100">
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
              className="w-full accent-earth-500 cursor-pointer"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5 text-xs text-sand-400">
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
                  className="text-earth-400 hover:text-earth-300 underline shrink-0 cursor-pointer"
                >
                  Reset to {activeProfile.defaultStickerOcccLbs.toLocaleString("en-US")} lbs
                </button>
              )}
            </div>
          </div>

          {/* 3. Occupants & Fresh Water */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-charcoal-950/80 border border-charcoal-700 rounded-xl p-4 space-y-3">
              <p className="font-display text-xs font-bold tracking-wider uppercase text-earth-300">
                3. Passengers &amp; Dogs
              </p>
              <div>
                <div className="flex justify-between text-xs text-sand-300 mb-1">
                  <label htmlFor="adults-slider">Adult Travelers</label>
                  <span className="font-bold text-sand-100">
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
                  className="w-full accent-earth-500 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-sand-300 mb-1">
                  <label htmlFor="adult-weight-slider">Avg. Adult Weight</label>
                  <span className="font-bold text-sand-100">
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
                  onChange={(e) => setAvgAdultWeightLbs(Number(e.target.value))}
                  className="w-full accent-earth-500 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-sand-300 mb-1">
                  <label htmlFor="kids-pets-slider">Kids &amp; Dogs</label>
                  <span className="font-bold text-sand-100">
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
                  className="w-full accent-earth-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="bg-charcoal-950/80 border border-charcoal-700 rounded-xl p-4 space-y-3">
              <p className="font-display text-xs font-bold tracking-wider uppercase text-earth-300">
                4. Fresh Water Tank ({FRESH_WATER_LBS_PER_GAL} lbs/gal)
              </p>
              <p className="text-xs text-sand-400 leading-relaxed">
                {activeProfile.displayName} holds{" "}
                <strong className="text-sand-100">
                  {activeProfile.freshWaterDisplay}
                </strong>{" "}
                ({activeProfile.fullFreshWaterLbs} lbs at 100% full).
              </p>
              <div className="grid grid-cols-5 gap-1.5 pt-1">
                {[0, 25, 50, 75, 100].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setWaterFillPct(pct)}
                    className={`py-2 rounded-lg font-display text-xs font-bold transition-colors cursor-pointer border ${
                      waterFillPct === pct
                        ? "bg-earth-600 border-earth-400 text-sand-100"
                        : "bg-charcoal-900 border-charcoal-700 text-sand-300 hover:border-earth-500"
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
              <div className="pt-1 text-xs text-sand-300 flex justify-between">
                <span>Loaded fresh water:</span>
                <strong className="text-sand-100">
                  {plan.waterGallonsLoaded} gal ({plan.freshWaterWeightLbs} lbs)
                </strong>
              </div>
            </div>
          </div>

          {/* 5. Gear, E-Bikes & Post-Sticker Upfits */}
          <div className="bg-charcoal-950/80 border border-charcoal-700 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <div className="flex justify-between text-xs text-sand-300 mb-1">
                <label htmlFor="gear-slider">Food, Clothes &amp; Gear</label>
                <span className="font-bold text-sand-100">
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
                onChange={(e) => setGearFoodToolsLbs(Number(e.target.value))}
                className="w-full accent-earth-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-sand-300 mb-1">
                <label htmlFor="bikes-slider">Bikes / Hitch / Tongue</label>
                <span className="font-bold text-sand-100">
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
                onChange={(e) => setBikesRackTongueLbs(Number(e.target.value))}
                className="w-full accent-earth-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-sand-300 mb-1">
                <label htmlFor="upfits-slider">Post-Sticker Armor/Mods</label>
                <span className="font-bold text-sand-100">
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
                className="w-full accent-earth-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Live Payload Gauge, Breakdown & Engineering Verdict */}
        <div
          className={`lg:col-span-5 rounded-2xl border p-5 sm:p-6 flex flex-col justify-between ${statusStyles.panel}`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span
                className={`font-display text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 rounded border ${statusStyles.badge}`}
              >
                {statusStyles.label}
              </span>
              <span className="font-display text-xs font-bold text-sand-300">
                {plan.utilizationPct}% of OCCC
              </span>
            </div>

            <h3 className="font-display font-black text-xl text-sand-100 mb-1">
              {activeProfile.displayName}
            </h3>
            <p className="text-xs text-sand-400 mb-4">
              {activeProfile.priceRange} · Sleeps {activeProfile.sleepsDisplay} ·
              GVWR: {activeProfile.gvwrDisplay}
            </p>

            {/* Visual Utilization Meter */}
            <div className="h-3.5 w-full rounded-full bg-charcoal-950 border border-charcoal-700 overflow-hidden mb-2">
              <div
                className={`h-full transition-all duration-200 ${statusStyles.bar}`}
                style={{ width: `${barPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs mb-5">
              <span className="text-sand-300">
                Loaded:{" "}
                <strong className="text-sand-100">
                  {plan.totalPayloadUsedLbs.toLocaleString("en-US")} lbs
                </strong>
              </span>
              <span
                className={
                  plan.remainingMarginLbs < 0
                    ? "font-bold text-red-300"
                    : "font-bold text-forest-300"
                }
              >
                {plan.remainingMarginLbs < 0
                  ? `${Math.abs(plan.remainingMarginLbs).toLocaleString("en-US")} lbs OVER`
                  : `${plan.remainingMarginLbs.toLocaleString("en-US")} lbs remaining`}
              </span>
            </div>

            {/* Line-Item Weight Ledger */}
            <div className="bg-charcoal-950/80 border border-charcoal-800 rounded-xl p-4 space-y-2 text-xs mb-5">
              <div className="flex justify-between text-sand-300">
                <span>Occupants &amp; Dogs ({adultsCount} adults + kids/pets)</span>
                <strong className="text-sand-100">
                  {plan.occupantsTotalLbs.toLocaleString("en-US")} lbs
                </strong>
              </div>
              <div className="flex justify-between text-sand-300">
                <span>
                  Fresh Water ({plan.waterGallonsLoaded} gal @ {waterFillPct}%)
                </span>
                <strong className="text-sand-100">
                  {plan.freshWaterWeightLbs.toLocaleString("en-US")} lbs
                </strong>
              </div>
              <div className="flex justify-between text-sand-300">
                <span>Gear, Bikes/Hitch &amp; Post-Sticker Mods</span>
                <strong className="text-sand-100">
                  {plan.cargoAndUpfitsLbs.toLocaleString("en-US")} lbs
                </strong>
              </div>
              <div className="border-t border-charcoal-800 pt-2 flex justify-between font-display font-bold text-sand-100">
                <span>Total OCCC Used / Capacity</span>
                <span>
                  {plan.totalPayloadUsedLbs.toLocaleString("en-US")} /{" "}
                  {plan.effectiveOcccLbs.toLocaleString("en-US")} lbs
                </span>
              </div>
              {plan.estimatedLoadedWeightLbs !== null && (
                <div className="flex justify-between text-sand-400 pt-1">
                  <span>Est. Gross Scale Weight vs. GVWR</span>
                  <span>
                    ~{plan.estimatedLoadedWeightLbs.toLocaleString("en-US")} /{" "}
                    {activeProfile.gvwrLbs?.toLocaleString("en-US")} lbs
                  </span>
                </div>
              )}
            </div>

            <p className="text-sm text-sand-100 font-medium leading-relaxed mb-4">
              {plan.headlineVerdict}
            </p>

            <ul className="space-y-2 text-xs text-sand-300 leading-relaxed mb-6">
              {plan.engineeringNotes.map((note, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-earth-400 font-bold shrink-0">•</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-4 border-t border-charcoal-800">
            <Link
              href={`/models/${activeProfile.id}`}
              className="px-4 py-2.5 rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display text-xs font-bold uppercase tracking-wider transition-colors"
            >
              {activeProfile.name} Dossier &rarr;
            </Link>
            <Link
              href="/systems/van-suspension"
              className="px-4 py-2.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 text-sand-200 font-display text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Fix Sag &amp; Sway
            </Link>
            <Link
              href={`/compare?vans=${activeProfile.id},winnebago-ekko-22a`}
              className="px-4 py-2.5 rounded-lg bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 text-sand-200 font-display text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Compare DRW Rivals
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
