"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { parseBuyerConciergePrefill } from "@/lib/agent-handoff";
import { BUSINESS } from "@/lib/business";
import {
  BUYING_TIMELINE_LABELS,
  BUYING_TIMELINE_SHORT_LABELS,
  CONCIERGE_INTENT_LABELS,
  formatBuyerDossierMessage,
  isPhoneEligibleForConcierge,
  PURCHASE_PATH_LABELS,
  scoreBuyerReadinessTier,
  type BuyingTimeline,
  type ConciergeIntent,
  type PurchasePath,
} from "@/lib/buyer-dossier";
import {
  hasActiveBuyerProfile,
  summarizeSavedProfileChips,
} from "@/lib/buyer-garage";
import {
  estimateOffGridAcHours,
  type ChassisPlatform,
  type ListingMode,
  type VanListing,
} from "@/lib/listings";
import { formatVanName, vans } from "@/lib/vans";
import { validateInquiry } from "@/lib/inquiry-validation";
import { useBuyerGarage } from "@/lib/use-buyer-garage";
import { getWeb3FormsKey, submitWeb3Forms } from "@/lib/web3forms";
import SaveToGarageButton from "@/components/garage/SaveToGarageButton";
import {
  PREFILL_FORSALE_CONCIERGE_EVENT,
  type PrefillForSaleConciergeDetail,
} from "@/components/MarketplaceSpecChecker";
import { useUrlSearch } from "@/components/WebMcpBridge";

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

type SourcingPurchasePath =
  | "vetted-pre-owned"
  | "new-in-stock"
  | "custom-build-slot";

const SOURCING_PATH_OPTIONS: { id: SourcingPurchasePath; label: string }[] = [
  { id: "vetted-pre-owned", label: "Turnkey Used" },
  { id: "new-in-stock", label: "New In-Stock" },
  { id: "custom-build-slot", label: "Open Builder Slot" },
];

export function mapCheckerModelToForSaleTarget(checkerId: string): string {
  if (checkerId === "custom-sportsmobile-sprinter-170") {
    return "sportsmobile-custom";
  }
  if (TARGET_MODEL_OPTIONS.some((opt) => opt.id === checkerId)) {
    return checkerId;
  }
  return "any-awd-sprinter";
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

  const urlSearch = useUrlSearch();
  const urlPrefill = useMemo(
    () => parseBuyerConciergePrefill(urlSearch),
    [urlSearch]
  );
  const { profile: garageProfile, isSampleDemo } = useBuyerGarage();
  const garageProfileChips = useMemo(() => {
    if (isSampleDemo || !hasActiveBuyerProfile(garageProfile) || !garageProfile) {
      return [];
    }
    return summarizeSavedProfileChips(garageProfile);
  }, [garageProfile, isSampleDemo]);

  const urlModel =
    urlPrefill.modelSlug &&
    TARGET_MODEL_OPTIONS.some((opt) => opt.id === urlPrefill.modelSlug)
      ? urlPrefill.modelSlug
      : "";
  const [selectedModelOverride, setSelectedModelOverride] = useState<
    string | null
  >(null);
  const targetModel =
    selectedModelOverride ?? (urlModel || "remote-vans-friday");

  const urlDefaultsToSanityCheck =
    urlPrefill.intent === "quote-sanity-check" ||
    urlPrefill.path === "have-quote-to-audit";

  const [intentEdit, setIntentEdit] = useState<ConciergeIntent | null>(null);
  const [timelineEdit, setTimelineEdit] = useState<BuyingTimeline | null>(null);
  const [sourcingPathEdit, setSourcingPathEdit] =
    useState<SourcingPurchasePath | null>(null);
  const [quoteInputEdit, setQuoteInputEdit] = useState<string | null>(null);
  const [extraNotesEdit, setExtraNotesEdit] = useState<string | null>(null);
  const [extrasOpenEdit, setExtrasOpenEdit] = useState<boolean | null>(null);
  const [stateZipEdit, setStateZipEdit] = useState<string | null>(null);
  const [nameEdit, setNameEdit] = useState<string | null>(null);
  const [emailEdit, setEmailEdit] = useState<string | null>(null);
  const [phoneEdit, setPhoneEdit] = useState<string | null>(null);

  const activeIntent: ConciergeIntent =
    intentEdit ??
    (urlDefaultsToSanityCheck
      ? "quote-sanity-check"
      : "vetted-fulfillment-match");

  const timeline: BuyingTimeline =
    timelineEdit ?? urlPrefill.timeline ?? "0-90-days";

  const urlSourcingPath: SourcingPurchasePath =
    urlPrefill.path && urlPrefill.path !== "have-quote-to-audit"
      ? urlPrefill.path
      : "vetted-pre-owned";

  const purchasePath: PurchasePath =
    activeIntent === "quote-sanity-check"
      ? "have-quote-to-audit"
      : sourcingPathEdit ?? urlSourcingPath;

  const quoteListingInput =
    quoteInputEdit ?? (urlDefaultsToSanityCheck ? urlPrefill.notes : "");
  const extraNotes =
    extraNotesEdit ?? (!urlDefaultsToSanityCheck ? urlPrefill.notes : "");

  const autoExpandExtras =
    Boolean(urlPrefill.phone) ||
    (activeIntent === "vetted-fulfillment-match" && Boolean(urlPrefill.notes));
  const extrasOpen = extrasOpenEdit ?? autoExpandExtras;

  const stateOrZip = stateZipEdit ?? urlPrefill.stateOrZip;
  const name = nameEdit ?? urlPrefill.name;
  const email = emailEdit ?? urlPrefill.email;
  const phone = phoneEdit ?? urlPrefill.phone;
  const readinessTier = scoreBuyerReadinessTier(timeline, purchasePath);
  const phoneEligible = isPhoneEligibleForConcierge(timeline, purchasePath);
  const hasPrefillDraft =
    urlPrefill.prefilledFields.length > 0 || quoteInputEdit !== null;

  const [budget, setBudget] = useState<string>(BUDGET_BANDS[1]);
  const [mustHaves, setMustHaves] = useState<string[]>(["AWD / 4x4 Required"]);
  const [botcheck, setBotcheck] = useState("");
  const [alertStatus, setAlertStatus] = useState<
    "idle" | "sending" | "done" | "error"
  >("idle");
  const [alertError, setAlertError] = useState("");
  const [submittedDossier, setSubmittedDossier] = useState("");
  const [receiptCopied, setReceiptCopied] = useState(false);

  const buyerAlertRef = useRef<HTMLDivElement | null>(null);
  const quoteFieldRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    function onSpecCheckerPrefill(evt: Event) {
      const custom = evt as CustomEvent<PrefillForSaleConciergeDetail>;
      const detail = custom.detail;
      if (!detail) return;

      const mappedModel = mapCheckerModelToForSaleTarget(detail.modelId);
      setIntentEdit("quote-sanity-check");
      setSelectedModelOverride(mappedModel);

      if (detail.askingPriceUsd) {
        const formattedPrice = `$${detail.askingPriceUsd.toLocaleString("en-US")}`;
        const deltaNote = detail.priceHeadline
          ? ` (${detail.priceHeadline})`
          : "";
        setQuoteInputEdit(
          `${detail.shortName} — Seller asking ${formattedPrice}${deltaNote} · Paste FB / RVTrader URL or VIN if handy`
        );
      } else {
        setQuoteInputEdit(
          `${detail.shortName} listing / dealer quote to sanity-check — paste URL, asking price, or VIN`
        );
      }

      setAlertStatus("idle");
      setAlertError("");

      buyerAlertRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setTimeout(() => {
        quoteFieldRef.current?.focus({ preventScroll: true });
      }, 350);
    }

    window.addEventListener(
      PREFILL_FORSALE_CONCIERGE_EVENT,
      onSpecCheckerPrefill
    );
    return () => {
      window.removeEventListener(
        PREFILL_FORSALE_CONCIERGE_EVENT,
        onSpecCheckerPrefill
      );
    };
  }, []);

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

    if (
      activeIntent === "quote-sanity-check" &&
      !quoteListingInput.trim()
    ) {
      setAlertStatus("error");
      setAlertError(
        "Please paste the listing URL, dealer quote amount, or seller asking price you want Mark to sanity-check."
      );
      return;
    }

    if (!stateOrZip.trim()) {
      setAlertStatus("error");
      setAlertError(
        "Please enter your home State or ZIP so Mark can check regional inventory, taxes, and PNW/Western builder slots."
      );
      return;
    }

    const targetLabel =
      TARGET_MODEL_OPTIONS.find((o) => o.id === targetModel)?.label ??
      targetModel;
    const mustHavesStr =
      mustHaves.length > 0 ? mustHaves.join(", ") : "Flexible";

    const combinedNotes = [
      activeIntent === "quote-sanity-check" && quoteListingInput.trim()
        ? `Listing / Quote to Audit: ${quoteListingInput.trim()}`
        : "",
      extraNotes.trim() ? `Extra Specs / Notes: ${extraNotes.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    const dossierMsg = formatBuyerDossierMessage({
      intent: activeIntent,
      timeline,
      path: purchasePath,
      targetModels: [targetLabel],
      quizEngineeringProfile: [`Must-Have Overland Specs: ${mustHavesStr}`],
      garageProfileChips,
      budgetBand: budget,
      buyerName: name.trim(),
      buyerEmail: email.trim(),
      stateOrZip: stateOrZip.trim(),
      phone: phoneEligible ? phone.trim() : "",
      notes: combinedNotes,
      sourceRoute: "/for-sale#buyer-alert",
      via: urlPrefill.via,
    });

    const checked = validateInquiry({
      name,
      email,
      topic: "buyer-concierge",
      message: dossierMsg,
      website: botcheck,
      via: urlPrefill.via,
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
          subject: `StarryVan ${
            activeIntent === "quote-sanity-check"
              ? "Listing / Quote Sanity Check"
              : "Buyer Sourcing Dossier"
          } [${readinessTier}]: ${targetLabel}`,
          name: checked.data.name,
          email: checked.data.email,
          botcheck,
          fields: {
            inquiry_type: CONCIERGE_INTENT_LABELS[activeIntent],
            readiness_tier: readinessTier,
            buying_window: BUYING_TIMELINE_LABELS[timeline],
            purchase_path: PURCHASE_PATH_LABELS[purchasePath],
            buyer_state_zip: stateOrZip.trim(),
            optional_phone:
              phoneEligible && phone.trim()
                ? phone.trim()
                : "Email-only (no phone requested)",
            target_van_or_slot: targetLabel,
            budget_ceiling: budget,
            listing_or_quote_details:
              activeIntent === "quote-sanity-check"
                ? quoteListingInput.trim()
                : "Sourcing mode",
            must_have_specs: mustHavesStr,
            referral_channel: urlPrefill.via,
            message: dossierMsg,
          },
        });

        if (res.ok) {
          setSubmittedDossier(dossierMsg);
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
          topic: "buyer-concierge",
          message: dossierMsg,
          website: botcheck,
          via: urlPrefill.via,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSubmittedDossier(dossierMsg);
        setAlertStatus("done");
      } else {
        setAlertStatus("error");
        setAlertError(
          typeof data.error === "string"
            ? data.error
            : `Online concierge delivery is temporarily unavailable. Please email ${BUSINESS.email} directly.`
        );
      }
    } catch {
      setAlertStatus("error");
      setAlertError(
        `Could not reach the concierge service. Please email ${BUSINESS.email} directly.`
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
        {/* Auto-Hidden Sculpted Basalt 6-Spec Command Bar & Active Listings (Reveals Automatically When listings.length > 0) */}
        {listings.length > 0 && (
          <>
            <div className="bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden mb-12 shadow-xl">
              <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
              <div className="p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne">
                    Filter By Overland Specs (Never Generic Car Dropdowns)
                  </p>
                  <span className="font-mono text-xs text-chalk/70">
                    Showing {filteredListings.length} of {listings.length}{" "}
                    verified listings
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
                        setChassisFilter(
                          e.target.value as "all" | ChassisPlatform
                        )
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
                        setGarageFilter(
                          e.target.value as "all" | "10ft" | "12ft"
                        )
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

            {filteredListings.length > 0 ? (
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
                  Send your target specs to Mark below for first notice as
                  matching verified rigs or builder slots go live.
                </p>
              </div>
            )}
          </>
        )}

        {/* Buyer-First 2-Tab Concierge (#buyer-alert) + Buyer's-Side Promise Panel */}
        <div
          id="buyer-alert"
          ref={buyerAlertRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24"
        >
          {/* Left: Clean 2-Tab Buyer's-Side Sourcing & Quote Audit Form */}
          <div className="lg:col-span-7 bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-md">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-basalt text-alpine-bright font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">
                  100% Free Buyer&apos;s-Side Sourcing &amp; Quote Audit &middot;
                  Zero Dealer CRM Spam
                </div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-alpine/12 border border-alpine/35 text-alpine rounded-xs">
                  {readinessTier}
                </span>
              </div>

              <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink leading-[0.96] mb-3">
                Don&apos;t Buy Blind&mdash;Have Mark Source Your Rig Or
                Sanity-Check A Listing You Found.
              </h2>
              <p className="text-ink-muted text-sm leading-relaxed mb-6">
                Sit on the buyer&apos;s side of the table. Tell founder Mark
                Abplanalp (13-year Sprinter 3500 EXT Sportsmobile owner in Post
                Falls, ID) what you&apos;re hunting&mdash;or paste an RVTrader,
                Facebook Marketplace, or dealer listing for a free street-price,
                lithium kWh, and payload sanity check.
              </p>

              {alertStatus === "done" ? (
                <div className="bg-basalt text-chalk border border-alpine-bright/45 rounded-sm p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-display font-extrabold uppercase text-2xl text-chalk">
                      {activeIntent === "quote-sanity-check"
                        ? `Listing / Quote Sanity Check Logged (${readinessTier}) ✓`
                        : `Buyer Sourcing Dossier Logged (${readinessTier}) ✓`}
                    </p>
                    {submittedDossier && (
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(
                              submittedDossier
                            );
                            setReceiptCopied(true);
                            setTimeout(() => setReceiptCopied(false), 2500);
                          } catch {
                            // ignore
                          }
                        }}
                        className="px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-alpine hover:bg-alpine/85 border border-alpine-bright text-chalk rounded-xs cursor-pointer"
                      >
                        {receiptCopied
                          ? "Dossier Copied ✓"
                          : "Copy My Buyer Dossier Receipt"}
                      </button>
                    )}
                  </div>
                  <p className="text-chalk/80 text-sm leading-relaxed">
                    Thanks, {name.trim()}. Mark reviews every buyer dossier
                    personally in {BUSINESS.address.display}&mdash;never
                    auto-routing into dealership sales call centers&mdash;and
                    will reply to{" "}
                    <strong className="text-champagne">{email.trim()}</strong>{" "}
                    within 1&ndash;2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleAlertSubmit} className="space-y-4">
                  {hasPrefillDraft && (
                    <p
                      role="status"
                      className="font-mono text-xs text-signal-ink border-l-2 border-signal pl-3 py-1 leading-relaxed bg-chalk rounded-xs"
                    >
                      Draft pre-filled &mdash; confirm your details below and
                      send directly to Mark.
                    </p>
                  )}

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

                  {/* 2 Clear Top Intent Tabs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIntentEdit("vetted-fulfillment-match")}
                      aria-pressed={activeIntent === "vetted-fulfillment-match"}
                      className={`text-left p-3.5 rounded-sm border transition-all cursor-pointer ${
                        activeIntent === "vetted-fulfillment-match"
                          ? "bg-basalt border-basalt text-chalk shadow-md"
                          : "bg-chalk border-ink/20 text-ink hover:border-signal"
                      }`}
                    >
                      <span className="block font-display font-extrabold uppercase text-base leading-tight">
                        01 &middot; Source a Vetted Rig or Open Build Slot
                      </span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          activeIntent === "vetted-fulfillment-match"
                            ? "text-champagne"
                            : "text-ink-muted"
                        }`}
                      >
                        Turnkey used, new allocation, or 2026&ndash;2027 custom
                        slot
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIntentEdit("quote-sanity-check")}
                      aria-pressed={activeIntent === "quote-sanity-check"}
                      className={`text-left p-3.5 rounded-sm border transition-all cursor-pointer ${
                        activeIntent === "quote-sanity-check"
                          ? "bg-basalt border-basalt text-chalk shadow-md"
                          : "bg-chalk border-ink/20 text-ink hover:border-signal"
                      }`}
                    >
                      <span className="block font-display font-extrabold uppercase text-base leading-tight">
                        02 &middot; Sanity-Check a Listing or Dealer Quote
                      </span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          activeIntent === "quote-sanity-check"
                            ? "text-champagne"
                            : "text-ink-muted"
                        }`}
                      >
                        Free street-price, kWh &amp; OCCC audit before you buy
                      </span>
                    </button>
                  </div>

                  {/* Tab-Specific Top Control: Tab 1 = 3-Pill Purchase Path | Tab 2 = Prominent Listing / Quote Input */}
                  {activeIntent === "quote-sanity-check" ? (
                    <label className="block bg-chalk/85 border border-signal/45 rounded-sm p-3.5">
                      <span className="block font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-signal-ink mb-1.5">
                        Listing URL, Dealer Quote, or Seller Asking Price *
                      </span>
                      <input
                        ref={quoteFieldRef}
                        type="text"
                        required
                        maxLength={800}
                        value={quoteListingInput}
                        onChange={(e) => setQuoteInputEdit(e.target.value)}
                        placeholder="Paste RVTrader / Facebook Marketplace link, dealer quote, or VIN…"
                        className={lightInputCls}
                      />
                    </label>
                  ) : (
                    <div>
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                        Purchase Path *
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {SOURCING_PATH_OPTIONS.map((opt) => {
                          const active = purchasePath === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setSourcingPathEdit(opt.id)}
                              aria-pressed={active}
                              className={`px-2.5 py-2 rounded-sm font-mono text-[11px] font-bold uppercase border transition-colors cursor-pointer leading-tight ${
                                active
                                  ? "bg-alpine border-alpine text-chalk"
                                  : "bg-chalk border-ink/20 text-ink hover:border-signal"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Tight Criteria Block: Target Rig/Slot + Budget Ceiling + 3-Pill Buying Window */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <label className="block sm:col-span-5">
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                        Target Rig / Slot *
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

                    <label className="block sm:col-span-3">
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

                    <div className="sm:col-span-4">
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                        Buying Window *
                      </span>
                      <div className="grid grid-cols-3 gap-1">
                        {(
                          [
                            "0-90-days",
                            "3-6-months",
                            "6-12-plus-months",
                          ] as const
                        ).map((opt) => {
                          const active = timeline === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setTimelineEdit(opt)}
                              aria-pressed={active}
                              className={`px-1.5 py-2.5 rounded-sm font-mono text-[10px] font-bold uppercase border transition-colors cursor-pointer leading-none ${
                                active
                                  ? "bg-basalt border-basalt text-chalk"
                                  : "bg-chalk border-ink/20 text-ink hover:border-signal"
                              }`}
                            >
                              {BUYING_TIMELINE_SHORT_LABELS[opt]}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Essentials Only by Default: Name + Email + State/ZIP */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <label className="block sm:col-span-4">
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                        Your Name *
                      </span>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={name}
                        onChange={(e) => setNameEdit(e.target.value)}
                        placeholder="Alex Morgan"
                        className={lightInputCls}
                      />
                    </label>

                    <label className="block sm:col-span-5">
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                        Email Address *
                      </span>
                      <input
                        type="email"
                        required
                        maxLength={254}
                        value={email}
                        onChange={(e) => setEmailEdit(e.target.value)}
                        placeholder="you@example.com"
                        className={lightInputCls}
                      />
                    </label>

                    <label className="block sm:col-span-3">
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                        State or ZIP *
                      </span>
                      <input
                        type="text"
                        required
                        maxLength={30}
                        value={stateOrZip}
                        onChange={(e) => setStateZipEdit(e.target.value)}
                        placeholder="ID / 83854"
                        className={lightInputCls}
                      />
                    </label>
                  </div>

                  {/* 1-Click Progressive Disclosure for Optional Spec Chips, Phone & Extra Notes */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setExtrasOpenEdit(!extrasOpen)}
                      aria-expanded={extrasOpen}
                      className="font-mono text-xs font-semibold text-signal-ink hover:text-ink underline underline-offset-4 cursor-pointer"
                    >
                      {extrasOpen
                        ? "− Hide optional spec tags, phone & extra notes"
                        : "+ Add must-have spec tags, phone, or extra notes (optional)"}
                    </button>

                    {extrasOpen && (
                      <div className="mt-3 p-4 bg-chalk/75 border border-ink/14 rounded-sm space-y-3.5">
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

                        {phoneEligible && (
                          <label className="block">
                            <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-alpine mb-1.5">
                              Phone (Optional &middot; Only if you want Mark to
                              text/call)
                            </span>
                            <input
                              type="tel"
                              maxLength={30}
                              value={phone}
                              onChange={(e) => setPhoneEdit(e.target.value)}
                              placeholder="Optional — leave blank for email-only updates"
                              className={lightInputCls}
                            />
                          </label>
                        )}

                        <label className="block">
                          <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink mb-1.5">
                            Garage Door Height, Pet A/C, or Floor-Plan Notes
                            (Optional)
                          </span>
                          <input
                            type="text"
                            maxLength={600}
                            value={extraNotes}
                            onChange={(e) => setExtraNotesEdit(e.target.value)}
                            placeholder="e.g. Have a 12-ft home shop door and 2 dogs; prefer cassette toilet & true 4-season tanks"
                            className={lightInputCls}
                          />
                        </label>
                      </div>
                    )}
                  </div>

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
                        ? "Sending Buyer Dossier…"
                        : activeIntent === "quote-sanity-check"
                          ? "Send Listing / Quote For Free Sanity Check →"
                          : "Send My Buyer Sourcing Dossier to Mark →"}
                    </button>
                    <span className="font-mono text-[11px] text-ink-muted">
                      100% Free &middot; Zero dealer CRM spam &middot;{" "}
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

          {/* Right: High-Trust Buyer's-Side Promise & How It Works Panel */}
          <div className="lg:col-span-5 bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden shadow-2xl">
            <div className="h-[3px] w-full bg-alpine-bright" aria-hidden="true" />
            <div className="p-6 md:p-8">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-alpine-bright mb-2">
                Buyer&apos;s-Side Promise &middot; How Mark Works
              </p>
              <h3 className="font-display font-extrabold uppercase text-2xl md:text-3xl text-chalk leading-tight mb-3">
                Why Serious Shoppers Sanity-Check Here Before Wiring A Deposit.
              </h3>
              <p className="text-chalk/80 text-sm leading-relaxed mb-5">
                A $160,000&ndash;$450,000 Class B or 4x4 Class C purchase is too
                big to trust to passenger-car classified dropdowns or a
                commission floor desk:
              </p>

              <ul className="space-y-4 text-sm text-chalk/85 mb-6">
                <li className="flex gap-3">
                  <span className="font-mono text-alpine-bright font-bold shrink-0">
                    01
                  </span>
                  <span>
                    <strong className="text-chalk">
                      Independent Truth&mdash;Never Chained to One Lot&apos;s
                      Aged Inventory:
                    </strong>{" "}
                    Dealership salespeople get paid to move whichever units have
                    sat on their lot the longest. Mark sits 100% on your side
                    across all {vans.length} verified Class B, AWD Class C &amp;
                    4x4 Super C dossiers plus 8 vetted PNW custom builders.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-alpine-bright font-bold shrink-0">
                    02
                  </span>
                  <span>
                    <strong className="text-chalk">
                      Real 48V kWh, OCCC Payload &amp; 10-ft/12-ft Door
                      Verification:
                    </strong>{" "}
                    Before you fly out or sign a buyer&apos;s order, we audit
                    usable lithium kWh (never inflated 12V amp-hours), real
                    passenger + full-water OCCC payload margins, four-season
                    plumbing, and shop-door clearance.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-alpine-bright font-bold shrink-0">
                    03
                  </span>
                  <span>
                    <strong className="text-chalk">
                      Zero Dealership Call-Center Spam&mdash;Personal Review in
                      Post Falls, ID:
                    </strong>{" "}
                    Your dossier lands strictly in founder Mark
                    Abplanalp&apos;s inbox (13-year Sprinter 3500 EXT
                    Sportsmobile owner). We never auto-route your email or phone
                    number into dealer CRM dialers.
                  </span>
                </li>
              </ul>

              <div className="bg-basalt-deep border border-white/12 rounded-xs p-4 mb-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-champagne mb-1">
                  Already Spotted A Rig On Facebook Or RVTrader?
                </p>
                <p className="text-xs text-chalk/80 leading-relaxed mb-2.5">
                  Benchmark the seller&apos;s asking price against our{" "}
                  {vans.length} verified factory baselines right below, then tap
                  once to send it up here for Mark&apos;s free sanity check.
                </p>
                <a
                  href="#spec-checker"
                  className="font-mono text-xs font-bold uppercase tracking-wider text-alpine-bright hover:text-champagne underline underline-offset-4"
                >
                  Jump to Live FB / RVTrader Spec Checker &darr;
                </a>
              </div>

              <p className="pt-4 border-t border-white/12 text-xs text-chalk/65 leading-relaxed">
                Private owner, custom builder, or dealer with a spec-verified
                rig?{" "}
                <Link
                  href="/sell"
                  className="text-champagne underline hover:text-chalk font-semibold"
                >
                  List a 30-Point Dossier on /sell &rarr;
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
