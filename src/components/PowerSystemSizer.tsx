"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  calculateOffGridPowerPlan,
  type BuildContext,
  type CoolingOption,
  type DrivingProfile,
  type StayDuration,
} from "@/lib/power-kits";
import {
  getPartnerLinkProps,
  PARTNER_DISCLOSURE_TEXT,
} from "@/lib/partner-links";

const COOLING_OPTIONS: {
  id: CoolingOption;
  label: string;
  detail: string;
}[] = [
  {
    id: "none",
    label: "No Off-Grid A/C",
    detail: "Maxxair fan only (~0.15 kWh/day)",
  },
  {
    id: "dc-48v-4h",
    label: "Night Sleep — 48V DC A/C",
    detail: "4 hrs (~2.2 kWh/day)",
  },
  {
    id: "dc-48v-8h",
    label: "Hot Day + Night — 48V A/C",
    detail: "8 hrs (~5.6 kWh/day)",
  },
  {
    id: "ac-120v-6h",
    label: "120V Roof A/C via Inverter",
    detail: "6 hrs (~7.8 kWh/day)",
  },
];

const STAY_OPTIONS: { id: StayDuration; label: string }[] = [
  { id: "1-night", label: "1 Overnight" },
  { id: "2-days", label: "2 Days" },
  { id: "3-plus-days", label: "3+ Days Boondocking" },
];

const DRIVING_OPTIONS: { id: DrivingProfile; label: string }[] = [
  { id: "parked", label: "Parked at Camp (0 hrs)" },
  { id: "moderate", label: "1–2 hrs Driving/Day" },
  { id: "highway", label: "3+ hrs Highway Driving" },
];

export default function PowerSystemSizer({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [cooling, setCooling] = useState<CoolingOption>("dc-48v-4h");
  const [includeFridgeLights, setIncludeFridgeLights] = useState(true);
  const [includeInduction, setIncludeInduction] = useState(true);
  const [includeStarlinkWork, setIncludeStarlinkWork] = useState(true);
  const [stay, setStay] = useState<StayDuration>("2-days");
  const [driving, setDriving] = useState<DrivingProfile>("moderate");
  const [subFreezingWinter, setSubFreezingWinter] = useState(true);
  const [buildContext, setBuildContext] = useState<BuildContext>("new-48v");

  const result = useMemo(
    () =>
      calculateOffGridPowerPlan({
        cooling,
        includeFridgeLights,
        includeInduction,
        includeStarlinkWork,
        stay,
        driving,
        subFreezingWinter,
        buildContext,
      }),
    [
      cooling,
      includeFridgeLights,
      includeInduction,
      includeStarlinkWork,
      stay,
      driving,
      subFreezingWinter,
      buildContext,
    ]
  );

  const visibleKits = compact
    ? result.matchedKits.slice(0, 2)
    : result.matchedKits;

  return (
    <section
      id="power-sizer"
      aria-labelledby="power-sizer-heading"
      className={
        compact
          ? "my-10 rounded-xl border border-sand-300 bg-[#f6f1e7] text-charcoal-900 p-5 sm:p-7 shadow-sm"
          : "rounded-2xl border border-sand-300 bg-[#f6f1e7] text-charcoal-900 p-5 sm:p-8 shadow-sm"
      }
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-sand-300/90">
        <div>
          <p className="font-display text-[11px] font-bold tracking-[0.24em] uppercase text-earth-700 mb-1.5">
            Interactive Electrical Engineering Tool
          </p>
          <h2
            id="power-sizer-heading"
            className="font-display font-black text-2xl sm:text-3xl text-charcoal-950 leading-tight"
          >
            Off-Grid Van Power &amp; Rooftop A/C Sizer
          </h2>
          <p className="text-sm text-charcoal-700 mt-1.5 max-w-2xl leading-relaxed">
            Dial in your real A/C hours, induction cooking, Starlink workday,
            winter temps, and driving cadence to size your exact usable lithium
            bank (kWh)—including a 15% BMS and inverter buffer.
          </p>
        </div>
        {compact && (
          <Link
            href="/systems/off-grid-power-kits"
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-charcoal-900 hover:bg-charcoal-800 text-sand-100 font-display text-[11px] font-bold tracking-wider uppercase transition-colors"
          >
            Full 6-Kit Power Ledger &rarr;
          </Link>
        )}
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        {/* Left Inputs */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Cooling Load */}
          <fieldset>
            <legend className="font-display text-xs font-bold tracking-wider uppercase text-charcoal-800 mb-2.5">
              1. Cooling Load (Air Conditioning)
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {COOLING_OPTIONS.map((opt) => {
                const active = cooling === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCooling(opt.id)}
                    aria-pressed={active}
                    className={`text-left rounded-lg border px-3.5 py-2.5 transition-colors ${
                      active
                        ? "bg-charcoal-900 border-charcoal-900 text-sand-100 shadow-xs"
                        : "bg-white border-sand-300 text-charcoal-800 hover:border-earth-500"
                    }`}
                  >
                    <span className="block font-display text-xs font-bold leading-snug">
                      {opt.label}
                    </span>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        active ? "text-earth-300" : "text-charcoal-600"
                      }`}
                    >
                      {opt.detail}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Galley & Work Loads */}
          <fieldset>
            <legend className="font-display text-xs font-bold tracking-wider uppercase text-charcoal-800 mb-2.5">
              2. Galley &amp; Remote-Work Loads (Select All That Apply)
            </legend>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setIncludeFridgeLights((v) => !v)}
                aria-pressed={includeFridgeLights}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                  includeFridgeLights
                    ? "bg-earth-700 border-earth-700 text-sand-100"
                    : "bg-white border-sand-300 text-charcoal-700 hover:border-earth-500"
                }`}
              >
                {includeFridgeLights ? "✓ " : "+ "}12V Fridge + Lights/Pump
                (0.65 kWh/day)
              </button>
              <button
                type="button"
                onClick={() => setIncludeInduction((v) => !v)}
                aria-pressed={includeInduction}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                  includeInduction
                    ? "bg-earth-700 border-earth-700 text-sand-100"
                    : "bg-white border-sand-300 text-charcoal-700 hover:border-earth-500"
                }`}
              >
                {includeInduction ? "✓ " : "+ "}Induction Cooktop + Espresso/Air
                Fryer (+1.15 kWh/day)
              </button>
              <button
                type="button"
                onClick={() => setIncludeStarlinkWork((v) => !v)}
                aria-pressed={includeStarlinkWork}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                  includeStarlinkWork
                    ? "bg-earth-700 border-earth-700 text-sand-100"
                    : "bg-white border-sand-300 text-charcoal-700 hover:border-earth-500"
                }`}
              >
                {includeStarlinkWork ? "✓ " : "+ "}Starlink + Dual Laptops 8 hrs
                (+0.65 kWh/day)
              </button>
            </div>
          </fieldset>

          {/* 3 & 4. Stay + Daily Driving */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <fieldset>
              <legend className="font-display text-xs font-bold tracking-wider uppercase text-charcoal-800 mb-2">
                3. Off-Grid Stay Between Hookups
              </legend>
              <div className="flex flex-col gap-1.5">
                {STAY_OPTIONS.map((opt) => {
                  const active = stay === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStay(opt.id)}
                      aria-pressed={active}
                      className={`text-left rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? "bg-charcoal-900 border-charcoal-900 text-sand-100"
                          : "bg-white border-sand-300 text-charcoal-800 hover:border-earth-500"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-xs font-bold tracking-wider uppercase text-charcoal-800 mb-2">
                4. Typical Daily Driving
              </legend>
              <div className="flex flex-col gap-1.5">
                {DRIVING_OPTIONS.map((opt) => {
                  const active = driving === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDriving(opt.id)}
                      aria-pressed={active}
                      className={`text-left rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? "bg-charcoal-900 border-charcoal-900 text-sand-100"
                          : "bg-white border-sand-300 text-charcoal-800 hover:border-earth-500"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* 5 & 6. Winter + Existing Van vs New Build */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <fieldset>
              <legend className="font-display text-xs font-bold tracking-wider uppercase text-charcoal-800 mb-2">
                5. Winter Below 32°F (0°C)?
              </legend>
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setSubFreezingWinter(true)}
                  aria-pressed={subFreezingWinter}
                  className={`text-left rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    subFreezingWinter
                      ? "bg-charcoal-900 border-charcoal-900 text-sand-100"
                      : "bg-white border-sand-300 text-charcoal-800 hover:border-earth-500"
                  }`}
                >
                  Yes — Sub-Freezing Ski / 4-Season (Heated LiFePO4)
                </button>
                <button
                  type="button"
                  onClick={() => setSubFreezingWinter(false)}
                  aria-pressed={!subFreezingWinter}
                  className={`text-left rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    !subFreezingWinter
                      ? "bg-charcoal-900 border-charcoal-900 text-sand-100"
                      : "bg-white border-sand-300 text-charcoal-800 hover:border-earth-500"
                  }`}
                >
                  Above Freezing Only
                </button>
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-display text-xs font-bold tracking-wider uppercase text-charcoal-800 mb-2">
                6. Build / Van Context
              </legend>
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setBuildContext("new-48v")}
                  aria-pressed={buildContext === "new-48v"}
                  className={`text-left rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    buildContext === "new-48v"
                      ? "bg-charcoal-900 border-charcoal-900 text-sand-100"
                      : "bg-white border-sand-300 text-charcoal-800 hover:border-earth-500"
                  }`}
                >
                  New Custom Build / Full Gut (48V Ready)
                </button>
                <button
                  type="button"
                  onClick={() => setBuildContext("upgrade-12v")}
                  aria-pressed={buildContext === "upgrade-12v"}
                  className={`text-left rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    buildContext === "upgrade-12v"
                      ? "bg-charcoal-900 border-charcoal-900 text-sand-100"
                      : "bg-white border-sand-300 text-charcoal-800 hover:border-earth-500"
                  }`}
                >
                  Upgrading Existing 12V AGM Class B Van
                </button>
              </div>
            </fieldset>
          </div>
        </div>

        {/* Right Live Readout Panel */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-xl bg-charcoal-950 text-sand-100 p-5 border border-charcoal-700">
            <p className="font-display text-[10px] font-bold tracking-[0.25em] uppercase text-earth-400 mb-3">
              Live Engineering Sizing Readout
            </p>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-lg bg-charcoal-900 border border-charcoal-700 p-3">
                <span className="block text-[10px] font-display font-bold tracking-wider uppercase text-sand-400">
                  Est. Daily Draw
                </span>
                <span className="block font-display font-black text-2xl text-sand-100 mt-0.5">
                  {result.dailyDrawKwh.toFixed(2)}{" "}
                  <span className="text-xs font-bold text-earth-300">
                    kWh/day
                  </span>
                </span>
              </div>

              <div className="rounded-lg bg-charcoal-900 border border-earth-600/70 p-3">
                <span className="block text-[10px] font-display font-bold tracking-wider uppercase text-earth-300">
                  Target Usable Bank
                </span>
                <span className="block font-display font-black text-2xl text-earth-300 mt-0.5">
                  {result.recommendedUsableKwh.toFixed(1)}{" "}
                  <span className="text-xs font-bold text-sand-200">kWh</span>
                </span>
                <span className="block text-[10px] text-sand-400 mt-0.5">
                  Incl. 15% BMS + inverter buffer
                </span>
              </div>
            </div>

            {/* Recommended Voltage */}
            <div className="rounded-lg bg-charcoal-900/90 border border-charcoal-700 p-3.5 mb-3">
              <p className="text-[10px] font-display font-bold tracking-wider uppercase text-earth-400 mb-1">
                Recommended Bus Architecture
              </p>
              <p className="font-display font-bold text-sm text-sand-100">
                {result.recommendedVoltage}
              </p>
              <p className="text-xs text-sand-300 mt-1 leading-relaxed">
                {result.voltageReason}
              </p>
            </div>

            {/* Roof Solar & Alternator Reality Check */}
            <div className="rounded-lg bg-earth-900/25 border border-earth-700/50 p-3.5">
              <p className="text-[10px] font-display font-bold tracking-wider uppercase text-earth-300 mb-1">
                Roof Solar &amp; Alternator Reality Check
              </p>
              <p className="text-xs text-sand-200 leading-relaxed">
                Typical <strong>300W roof solar</strong> harvests only{" "}
                <strong>~1.0–1.3 kWh/day</strong> in clear summer sun and{" "}
                <strong>~0.3–0.5 kWh/day</strong> in December snow or clouds.
                Refilling{" "}
                <strong>{result.recommendedUsableKwh.toFixed(1)} kWh</strong>{" "}
                away from hookups depends on{" "}
                <strong>600W–1,200W DC-DC</strong> charging or a{" "}
                <strong>4,800W secondary 48V alternator</strong>.
                {subFreezingWinter
                  ? " Because you camp below 32°F, self-heating LiFePO4 packs are mandatory to prevent BMS cold-charge lockouts."
                  : ""}
              </p>
            </div>
          </div>

          {/* Comparable Factory Class B Vans */}
          <div className="rounded-xl bg-white border border-sand-300 p-4">
            <p className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-earth-700 mb-2">
              Prefer Factory-Installed? Comparable Class B Vans
            </p>
            <div className="space-y-2">
              {result.comparableFactoryVans.map((van) => (
                <Link
                  key={van.slug}
                  href={`/models/${van.slug}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-sand-200 hover:border-earth-500 px-3 py-2 transition-colors group"
                >
                  <div className="min-w-0">
                    <span className="block font-display font-bold text-xs text-charcoal-900 group-hover:text-earth-700 truncate">
                      {van.label}
                    </span>
                    <span className="block text-[11px] text-charcoal-600 truncate">
                      {van.kwhNote}
                    </span>
                  </div>
                  <span className="text-xs font-display font-bold text-earth-700 shrink-0">
                    Specs &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Matched Verified Power Kits */}
      <div className="mt-7 pt-6 border-t border-sand-300">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <p className="font-display text-[11px] font-bold tracking-[0.22em] uppercase text-earth-700">
              Top {visibleKits.length} Verified Matches From Our 6-Kit Ledger
            </p>
            <h3 className="font-display font-black text-lg sm:text-xl text-charcoal-950">
              Matched Aftermarket &amp; Upfit Power Kits
            </h3>
          </div>
          {compact && (
            <Link
              href="/systems/off-grid-power-kits"
              className="text-xs font-display font-bold uppercase tracking-wider text-earth-700 hover:text-earth-900 underline underline-offset-4"
            >
              Compare All 6 Kits Side by Side &rarr;
            </Link>
          )}
        </div>

        <div
          className={`grid grid-cols-1 ${
            visibleKits.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } gap-4`}
        >
          {visibleKits.map((kit, idx) => {
            const linkProps = getPartnerLinkProps(kit.partnerKey);
            return (
              <div
                key={kit.slug}
                className="rounded-xl bg-white border border-sand-300 p-4 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-block rounded bg-charcoal-900 text-earth-300 font-display text-[10px] font-bold tracking-wider uppercase px-2 py-0.5">
                      Match #{idx + 1} · {kit.voltageLabel}
                    </span>
                    <span className="font-display text-xs font-black text-charcoal-900">
                      {kit.priceDisplay}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-sm text-charcoal-950 leading-snug mb-2">
                    {kit.shortName}
                  </h4>

                  <dl className="grid grid-cols-2 gap-2 text-[11px] bg-[#f6f1e7] rounded-lg p-2.5 mb-3">
                    <div>
                      <dt className="text-charcoal-600 font-medium">
                        Usable Storage
                      </dt>
                      <dd className="font-display font-bold text-charcoal-950">
                        {kit.usableKwh} kWh
                      </dd>
                    </div>
                    <div>
                      <dt className="text-charcoal-600 font-medium">
                        Cont. Inverter
                      </dt>
                      <dd className="font-display font-bold text-charcoal-950">
                        {kit.inverterContinuousW.toLocaleString("en-US")}W
                      </dd>
                    </div>
                    <div>
                      <dt className="text-charcoal-600 font-medium">
                        Alt. Input Max
                      </dt>
                      <dd className="font-display font-bold text-charcoal-950">
                        {kit.maxAlternatorInputW.toLocaleString("en-US")}W
                      </dd>
                    </div>
                    <div>
                      <dt className="text-charcoal-600 font-medium">
                        Cold Heating
                      </dt>
                      <dd className="font-display font-bold text-forest-800">
                        {kit.coldWeatherSelfHeating ? "Self-Heating" : "No"}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-xs text-charcoal-700 leading-relaxed mb-3">
                    <strong className="text-charcoal-950">
                      Honest tradeoff:{" "}
                    </strong>
                    {kit.honestTradeoff}
                  </p>
                </div>

                <a
                  href={linkProps.href}
                  target={linkProps.target}
                  rel={linkProps.rel}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 w-full rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display text-[11px] font-bold tracking-wider uppercase px-4 py-2.5 transition-colors"
                >
                  View Official Specs &amp; Pricing &#8599;
                </a>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-charcoal-600 mt-4 leading-relaxed">
          {PARTNER_DISCLOSURE_TEXT}
        </p>
      </div>
    </section>
  );
}
