"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { COMPARE_PROFILES } from "@/lib/compare-data";
import { formatVanName } from "@/lib/vans";
import VanVisualHeader from "@/components/VanVisualHeader";
import {
  SpecIcon,
  SpecMeterBar,
  SpecPillRow,
  getVerifiedTelemetry,
  type SpecIconKind,
} from "@/components/SpecTelemetry";

export const PREFILL_FORSALE_CONCIERGE_EVENT =
  "starryvan:prefill-forsale-concierge";

export interface PrefillForSaleConciergeDetail {
  modelId: string;
  shortName: string;
  askingPriceUsd: number | null;
  priceHeadline?: string;
}

interface CheckerOption {
  id: string;
  label: string;
  shortName: string;
  group: "Verified Current Lineup" | "Used / Custom Reference";
  baselinePriceUsd: number | null;
  baselinePriceLabel: string;
  baselinePriceNote: string;
  verifiedDate: string;
  driveShort: string;
  hasAwd: boolean;
  winterShort: string;
  sleepsShort: string;
  chassisAndDrive: string;
  houseBattery: string;
  waterAndToilet: string;
  lengthAndHeight: string;
  winterHardware: string;
  sleepingCapacity: string;
  dossierHref: string;
  dossierLabel: string;
  compareHref: string;
  questions: string[];
}

function buildVerifiedOptions(): CheckerOption[] {
  const fromLedger: CheckerOption[] = COMPARE_PROFILES.map((p) => {
    const v = p.van;
    const displayName = formatVanName(v.maker, v.name);
    const partner =
      v.id === "winnebago-revel"
        ? "storyteller-overland-mode"
        : "winnebago-revel";

    const isLithium =
      p.specs.houseBattery.text.toLowerCase().includes("lithium") ||
      p.specs.houseBattery.text.toLowerCase().includes("kwh") ||
      p.specs.houseBattery.text.toLowerCase().includes("lithionics");

    const batteryQuestion = isLithium
      ? `How was the ${v.name}'s lithium bank stored during freezing months, and can you share a photo of the BMS screen under an unplugged A/C or inverter load?`
      : `Are the house batteries still the factory AGM bank or upgraded to LiFePO4, and what is the current usable Ah/kWh capacity and generator hours?`;

    const drivetrainQuestion = v.has4x4
      ? `Is this unit factory ${v.drive} (please confirm on the VIN build sheet), and have transfer-case / differential fluids and 5-tire rotations been logged?`
      : `What are the 4-digit DOT tire date codes on all four tires, and has front-end alignment / transaxle service been completed on schedule?`;

    const floorplanQuestion =
      v.id === "thor-tellaro" || v.id === "thor-sequence"
        ? `Which exact floor plan is this (20L, 20U cassette, or 20Y 35-gal fresh), and does it include the optional Sky Bunk pop-top or Re(Li)able lithium pack?`
        : v.id === "coachmen-galleria" || v.id === "coachmen-nova"
          ? `Which exact floor plan is this, and does the build sheet include optional AWD (Galleria), Cozy Wrap insulation, or tank heating pads?`
          : v.id === "winnebago-solis"
            ? `Is this the 19'9" Solis 59P or 21' Solis 59PX, how is the pop-top canvas seal, and does it have the optional 5 kWh EcoFlow lithium kit?`
            : `Can you share a photo of the manufacturer window sticker / option sheet so we can confirm exact factory packages installed?`;

    return {
      id: v.id,
      label: `${displayName} (${p.modelYear} Verified Baseline)`,
      shortName: displayName,
      group: "Verified Current Lineup",
      baselinePriceUsd: v.priceFrom,
      baselinePriceLabel: v.msrp,
      baselinePriceNote: v.priceNote,
      verifiedDate: v.verifiedDate,
      driveShort: v.drive,
      hasAwd: v.has4x4,
      winterShort: v.winterRating,
      sleepsShort: `Sleeps ${v.sleepingCapacity}${
        v.sleepsMax > v.sleepingCapacity ? `–${v.sleepsMax}` : ""
      }`,
      chassisAndDrive: `${p.specs.chassis.text} · ${p.specs.drivetrain.text}`,
      houseBattery: `${p.specs.houseBattery.text}${
        p.specs.inverter.unpublished
          ? ""
          : ` · Inverter: ${p.specs.inverter.text}`
      }`,
      waterAndToilet: `Fresh: ${p.specs.freshWater.text} · Gray: ${p.specs.grayWater.text} · ${p.specs.wasteCapacity.text}`,
      lengthAndHeight: `Length: ${p.specs.exteriorLength.text} · Roof: ${p.specs.exteriorHeight.text}`,
      winterHardware: `${p.specs.winterCapability.text} — ${
        p.specs.winterCapability.subtext ?? v.winterNote
      }`,
      sleepingCapacity: `${v.sleepsDisplay}`,
      dossierHref: `/models/${v.id}`,
      dossierLabel: `Read ${v.name} Verified Dossier`,
      compareHref: `/compare?vans=${v.id},${partner}`,
      questions: [
        `1. VIN & Open Recalls: Can you share the 17-character VIN so I can check NHTSA chassis and RV campaigns before scheduling an inspection?`,
        `2. Floor Plan & Options: ${floorplanQuestion}`,
        `3. House Battery Health: ${batteryQuestion}`,
        `4. Plumbing & Winter Storage: Was the van stored indoors above freezing or winterized with RV antifreeze each winter, and do all water pumps, heaters, and tanks hold pressure with zero leaks?`,
        `5. Roof Height & Chassis Service: ${drivetrainQuestion} Also, have you measured peak roof height to the top of the A/C or rack?`,
      ],
    };
  });

  const referenceOptions: CheckerOption[] = [
    {
      id: "used-winnebago-boldt",
      label: "Used Winnebago Boldt 70KL / 70BL (2019–2023 Discontinued)",
      shortName: "Winnebago Boldt 70KL / 70BL",
      group: "Used / Custom Reference",
      baselinePriceUsd: null,
      baselinePriceLabel: "Discontinued after 2023 (Used Market Only)",
      baselinePriceNote:
        "Winnebago ended Boldt production after MY 2023; evaluate asking price against Pure3 58V lithium pack health and new 170\" Sprinter coaches ($236,822+ Galleria / $290,400 Terreno).",
      verifiedDate: "2026-12-01",
      driveShort: "RWD / 4x4",
      hasAwd: true,
      winterShort: "Four-season",
      sleepsShort: "Sleeps 2–3",
      chassisAndDrive:
        "Mercedes-Benz Sprinter 3500 EXT (170\" WB) · RWD standard, selectable 4x4 w/ Low Range optional",
      houseBattery:
        "Winnebago Pure3 (Volta 58V automotive lithium) + dedicated 58V 2nd alternator + 3,200W inverter",
      waterAndToilet:
        "Enclosed wet bath (rear bath on 70KL; mid-bath on 70BL) · Inside-envelope plumbing",
      lengthAndHeight:
        "~24 ft extended Sprinter class · Measure exact roof height w/ Coleman-Mach A/C (12-ft RV door benchmark)",
      winterHardware:
        "Heavy four-season cabin insulation, dual-pane acrylic windows, Truma Combi Eco Plus",
      sleepingCapacity:
        "70KL: 2 belted / sleeps 2 (twin/Flex Bed) · 70BL: 4 belted / sleeps 2–3",
      dossierHref: "/blog/winnebago-boldt-review",
      dossierLabel: "Read Boldt Used Inspection Guide",
      compareHref:
        "/compare?vans=coachmen-galleria,grech-terreno,airstream-interstate-24glx",
      questions: [
        "1. Pure3 58V Lithium Load Test: Will the Pure3 pack run the rooftop A/C unplugged for 20 minutes without state-of-charge cliff drops or BMS fault lights?",
        "2. Winter Storage History: How was the Pure3 battery maintained over winter—heated indoor bay or scheduled charges—and was it ever deep-discharged?",
        "3. 58V Auxiliary Alternator: Does the dedicated under-hood Pure3 second alternator ramp charging cleanly at idle/highway RPM with zero belt squeal?",
        "4. Drivetrain & Floor Plan: Is this a 70KL (2 belted seats) or 70BL (4 belted seats), and is it RWD or factory selectable 4x4 with Low Range?",
        "5. Acrylic Windows & Recalls: Are all dual-pane acrylic window latches/seals intact with zero water staining, and can you share the 17-character Sprinter VIN?",
      ],
    },
    {
      id: "custom-sportsmobile-sprinter-170",
      label: "Custom Sportsmobile Sprinter 170 EXT / 144 Conversion",
      shortName: "Sportsmobile Sprinter Custom",
      group: "Used / Custom Reference",
      baselinePriceUsd: 164400,
      baselinePriceLabel:
        "$164,400 + TT&L worked Sprinter EB AWD new benchmark",
      baselinePriceNote:
        "Sportsmobile quotes conversions excluding the base van ($75,000–$120,000 Sprinter conversion range; worked complete Sprinter EB diesel AWD example totals $164,400 before TT&L).",
      verifiedDate: "2026-11-05",
      driveShort: "RWD / 4x4 / AWD",
      hasAwd: true,
      winterShort: "Custom per-client",
      sleepsShort: "Sleeps 2–4",
      chassisAndDrive:
        "Mercedes-Benz Sprinter 144\", 170\", or 170\" EXT · RWD, 2015–2022 4x4, or 2023+ AWD",
      houseBattery:
        "Per-client spec (200Ah AGM base up to 1,600Ah lithium in 12V/24V/48V — demand exact kWh & build sheet)",
      waterAndToilet:
        "Custom per-client fresh/gray tanks & portable, cassette, or wet-bath layout",
      lengthAndHeight:
        "24 ft 2 in (290\") measured on author's 170 EXT · Verify Penthouse pop-top & A/C height (12-ft RV door benchmark)",
      winterHardware:
        "Per-client insulation & diesel/LP heating — verify tank placement (inside cabin vs. underbody)",
      sleepingCapacity:
        "2 in lower lounge/bed (+2 if equipped w/ Penthouse Pop Top, $13,000+ option)",
      dossierHref: "/blog/sportsmobile-vs-factory-class-b",
      dossierLabel: "Read Sportsmobile vs. Factory Guide",
      compareHref:
        "/compare?vans=storyteller-overland-mode,winnebago-revel,remote-vans-aegis",
      questions: [
        "1. Original Sportsmobile Build Sheet: Which Sportsmobile plant built the conversion (Huntington IN, Austin TX, Gold Canyon AZ, or pre-2020 Fresno), and do you have the itemized build sheet?",
        "2. Exact House Power (Ah & Voltage): What is the exact battery chemistry, amp-hours, voltage (12V/24V/48V), and inverter brand/wattage currently installed?",
        "3. Water & Heating Spec: What are the fresh and gray tank capacities, are the tanks inside the heated cabin, and what furnace/hot-water system is fitted?",
        "4. Roof & Garage Height: Does it have a fixed high roof or Penthouse Pop Top, and what is the measured ground-to-peak-A/C height?",
        "5. Chassis VIN & Service Logs: Can you share the 17-character Sprinter VIN, tire DOT date codes, and diesel maintenance records?",
      ],
    },
  ];

  return [...fromLedger, ...referenceOptions];
}

export default function MarketplaceSpecChecker() {
  const options = useMemo(() => buildVerifiedOptions(), []);
  const [selectedId, setSelectedId] = useState<string>("winnebago-revel");
  const [askingInput, setAskingInput] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const current = useMemo(
    () => options.find((o) => o.id === selectedId) ?? options[0],
    [options, selectedId]
  );

  const telemetry = useMemo(
    () => getVerifiedTelemetry(current.id),
    [current.id]
  );

  const parsedAsking = useMemo(() => {
    const digits = askingInput.replace(/[^0-9]/g, "");
    if (!digits) return null;
    const val = Number.parseInt(digits, 10);
    return Number.isFinite(val) && val > 0 ? val : null;
  }, [askingInput]);

  const priceDelta = useMemo(() => {
    if (parsedAsking === null) return null;
    if (current.baselinePriceUsd === null) {
      return {
        tone: "neutral" as const,
        headline: `Seller Asking: $${parsedAsking.toLocaleString("en-US")}`,
        detail: current.baselinePriceNote,
      };
    }
    const diff = parsedAsking - current.baselinePriceUsd;
    const pct = Math.abs((diff / current.baselinePriceUsd) * 100).toFixed(1);

    if (diff < 0) {
      return {
        tone: "savings" as const,
        headline: `$${Math.abs(diff).toLocaleString("en-US")} (${pct}%) below our $${current.baselinePriceUsd.toLocaleString("en-US")} verified new baseline`,
        detail: `${current.baselinePriceNote} Confirm mileage, battery health, and open VIN recalls before treating the discount as net savings.`,
      };
    }
    if (diff === 0) {
      return {
        tone: "neutral" as const,
        headline: `Matches our $${current.baselinePriceUsd.toLocaleString("en-US")} verified baseline exactly`,
        detail: current.baselinePriceNote,
      };
    }
    return {
      tone: "above" as const,
      headline: `$${diff.toLocaleString("en-US")} (${pct}%) above our $${current.baselinePriceUsd.toLocaleString("en-US")} base figure`,
      detail: `${current.baselinePriceNote} Ask for the factory window sticker to verify which floor plan or lithium/AWD options explain the higher price.`,
    };
  }, [parsedAsking, current]);

  async function handleCopyQuestions() {
    const text = [
      `Hi! Interested in your ${current.shortName} listing—could you share a few quick details?`,
      "",
      ...current.questions,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  function handleSendToConcierge() {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent<PrefillForSaleConciergeDetail>(
          PREFILL_FORSALE_CONCIERGE_EVENT,
          {
            detail: {
              modelId: current.id,
              shortName: current.shortName,
              askingPriceUsd: parsedAsking,
              priceHeadline: priceDelta?.headline,
            },
          }
        )
      );
    }
    const target = document.getElementById("buyer-alert");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const sanityCheckCtaLabel = `Get a Free Price & Spec Check on This ${
    parsedAsking ? `$${parsedAsking.toLocaleString("en-US")} ` : ""
  }${current.shortName} ↓`;

  const specTiles: {
    icon: SpecIconKind;
    title: string;
    value: string;
  }[] = [
    {
      icon: "drive",
      title: "Chassis & Drivetrain",
      value: current.chassisAndDrive,
    },
    {
      icon: "power",
      title: "House Battery & Inverter",
      value: current.houseBattery,
    },
    {
      icon: "water",
      title: "Water & Toilet Split",
      value: current.waterAndToilet,
    },
    {
      icon: "garage",
      title: "Length & Roof Clearance",
      value: current.lengthAndHeight,
    },
    {
      icon: "winter",
      title: "4-Season Plumbing",
      value: current.winterHardware,
    },
    {
      icon: "sleeps",
      title: "Sleep Rating",
      value: `Sleeps ${current.sleepingCapacity}`,
    },
  ];

  return (
    <section
      id="spec-checker"
      className="relative z-10 py-18 md:py-22 px-6 bg-sand-warm/65 text-ink border-b border-ink/14 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
              Tactical Inspection Cockpit · Free Buyer Audit
            </p>
          </div>
          <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-ink leading-[0.96] mb-3">
            Spotted A Van On Facebook Marketplace? Pull The Real Factory Specs.
          </h2>
          <p className="text-ink-muted text-sm md:text-base leading-relaxed">
            Facebook Marketplace forces camper vans into passenger-car
            dropdowns—hiding lithium kWh, fresh/gray tank splits, roof height,
            and winter plumbing. Pick the model and enter the seller&apos;s
            asking price to benchmark it live.
          </p>
        </div>

        {/* Tactical Basalt + Alpine Stone Instrument Cockpit */}
        <div className="bg-stone-card border border-ink/18 rounded-sm overflow-hidden shadow-2xl">
          {/* Basalt Input Controls Crown */}
          <div className="bg-basalt text-chalk">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-6 md:p-7 grid grid-cols-1 md:grid-cols-12 gap-5">
              <label className="md:col-span-7 block">
                <span className="block font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne mb-2">
                  01 // Select Rig Baseline
                </span>
                <select
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full bg-basalt-deep border border-white/20 rounded-sm px-4 py-3 text-chalk text-sm font-medium focus:border-signal focus:outline-none"
                >
                  <optgroup
                    label={`${COMPARE_PROFILES.length} Manufacturer-Verified Current Models`}
                  >
                    {options
                      .filter((o) => o.group === "Verified Current Lineup")
                      .map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Discontinued & Custom Benchmarks">
                    {options
                      .filter((o) => o.group === "Used / Custom Reference")
                      .map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                  </optgroup>
                </select>
              </label>

              <label className="md:col-span-5 block">
                <span className="block font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne mb-2">
                  02 // Seller&apos;s Asking Price (Optional)
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={askingInput}
                  onChange={(e) => setAskingInput(e.target.value)}
                  placeholder="e.g. $179,500"
                  className="w-full bg-basalt-deep border border-white/20 rounded-sm px-4 py-3 text-chalk font-mono text-sm font-semibold placeholder:text-chalk/40 focus:border-signal focus:outline-none"
                />
              </label>
            </div>
          </div>

          <div className="p-6 md:p-8">
            {/* Visual Header + Price Verdict Readout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
              <div className="lg:col-span-5">
                <VanVisualHeader
                  modelId={current.id}
                  aspect="16/10"
                  className="rounded-sm overflow-hidden border border-ink/16 shadow-xs"
                />
              </div>

              <div
                className={`lg:col-span-7 rounded-sm border p-5 sm:p-6 flex flex-col justify-between ${
                  priceDelta?.tone === "savings"
                    ? "bg-alpine/10 border-alpine/45"
                    : priceDelta?.tone === "above"
                      ? "bg-signal/10 border-signal/45"
                      : "bg-chalk/80 border-ink/16"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-signal-ink">
                      Verified Baseline (Checked {current.verifiedDate})
                    </p>
                    <SpecPillRow
                      surface="light"
                      items={[
                        {
                          icon: "drive",
                          label: current.driveShort,
                          highlight: current.hasAwd,
                        },
                        {
                          icon: "winter",
                          label: current.winterShort,
                          highlight: current.winterShort === "Four-season",
                        },
                        { icon: "sleeps", label: current.sleepsShort },
                      ]}
                    />
                  </div>

                  <p className="font-display font-extrabold uppercase text-2xl md:text-3xl text-ink leading-tight">
                    {priceDelta
                      ? priceDelta.headline
                      : current.baselinePriceLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1.5 leading-relaxed">
                    {priceDelta ? priceDelta.detail : current.baselinePriceNote}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 pt-4 border-t border-ink/12">
                    <SpecMeterBar
                      label="House Power"
                      icon="power"
                      valueText={telemetry.batteryShort}
                      numericValue={telemetry.batteryKwh}
                      maxValue={17}
                      tone="forest"
                      surface="light"
                    />
                    <SpecMeterBar
                      label="Fresh Water"
                      icon="water"
                      valueText={telemetry.freshShort}
                      numericValue={telemetry.freshGal}
                      maxValue={120}
                      tone="forest"
                      surface="light"
                    />
                    <SpecMeterBar
                      label="Base Price"
                      icon="price"
                      valueText={
                        current.baselinePriceUsd
                          ? `$${current.baselinePriceUsd.toLocaleString("en-US")}`
                          : "Used Only"
                      }
                      numericValue={current.baselinePriceUsd}
                      maxValue={510000}
                      tone="earth"
                      surface="light"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 mt-5">
                  <button
                    type="button"
                    onClick={handleSendToConcierge}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
                  >
                    {sanityCheckCtaLabel}
                  </button>
                  <Link
                    href={current.compareHref}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-basalt hover:bg-basalt-mid text-chalk rounded-sm transition-colors"
                  >
                    Compare Rivals &rarr;
                  </Link>
                  <Link
                    href={current.dossierHref}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-stone-card hover:bg-chalk border border-ink/25 text-ink rounded-sm transition-colors"
                  >
                    {current.dossierLabel}
                  </Link>
                </div>
              </div>
            </div>

            {/* 6 Critical Specs Facebook Leaves Blank */}
            <div className="mb-6">
              <h3 className="font-mono font-semibold text-xs tracking-[0.2em] uppercase text-ink-muted mb-3">
                The 6 Critical Specs Facebook Marketplace Leaves Blank
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {specTiles.map((tile) => (
                  <div
                    key={tile.title}
                    className="bg-chalk/75 border border-ink/14 rounded-sm p-4"
                  >
                    <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-1">
                      <SpecIcon
                        kind={tile.icon}
                        className="w-3.5 h-3.5 text-signal-ink"
                      />
                      <span>{tile.title}</span>
                    </p>
                    <p className="text-xs md:text-sm text-ink font-medium leading-snug">
                      {tile.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Expandable Messenger Script Cockpit Drawer */}
            <div className="rounded-sm border border-white/15 bg-basalt text-chalk overflow-hidden">
              <div className="p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-chalk/80">
                  <span className="font-mono font-bold uppercase tracking-wider text-champagne">
                    Messenger Inspection Script Ready
                  </span>{" "}
                  — Tailored to {current.shortName}&apos;s battery, floor-plan,
                  and recall checkpoints.
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyQuestions}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-champagne/45 text-champagne rounded-sm transition-colors cursor-pointer"
                  >
                    {copied
                      ? "Copied For Messenger ✓"
                      : "Copy 5 Questions For Seller"}
                  </button>
                  <button
                    type="button"
                    onClick={handleSendToConcierge}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
                  >
                    {sanityCheckCtaLabel}
                  </button>
                </div>
              </div>

              <details className="cockpit-drawer border-t border-white/12">
                <summary className="cursor-pointer select-none px-5 py-3 flex items-center justify-between gap-2 font-mono text-xs font-semibold tracking-[0.16em] uppercase text-champagne hover:text-chalk">
                  <span>Open &amp; Inspect All 5 Seller Questions</span>
                  <span
                    aria-hidden="true"
                    className="cockpit-plus inline-block font-mono text-lg leading-none text-signal transition-transform duration-200"
                  >
                    +
                  </span>
                </summary>
                <ul className="space-y-2 text-sm text-chalk/85 leading-relaxed px-5 pb-5 pt-2">
                  {current.questions.map((q) => (
                    <li
                      key={q}
                      className="bg-basalt-deep border border-white/12 rounded-xs px-4 py-3"
                    >
                      {q}
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
