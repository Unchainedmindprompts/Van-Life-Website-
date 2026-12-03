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
    sub: "2WD or AWD · 170\" EXT / Touring",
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
  const [garageLimit, setGarageLimit] = useState<GarageLimitKey>("rv-shop-12ft");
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

  const visibleKits = compact ? plan.matchedKits.slice(0, 2) : plan.matchedKits;

  return (
    <section
      id="suspension-matcher"
      aria-labelledby="suspension-matcher-heading"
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
            Interactive Chassis &amp; Ride Diagnostic Tool
          </p>
          <h2
            id="suspension-matcher-heading"
            className="font-display font-black text-2xl sm:text-3xl text-charcoal-950 leading-tight"
          >
            Van Sway, Sag &amp; Suspension Upgrade Matcher
          </h2>
          <p className="text-sm text-charcoal-700 mt-1.5 max-w-2xl leading-relaxed">
            Pick your chassis, main ride complaint, loaded weight, and garage
            door height. We match verified Sprinter, Transit, and ProMaster
            upgrade stacks—and warn you before a lift kit kills your garage
            clearance.
          </p>
        </div>
        {compact && (
          <Link
            href="/systems/van-suspension"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-charcoal-900 hover:bg-charcoal-800 text-sand-100 font-display text-xs font-bold tracking-wider uppercase transition-colors shrink-0"
          >
            Full 6-Kit Suspension Ledger &rarr;
          </Link>
        )}
      </div>

      {/* Interactive Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Chassis & Rear Axle */}
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-2">
              1. Chassis &amp; Rear Axle Configuration
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CHASSIS_OPTIONS.map((opt) => {
                const active = chassis === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setChassis(opt.id)}
                    className={`text-left rounded-lg border p-3 transition-colors ${
                      active
                        ? "bg-charcoal-900 text-sand-100 border-charcoal-900 shadow-xs"
                        : "bg-white text-charcoal-900 border-sand-300 hover:border-earth-600"
                    }`}
                  >
                    <span className="block font-display text-xs font-bold">
                      {opt.label}
                    </span>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        active ? "text-sand-300" : "text-charcoal-600"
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
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-2">
              2. Primary Ride Complaint
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COMPLAINT_OPTIONS.map((opt) => {
                const active = complaint === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setComplaint(opt.id)}
                    className={`text-left rounded-lg border p-3 transition-colors ${
                      active
                        ? "bg-earth-700 text-sand-100 border-earth-800 shadow-xs"
                        : "bg-white text-charcoal-900 border-sand-300 hover:border-earth-600"
                    }`}
                  >
                    <span className="block font-display text-xs font-bold">
                      {opt.label}
                    </span>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        active ? "text-sand-200" : "text-charcoal-600"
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
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-2">
                3. Loaded Rig Weight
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
                      className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                        active
                          ? "bg-charcoal-900 text-sand-100 border-charcoal-900"
                          : "bg-white text-charcoal-800 border-sand-300 hover:border-earth-600"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-2">
                  4. Garage / Shop Door Constraint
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
                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                          active
                            ? "bg-charcoal-900 text-sand-100 border-charcoal-900"
                            : "bg-white text-charcoal-800 border-sand-300 hover:border-earth-600"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-sand-300 cursor-pointer hover:border-earth-600 transition-colors">
                <input
                  type="checkbox"
                  checked={includeWheels}
                  onChange={(e) => setIncludeWheels(e.target.checked)}
                  className="mt-0.5 accent-earth-700"
                />
                <span className="text-xs text-charcoal-800 leading-snug">
                  <strong className="block font-display text-charcoal-950">
                    Include Load-Rated Wheel Upgrade (Method 901 / 703)
                  </strong>
                  Adds heavy-duty alloy wheel stability &amp; load-rating check
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="lg:col-span-5 rounded-xl bg-charcoal-900 text-sand-100 p-5 sm:p-6 flex flex-col justify-between border border-charcoal-700">
          <div className="space-y-4">
            <div>
              <p className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-earth-400">
                Root-Cause Chassis Diagnosis
              </p>
              <h3 className="font-display font-black text-lg sm:text-xl text-sand-100 mt-1 leading-snug">
                {plan.diagnosisHeadline}
              </h3>
              <p className="text-xs text-sand-300 leading-relaxed mt-2">
                {plan.diagnosisBody}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-charcoal-700">
              <div className="rounded-lg bg-charcoal-950/70 border border-charcoal-700 p-3">
                <p className="font-display text-[10px] font-bold uppercase tracking-wider text-sand-400">
                  Estimated Parts
                </p>
                <p className="font-display font-black text-sm sm:text-base text-earth-300 mt-1">
                  {plan.partsEstimateRange}
                </p>
              </div>
              <div className="rounded-lg bg-charcoal-950/70 border border-charcoal-700 p-3">
                <p className="font-display text-[10px] font-bold uppercase tracking-wider text-sand-400">
                  Turnkey Installed
                </p>
                <p className="font-display font-black text-sm sm:text-base text-sand-100 mt-1">
                  {plan.installedEstimateRange}
                </p>
              </div>
            </div>

            {plan.garageWarning && (
              <div className="rounded-lg bg-amber-950/60 border border-amber-600/60 p-3 text-xs text-amber-100 leading-relaxed">
                {plan.garageWarning}
              </div>
            )}

            <div className="rounded-lg bg-charcoal-800/80 border border-charcoal-700 p-3 text-xs text-sand-300 leading-relaxed">
              <strong className="text-sand-100">CAT-Scale First:</strong>{" "}
              {plan.catScaleReminder}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-charcoal-700 text-xs text-sand-300 leading-relaxed">
            Need Pacific Northwest installation &amp; alignment? Explore
            verified shops in our{" "}
            <Link
              href="/builders"
              className="text-earth-400 underline hover:text-earth-300 font-semibold"
            >
              PNW Builders &amp; Outfitters Directory
            </Link>{" "}
            (including{" "}
            <Link
              href="/builders/yozzy-overland"
              className="text-earth-400 underline hover:text-earth-300"
            >
              Yozzy Overland
            </Link>{" "}
            in Post Falls, ID,{" "}
            <Link
              href="/builders/outside-van"
              className="text-earth-400 underline hover:text-earth-300"
            >
              Outside Van
            </Link>
            ,{" "}
            <Link
              href="/builders/benchmark-vehicles"
              className="text-earth-400 underline hover:text-earth-300"
            >
              Benchmark Vehicles
            </Link>
            , and{" "}
            <Link
              href="/builders/wandervans"
              className="text-earth-400 underline hover:text-earth-300"
            >
              Wandervans
            </Link>
            ).
          </div>
        </div>
      </div>

      {/* Matched Hardware Cards */}
      <div className="mt-6 pt-6 border-t border-sand-300/90">
        <p className="font-display text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-3">
          Recommended Verified Hardware Path ({visibleKits.length}{" "}
          {visibleKits.length === 1 ? "Match" : "Matches"})
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleKits.map((kit, idx) => {
            const linkProps = getPartnerLinkProps(kit.partnerKey);
            return (
              <div
                key={kit.slug}
                className="rounded-xl bg-white border border-sand-300 p-4 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-2">
                    <span className="inline-block rounded bg-charcoal-900 text-earth-300 font-display text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                      {idx === 0 ? "Top Match" : "Compatible Upgrade"}
                    </span>
                    {kit.founderTested && (
                      <span className="inline-block rounded bg-forest-900/15 text-forest-900 border border-forest-700/35 font-display text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                        Founder-Tested
                      </span>
                    )}
                  </div>
                  <h4 className="font-display font-bold text-base text-charcoal-950 leading-snug">
                    {kit.shortName}
                  </h4>
                  <p className="text-xs font-semibold text-earth-800 mt-1">
                    {kit.partsDisplay} · {kit.installedDisplay}
                  </p>
                  <p className="text-xs text-charcoal-700 leading-relaxed mt-2">
                    {kit.summary}
                  </p>
                  <p className="text-[11px] text-charcoal-600 mt-2.5 pt-2 border-t border-sand-200 leading-relaxed">
                    <strong className="text-charcoal-900">Lift:</strong>{" "}
                    {kit.liftLabel}
                  </p>
                  <p className="text-[11px] text-charcoal-600 mt-1 leading-relaxed">
                    <strong className="text-charcoal-900">Tradeoff:</strong>{" "}
                    {kit.honestTradeoff}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-sand-200 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-charcoal-600">
                    {kit.brand}
                  </span>
                  <a
                    href={linkProps.href}
                    target={linkProps.target}
                    rel={linkProps.rel}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-earth-700 hover:bg-earth-600 text-sand-100 font-display text-[10px] font-bold uppercase tracking-wider transition-colors"
                  >
                    Official Specs &rarr;
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-charcoal-600 leading-relaxed mt-4">
          {PARTNER_DISCLOSURE_TEXT}
        </p>
      </div>
    </section>
  );
}
