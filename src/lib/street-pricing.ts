import { getModelPage } from "./model-pages";
import { getVerifiedTelemetry } from "./spec-telemetry";
import { formatVanName, getVehicleWing, vans, type VanModel, type VehicleWing } from "./vans";

export type PricingArchitecture = "factory-direct-net" | "dealer-discounted-msrp";

export interface TrailReadyAddOn {
  id: string;
  label: string;
  detail: string;
  costUsd: number;
  includedStandard: boolean;
  standardReason?: string;
}

export interface StreetPriceIntelligence {
  modelId: string;
  displayName: string;
  wing: VehicleWing;
  architecture: PricingArchitecture;
  architectureBadge: string;
  publishedBaseUsd: number;
  estimatedStreetLowUsd: number;
  estimatedStreetHighUsd: number;
  typicalDiscountBandLabel: string;
  pricingGuidance: string;
  addOns: TrailReadyAddOn[];
  pdiChecklist: { zone: string; check: string }[];
}

const DIRECT_NET_MAKERS = new Set([
  "Remote Vans",
  "Storyteller Overland",
  "AEONrv",
  "Supertramp Campers",
  "Rossmönster",
  "Rugged Mountain RV",
]);

const TIGHT_ALLOCATION_MAKERS = new Set([
  "Grech RV",
  "Airstream",
  "Pleasure-Way",
]);

function roundToHundred(n: number): number {
  return Math.round(n / 100) * 100;
}

function parseFeetInchesToInches(raw?: string): number | null {
  if (!raw) return null;
  const ftIn = raw.match(/(\d+)\s*'\s*(\d+(?:\.\d+)?)\s*"/);
  if (ftIn) {
    return Number(ftIn[1]) * 12 + Number(ftIn[2]);
  }
  const ftDec = raw.match(/(\d+(?:\.\d+)?)\s*ft/i);
  if (ftDec) {
    return Math.round(Number(ftDec[1]) * 12);
  }
  const ftOnly = raw.match(/(\d+)\s*'/);
  if (ftOnly) {
    return Number(ftOnly[1]) * 12;
  }
  return null;
}

export interface FloorplanGeometry {
  wing: VehicleWing;
  lengthInches: number;
  lengthLabel: string;
  widthInches: number;
  widthLabel: string;
  exteriorHeightInches: number | null;
  exteriorHeightLabel: string;
  interiorHeightInches: number | null;
  interiorHeightLabel: string;
  hasSlideOut: boolean;
  hasCabOverBunk: boolean;
  hasPopTopOption: boolean;
  hasRearGearGarage: boolean;
  bathKind: "dry-bath" | "pivoting-bath" | "wet-bath" | "fold-away-bath";
  bathLabel: string;
  bedLayout: "rear-lift-garage" | "twin-to-king" | "rear-suite" | "rear-lounge-sofa" | "cabover-plus-dinette";
  bedDayLabel: string;
  bedNightLabel: string;
}

export function resolveModelFloorplanGeometry(van: VanModel): FloorplanGeometry {
  const wing = getVehicleWing(van);
  const page = getModelPage(van.id);
  const attrs = page?.ledger.attributes ?? [];
  const getVal = (key: string) => {
    const found = attrs.find((a) => a.attribute === key);
    return found ? String(found.value) : undefined;
  };

  const extLenRaw = getVal("exteriorLength");
  const extWidthRaw = van.bodyWidth ?? getVal("exteriorWidth");
  const extHeightRaw = getVal("exteriorHeight");
  const intHeightRaw = getVal("interiorHeight");
  const bathRaw = (getVal("bathroom") ?? van.bathroom).toLowerCase();
  const slideRaw = (getVal("slideOuts") ?? "").toLowerCase();
  const sleepsRaw = `${van.sleepsDisplay} ${van.sleepsNote ?? ""}`.toLowerCase();

  const lengthInches =
    parseFeetInchesToInches(extLenRaw) ??
    (wing === "super-c-4x4" ? 350 : wing === "awd-class-c" ? 280 : 252);

  let widthInches = 79.5;
  if (extWidthRaw) {
    const inMatch = extWidthRaw.match(/(\d+(?:\.\d+)?)\s*"/);
    const ftInMatch = extWidthRaw.match(/(\d+)\s*'\s*(\d+(?:\.\d+)?)/);
    if (ftInMatch && Number(ftInMatch[1]) >= 6) {
      widthInches = Number(ftInMatch[1]) * 12 + Number(ftInMatch[2]);
    } else if (inMatch && Number(inMatch[1]) >= 70) {
      widthInches = Number(inMatch[1]);
    }
  } else if (wing === "super-c-4x4") {
    widthInches = 96;
  } else if (wing === "awd-class-c") {
    widthInches = 85.5;
  }

  const exteriorHeightInches = parseFeetInchesToInches(extHeightRaw);
  const interiorHeightInches = parseFeetInchesToInches(intHeightRaw);

  const hasSlideOut =
    slideRaw.includes("1 ") ||
    slideRaw.includes("3 slide") ||
    slideRaw.includes("full-wall") ||
    van.id === "entegra-accolade-xt-29t" ||
    van.id === "jayco-seneca-xt-29t" ||
    van.id === "dynamax-isata-5-28ss-4x4" ||
    van.id === "rugged-mountain-denali-3s";

  const hasCabOverBunk =
    sleepsRaw.includes("cab-over") ||
    sleepsRaw.includes("cabover") ||
    van.id === "rossmonster-baja" ||
    hasSlideOut;

  const hasPopTopOption =
    sleepsRaw.includes("pop-top") ||
    sleepsRaw.includes("sky bunk") ||
    van.id === "rossmonster-baja";

  const hasRearGearGarage =
    wing === "awd-class-c" ||
    [
      "winnebago-revel",
      "storyteller-overland-mode",
      "remote-vans-t45",
      "remote-vans-friday",
      "remote-vans-oasis",
      "remote-vans-aegis",
      "grand-design-lineage-vt",
      "storyteller-gxv-hilt",
      "winnebago-arka-20z",
    ].includes(van.id);

  let bathKind: FloorplanGeometry["bathKind"] = "wet-bath";
  let bathLabel = "Enclosed Wet Bath";
  if (van.bathroom === "Dry bath" || bathRaw.includes("dry bath")) {
    bathKind = "dry-bath";
    bathLabel = "Walk-In Dry Bath";
  } else if (bathRaw.includes("pivoting")) {
    bathKind = "pivoting-bath";
    bathLabel = "Pivoting Dry/Wet Bath";
  } else if (
    bathRaw.includes("halo") ||
    bathRaw.includes("stowable") ||
    bathRaw.includes("fold") ||
    van.bathroom !== "Wet bath"
  ) {
    bathKind = "fold-away-bath";
    bathLabel = "Stowable / Modular Shower";
  }

  let bedLayout: FloorplanGeometry["bedLayout"] = "rear-lounge-sofa";
  let bedDayLabel = "Rear Sofa / Lounge";
  let bedNightLabel = `Deployed Berth (${van.sleepsDisplay})`;

  if (hasSlideOut) {
    bedLayout = "rear-suite";
    bedDayLabel = "Walk-Around Bedroom Suite";
    bedNightLabel = "Queen / King Suite + Cab-Over Bunk";
  } else if (
    wing === "awd-class-c" ||
    sleepsRaw.includes("twin") ||
    van.id === "winnebago-travato"
  ) {
    bedLayout = "twin-to-king";
    bedDayLabel = "Twin Loungers Over Gear Garage";
    bedNightLabel = "Twin-to-King Flex Bed Deployed";
  } else if (
    van.id === "rossmonster-baja" ||
    van.id === "supertramp-paragon" ||
    van.id === "winnebago-arka-20z" ||
    van.id === "rugged-mountain-x12-x14"
  ) {
    bedLayout = "cabover-plus-dinette";
    bedDayLabel =
      van.id === "winnebago-arka-20z"
        ? "Rear Dinette / Barn-Door L-Track Bike Garage"
        : "Rear Dinette + Cab-Over Loft";
    bedNightLabel = "Cab-Over Queen/King + Dinette Berth";
  } else if (hasRearGearGarage) {
    bedLayout = "rear-lift-garage";
    bedDayLabel = "Raised Lift Bed / L-Track Bike Garage";
    bedNightLabel = "Lowered Transverse / Flare Bed";
  }

  return {
    wing,
    lengthInches,
    lengthLabel: extLenRaw ?? `${Math.floor(lengthInches / 12)}' ${Math.round(lengthInches % 12)}"`,
    widthInches,
    widthLabel: extWidthRaw ?? `${widthInches}"`,
    exteriorHeightInches,
    exteriorHeightLabel: extHeightRaw ?? "Not published",
    interiorHeightInches,
    interiorHeightLabel: intHeightRaw ?? "Not published",
    hasSlideOut,
    hasCabOverBunk,
    hasPopTopOption,
    hasRearGearGarage,
    bathKind,
    bathLabel,
    bedLayout,
    bedDayLabel,
    bedNightLabel,
  };
}

export function getStreetPriceIntelligence(modelId: string): StreetPriceIntelligence | null {
  const van = vans.find((v) => v.id === modelId);
  if (!van) return null;

  const wing = getVehicleWing(van);
  const tel = getVerifiedTelemetry(van.id);
  const page = getModelPage(van.id);
  const attrs = page?.ledger.attributes ?? [];
  const suspText = `${van.suspensionOptions} ${attrs.find((a) => a.attribute === "suspension")?.value ?? ""}`.toLowerCase();
  const starlinkText = `${attrs.find((a) => a.attribute === "starlink")?.value ?? ""}`.toLowerCase();

  const isDirect = DIRECT_NET_MAKERS.has(van.maker);
  const isTightAllocation = TIGHT_ALLOCATION_MAKERS.has(van.maker);

  const base = van.priceFrom;
  let low = base;
  let high = base;
  let discountLabel = "0% Fake-MSRP Markup (Net Direct / See-Through)";
  let guidance = `${van.maker} prices on a transparent factory-direct or See-Through nationwide model rather than an inflated dealer MSRP. Budget primarily for freight, destination, and state tax rather than expecting 25% lot markdowns.`;

  if (van.id === "winnebago-arka-20z") {
    low = 298000;
    high = 315000;
    discountLabel = "Typical ~$298k–$315k Std Street (~$320k–$345k Overland)";
    guidance =
      "Winnebago publishes a $331,863–$331,901 base MSRP/MAP for the 2027 ARKA 20Z (with Overland Package stickers running $345,000–$376,000). Realistic dealer street bands settle around $298,000–$315,000 standard and $320,000–$345,000 equipped with the Buckstop 41-inch Overland Package.";
  } else if (
    van.id === "rugged-mountain-denali-3s" ||
    van.id === "rugged-mountain-x12-x14"
  ) {
    discountLabel = "Factory-Direct Camper · ~$125k–$160k Used Flatbed / ~$195k–$245k New Truck";
    guidance =
      "Rugged Mountain prices 100% factory-direct out of Emmett, Idaho with zero dealer markup. Buyers have two real-world truck paths on any 550/5500+ 9-ft or 11-ft flatbed: ~$125,000–$160,000 all-in starting with a clean $20,000–$40,000 pre-owned commercial 4x4 flatbed (unbolt and upgrade chassis years later), or ~$195,000–$245,000 paired with a brand-new Class 5+ truck.";
  } else if (!isDirect) {
    if (isTightAllocation) {
      low = roundToHundred(base * 0.86);
      high = roundToHundred(base * 0.93);
      discountLabel = "Typical 7%–14% Dealer Negotiation Band";
      guidance = `${van.maker} builds lower-volume luxury coaches with tighter dealer lot inventory than mass-market OEMs. Well-negotiated street transactions typically land 7% to 14% below published MSRP depending on model-year changeover.`;
    } else {
      low = roundToHundred(base * 0.75);
      high = roundToHundred(base * 0.83);
      discountLabel = "Typical 17%–25% Dealer Lot Discount Band";
      guidance = `${van.maker} uses traditional RV dealership MSRP pricing, where advertised window stickers sit well above real closing prices. Competitive quotes across regional and national dealers routinely settle 17% to 25% below base MSRP (verify exact option packages on the VIN sticker).`;
    }
  }

  const hasUpgradedSuspension =
    suspText.includes("van compass") ||
    suspText.includes("liquidspring") ||
    suspText.includes("bds") ||
    suspText.includes("carli") ||
    suspText.includes("agile") ||
    suspText.includes("fox") ||
    suspText.includes("torsion-free");

  const kwh = tel.batteryKwh ?? 0;
  const hasHighLithium = kwh >= 8;
  const hasStarlinkInstalled =
    starlinkText.includes("factory-installed") ||
    starlinkText.includes("included") ||
    (starlinkText.includes("standard") && !starlinkText.includes("prep"));

  const addOns: TrailReadyAddOn[] = [
    {
      id: "suspension",
      label:
        wing === "super-c-4x4"
          ? "Tuned 4x4 Shocks / Anti-Sway / Lift Package"
          : "Tuned Suspension & Anti-Sway Upgrade (Agile / Van Compass)",
      detail: hasUpgradedSuspension
        ? `Factory-equipped: ${van.suspensionOptions}`
        : "Eliminates highway crosswind sway, rear sag, and washboard harshness.",
      costUsd: hasUpgradedSuspension ? 0 : wing === "super-c-4x4" ? 6500 : 5200,
      includedStandard: hasUpgradedSuspension,
      standardReason: hasUpgradedSuspension ? "Factory Standard" : undefined,
    },
    {
      id: "lithium",
      label: "Overnight Unplugged A/C Lithium Reserve (8.4–15+ kWh)",
      detail: hasHighLithium
        ? `Included out of the box (${tel.batteryShort}).`
        : `Upgrades stock ${tel.batteryShort} bank for silent generator-free cooling and pet safety.`,
      costUsd: hasHighLithium ? 0 : kwh >= 3.8 ? 5800 : 9800,
      includedStandard: hasHighLithium,
      standardReason: hasHighLithium ? "Factory Standard" : undefined,
    },
    {
      id: "starlink-comms",
      label: "Roof-Mounted 12V/48V Starlink + Cellular Temp Monitor",
      detail: hasStarlinkInstalled
        ? "Factory-installed Starlink system included standard."
        : "Flat high-efficiency roof mount, DC conversion, and pet-safety cabin temperature alert.",
      costUsd: hasStarlinkInstalled ? 0 : 1450,
      includedStandard: hasStarlinkInstalled,
      standardReason: hasStarlinkInstalled ? "Factory Standard" : undefined,
    },
    {
      id: "exterior-storage",
      label:
        wing === "class-b-van"
          ? "Rear Door Tire / Gear Carrier & Recovery Kit"
          : "Heavy-Duty Recovery, Air Compressor & Hitch Rack Kit",
      detail:
        van.id === "remote-vans-aegis" || van.id === "storyteller-gxv-hilt" || van.id === "rossmonster-baja"
          ? "Exterior armor / recovery hardware included in base build."
          : "Frees interior cabin floor space for bikes, recovery boards, and muddy trail gear.",
      costUsd:
        van.id === "remote-vans-aegis" || van.id === "storyteller-gxv-hilt" || van.id === "rossmonster-baja"
          ? 0
          : 3400,
      includedStandard:
        van.id === "remote-vans-aegis" || van.id === "storyteller-gxv-hilt" || van.id === "rossmonster-baja",
      standardReason:
        van.id === "remote-vans-aegis" || van.id === "storyteller-gxv-hilt" || van.id === "rossmonster-baja"
          ? "Factory Standard"
          : undefined,
    },
  ];

  const pdiChecklist: { zone: string; check: string }[] = [
    {
      zone: "01 // Door-Jamb OCCC Sticker",
      check: `Photograph the yellow 49 CFR § 571.110 cargo-carrying label on THIS exact VIN before signing—subtract ${Math.round((tel.freshGal ?? 30) * 8.34)} lbs for full fresh water (${tel.freshShort}) plus all passengers.`,
    },
    {
      zone:
        wing === "class-b-van"
          ? "02 // Roof Penetrations & Sliding Door Harness"
          : "02 // Front Cap, Roof Seams & Slide-Out Seals",
      check:
        wing === "class-b-van"
          ? "Inspect Dicor/Sikaflex sealant around the rooftop A/C, max-fan, and solar gland; cycle the heavy sliding door 10 times on an incline to verify smooth cable-track latching."
          : "Run a non-invasive pinless moisture meter around the front cab-over cap transition, exterior bay doors, and any slide-out wiper seals before taking delivery.",
    },
    {
      zone: "03 // Off-Grid Power & Alternator Load Test",
      check: `Unplug shore power completely: turn on the rooftop A/C or induction cooktop via inverter, then start the engine and confirm active alternator/BMS charging into the ${tel.batteryShort} bank.`,
    },
    {
      zone:
        wing === "super-c-4x4"
          ? "04 // 2-Speed 4WD Low-Range & Hub Engagement"
          : "04 // Wet-Bay Pressurization & Cold-Weather Valves",
      check:
        wing === "super-c-4x4"
          ? "On gravel or unpaved ground, verify clean shift engagement from 2H into 4H and 4L low-range (plus manual front hub locks on F-550/F-600 chassis) with zero transfer-case fault codes."
          : "Pressurize the fresh water pump for 20 minutes with dry paper towels under every PEX manifold, Nautilus valve, and cassette/shower trap; fire the cabin & water heater to full temperature.",
    },
  ];

  return {
    modelId: van.id,
    displayName: formatVanName(van.maker, van.name),
    wing,
    architecture: isDirect ? "factory-direct-net" : "dealer-discounted-msrp",
    architectureBadge: isDirect
      ? "Factory-Direct / See-Through Net Price"
      : "Dealer-Negotiated MSRP Model",
    publishedBaseUsd: base,
    estimatedStreetLowUsd: low,
    estimatedStreetHighUsd: high,
    typicalDiscountBandLabel: discountLabel,
    pricingGuidance: guidance,
    addOns,
    pdiChecklist,
  };
}
