"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  calculateSuspensionPlan,
  type GarageLimitKey,
  type RideComplaintKey,
  type SuspensionChassisKey,
  type WeightBandKey,
} from "@/lib/suspension-kits";
import {
  getPartnerLinkProps,
  PARTNER_DISCLOSURE_TEXT,
} from "@/lib/partner-links";

const CHASSIS_OPTIONS: {
  id: SuspensionChassisKey;
  label: string;
  sub: string;
}[] = [
  {
    id: "sprinter-3500-drw",
    label: "Sprinter 3500 Dually (DRW)",
    sub: '2WD or AWD · 170" EXT / Touring',
  },
  {
    id: "sprinter-2500-awd",
    label: "Sprinter 2500 AWD / 4x4",
    sub: "SRW · Revel, MODE, Remote Vans",
  },
  {
    id: "sprinter-2500-2wd",
    label: "Sprinter 2500 2WD",
    sub: "SRW · Highway / Custom Build",
  },
  {
    id: "transit-awd",
    label: "Ford Transit 350 / 350HD AWD",
    sub: "Beyond, Lineage VT, Ontour, Expanse",
  },
  {
    id: "promaster-fwd",
    label: "Ram ProMaster 2500 / 3500 FWD",
    sub: "Travato, Solis, Tellaro, Sequence, Nova",
  },
];

const COMPLAINT_OPTIONS: {
  id: RideComplaintKey;
  label: string;
  sub: string;
}[] = [
  {
    id: "crosswind-sway",
    label: "Highway Crosswind Sway & Semi Push",
    sub: "Lane corrections in gusts & passing trucks",
  },
  {
    id: "driveway-rock",
    label: "Driveway 'Boat Roll' & Rocking",
    sub: "Side-to-side head-toss over angled aprons",
  },
  {
    id: "rear-sag",
    label: "Rear Axle Sag / Bottoming Out",
    sub: "Tail sits low & slams bump stops on dips",
  },
  {
    id: "washboard-trail",
    label: "Washboard Gravel & Trail Clearance",
    sub: "Chatter on forest roads & low clearance",
  },
];

const WEIGHT_OPTIONS: { id: WeightBandKey; label: string }[] = [
  { id: "light-mid", label: "Light / Mid (8,200–9,200 lbs)" },
  { id: "full-class-b", label: "Full Class B (9,300–10,400 lbs)" },
  {
    id: "heavy-dually",
    label: "Heavy Extended / Dually + Hitch Rack (10,400–11,030+ lbs)",
  },
];

const GARAGE_OPTIONS: { id: GarageLimitKey; label: string }[] = [
  { id: "rv-shop-12ft", label: "12-ft RV Shop / Outdoor Parking" },
  { id: "tight-10ft", label: "Tight 10-ft Door (Flag Lift Height)" },
];

export default function SuspensionMatcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [chassis, setChassis] =
    useState<SuspensionChassisKey>("sprinter-3500-drw");
  const [complaint, setComplaint] =
    useState<RideComplaintKey>("crosswind-sway");
  const [weightBand, setWeightBand] = useState<WeightBandKey>("heavy-dually");
  const [garageLimit, setGarageLimit] =
    useState<GarageLimitKey>("rv-shop-12ft");
  const [includeWheels, setIncludeWheels] = useState(true);

  const plan = useMemo(
    () =>
      calculateSuspensionPlan({
        chassis,
        complaint,
        weightBand,
        garageLimit,
        includeWheels,
      }),
    [chassis, complaint, weightBand, garageLimit, includeWheels]
  );

  const visibleKits = compact
    ? plan.matchedKits.slice(0, 2)
    : plan.matchedKits;

  return (
    <section
      id="suspension-matcher"
      aria-labelledby="suspension-matcher-heading"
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
                Expedition Chassis Cockpit · Sway, Sag &amp; Damping Diagnostic
              </p>
            </div>
            <h2
              id="suspension-matcher-heading"
              className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-chalk leading-none"
            >
              Van Sway, Sag &amp; Suspension Upgrade Matcher
            </h2>
            <p className="text-sm text-chalk/75 mt-2 max-w-2xl leading-relaxed">
              Pick your chassis, main ride complaint, loaded weight, and garage
              door height. We match verified Sprinter, Transit, and ProMaster
              upgrade stacks—and warn you before a lift kit kills your garage
              clearance.
            </p>
          </div>
          {compact && (
            <Link
              href="/systems/van-suspension"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-signal hover:bg-signal-hover text-white font-display text-xs font-bold tracking-wider uppercase transition-colors shrink-0"
            >
              Full 6-Kit Suspension Ledger &rarr;
            </Link>
          )}
        </div>

        {/* Interactive Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 pt-7">
          <div className="lg:col-span-7 space-y-5">
            {/* 1. Chassis & Rear Axle */}
            <div className="bg-basalt-deep border border-white/12 rounded-xl p-4 sm:p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne mb-3">
                01 / Chassis &amp; Rear Axle Configuration
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CHASSIS_OPTIONS.map((opt) => {
                  const active = chassis === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setChassis(opt.id)}
                      className={`text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                        active
                          ? "bg-signal/18 text-chalk border-signal shadow-md"
                          : "bg-basalt text-chalk/80 border-white/14 hover:border-signal/70"
                      }`}
                    >
                      <span className="block font-display text-sm font-bold uppercase tracking-wide">
                        {opt.label}
                      </span>
                      <span
                        className={`block font-mono text-[11px] mt-0.5 ${
                          active ? "text-champagne" : "text-chalk/55"
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Primary Ride Complaint */}
            <div className="bg-basalt-deep border border-white/12 rounded-xl p-4 sm:p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne mb-3">
                02 / Primary Ride Complaint
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {COMPLAINT_OPTIONS.map((opt) => {
                  const active = complaint === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setComplaint(opt.id)}
                      className={`text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                        active
                          ? "bg-signal text-white border-signal shadow-md"
                          : "bg-basalt text-chalk/80 border-white/14 hover:border-signal/70"
                      }`}
                    >
                      <span className="block font-display text-sm font-bold uppercase tracking-wide">
                        {opt.label}
                      </span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          active ? "text-white/85" : "text-chalk/55"
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Loaded Weight + Garage Constraint */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-basalt-deep border border-white/12 rounded-xl p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne mb-2.5">
                  03 / Loaded Rig Weight
                </p>
                <div className="space-y-1.5">
                  {WEIGHT_OPTIONS.map((opt) => {
                    const active = weightBand === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setWeightBand(opt.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-signal text-white border-signal"
                            : "bg-basalt text-chalk/80 border-white/14 hover:border-signal/70"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="bg-basalt-deep border border-white/12 rounded-xl p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne mb-2.5">
                    04 / Garage Door Constraint
                  </p>
                  <div className="space-y-1.5">
                    {GARAGE_OPTIONS.map((opt) => {
                      const active = garageLimit === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setGarageLimit(opt.id)}
                          className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-signal text-white border-signal"
                              : "bg-basalt text-chalk/80 border-white/14 hover:border-signal/70"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-basalt-deep border border-white/12 cursor-pointer hover:border-signal/70 transition-colors">
                  <input
                    type="checkbox"
                    checked={includeWheels}
                    onChange={(e) => setIncludeWheels(e.target.checked)}
                    className="mt-0.5 accent-signal"
                  />
                  <span className="text-xs text-chalk/80 leading-snug">
                    <strong className="block font-display text-sm uppercase tracking-wide text-chalk">
                      Include Load-Rated Wheel Upgrade (Method 901 / 703)
                    </strong>
                    Adds heavy-duty alloy wheel stability &amp; load-rating
                    check
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-basalt-deep text-chalk p-5 sm:p-7 flex flex-col justify-between border border-white/15">
            <div className="absolute top-0 inset-x-0 h-[3px] bg-alpine-bright" />
            <div className="space-y-4">
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.24em] uppercase text-alpine-bright">
                  Root-Cause Chassis Diagnosis
                </p>
                <h3 className="font-display font-black text-2xl uppercase tracking-tight text-chalk mt-1.5 leading-snug">
                  {plan.diagnosisHeadline}
                </h3>
                <p className="text-xs text-chalk/75 leading-relaxed mt-2">
                  {plan.diagnosisBody}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/12">
                <div className="rounded-xl bg-basalt border border-white/12 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-chalk/60">
                    Estimated Parts
                  </p>
                  <p className="font-display font-black text-xl text-champagne mt-1">
                    {plan.partsEstimateRange}
                  </p>
                </div>
                <div className="rounded-xl bg-basalt border border-signal/70 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-champagne">
                    Turnkey Installed
                  </p>
                  <p className="font-display font-black text-xl text-chalk mt-1">
                    {plan.installedEstimateRange}
                  </p>
                </div>
              </div>

              {plan.garageWarning && (
                <div className="rounded-xl bg-signal/15 border border-signal/70 p-3.5 text-xs text-chalk leading-relaxed">
                  <strong className="font-mono text-champagne uppercase tracking-wider block text-[10px] mb-1">
                    10-Ft Garage Clearance Alert
                  </strong>
                  {plan.garageWarning}
                </div>
              )}

              <div className="rounded-xl bg-basalt border border-white/12 p-3.5 text-xs text-chalk/80 leading-relaxed">
                <strong className="text-champagne font-mono uppercase tracking-wider text-[11px]">
                  CAT-Scale First:
                </strong>{" "}
                {plan.catScaleReminder}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/12 text-xs text-chalk/75 leading-relaxed">
              Need Pacific Northwest installation &amp; alignment? Explore
              verified shops in our{" "}
              <Link
                href="/builders"
                className="text-champagne underline decoration-signal decoration-2 underline-offset-3 hover:text-signal font-semibold"
              >
                PNW Builders &amp; Outfitters Directory
              </Link>{" "}
              (including{" "}
              <Link
                href="/builders/yozzy-overland"
                className="text-champagne underline hover:text-signal"
              >
                Yozzy Overland
              </Link>{" "}
              in Post Falls, ID,{" "}
              <Link
                href="/builders/outside-van"
                className="text-champagne underline hover:text-signal"
              >
                Outside Van
              </Link>
              ,{" "}
              <Link
                href="/builders/benchmark-vehicles"
                className="text-champagne underline hover:text-signal"
              >
                Benchmark Vehicles
              </Link>
              , and{" "}
              <Link
                href="/builders/wandervans"
                className="text-champagne underline hover:text-signal"
              >
                Wandervans
              </Link>
              ).
            </div>
          </div>
        </div>

        {/* Matched Hardware Cards */}
        <div className="mt-8 pt-7 border-t border-white/12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne mb-4">
            Recommended Verified Hardware Path ({visibleKits.length}{" "}
            {visibleKits.length === 1 ? "Match" : "Matches"})
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleKits.map((kit, idx) => {
              const linkProps = getPartnerLinkProps(kit.partnerKey);
              return (
                <div
                  key={kit.slug}
                  className="relative overflow-hidden rounded-xl bg-stone-card text-ink border border-ink/12 p-5 flex flex-col justify-between shadow-md"
                >
                  <div className="absolute top-0 left-0 h-[3px] w-14 bg-signal" />
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-2.5 pt-1">
                      <span className="inline-block rounded bg-basalt text-champagne font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5">
                        {idx === 0 ? "Top Match" : "Compatible Upgrade"}
                      </span>
                      {kit.founderTested && (
                        <span className="inline-block rounded bg-alpine/15 text-alpine border border-alpine/35 font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5">
                          Founder-Tested
                        </span>
                      )}
                    </div>
                    <h4 className="font-display font-black text-lg uppercase tracking-tight text-ink leading-snug">
                      {kit.shortName}
                    </h4>
                    <p className="font-mono text-xs font-semibold text-signal-ink mt-1">
                      {kit.partsDisplay} · {kit.installedDisplay}
                    </p>
                    <p className="text-xs text-ink-muted leading-relaxed mt-2.5">
                      {kit.summary}
                    </p>
                    <p className="text-[11px] text-ink-muted mt-3 pt-2.5 border-t border-ink/10 leading-relaxed">
                      <strong className="text-ink">Lift:</strong>{" "}
                      {kit.liftLabel}
                    </p>
                    <p className="text-[11px] text-ink-muted mt-1 leading-relaxed">
                      <strong className="text-ink">Tradeoff:</strong>{" "}
                      {kit.honestTradeoff}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-ink/10 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-ink-muted">
                      {kit.brand}
                    </span>
                    <a
                      href={linkProps.href}
                      target={linkProps.target}
                      rel={linkProps.rel}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-basalt hover:bg-signal text-chalk font-display text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      Official Specs &rarr;
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] text-chalk/60 leading-relaxed mt-5">
            {PARTNER_DISCLOSURE_TEXT}
          </p>
        </div>
      </div>
    </section>
  );
}
