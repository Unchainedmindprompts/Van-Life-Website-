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
import { formatVanName, vans } from "@/lib/vans";
import { validateInquiry } from "@/lib/inquiry-validation";
import { getWeb3FormsKey, submitWeb3Forms } from "@/lib/web3forms";
import SaveToGarageButton from "@/components/garage/SaveToGarageButton";

const TARGET_MODEL_OPTIONS = [
  ...vans.map((v) => ({
    id: v.id,
    label: `${formatVanName(v.maker, v.name)} (${v.priceRange} · ${v.drive})`,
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
    label: "Any Verified AWD / 4x4 Sprinter, Transit or Expedition Rig",
  },
];

const BUDGET_BANDS = [
  "Under $150,000 (Pre-Owned / Entry ProMaster)",
  "$150,000 – $200,000",
  "$200,000 – $250,000",
  "$250,000+ / Flagship Custom & 4x4",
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

  const commandSelectCls =
    "w-full bg-basalt-deep border border-white/20 rounded-sm px-3.5 py-2.5 text-chalk text-xs font-mono focus:border-signal focus:outline-none";

  const lightInputCls =
    "w-full bg-chalk border border-ink/20 rounded-sm px-3.5 py-2.5 text-ink text-sm placeholder:text-ink-muted/60 focus:border-signal focus:outline-none";

  return (
    <section className="relative z-10 py-14 md:py-20 px-6 bg-chalk text-ink border-b border-ink/14">
      <div className="max-w-7xl mx-auto">
        {/* Sculpted Basalt 6-Spec Command Bar */}
        <div className="bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden mb-12 shadow-xl">
          <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
          <div className="p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne">
                Filter By Overland Specs (Never Generic Car Dropdowns)
              </p>
              <span className="font-mono text-xs text-chalk/70">
                {listings.length === 0
                  ? "0 active listings · Founding partner onboarding open"
                  : `Showing ${filteredListings.length} of ${listings.length} verified listings`}
              </span>
            </div>

            {/* Mode Tabs */}
            <div className="flex flex-wrap gap-2 mb-4">
              {[
                { id: "all", label: "All Inventory" },
                { id: "turnkey", label: "Turnkey Rigs" },
                { id: "build-slot", label: "Open Builder Slots" },
                { id: "consignment", label: "Private / Consignment" },
              ].map((tab) => {
                const active = modeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setModeFilter(tab.id as "all" | ListingMode)
                    }
                    aria-pressed={active}
                    className={`px-3.5 py-2 rounded-sm text-xs font-display font-bold tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                      active
                        ? "bg-signal border-signal text-chalk"
                        : "bg-basalt-deep border-white/16 text-chalk/80 hover:border-champagne"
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
                  className={commandSelectCls}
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
                  className={commandSelectCls}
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
                  className={commandSelectCls}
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
                  className={`px-3 py-2 rounded-sm text-[11px] font-mono font-bold tracking-wider uppercase border transition-colors cursor-pointer ${
                    awdOnly
                      ? "bg-alpine text-chalk border-alpine-bright"
                      : "bg-basalt-deep border-white/16 text-chalk/80 hover:border-champagne"
                  }`}
                >
                  AWD / 4x4
                </button>
                <button
                  type="button"
                  onClick={() => setFourSeasonOnly(!fourSeasonOnly)}
                  aria-pressed={fourSeasonOnly}
                  className={`px-3 py-2 rounded-sm text-[11px] font-mono font-bold tracking-wider uppercase border transition-colors cursor-pointer ${
                    fourSeasonOnly
                      ? "bg-alpine text-chalk border-alpine-bright"
                      : "bg-basalt-deep border-white/16 text-chalk/80 hover:border-champagne"
                  }`}
                >
                  4-Season
                </button>
                <button
                  type="button"
                  onClick={() => setTenKwhOnly(!tenKwhOnly)}
                  aria-pressed={tenKwhOnly}
                  className={`px-3 py-2 rounded-sm text-[11px] font-mono font-bold tracking-wider uppercase border transition-colors cursor-pointer ${
                    tenKwhOnly
                      ? "bg-alpine text-chalk border-alpine-bright"
                      : "bg-basalt-deep border-white/16 text-chalk/80 hover:border-champagne"
                  }`}
                >
                  10+ kWh
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Active Alpine Stone Showroom Listing Cards */}
        {listings.length > 0 ? (
          filteredListings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
              {filteredListings.map((item) => (
                <article
                  key={item.slug}
                  className="group bg-stone-card border border-ink/16 hover:border-ink/40 rounded-sm overflow-hidden flex flex-col shadow-xs hover:shadow-xl transition-all"
                >
                  <div className="bg-basalt text-chalk">
                    <div
                      aria-hidden="true"
                      className="h-[3px] w-14 group-hover:w-full bg-signal transition-all duration-500"
                    />
                    <div className="px-5 py-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne">
                        {item.listingMode === "build-slot"
                          ? "Open Build Slot"
                          : item.condition}
                      </span>
                      <span className="font-mono text-xs text-chalk/70">
                        {item.location.city}, {item.location.state}
                      </span>
                    </div>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.heroImage.src}
                    alt={item.heroImage.alt}
                    width={item.heroImage.width}
                    height={item.heroImage.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-52 object-cover border-b border-ink/12"
                  />
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="font-display font-extrabold uppercase text-2xl text-ink leading-tight mb-1">
                        <Link
                          href={`/for-sale/${item.slug}`}
                          className="hover:text-signal-ink transition-colors"
                        >
                          {item.title}
                        </Link>
                      </h2>
                      <p className="font-mono font-bold text-lg text-signal-ink mb-4">
                        {item.priceLabel}
                      </p>
                      <ul className="space-y-1.5 text-xs text-ink-muted mb-5">
                        <li>
                          <strong className="text-ink">Chassis:</strong>{" "}
                          {item.chassisPlatform} · {item.drivetrain}
                        </li>
                        <li>
                          <strong className="text-ink">Power:</strong>{" "}
                          {item.batterySystemLabel} (
                          {estimateOffGridAcHours(item.lithiumKwh)})
                        </li>
                        <li>
                          <strong className="text-ink">Garage Fit:</strong>{" "}
                          {item.garageDoorFit} · {item.exteriorLengthDisplay}
                        </li>
                        <li>
                          <strong className="text-ink">Winter:</strong>{" "}
                          {item.winterTier}
                        </li>
                      </ul>
                    </div>
                    <div className="flex items-center gap-2">
                      <SaveToGarageButton
                        listingSlug={item.slug}
                        surface="light"
                        size="md"
                        label="Save"
                        savedLabel="Saved"
                      />
                      <Link
                        href={`/for-sale/${item.slug}`}
                        className="flex-1 text-center px-4 py-3 font-display font-bold text-xs tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                      >
                        Inspect Sheet &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-stone-card border border-ink/16 rounded-sm p-8 text-center mb-12">
              <p className="font-display font-extrabold uppercase text-2xl text-ink mb-2">
                No current listings match that exact spec combination.
              </p>
              <p className="text-sm text-ink-muted">
                Set a Priority Buyer Alert below so Mark notifies you the day a
                matching verified rig or build slot is listed.
              </p>
            </div>
          )
        ) : null}

        {/* Honest Founding Launch State + Priority Buyer Alert + Partner Monolith */}
        <div
          id="buyer-alert"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24"
        >
          {/* Left: Alpine Stone Priority Buyer Alert Form */}
          <div className="lg:col-span-7 bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-md">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-6 md:p-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-basalt text-champagne font-mono text-[10px] font-semibold tracking-[0.18em] uppercase mb-4">
                Founding PNW Dealer, Builder &amp; Owner Inventory Onboarding
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink leading-[0.96] mb-3">
                Zero Fake Placeholder Listings. Set A Priority Verified Alert.
              </h2>
              <p className="text-ink-muted text-sm leading-relaxed mb-6">
                StarryVan never publishes unverified scrape feeds or dummy
                vehicles. Every turnkey rig and open builder slot we onboard is
                audited across{" "}
                <strong className="text-ink">
                  normalized lithium kWh, measured roof/garage height, standing
                  room, water/toilet split, and winter plumbing
                </strong>
                . Tell Mark what you are hunting and get first notice as
                verified units and PNW build slots go live.
              </p>

              {alertStatus === "done" ? (
                <div className="bg-basalt text-chalk border border-alpine-bright/45 rounded-sm p-6 text-center">
                  <p className="font-display font-extrabold uppercase text-2xl text-chalk mb-2">
                    Priority Buyer Alert Registered ✓
                  </p>
                  <p className="text-chalk/80 text-sm leading-relaxed">
                    Thanks, {name.trim()}. Mark has logged your criteria from{" "}
                    {BUSINESS.address.display} and will email{" "}
                    <strong className="text-champagne">{email.trim()}</strong>{" "}
                    when a matching verified rig or builder slot is onboarded.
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
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                        Target Model or Builder Slot *
                      </span>
                      <select
                        value={targetModel}
                        onChange={(e) =>
                          setSelectedModelOverride(e.target.value)
                        }
                        className={lightInputCls}
                      >
                        {TARGET_MODEL_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block">
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                        Budget Ceiling *
                      </span>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className={lightInputCls}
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
                    <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-2">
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
                            className={`px-3 py-1.5 rounded-sm font-mono text-xs font-medium border transition-colors cursor-pointer ${
                              active
                                ? "bg-basalt border-basalt text-chalk"
                                : "bg-chalk border-ink/16 text-ink hover:border-signal"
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
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                        Your Name *
                      </span>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className={lightInputCls}
                      />
                    </label>

                    <label className="block">
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                        Email Address *
                      </span>
                      <input
                        type="email"
                        required
                        maxLength={254}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={lightInputCls}
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                      Timeline or Specific Floor-Plan Notes (Optional)
                    </span>
                    <input
                      type="text"
                      maxLength={500}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Shopping PNW / Idaho / Utah within 60 days; prefer cassette toilet & 12-ft garage fit"
                      className={lightInputCls}
                    />
                  </label>

                  {alertStatus === "error" && alertError && (
                    <p className="text-xs text-red-800 bg-red-100 border border-red-400 rounded-sm px-3.5 py-2.5">
                      {alertError}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={alertStatus === "sending"}
                      className="px-6 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover disabled:opacity-60 text-chalk rounded-sm transition-colors cursor-pointer"
                    >
                      {alertStatus === "sending"
                        ? "Saving Alert…"
                        : "Register Priority Buyer Alert →"}
                    </button>
                    <span className="font-mono text-[11px] text-ink-muted">
                      Never sold to lead brokers ·{" "}
                      <Link
                        href="/privacy"
                        className="underline hover:text-ink"
                      >
                        Privacy Policy
                      </Link>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Sculpted Basalt Founding Partner / Seller Onboarding Monolith */}
          <div className="lg:col-span-5 bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden shadow-2xl">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-6 md:p-8">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne mb-2">
                Dealers · Custom Builders · Private Owners
              </p>
              <h3 className="font-display font-extrabold uppercase text-2xl md:text-3xl text-chalk leading-tight mb-3">
                Have A Rig, Dealer Unit, Or Open Build Slot?
              </h3>
              <p className="text-chalk/80 text-sm leading-relaxed mb-5">
                Put turnkey inventory and upcoming production slots directly in
                front of serious Class B &amp; 4x4 buyers actively comparing
                rigs on StarryVan—zero RV Trader junk leads:
              </p>
              <ul className="space-y-3.5 text-sm text-chalk/85 mb-6">
                <li className="flex gap-3">
                  <span className="font-mono text-signal font-bold shrink-0">
                    01
                  </span>
                  <span>
                    <strong className="text-chalk">
                      High-Intent Buyer Traffic ($0 Founding Placement):
                    </strong>{" "}
                    Reach shoppers coming straight from our 27-model comparison
                    engine, payload calculator, and 11-question rig matcher—with
                    zero classified listing fees or lead-broker resale.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-signal font-bold shrink-0">
                    02
                  </span>
                  <span>
                    <strong className="text-chalk">
                      Independent Third-Party Spec &amp; Price Proof:
                    </strong>{" "}
                    Benchmark your unit&apos;s lithium kWh, 4-season plumbing,
                    and Agile/Van Compass upgrades side-by-side against factory
                    MSRPs so buyers immediately trust the value.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-signal font-bold shrink-0">
                    03
                  </span>
                  <span>
                    <strong className="text-chalk">
                      30-Point Dossier &amp; Printable 8.5&times;11&quot; Lot Window Sticker:
                    </strong>{" "}
                    List in-stock vans or upcoming 2026/2027 build slots with a
                    full 6-category spec dossier plus a QR-coded Monroney window
                    sticker for showroom glass and overland shows.
                  </span>
                </li>
              </ul>

              <div className="space-y-3">
                <Link
                  href="/sell"
                  className="block w-full text-center px-5 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                >
                  Claim Free Founding Partner Listing &rarr;
                </Link>
                <Link
                  href="/sell#live-listing-preview"
                  className="block w-full text-center px-5 py-3 font-display font-bold text-xs tracking-[0.16em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/20 text-chalk rounded-sm transition-colors"
                >
                  See 30-Point Dossier &amp; Window Sticker Sample
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
