"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import {
  estimateOffGridAcHours,
  type ChassisPlatform,
  type ListingMode,
  type VanListing,
} from "@/lib/listings";
import { vans } from "@/lib/vans";
import { validateInquiry } from "@/lib/inquiry-validation";
import { getWeb3FormsKey, submitWeb3Forms } from "@/lib/web3forms";

const TARGET_MODEL_OPTIONS = [
  ...vans.map((v) => ({
    id: v.id,
    label: `${v.maker} ${v.name} (${v.priceRange} · ${v.drive})`,
  })),
  {
    id: "sportsmobile-custom",
    label: "Sportsmobile Custom Sprinter / Transit / ProMaster",
  },
  {
    id: "pnw-custom-builder-slot",
    label: "Open PNW / Western Custom Van Builder Slot (2026–2027)",
  },
  {
    id: "used-winnebago-boldt",
    label: "Pre-Owned Winnebago Boldt 70KL / 70BL",
  },
  {
    id: "any-awd-sprinter",
    label: "Any Verified AWD / 4x4 Sprinter or Transit Class B",
  },
];

const BUDGET_BANDS = [
  "Under $150,000 (Pre-Owned / Entry ProMaster)",
  "$150,000 – $200,000",
  "$200,000 – $250,000",
  "$250,000+ / Flagship Custom",
] as const;

const MUST_HAVE_OPTIONS = [
  "AWD / 4x4 Required",
  "True 4-Season / Ski Ready",
  "10+ kWh Off-Grid A/C Lithium",
  "Enclosed Wet Bath",
  "Sleeps 3–4",
  "Fits 10-ft Door",
] as const;

function subscribeLocation(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getModelQuerySnapshot(): string {
  const param = new URLSearchParams(window.location.search)
    .get("model")
    ?.trim()
    .toLowerCase();
  return param && TARGET_MODEL_OPTIONS.some((opt) => opt.id === param)
    ? param
    : "";
}

function getServerModelSnapshot(): string {
  return "";
}

export default function ForSaleDirectory({
  listings,
}: {
  listings: VanListing[];
}) {
  // Directory filters
  const [modeFilter, setModeFilter] = useState<"all" | ListingMode>("all");
  const [chassisFilter, setChassisFilter] = useState<"all" | ChassisPlatform>(
    "all"
  );
  const [awdOnly, setAwdOnly] = useState(false);
  const [garageFilter, setGarageFilter] = useState<"all" | "10ft" | "12ft">(
    "all"
  );
  const [fourSeasonOnly, setFourSeasonOnly] = useState(false);
  const [tenKwhOnly, setTenKwhOnly] = useState(false);
  const [priceCeiling, setPriceCeiling] = useState<number | null>(null);

  // Priority Buyer Alert Form state
  const urlModel = useSyncExternalStore(
    subscribeLocation,
    getModelQuerySnapshot,
    getServerModelSnapshot
  );
  const [selectedModelOverride, setSelectedModelOverride] = useState<
    string | null
  >(null);
  const targetModel =
    selectedModelOverride ?? (urlModel || "remote-vans-friday");
  const [budget, setBudget] = useState<string>(BUDGET_BANDS[1]);
  const [mustHaves, setMustHaves] = useState<string[]>(["AWD / 4x4 Required"]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [alertStatus, setAlertStatus] = useState<
    "idle" | "sending" | "done" | "error"
  >("idle");
  const [alertError, setAlertError] = useState("");

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      if (item.status === "reference-preview") return false;
      if (modeFilter !== "all" && item.listingMode !== modeFilter) return false;
      if (chassisFilter !== "all" && item.chassisPlatform !== chassisFilter) {
        return false;
      }
      if (
        awdOnly &&
        item.drivetrain !== "AWD" &&
        item.drivetrain !== "4x4 Low-Range"
      ) {
        return false;
      }
      if (garageFilter === "10ft") {
        if (
          item.garageDoorFit !== "8-ft Home Door" &&
          item.garageDoorFit !== "10-ft Door (Verify Apron)"
        ) {
          return false;
        }
      }
      if (garageFilter === "12ft") {
        if (item.garageDoorFit === "Measure Exact Rig") return false;
      }
      if (
        fourSeasonOnly &&
        item.winterTier !== "True 4-Season (Heated Interior Plumbing)"
      ) {
        return false;
      }
      if (tenKwhOnly && (item.lithiumKwh === null || item.lithiumKwh < 10)) {
        return false;
      }
      if (
        priceCeiling !== null &&
        (item.priceUsd === null || item.priceUsd > priceCeiling)
      ) {
        return false;
      }
      return true;
    });
  }, [
    listings,
    modeFilter,
    chassisFilter,
    awdOnly,
    garageFilter,
    fourSeasonOnly,
    tenKwhOnly,
    priceCeiling,
  ]);

  function toggleMustHave(tag: string) {
    setMustHaves((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  async function handleAlertSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAlertError("");

    const targetLabel =
      TARGET_MODEL_OPTIONS.find((o) => o.id === targetModel)?.label ??
      targetModel;
    const mustHavesStr =
      mustHaves.length > 0 ? mustHaves.join(", ") : "Flexible";
    const summaryMsg = [
      `Marketplace Priority Buyer Alert Request`,
      `Target Van / Slot: ${targetLabel}`,
      `Budget Ceiling: ${budget}`,
      `Must-Haves: ${mustHavesStr}`,
      notes.trim() ? `Buyer Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const checked = validateInquiry({
      name,
      email,
      topic: "used-van-alert",
      message: summaryMsg,
      website: botcheck,
    });

    if (!checked.ok) {
      setAlertStatus("error");
      setAlertError(checked.error);
      return;
    }

    setAlertStatus("sending");
    const web3Key =
      (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim() || getWeb3FormsKey();

    try {
      if (web3Key) {
        const res = await submitWeb3Forms({
          accessKey: web3Key,
          subject: `Starry Van Buyer Alert: ${targetLabel}`,
          name: checked.data.name,
          email: checked.data.email,
          botcheck,
          fields: {
            inquiry_type: "Marketplace Priority Buyer Alert",
            target_van_or_slot: targetLabel,
            budget_ceiling: budget,
            must_have_specs: mustHavesStr,
            buyer_notes: notes.trim() || "None",
          },
        });

        if (res.ok) {
          setAlertStatus("done");
        } else {
          setAlertStatus("error");
          setAlertError(
            `${res.error} Please email ${BUSINESS.email} directly.`
          );
        }
        return;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: checked.data.name,
          email: checked.data.email,
          topic: "used-van-alert",
          message: summaryMsg,
          website: botcheck,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setAlertStatus("done");
      } else {
        setAlertStatus("error");
        setAlertError(
          typeof data.error === "string"
            ? data.error
            : `Online alert registration is temporarily unavailable. Please email ${BUSINESS.email} directly.`
        );
      }
    } catch {
      setAlertStatus("error");
      setAlertError(
        `Could not reach the alert service. Please email ${BUSINESS.email} directly.`
      );
    }
  }

  const inputCls =
    "w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-3.5 py-2.5 text-sand-100 text-sm placeholder:text-sand-500 focus:border-earth-500 focus:outline-none";

  return (
    <section className="py-10 px-6 bg-charcoal-900">
      <div className="max-w-7xl mx-auto">
        {/* Standardized 6-Spec Filter Bar */}
        <div className="bg-charcoal-950 border border-charcoal-700 rounded-xl p-5 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <p className="font-display text-xs font-bold tracking-[0.22em] uppercase text-earth-400">
              Filter by Camper-Van Specs (Never Generic Car Dropdowns)
            </p>
            <span className="text-xs text-sand-400">
              {listings.length === 0
                ? "0 active listings · Founding partner onboarding open"
                : `Showing ${filteredListings.length} of ${listings.length} verified listings`}
            </span>
          </div>

          {/* Mode Tabs */}
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { id: "all", label: "All Inventory" },
              { id: "turnkey", label: "Turnkey Vans" },
              { id: "build-slot", label: "Open Builder Slots" },
              { id: "consignment", label: "Private / Consignment" },
            ].map((tab) => {
              const active = modeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setModeFilter(tab.id as "all" | ListingMode)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-lg text-xs font-display font-bold tracking-wider uppercase border transition-colors ${
                    active
                      ? "bg-earth-600 border-earth-500 text-sand-100"
                      : "bg-charcoal-900 border-charcoal-700 text-sand-300 hover:border-earth-600"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Chassis + Spec Toggles + Price Ceiling */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-3">
              <label className="sr-only" htmlFor="forsale-chassis-filter">
                Chassis Platform
              </label>
              <select
                id="forsale-chassis-filter"
                value={chassisFilter}
                onChange={(e) =>
                  setChassisFilter(e.target.value as "all" | ChassisPlatform)
                }
                className={inputCls}
              >
                <option value="all">All Chassis Platforms</option>
                <option value="Mercedes-Benz Sprinter">
                  Mercedes-Benz Sprinter
                </option>
                <option value="Ford Transit">Ford Transit</option>
                <option value="Ram ProMaster">Ram ProMaster</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="sr-only" htmlFor="forsale-garage-filter">
                Garage Door Fit
              </label>
              <select
                id="forsale-garage-filter"
                value={garageFilter}
                onChange={(e) =>
                  setGarageFilter(e.target.value as "all" | "10ft" | "12ft")
                }
                className={inputCls}
              >
                <option value="all">Any Garage / Roof Height</option>
                <option value="10ft">Fits 8-ft or 10-ft Door</option>
                <option value="12ft">Verified 12-ft RV Shop Fit</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="sr-only" htmlFor="forsale-price-filter">
                Price Ceiling
              </label>
              <select
                id="forsale-price-filter"
                value={priceCeiling ?? ""}
                onChange={(e) =>
                  setPriceCeiling(
                    e.target.value ? Number(e.target.value) : null
                  )
                }
                className={inputCls}
              >
                <option value="">Any Asking Price</option>
                <option value="175000">Under $175,000</option>
                <option value="200000">Under $200,000</option>
                <option value="250000">Under $250,000</option>
              </select>
            </div>

            <div className="md:col-span-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setAwdOnly(!awdOnly)}
                aria-pressed={awdOnly}
                className={`px-3 py-2 rounded text-[11px] font-display font-bold tracking-wider uppercase border transition-colors ${
                  awdOnly
                    ? "bg-forest-900/60 border-forest-600 text-forest-300"
                    : "bg-charcoal-900 border-charcoal-700 text-sand-300 hover:border-charcoal-500"
                }`}
              >
                AWD / 4x4
              </button>
              <button
                type="button"
                onClick={() => setFourSeasonOnly(!fourSeasonOnly)}
                aria-pressed={fourSeasonOnly}
                className={`px-3 py-2 rounded text-[11px] font-display font-bold tracking-wider uppercase border transition-colors ${
                  fourSeasonOnly
                    ? "bg-forest-900/60 border-forest-600 text-forest-300"
                    : "bg-charcoal-900 border-charcoal-700 text-sand-300 hover:border-charcoal-500"
                }`}
              >
                4-Season
              </button>
              <button
                type="button"
                onClick={() => setTenKwhOnly(!tenKwhOnly)}
                aria-pressed={tenKwhOnly}
                className={`px-3 py-2 rounded text-[11px] font-display font-bold tracking-wider uppercase border transition-colors ${
                  tenKwhOnly
                    ? "bg-forest-900/60 border-forest-600 text-forest-300"
                    : "bg-charcoal-900 border-charcoal-700 text-sand-300 hover:border-charcoal-500"
                }`}
              >
                10+ kWh
              </button>
            </div>
          </div>
        </div>

        {/* Active Listings Grid (when real verified inventory is live) */}
        {listings.length > 0 ? (
          filteredListings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {filteredListings.map((item) => (
                <article
                  key={item.slug}
                  className="bg-charcoal-800 border border-charcoal-700 hover:border-earth-600 rounded-xl overflow-hidden flex flex-col transition-colors"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.heroImage.src}
                    alt={item.heroImage.alt}
                    width={item.heroImage.width}
                    height={item.heroImage.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-52 object-cover border-b border-charcoal-700"
                  />
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded bg-earth-900/50 text-earth-300">
                          {item.listingMode === "build-slot"
                            ? "Open Build Slot"
                            : item.condition}
                        </span>
                        <span className="text-xs text-sand-400">
                          {item.location.city}, {item.location.state}
                        </span>
                      </div>
                      <h2 className="font-display font-black text-xl text-sand-100 leading-snug mb-1">
                        <Link
                          href={`/for-sale/${item.slug}`}
                          className="hover:text-earth-300 transition-colors"
                        >
                          {item.title}
                        </Link>
                      </h2>
                      <p className="font-display font-bold text-lg text-earth-300 mb-4">
                        {item.priceLabel}
                      </p>
                      <ul className="space-y-1.5 text-xs text-sand-300 mb-5">
                        <li>
                          <strong className="text-sand-100">Chassis:</strong>{" "}
                          {item.chassisPlatform} · {item.drivetrain}
                        </li>
                        <li>
                          <strong className="text-sand-100">Power:</strong>{" "}
                          {item.batterySystemLabel} (
                          {estimateOffGridAcHours(item.lithiumKwh)})
                        </li>
                        <li>
                          <strong className="text-sand-100">Garage Fit:</strong>{" "}
                          {item.garageDoorFit} · {item.exteriorLengthDisplay}
                        </li>
                        <li>
                          <strong className="text-sand-100">Winter:</strong>{" "}
                          {item.winterTier}
                        </li>
                      </ul>
                    </div>
                    <Link
                      href={`/for-sale/${item.slug}`}
                      className="inline-block w-full text-center px-4 py-2.5 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
                    >
                      Inspect Full Verified Sheet &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-8 text-center mb-12">
              <p className="font-display font-bold text-lg text-sand-100 mb-2">
                No current listings match that exact spec combination.
              </p>
              <p className="text-sm text-sand-400 mb-4">
                Set a Priority Buyer Alert below so Mark notifies you the day a
                matching verified van or build slot is listed.
              </p>
            </div>
          )
        ) : null}

        {/* Honest Founding Launch State + Priority Buyer Alert + Partner CTA */}
        <div
          id="buyer-alert"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24"
        >
          {/* Left: Priority Buyer Alert Form */}
          <div className="lg:col-span-7 bg-charcoal-800 border border-charcoal-600 rounded-2xl p-6 md:p-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-earth-900/50 border border-earth-700/70 text-earth-300 font-display text-[10px] font-bold tracking-widest uppercase mb-4">
              Founding PNW Dealer, Custom Builder &amp; Owner Inventory
              Onboarding Now
            </div>
            <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 leading-tight mb-3">
              Zero Fake Placeholder Listings. Set a Priority Verified Van Alert.
            </h2>
            <p className="text-sand-300 text-sm leading-relaxed mb-6">
              Unlike generic RV classifieds, StarryVan refuses to publish
              unverified scrape feeds or dummy vehicles. Every turnkey van and
              open builder slot we onboard is audited across{" "}
              <strong className="text-sand-100">
                normalized lithium kWh, measured roof/garage height, standing
                room, water/toilet architecture, and winter plumbing
              </strong>
              . Tell Mark what you are hunting and get first notice as verified
              units and PNW build slots go live.
            </p>

            {alertStatus === "done" ? (
              <div className="bg-charcoal-950 border border-earth-600 rounded-xl p-6 text-center">
                <p className="font-display font-black text-xl text-sand-100 mb-2">
                  Priority Buyer Alert Registered
                </p>
                <p className="text-sand-300 text-sm leading-relaxed">
                  Thanks, {name.trim()}. Mark has logged your criteria from{" "}
                  {BUSINESS.address.display} and will email{" "}
                  <strong className="text-sand-100">{email.trim()}</strong> when
                  a matching verified Class B van or builder slot is onboarded.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAlertSubmit} className="space-y-4">
                <div aria-hidden="true" className="hidden">
                  <label>
                    Botcheck
                    <input
                      type="text"
                      name="botcheck"
                      tabIndex={-1}
                      autoComplete="off"
                      value={botcheck}
                      onChange={(e) => setBotcheck(e.target.value)}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
                      Target Model or Builder Slot *
                    </span>
                    <select
                      value={targetModel}
                      onChange={(e) => setSelectedModelOverride(e.target.value)}
                      className={inputCls}
                    >
                      {TARGET_MODEL_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
                      Budget Ceiling *
                    </span>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className={inputCls}
                    >
                      {BUDGET_BANDS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div>
                  <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-2">
                    Must-Have Specs (Select Any)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {MUST_HAVE_OPTIONS.map((tag) => {
                      const active = mustHaves.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleMustHave(tag)}
                          aria-pressed={active}
                          className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors ${
                            active
                              ? "bg-earth-900/60 border-earth-500 text-sand-100"
                              : "bg-charcoal-950 border-charcoal-600 text-sand-300 hover:border-charcoal-500"
                          }`}
                        >
                          {active ? `✓ ${tag}` : tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
                      Your Name *
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className={inputCls}
                    />
                  </label>

                  <label className="block">
                    <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
                      Email Address *
                    </span>
                    <input
                      type="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
                    Timeline or Specific Floor-Plan Notes (Optional)
                  </span>
                  <input
                    type="text"
                    maxLength={500}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Shopping PNW / Idaho / Utah within 60 days; prefer cassette toilet & 12-ft garage fit"
                    className={inputCls}
                  />
                </label>

                {alertStatus === "error" && alertError && (
                  <p className="text-xs text-red-300 bg-red-950/40 border border-red-800/60 rounded px-3.5 py-2.5">
                    {alertError}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={alertStatus === "sending"}
                    className="px-6 py-3 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 disabled:opacity-60 text-sand-100 rounded-lg transition-colors"
                  >
                    {alertStatus === "sending"
                      ? "Saving Alert…"
                      : "Register Priority Buyer Alert →"}
                  </button>
                  <span className="text-[11px] text-sand-400">
                    Never sold to dealer lead networks ·{" "}
                    <Link
                      href="/privacy"
                      className="underline hover:text-sand-200"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Right: Founding Partner / Seller Onboarding Card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-charcoal-800 to-charcoal-950 border border-earth-700/60 rounded-2xl p-6 md:p-8">
            <p className="font-display text-xs font-bold tracking-[0.22em] uppercase text-earth-400 mb-2">
              Dealers · Custom Builders · Private Owners
            </p>
            <h3 className="font-display font-black text-xl md:text-2xl text-sand-100 leading-snug mb-3">
              Have a Class B Van, Dealer Unit, or Open Build Slot?
            </h3>
            <p className="text-sand-300 text-sm leading-relaxed mb-5">
              Most floor salespeople already cross-post camper vans on personal
              Facebook Marketplace profiles—where Meta strips clickable links and
              hides lithium kWh, roof clearance, and 4-season hardware. Every
              founding StarryVan listing includes:
            </p>
            <ul className="space-y-3 text-sm text-sand-300 mb-6">
              <li className="flex gap-2.5">
                <span className="text-earth-400 font-bold shrink-0">01.</span>
                <span>
                  <strong className="text-sand-100">
                    1-Click 1200×1200 Photo #2 Spec Card:
                  </strong>{" "}
                  Auto-generated PNG built to upload as Photo #2 on Facebook
                  Marketplace with a clean{" "}
                  <span className="text-sand-100 font-medium">
                    StarryVan.com/v/code
                  </span>{" "}
                  short link.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="text-earth-400 font-bold shrink-0">02.</span>
                <span>
                  <strong className="text-sand-100">
                    Auto-Attached Manufacturer Ledger:
                  </strong>{" "}
                  Show buyers how your unit&apos;s lithium, suspension, and price
                  stack up against verified factory baselines.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="text-earth-400 font-bold shrink-0">03.</span>
                <span>
                  <strong className="text-sand-100">
                    Open Build-Slot Support:
                  </strong>{" "}
                  Custom converters can list upcoming 2026/2027 Sprinter,
                  Transit, and ProMaster production slots alongside turnkey rigs.
                </span>
              </li>
            </ul>

            <div className="space-y-3">
              <Link
                href="/sell"
                className="block w-full text-center px-5 py-3.5 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors"
              >
                Claim a Free Founding Partner Listing &rarr;
              </Link>
              <Link
                href="/sell#live-listing-preview"
                className="block w-full text-center px-5 py-3 font-display font-bold text-xs tracking-wider uppercase bg-charcoal-900 hover:bg-charcoal-800 border border-charcoal-600 text-sand-200 rounded-lg transition-colors"
              >
                See Live 1200×1200 Facebook Spec-Card Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
