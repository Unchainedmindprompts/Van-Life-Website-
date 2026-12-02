"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { COMPARE_PROFILES } from "@/lib/compare-data";

interface CheckerOption {
  id: string;
  label: string;
  group: "Verified Current Lineup" | "Used / Custom Reference";
  baselinePriceUsd: number | null;
  baselinePriceLabel: string;
  baselinePriceNote: string;
  verifiedDate: string;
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
      label: `${v.maker} ${v.name} (${p.modelYear} Verified Baseline)`,
      group: "Verified Current Lineup",
      baselinePriceUsd: v.priceFrom,
      baselinePriceLabel: v.msrp,
      baselinePriceNote: v.priceNote,
      verifiedDate: v.verifiedDate,
      chassisAndDrive: `${p.specs.chassis.text} · ${p.specs.drivetrain.text}`,
      houseBattery: `${p.specs.houseBattery.text}${
        p.specs.inverter.unpublished ? "" : ` · Inverter: ${p.specs.inverter.text}`
      }`,
      waterAndToilet: `Fresh: ${p.specs.freshWater.text} · Gray: ${p.specs.grayWater.text} · ${p.specs.wasteCapacity.text}`,
      lengthAndHeight: `Length: ${p.specs.exteriorLength.text} · Roof Height: ${p.specs.exteriorHeight.text}`,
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
      group: "Used / Custom Reference",
      baselinePriceUsd: null,
      baselinePriceLabel: "Discontinued after 2023 (Used Market Only)",
      baselinePriceNote:
        "Winnebago ended Boldt production after MY 2023; evaluate asking price against Pure3 58V lithium pack health and new 170\" Sprinter coaches ($236,822+ Galleria / $290,400 Terreno).",
      verifiedDate: "2026-12-01",
      chassisAndDrive:
        "Mercedes-Benz Sprinter 3500 EXT (170\" WB) · RWD standard, selectable 4x4 w/ Low Range optional",
      houseBattery:
        "Winnebago Pure3 (Volta 58V automotive lithium) + dedicated 58V 2nd alternator + 3,200W inverter",
      waterAndToilet:
        "Enclosed wet bath (rear bath on 70KL; mid-bath on 70BL) · Inside-envelope plumbing",
      lengthAndHeight:
        "~24 ft extended Sprinter class · Measure exact roof height w/ Coleman-Mach A/C (requires 12-ft RV door for safe margin)",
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
      group: "Used / Custom Reference",
      baselinePriceUsd: 164400,
      baselinePriceLabel:
        "$164,400 + TT&L worked Sprinter EB AWD new benchmark",
      baselinePriceNote:
        "Sportsmobile quotes conversions excluding the base van ($75,000–$120,000 Sprinter conversion range; worked complete Sprinter EB diesel AWD example totals $164,400 before TT&L).",
      verifiedDate: "2026-11-05",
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
      `Hi! Interested in your ${current.label.replace(/\s*\([^)]*\)/, "")} listing—could you share a few quick details?`,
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

  return (
    <section
      id="spec-checker"
      className="py-14 px-6 bg-charcoal-950 border-y border-charcoal-700 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-8">
          <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
            Free Buyer Due-Diligence Tool
          </p>
          <h2 className="font-display font-black text-2xl md:text-4xl text-sand-100 leading-tight mb-3">
            Spotted a Class B Van on Facebook Marketplace or a Dealer Lot? Pull
            the Real Factory Specs &amp; 5 Red-Flag Questions.
          </h2>
          <p className="text-sand-300 text-sm md:text-base leading-relaxed">
            Facebook Marketplace forces camper vans into passenger-car dropdowns—hiding
            lithium kWh, fresh/gray tank splits, exterior roof height, and winter
            plumbing. Pick the model below and enter the seller&apos;s asking price
            to see our manufacturer-verified baseline immediately.
          </p>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-6 md:p-8">
          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-7">
            <label className="md:col-span-7 block">
              <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
                1. Select Class B Model
              </span>
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-4 py-3 text-sand-100 text-sm font-medium focus:border-earth-500 focus:outline-none"
              >
                <optgroup label="12 Manufacturer-Verified Current Models">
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
              <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
                2. Seller&apos;s Asking Price (Optional)
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={askingInput}
                onChange={(e) => setAskingInput(e.target.value)}
                placeholder="e.g. $179,500"
                className="w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-4 py-3 text-sand-100 text-sm placeholder:text-sand-500 focus:border-earth-500 focus:outline-none"
              />
            </label>
          </div>

          {/* Price Baseline vs Asking Banner */}
          <div
            className={`rounded-xl border p-5 mb-7 ${
              priceDelta?.tone === "savings"
                ? "bg-forest-900/25 border-forest-700/70"
                : priceDelta?.tone === "above"
                  ? "bg-earth-900/25 border-earth-600/70"
                  : "bg-charcoal-800/80 border-charcoal-600"
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                  Verified New Baseline (Checked {current.verifiedDate})
                </p>
                <p className="font-display font-black text-lg md:text-xl text-sand-100">
                  {priceDelta ? priceDelta.headline : current.baselinePriceLabel}
                </p>
                <p className="text-xs text-sand-300 mt-1.5 leading-relaxed">
                  {priceDelta ? priceDelta.detail : current.baselinePriceNote}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href={current.compareHref}
                  className="px-4 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
                >
                  Compare Rivals &rarr;
                </Link>
                <Link
                  href={current.dossierHref}
                  className="px-4 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-950 hover:bg-charcoal-800 border border-charcoal-600 text-sand-200 rounded transition-colors"
                >
                  {current.dossierLabel}
                </Link>
              </div>
            </div>
          </div>

          {/* 6 Critical Specs Facebook Leaves Blank */}
          <div className="mb-8">
            <h3 className="font-display font-bold text-xs tracking-[0.22em] uppercase text-sand-400 mb-4">
              The 6 Critical Specs Facebook Marketplace Leaves Blank
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-charcoal-800/70 border border-charcoal-700 rounded-xl p-4">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                  Chassis &amp; Drivetrain
                </p>
                <p className="text-sm text-sand-100 font-medium leading-snug">
                  {current.chassisAndDrive}
                </p>
              </div>
              <div className="bg-charcoal-800/70 border border-charcoal-700 rounded-xl p-4">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                  House Battery &amp; Inverter
                </p>
                <p className="text-sm text-sand-100 font-medium leading-snug">
                  {current.houseBattery}
                </p>
              </div>
              <div className="bg-charcoal-800/70 border border-charcoal-700 rounded-xl p-4">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                  Water &amp; Toilet Architecture
                </p>
                <p className="text-sm text-sand-100 font-medium leading-snug">
                  {current.waterAndToilet}
                </p>
              </div>
              <div className="bg-charcoal-800/70 border border-charcoal-700 rounded-xl p-4">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                  Length &amp; Roof Height Status
                </p>
                <p className="text-sm text-sand-100 font-medium leading-snug">
                  {current.lengthAndHeight}
                </p>
              </div>
              <div className="bg-charcoal-800/70 border border-charcoal-700 rounded-xl p-4">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                  Winter / 4-Season Hardware
                </p>
                <p className="text-sm text-sand-100 font-medium leading-snug">
                  {current.winterHardware}
                </p>
              </div>
              <div className="bg-charcoal-800/70 border border-charcoal-700 rounded-xl p-4">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                  Manufacturer Sleep Rating
                </p>
                <p className="text-sm text-sand-100 font-medium leading-snug">
                  Sleeps {current.sleepingCapacity}
                </p>
              </div>
            </div>
          </div>

          {/* 5 Copy-Paste Messenger Questions */}
          <div className="bg-charcoal-950 border border-charcoal-700 rounded-xl p-5 md:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-sand-100">
                  5 Seller Due-Diligence Questions for Facebook Messenger
                </h3>
                <p className="text-xs text-sand-400 mt-0.5">
                  Tailored to this model&apos;s chassis, battery architecture,
                  and floor-plan traps.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyQuestions}
                className="px-4 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors shrink-0"
              >
                {copied
                  ? "Copied for Messenger ✓"
                  : "Copy 5 Questions for Seller"}
              </button>
            </div>
            <ul className="space-y-2.5 text-sm text-sand-300 leading-relaxed">
              {current.questions.map((q) => (
                <li
                  key={q}
                  className="bg-charcoal-900/80 border border-charcoal-800 rounded-lg px-4 py-2.5"
                >
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
