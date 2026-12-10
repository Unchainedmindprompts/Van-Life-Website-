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
          ? "my-10 relative overflow-hidden rounded-2xl border border-white/15 bg-basalt text-chalk shadow-xl"
          : "relative overflow-hidden rounded-2xl border border-white/15 bg-basalt text-chalk shadow-2xl"
      }
    >
      <div className="h-[3px] w-full bg-signal" />

      <div className={compact ? "p-5 sm:p-7" : "p-5 sm:p-8 lg:p-10"}>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/12">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="inline-block h-2 w-2 rounded-full bg-signal" />
              <p className="font-mono text-[11px] font-semibold tracking-[0.22em] uppercase text-champagne">
                Expedition Electrical Cockpit · 48V &amp; 12V Lithium Sizer
              </p>
            </div>
            <h2
              id="power-sizer-heading"
              className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-chalk leading-none"
            >
              Off-Grid Van Power &amp; Rooftop A/C Sizer
            </h2>
            <p className="text-sm text-chalk/75 mt-2 max-w-2xl leading-relaxed">
              Dial in your real A/C hours, induction cooking, Starlink workday,
              winter temps, and driving cadence to size your exact usable
              lithium bank (kWh)—including a 15% BMS and inverter buffer.
            </p>
          </div>
          {compact && (
            <Link
              href="/systems/off-grid-power-kits"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-signal hover:bg-signal-hover text-white font-display text-xs font-bold tracking-wider uppercase transition-colors"
            >
              Full 6-Kit Power Ledger &rarr;
            </Link>
          )}
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 mt-7">
          {/* Left Inputs */}
          <div className="lg:col-span-7 space-y-5">
            {/* 1. Cooling Load */}
            <fieldset className="bg-basalt-deep border border-white/12 rounded-xl p-4 sm:p-5">
              <legend className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne px-1">
                01 / Cooling Load (Air Conditioning)
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2">
                {COOLING_OPTIONS.map((opt) => {
                  const active = cooling === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCooling(opt.id)}
                      aria-pressed={active}
                      className={`text-left rounded-lg border px-3.5 py-3 transition-colors cursor-pointer ${
                        active
                          ? "bg-signal/18 border-signal text-chalk shadow-md"
                          : "bg-basalt border-white/14 text-chalk/80 hover:border-signal/70"
                      }`}
                    >
                      <span className="block font-display text-sm font-bold uppercase tracking-wide leading-snug">
                        {opt.label}
                      </span>
                      <span
                        className={`block font-mono text-[11px] mt-0.5 ${
                          active ? "text-champagne" : "text-chalk/60"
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
            <fieldset className="bg-basalt-deep border border-white/12 rounded-xl p-4 sm:p-5">
              <legend className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne px-1">
                02 / Galley &amp; Remote-Work Loads
              </legend>
              <div className="flex flex-wrap gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setIncludeFridgeLights((v) => !v)}
                  aria-pressed={includeFridgeLights}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    includeFridgeLights
                      ? "bg-alpine/35 border-alpine-bright/70 text-chalk"
                      : "bg-basalt border-white/14 text-chalk/70 hover:border-signal/60"
                  }`}
                >
                  <span className="font-mono text-alpine-bright mr-1">
                    {includeFridgeLights ? "✓" : "+"}
                  </span>
                  12V Fridge + Lights/Pump (0.65 kWh/day)
                </button>
                <button
                  type="button"
                  onClick={() => setIncludeInduction((v) => !v)}
                  aria-pressed={includeInduction}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    includeInduction
                      ? "bg-alpine/35 border-alpine-bright/70 text-chalk"
                      : "bg-basalt border-white/14 text-chalk/70 hover:border-signal/60"
                  }`}
                >
                  <span className="font-mono text-alpine-bright mr-1">
                    {includeInduction ? "✓" : "+"}
                  </span>
                  Induction + Espresso (+1.15 kWh/day)
                </button>
                <button
                  type="button"
                  onClick={() => setIncludeStarlinkWork((v) => !v)}
                  aria-pressed={includeStarlinkWork}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    includeStarlinkWork
                      ? "bg-alpine/35 border-alpine-bright/70 text-chalk"
                      : "bg-basalt border-white/14 text-chalk/70 hover:border-signal/60"
                  }`}
                >
                  <span className="font-mono text-alpine-bright mr-1">
                    {includeStarlinkWork ? "✓" : "+"}
                  </span>
                  Starlink + Laptops 8 hrs (+0.65 kWh/day)
                </button>
              </div>
            </fieldset>

            {/* 3 & 4. Stay + Daily Driving */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <fieldset className="bg-basalt-deep border border-white/12 rounded-xl p-4">
                <legend className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne px-1">
                  03 / Off-Grid Stay
                </legend>
                <div className="flex flex-col gap-1.5 mt-2">
                  {STAY_OPTIONS.map((opt) => {
                    const active = stay === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setStay(opt.id)}
                        aria-pressed={active}
                        className={`text-left rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "bg-signal text-white border-signal"
                            : "bg-basalt border-white/14 text-chalk/80 hover:border-signal/70"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="bg-basalt-deep border border-white/12 rounded-xl p-4">
                <legend className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne px-1">
                  04 / Daily Driving
                </legend>
                <div className="flex flex-col gap-1.5 mt-2">
                  {DRIVING_OPTIONS.map((opt) => {
                    const active = driving === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDriving(opt.id)}
                        aria-pressed={active}
                        className={`text-left rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "bg-signal text-white border-signal"
                            : "bg-basalt border-white/14 text-chalk/80 hover:border-signal/70"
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
              <fieldset className="bg-basalt-deep border border-white/12 rounded-xl p-4">
                <legend className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne px-1">
                  05 / Winter Below 32°F?
                </legend>
                <div className="flex flex-col gap-1.5 mt-2">
                  <button
                    type="button"
                    onClick={() => setSubFreezingWinter(true)}
                    aria-pressed={subFreezingWinter}
                    className={`text-left rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      subFreezingWinter
                        ? "bg-signal text-white border-signal"
                        : "bg-basalt border-white/14 text-chalk/80 hover:border-signal/70"
                    }`}
                  >
                    Yes — Sub-Freezing 4-Season (Heated LiFePO4)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubFreezingWinter(false)}
                    aria-pressed={!subFreezingWinter}
                    className={`text-left rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      !subFreezingWinter
                        ? "bg-signal text-white border-signal"
                        : "bg-basalt border-white/14 text-chalk/80 hover:border-signal/70"
                    }`}
                  >
                    Above Freezing Only
                  </button>
                </div>
              </fieldset>

              <fieldset className="bg-basalt-deep border border-white/12 rounded-xl p-4">
                <legend className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-champagne px-1">
                  06 / Build Context
                </legend>
                <div className="flex flex-col gap-1.5 mt-2">
                  <button
                    type="button"
                    onClick={() => setBuildContext("new-48v")}
                    aria-pressed={buildContext === "new-48v"}
                    className={`text-left rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      buildContext === "new-48v"
                        ? "bg-signal text-white border-signal"
                        : "bg-basalt border-white/14 text-chalk/80 hover:border-signal/70"
                    }`}
                  >
                    New Custom Build / Full Gut (48V Ready)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBuildContext("upgrade-12v")}
                    aria-pressed={buildContext === "upgrade-12v"}
                    className={`text-left rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      buildContext === "upgrade-12v"
                        ? "bg-signal text-white border-signal"
                        : "bg-basalt border-white/14 text-chalk/80 hover:border-signal/70"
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
            <div className="relative overflow-hidden rounded-2xl bg-basalt-deep text-chalk p-5 sm:p-6 border border-white/15">
              <div className="absolute top-0 inset-x-0 h-[3px] bg-alpine-bright" />
              <p className="font-mono text-[10px] font-semibold tracking-[0.24em] uppercase text-alpine-bright mb-3.5">
                Live Engineering Telemetry Readout
              </p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl bg-basalt border border-white/12 p-3.5">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/60">
                    Est. Daily Draw
                  </span>
                  <span className="block font-display font-black text-3xl text-chalk leading-none mt-1">
                    {result.dailyDrawKwh.toFixed(2)}{" "}
                    <span className="text-xs font-mono font-semibold text-champagne">
                      kWh/day
                    </span>
                  </span>
                </div>

                <div className="rounded-xl bg-basalt border border-signal/70 p-3.5">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-champagne">
                    Target Usable Bank
                  </span>
                  <span className="block font-display font-black text-3xl text-signal leading-none mt-1">
                    {result.recommendedUsableKwh.toFixed(1)}{" "}
                    <span className="text-xs font-mono font-semibold text-chalk">
                      kWh
                    </span>
                  </span>
                  <span className="block font-mono text-[10px] text-chalk/55 mt-1">
                    +15% BMS &amp; inverter reserve
                  </span>
                </div>
              </div>

              {/* Recommended Voltage */}
              <div className="rounded-xl bg-basalt border border-white/12 p-4 mb-3">
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1">
                  Recommended Bus Architecture
                </p>
                <p className="font-display font-bold text-lg uppercase tracking-wide text-chalk">
                  {result.recommendedVoltage}
                </p>
                <p className="text-xs text-chalk/75 mt-1 leading-relaxed">
                  {result.voltageReason}
                </p>
              </div>

              {/* Roof Solar & Alternator Reality Check */}
              <div className="rounded-xl bg-signal/12 border border-signal/40 p-4">
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1">
                  Roof Solar &amp; Alternator Reality Check
                </p>
                <p className="text-xs text-chalk/85 leading-relaxed">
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
            <div className="rounded-2xl bg-stone-card text-ink border border-ink/12 p-4 sm:p-5">
              <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-signal-ink mb-2.5">
                Prefer Factory-Installed? Comparable Verified Vans
              </p>
              <div className="space-y-2">
                {result.comparableFactoryVans.map((van) => (
                  <Link
                    key={van.slug}
                    href={`/models/${van.slug}`}
                    className="flex items-center justify-between gap-2 rounded-lg bg-chalk border border-ink/12 hover:border-signal px-3.5 py-2.5 transition-colors group"
                  >
                    <div className="min-w-0">
                      <span className="block font-display font-bold text-sm uppercase tracking-wide text-ink group-hover:text-signal-ink truncate">
                        {van.label}
                      </span>
                      <span className="block font-mono text-[11px] text-ink-muted truncate">
                        {van.kwhNote}
                      </span>
                    </div>
                    <span className="text-xs font-display font-bold uppercase tracking-wider text-signal-ink shrink-0">
                      Dossier &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Matched Verified Power Kits */}
        <div className="mt-8 pt-7 border-t border-white/12">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne">
                Top {visibleKits.length} Verified Matches From Our 6-Kit Ledger
              </p>
              <h3 className="font-display font-black text-2xl uppercase tracking-tight text-chalk mt-0.5">
                Matched Aftermarket &amp; Upfit Power Kits
              </h3>
            </div>
            {compact && (
              <Link
                href="/systems/off-grid-power-kits"
                className="text-xs font-mono font-semibold uppercase tracking-wider text-champagne hover:text-signal underline underline-offset-4"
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
                  className="relative overflow-hidden rounded-xl bg-stone-card text-ink border border-ink/12 p-5 flex flex-col justify-between shadow-md"
                >
                  <div className="absolute top-0 left-0 h-[3px] w-14 bg-signal" />
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5 pt-1">
                      <span className="inline-block rounded bg-basalt text-champagne font-mono text-[10px] font-semibold tracking-wider uppercase px-2.5 py-0.5">
                        Match #{idx + 1} · {kit.voltageLabel}
                      </span>
                      <span className="font-mono text-xs font-bold text-ink">
                        {kit.priceDisplay}
                      </span>
                    </div>
                    <h4 className="font-display font-black text-lg uppercase tracking-tight text-ink leading-snug mb-3">
                      {kit.shortName}
                    </h4>

                    <dl className="grid grid-cols-2 gap-2 text-[11px] bg-chalk border border-ink/10 rounded-lg p-3 mb-3">
                      <div>
                        <dt className="text-ink-muted font-medium">
                          Usable Storage
                        </dt>
                        <dd className="font-mono font-bold text-ink">
                          {kit.usableKwh} kWh
                        </dd>
                      </div>
                      <div>
                        <dt className="text-ink-muted font-medium">
                          Cont. Inverter
                        </dt>
                        <dd className="font-mono font-bold text-ink">
                          {kit.inverterContinuousW.toLocaleString("en-US")}W
                        </dd>
                      </div>
                      <div>
                        <dt className="text-ink-muted font-medium">
                          Alt. Input Max
                        </dt>
                        <dd className="font-mono font-bold text-ink">
                          {kit.maxAlternatorInputW.toLocaleString("en-US")}W
                        </dd>
                      </div>
                      <div>
                        <dt className="text-ink-muted font-medium">
                          Cold Heating
                        </dt>
                        <dd className="font-mono font-bold text-alpine">
                          {kit.coldWeatherSelfHeating ? "Self-Heating" : "No"}
                        </dd>
                      </div>
                    </dl>

                    <p className="text-xs text-ink-muted leading-relaxed mb-4">
                      <strong className="text-ink">Honest tradeoff: </strong>
                      {kit.honestTradeoff}
                    </p>
                  </div>

                  <a
                    href={linkProps.href}
                    target={linkProps.target}
                    rel={linkProps.rel}
                    className="inline-flex items-center justify-center gap-1.5 w-full rounded-lg bg-basalt hover:bg-signal text-chalk font-display text-xs font-bold tracking-wider uppercase px-4 py-2.5 transition-colors"
                  >
                    View Official Specs &amp; Pricing &#8599;
                  </a>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] text-chalk/60 mt-5 leading-relaxed">
            {PARTNER_DISCLOSURE_TEXT}
          </p>
        </div>
      </div>
    </section>
  );
}
