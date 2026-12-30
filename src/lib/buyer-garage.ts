import {
  buildPetAssessment,
  buildPowertrainAssessment,
  getChassisFamily,
  getFuelProfile,
  matchesChassisConstraint,
  matchesFuelConstraint,
  steps,
  type VehicleScope,
} from "./quiz";
import {
  activeListings,
  estimateOffGridAcHours,
  type VanListing,
} from "./listings";
import { getPayloadProfile } from "./payload-calculator";
import { POWER_KITS } from "./power-kits";
import { getVerifiedTelemetry } from "./spec-telemetry";
import { SUSPENSION_KITS } from "./suspension-kits";
import { formatVanName, vans, type VanModel } from "./vans";

export type GarageDoorLimit = "any" | "8ft" | "10ft" | "12ft";

export const GARAGE_DOOR_OPTIONS: {
  id: GarageDoorLimit;
  label: string;
  shortLabel: string;
}[] = [
  { id: "any", label: "Outdoor / No Height Limit", shortLabel: "No Door Limit" },
  { id: "8ft", label: "8-Ft Home Garage Door", shortLabel: "8-Ft Home Door" },
  { id: "10ft", label: "10-Ft Tall Garage Door", shortLabel: "10-Ft Door" },
  { id: "12ft", label: "12-Ft RV Shop Door", shortLabel: "12-Ft RV Bay" },
];

export interface SavedBuyerProfile {
  answers: Record<string, string>;
  vehicleScope: VehicleScope;
  garageDoorLimit: GarageDoorLimit;
  updatedAt: string;
}

export type GaragePinCategory =
  | "van-listing"
  | "wheels-suspension"
  | "power-solar"
  | "interior-layout"
  | "builder-idea";

export const GARAGE_PIN_CATEGORIES: {
  id: GaragePinCategory;
  label: string;
  shortLabel: string;
}[] = [
  {
    id: "van-listing",
    label: "Van / 4x4 Listing (FB Marketplace, RVTrader, Dealer)",
    shortLabel: "Van Listing",
  },
  {
    id: "wheels-suspension",
    label: "Wheels, Tires, Suspension & Exterior Armor",
    shortLabel: "Wheels & Suspension",
  },
  {
    id: "power-solar",
    label: "48V / 12V Lithium, Solar, A/C & Starlink",
    shortLabel: "Power & Climate",
  },
  {
    id: "interior-layout",
    label: "Floorplan, Galley, Bed & Pet Comfort Idea",
    shortLabel: "Interior & Layout",
  },
  {
    id: "builder-idea",
    label: "Custom Builder Reference or Shop Question",
    shortLabel: "Builder Reference",
  },
];

export interface GaragePin {
  id: string;
  url: string;
  title: string;
  imageUrl?: string;
  siteName?: string;
  priceLabel?: string;
  category: GaragePinCategory;
  note: string;
  addedVia?: "manual" | "agent" | "share-sheet" | "sample";
  createdAt: string;
}

export type AlertTriggerKey =
  | "local-rigs"
  | "builder-slots"
  | "price-drops"
  | "gear-deals";

export interface SavedAlertPreferences {
  email?: string;
  zipOrRegion: string;
  radiusMiles: "150" | "300" | "500" | "nationwide";
  triggers: AlertTriggerKey[];
  cadence: "instant-matches" | "weekly-digest";
  paused: boolean;
  updatedAt: string;
}

export interface BuyerGarageState {
  profile: SavedBuyerProfile | null;
  savedModels: string[];
  savedListings: string[];
  savedKits?: string[];
  savedPins?: GaragePin[];
  itemNotes?: Record<string, string>;
  builderNotebook?: string;
  alertPreferences?: SavedAlertPreferences | null;
}

export const EMPTY_GARAGE_STATE: BuyerGarageState = {
  profile: null,
  savedModels: [],
  savedListings: [],
  savedKits: [],
  savedPins: [],
  itemNotes: {},
  builderNotebook: "",
  alertPreferences: null,
};

export const MAX_GARAGE_ITEMS = 8;
export const MAX_GARAGE_KITS = 12;
export const MAX_GARAGE_PINS = 24;
export const MAX_NOTE_LENGTH = 500;
export const MAX_NOTEBOOK_LENGTH = 4000;

export interface VerifiedGarageKitItem {
  slug: string;
  kind: "suspension-wheels" | "power-lithium";
  name: string;
  shortName: string;
  brand: string;
  categoryLabel: string;
  priceDisplay: string;
  headlineStat: string;
  secondaryStat: string;
  platformOrVoltage: string;
  summary: string;
  honestTradeoff: string;
  founderTested: boolean;
  liftInchesMax: number;
  usableKwh: number | null;
  imageUrl: string;
  href: string;
  sourceUrl: string;
}

function resolveSuspensionKitImage(slug: string): string {
  if (slug.includes("method")) {
    return "/images/suspension/sprinter-3500-after-agile-coilover-method-901-golden-hour.webp";
  }
  if (slug.includes("agile-2wd")) {
    return "/images/suspension/agile-front-coilover-spring-upper-perch.webp";
  }
  if (slug.includes("agile")) {
    return "/images/suspension/agile-bilstein-b6-front-coilover-knuckle-install.webp";
  }
  return "/images/heroes/van-suspension-upgrade-hero.webp";
}

export function getVerifiedGarageKitCatalog(): VerifiedGarageKitItem[] {
  const suspensionItems: VerifiedGarageKitItem[] = SUSPENSION_KITS.map((k) => ({
    slug: k.slug,
    kind: "suspension-wheels",
    name: k.name,
    shortName: k.shortName,
    brand: k.brand,
    categoryLabel: k.categoryLabel,
    priceDisplay: k.partsDisplay,
    headlineStat: k.liftLabel,
    secondaryStat: k.installedDisplay,
    platformOrVoltage: k.platformFit,
    summary: k.summary,
    honestTradeoff: k.honestTradeoff,
    founderTested: Boolean(k.founderTested),
    liftInchesMax: k.liftInchesMax,
    usableKwh: null,
    imageUrl: resolveSuspensionKitImage(k.slug),
    href: `/systems/van-suspension#${k.slug}`,
    sourceUrl: k.sourceUrl,
  }));

  const powerItems: VerifiedGarageKitItem[] = POWER_KITS.map((p) => ({
    slug: p.slug,
    kind: "power-lithium",
    name: p.name,
    shortName: p.shortName,
    brand: p.brand,
    categoryLabel: p.architecture,
    priceDisplay: p.priceDisplay,
    headlineStat: `${p.usableKwh} kWh Usable`,
    secondaryStat: p.inverterLabel,
    platformOrVoltage: `${p.voltageLabel}${p.coldWeatherSelfHeating ? " · Self-Heating" : ""}`,
    summary: p.bestFor[0] ?? p.expandableLabel,
    honestTradeoff: p.honestTradeoff,
    founderTested: false,
    liftInchesMax: 0,
    usableKwh: p.usableKwh,
    imageUrl: "/images/heroes/van-48v-power-system-hero.webp",
    href: `/systems/off-grid-power-kits#${p.slug}`,
    sourceUrl: p.sourceUrl,
  }));

  return [...suspensionItems, ...powerItems];
}

export function getVerifiedGarageKitBySlug(
  slug: string
): VerifiedGarageKitItem | undefined {
  return getVerifiedGarageKitCatalog().find((item) => item.slug === slug);
}

export function evaluateKitPersonalFit(
  kitOrSlug: VerifiedGarageKitItem | string,
  profile: SavedBuyerProfile | null | undefined
): { status: "win" | "caution" | "neutral"; label: string; detail: string } {
  const kit =
    typeof kitOrSlug === "string"
      ? getVerifiedGarageKitBySlug(kitOrSlug)
      : kitOrSlug;
  if (!kit) {
    return {
      status: "neutral",
      label: "Verified Hardware",
      detail: "Primary-source audited aftermarket component.",
    };
  }

  if (kit.kind === "suspension-wheels") {
    if (profile?.garageDoorLimit === "10ft" && kit.liftInchesMax >= 1.25) {
      return {
        status: "caution",
        label: `10-Ft Door Alert (+${kit.liftInchesMax}" Max Lift)`,
        detail: `Adding ~${kit.liftInchesMax}" of suspension lift can push 9' 11"–10' 0" Sprinter/Transit roofs past your saved 10-ft door header—measure clearance first.`,
      };
    }
    if (profile?.garageDoorLimit === "8ft") {
      return {
        status: "caution",
        label: "High-Roof Rigs Exceed 8-Ft Doors",
        detail: "Plan outdoor parking or a 10–12 ft RV bay regardless of suspension choice.",
      };
    }
    const chassisPref = profile?.answers.chassis;
    const fitLower = kit.platformOrVoltage.toLowerCase();
    if (
      (chassisPref === "sprinter-only" &&
        !fitLower.includes("sprinter")) ||
      (chassisPref === "ford-only" && !fitLower.includes("transit")) ||
      (chassisPref === "promaster-only" && !fitLower.includes("promaster"))
    ) {
      return {
        status: "caution",
        label: "Check Chassis Compatibility",
        detail: `Engineered for ${kit.platformOrVoltage}—verify SKU against your saved chassis filter.`,
      };
    }
    return {
      status: "win",
      label: kit.founderTested
        ? "Founder-Tested Upgrade · Clears 12-Ft Bay"
        : kit.liftInchesMax === 0
          ? "Zero Roof-Height Penalty"
          : "Verified Ride & Stability Upgrade",
      detail:
        kit.liftInchesMax === 0
          ? "Adds 0 inches to overall roof height while firming load and crosswind control."
          : `Adds up to ${kit.liftInchesMax}" of stance while clearing a 12-ft RV shop door comfortably.`,
    };
  }

  // Power & Lithium kit evaluation
  const kwh = kit.usableKwh ?? 0;
  if (profile?.answers.pets === "unplugged-ac-safety") {
    if (kwh >= 10) {
      return {
        status: "win",
        label: `Multi-Hour Pet A/C Reserve (${kwh} kWh)`,
        detail: `Supports ${estimateOffGridAcHours(kwh)} on battery power for warm trailhead stops (always pair with a cellular temp monitor).`,
      };
    }
    if (kwh >= 5) {
      return {
        status: "win",
        label: `Capable Off-Grid A/C Window (${kwh} kWh)`,
        detail: `Supports ${estimateOffGridAcHours(kwh)}—expandable if you need full-day unplugged pet cooling.`,
      };
    }
    return {
      status: "caution",
      label: `Limited Pet A/C Capacity (${kwh} kWh)`,
      detail: "Sized for 12V house loads and short inverter bursts rather than sustained unplugged rooftop air conditioning.",
    };
  }

  if (
    profile?.answers.winter === "serious" &&
    !kit.platformOrVoltage.includes("Self-Heating")
  ) {
    return {
      status: "caution",
      label: "Mount Inside Heated Cabin For Winter",
      detail: "Verify internal BMS heating or install inside heated living space so cells stay above 32°F for winter charging.",
    };
  }

  return {
    status: "win",
    label: `${kit.headlineStat} · ${kit.categoryLabel}`,
    detail: `Supports ${estimateOffGridAcHours(kwh)} of estimated off-grid A/C runtime.`,
  };
}

export interface PersonalFitWin {
  label: string;
  detail: string;
}

export interface PersonalFitWatchOut {
  severity: "conflict" | "tradeoff";
  label: string;
  detail: string;
}

export type PersonalFitTier = "strong-fit" | "tradeoff-fit" | "hard-conflict";

export interface PersonalFitEvaluation {
  subjectId: string;
  subjectName: string;
  tier: PersonalFitTier;
  badgeLabel: string;
  verdict: string;
  conflictCount: number;
  tradeoffCount: number;
  fitScore: number;
  wins: PersonalFitWin[];
  watchOuts: PersonalFitWatchOut[];
}

/**
 * Verified exterior roof heights (in inches) across our verified model ledger.
 * `null` indicates the builder does not publish exterior height (Supertramp).
 */
const MODEL_ROOF_HEIGHT_INCHES: Record<string, number | null> = {
  "thor-tellaro": 114, // 9' 6"
  "winnebago-solis": 113, // 9' 0"–9' 5"
  "thor-sequence": 114, // 9' 6"
  "coachmen-nova": 112, // 9' 4"
  "winnebago-travato": 112, // 9' 4"
  "storyteller-overland-mode": 120, // 10' 0"
  "winnebago-revel": 120, // 10' 0"
  "coachmen-galleria": 114, // 9' 6"
  "grech-terreno": 121, // 10' 1"
  "airstream-interstate-24glx": 117, // 9' 9"
  "remote-vans-t45": 124, // High-roof Sprinter AWD + rooftop A/C (12-ft door class)
  "remote-vans-friday": 125, // High-roof Sprinter AWD + rack/A/C (12-ft door class)
  "remote-vans-oasis": 125, // High-roof Sprinter AWD + rack/A/C (12-ft door class)
  "remote-vans-aegis": 126, // High-roof Sprinter AWD + VC 4.3 + rack (12-ft door class)
  "thor-palladium": 124, // 10' 4"
  "pleasure-way-ontour-22": 120, // 10' 0"
  "grand-design-lineage-vt": 122, // 9' 11"–10' 2"
  "entegra-expanse": 120, // 10' 0"
  "coachmen-beyond": 119, // 9' 11"
  "winnebago-ekko-22a": 126, // 10' 6"
  "winnebago-ekko-23b": 131, // 10' 11"
  aeonrv: 120, // ~10' 0"
  "aeonrv-ext": 120, // ~10' 0"
  "tiffin-open-trail-25ao": 134, // 11' 2"
  "supertramp-paragon": null, // Ext. height not published (F-350 4x4 on 35" tires -> 12-ft bay class)
  "supertramp-megatron": null, // Production hiatus (F-550 on 41" tires -> 14-ft bay class)
  "rossmonster-baja": 119, // 9' 11" lowered pop-top
  "storyteller-gxv-hilt": 151, // 12' 7" (requires 14-ft bay)
  "entegra-condor-22t": 133, // 11' 1" (requires 12-ft RV shop door)
  "entegra-condor-23s": 135, // 11' 3" (requires 12-ft RV shop door)
  "jayco-granite-ridge-22t": 133, // 11' 1" (requires 12-ft RV shop door)
  "entegra-accolade-xt-29t": 150, // 12' 6" (requires 14-ft bay)
  "jayco-seneca-xt-29t": 150, // 12' 6" (requires 14-ft bay)
  "dynamax-isata-5-28ss-4x4": 148, // 12' 4" (requires 14-ft bay)
  "rugged-mountain-denali-3s": 156, // ~13' 0" mounted on Class 5 4x4 flatbed (requires 14-ft bay)
  "winnebago-arka-20z": 141, // 11' 9" (clears 12-ft RV shop door!)
  "rugged-mountain-x12-x14": 150, // ~12' 6" mounted on Class 5 4x4 flatbed (requires 14-ft bay)
};

const BUDGET_LIMIT_MAP: Record<string, { max: number; label: string }> = {
  under150: { max: 150000, label: "$150,000" },
  "150to200": { max: 200000, label: "$200,000" },
  "200to275": { max: 275000, label: "$275,000" },
  "275plus": { max: Number.POSITIVE_INFINITY, label: "$275,000+" },
};

function formatInchesAsFeet(inches: number): string {
  const ft = Math.floor(inches / 12);
  const rem = Math.round(inches % 12);
  return `${ft}' ${rem}"`;
}

export function hasActiveBuyerProfile(
  profile: SavedBuyerProfile | null | undefined
): profile is SavedBuyerProfile {
  if (!profile) return false;
  return (
    Object.keys(profile.answers).length > 0 ||
    profile.garageDoorLimit !== "any"
  );
}

/**
 * Produces 3–6 concise human-readable chips summarizing a buyer's saved preferences
 * so both spouses/friends immediately see what criteria are driving the verdict.
 */
export function summarizeSavedProfileChips(
  profile: SavedBuyerProfile
): string[] {
  const chips: string[] = [];
  const a = profile.answers;

  if (a.party === "solo") chips.push("Solo Sleeper");
  else if (a.party === "couple") chips.push("Sleeps 2");
  else if (a.party === "group") chips.push("Sleeps 3+");

  if (a.pets === "unplugged-ac-safety") chips.push("Pets · Unplugged A/C");
  else if (a.pets === "large-or-multi-dogs") chips.push("Large / Multi Dogs");
  else if (a.pets === "small-pet-with-us") chips.push("Small Pet");

  if (a.winter === "serious") chips.push("4-Season Winter");
  else if (a.winter === "occasional") chips.push("Shoulder Cold");

  if (a.chassis === "sprinter-only") chips.push("Sprinter Only");
  else if (a.chassis === "no-sprinter") chips.push("Ford / Ram Only");
  else if (a.chassis === "ford-only") chips.push("Ford Only");
  else if (a.chassis === "promaster-only") chips.push("ProMaster Only");

  if (a.fuel === "gas-only") chips.push("Gas Only");
  else if (a.fuel === "diesel-only") chips.push("Diesel Only");
  else if (a.fuel === "short-trips-lean-gas") chips.push("Short Trips · Lean Gas");
  else if (a.fuel === "highway-passes-lean-diesel")
    chips.push("Long Hauls · Lean Diesel");

  if (a.bathroom === "full") chips.push("Wet Bath Req.");

  if (a.budget === "under150") chips.push("Under $150k");
  else if (a.budget === "150to200") chips.push("$150k–$200k");
  else if (a.budget === "200to275") chips.push("$200k–$275k");
  else if (a.budget === "275plus") chips.push("$275k+");

  if (profile.garageDoorLimit !== "any") {
    const doorOpt = GARAGE_DOOR_OPTIONS.find(
      (g) => g.id === profile.garageDoorLimit
    );
    if (doorOpt) chips.push(doorOpt.shortLabel);
  }

  return chips.slice(0, 7);
}

interface WeightedWin extends PersonalFitWin {
  weight: number;
}

interface WeightedWatchOut extends PersonalFitWatchOut {
  weight: number;
}

function evaluateGarageDoorFit(
  roofHeightInches: number | null,
  fallbackNeeds14Ft: boolean,
  limit: GarageDoorLimit
): { win?: WeightedWin; watchOut?: WeightedWatchOut } {
  if (limit === "any") return {};

  if (limit === "8ft") {
    if (roofHeightInches !== null && roofHeightInches <= 92) {
      return {
        win: {
          weight: 90,
          label: "Fits Your 8-Ft Home Garage",
          detail: `Verified ${formatInchesAsFeet(roofHeightInches)} peak roof clears a standard 8-ft residential door.`,
        },
      };
    }
    return {
      watchOut: {
        severity: "conflict",
        weight: 96,
        label: "Won't Fit Your 8-Ft Home Garage",
        detail:
          roofHeightInches !== null
            ? `At ${formatInchesAsFeet(roofHeightInches)} tall, this high-roof rig exceeds an 8-ft door (~7' 8" usable opening)—plan outdoor storage or a 10–12 ft bay.`
            : "High-clearance overland truck height exceeds an 8-ft residential garage door—plan outdoor or 12–14 ft shop storage.",
      },
    };
  }

  if (limit === "10ft") {
    if (roofHeightInches === null) {
      return {
        watchOut: {
          severity: fallbackNeeds14Ft ? "conflict" : "tradeoff",
          weight: fallbackNeeds14Ft ? 95 : 68,
          label: fallbackNeeds14Ft
            ? "Exceeds Your 10-Ft Garage Limit"
            : "Verify Roof Height Before Pulling Into a 10-Ft Door",
          detail: fallbackNeeds14Ft
            ? "Heavy-duty 4x4 expedition truck height requires a 14-ft commercial bay."
            : "Factory does not publish exact exterior height with tires/A/C—measure physical roof clearance against your 10-ft door apron.",
        },
      };
    }
    if (roofHeightInches <= 117) {
      return {
        win: {
          weight: 88,
          label: "Clears Your 10-Ft Garage Door",
          detail: `At ${formatInchesAsFeet(roofHeightInches)} tall, it clears a 10-ft door with comfortable apron margin.`,
        },
      };
    }
    if (roofHeightInches <= 120) {
      return {
        watchOut: {
          severity: "tradeoff",
          weight: 72,
          label: "Zero-Margin Fit Under a 10-Ft Door",
          detail: `Published at ${formatInchesAsFeet(roofHeightInches)}—a 10-ft door's weather seal and sloped driveway apron often leave 118"–119" usable. Measure physical roof height first.`,
        },
      };
    }
    return {
      watchOut: {
        severity: "conflict",
        weight: 95,
        label: "Too Tall For Your 10-Ft Garage Door",
        detail: `Published at ${formatInchesAsFeet(roofHeightInches)} tall—requires a 12-ft RV shop door${roofHeightInches > 140 ? " (14-ft bay for this truck)" : ""} or outdoor parking.`,
      },
    };
  }

  // 12-ft RV shop door
  if (fallbackNeeds14Ft || (roofHeightInches !== null && roofHeightInches > 142)) {
    return {
      watchOut: {
        severity: "conflict",
        weight: 95,
        label: "Exceeds Even a 12-Ft RV Shop Door",
        detail: `${roofHeightInches ? `${formatInchesAsFeet(roofHeightInches)} peak height` : "Lifted Class 5 4x4 height"} requires a 14-ft commercial overhead door.`,
      },
    };
  }
  return {
    win: {
      weight: 76,
      label: "Clears Your 12-Ft RV Shop Bay",
      detail: `${roofHeightInches ? `${formatInchesAsFeet(roofHeightInches)} peak height` : "Sub-12-ft profile"} rolls cleanly under a 12-ft RV shop door for indoor storage.`,
    },
  };
}

function finalizeEvaluation(
  subjectId: string,
  subjectName: string,
  rawWins: WeightedWin[],
  rawWatchOuts: WeightedWatchOut[],
  baseScore: number
): PersonalFitEvaluation {
  const sortedWins = [...rawWins]
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 2)
    .map(({ label, detail }) => ({ label, detail }));

  const sortedWatchOuts = [...rawWatchOuts]
    .sort((a, b) => {
      if (a.severity !== b.severity) {
        return a.severity === "conflict" ? -1 : 1;
      }
      return b.weight - a.weight;
    })
    .slice(0, 2)
    .map(({ severity, label, detail }) => ({ severity, label, detail }));

  const allConflicts = rawWatchOuts.filter((w) => w.severity === "conflict");
  const allTradeoffs = rawWatchOuts.filter((w) => w.severity === "tradeoff");

  const conflictCount = allConflicts.length;
  const tradeoffCount = allTradeoffs.length;

  let tier: PersonalFitTier;
  let badgeLabel: string;
  let verdict: string;

  if (conflictCount > 0) {
    tier = "hard-conflict";
    badgeLabel =
      conflictCount === 1 ? "1 Hard Conflict" : `${conflictCount} Hard Conflicts`;
    const topConflict = sortedWatchOuts[0];
    verdict =
      conflictCount === 1 && topConflict
        ? `1 hard conflict with your saved profile: ${topConflict.label.toLowerCase()}.`
        : `${conflictCount} hard conflicts against your saved must-haves—review before touring.`;
  } else if (tradeoffCount > 0) {
    tier = "tradeoff-fit";
    badgeLabel =
      tradeoffCount === 1 ? "Strong Fit · 1 Tradeoff" : "Solid Fit · Weigh Tradeoffs";
    verdict =
      tradeoffCount === 1
        ? "Fits your core requirements well, with 1 real-world tradeoff to weigh."
        : "Matches your hard must-haves, with a couple practical tradeoffs to weigh.";
  } else {
    tier = "strong-fit";
    badgeLabel = "Strong Profile Match";
    verdict =
      "Clean match across your saved crew, drivetrain, climate, and storage profile.";
  }

  const fitScore =
    baseScore - conflictCount * 45 - Math.min(tradeoffCount, 3) * 10;

  return {
    subjectId,
    subjectName,
    tier,
    badgeLabel,
    verdict,
    conflictCount,
    tradeoffCount,
    fitScore,
    wins: sortedWins,
    watchOuts: sortedWatchOuts,
  };
}

/**
 * Evaluates any of our verified models against a buyer's saved preferences,
 * strictly enforcing the calm "1 Verdict + Max 2 Wins + Max 2 Watch-Outs" rule.
 */
export function evaluateModelPersonalFit(
  vanOrId: VanModel | string,
  profile: SavedBuyerProfile
): PersonalFitEvaluation | null {
  const van =
    typeof vanOrId === "string"
      ? vans.find((v) => v.id === vanOrId)
      : vanOrId;
  if (!van || !hasActiveBuyerProfile(profile)) return null;

  const a = profile.answers;
  const tel = getVerifiedTelemetry(van.id);
  const payload = getPayloadProfile(van.id);
  const kwh = tel.batteryKwh ?? 0;
  const family = getChassisFamily(van);
  const fuelProfile = getFuelProfile(van);
  const displayName = formatVanName(van.maker, van.name);

  const wins: WeightedWin[] = [];
  const watchOuts: WeightedWatchOut[] = [];
  let score = 100;

  // 0. Production availability check
  if (van.orderStatus === "production-hiatus") {
    watchOuts.push({
      severity: "conflict",
      weight: 99,
      label: "New Factory Orders Currently Paused",
      detail: `${displayName} is currently on production hiatus—shop pre-owned units or active production alternatives.`,
    });
  }

  // 1. Vehicle scope preference (Class B vs. 4x4 Crossover/Truck)
  if (
    profile.vehicleScope === "class-b-van" &&
    van.vehicleType === "crossover-truck"
  ) {
    watchOuts.push({
      severity: "tradeoff",
      weight: 64,
      label: "Wider Composite Body Than a Pure Class B Van",
      detail: `At ${van.bodyWidth ?? '84"+'} wide, it trades standard cargo-van parking agility for deeper tanks and insulation.`,
    });
  } else if (
    profile.vehicleScope === "crossover-truck" &&
    van.vehicleType === "class-b-van"
  ) {
    watchOuts.push({
      severity: "tradeoff",
      weight: 60,
      label: "Narrower Steel Cargo-Van Envelope",
      detail:
        "Easier to park anywhere, though tank capacities and wall R-values are smaller than composite 4x4 crossovers.",
    });
  }

  // 2. Garage door height physics
  const roofHeight =
    van.id in MODEL_ROOF_HEIGHT_INCHES
      ? MODEL_ROOF_HEIGHT_INCHES[van.id]
      : null;
  const garageEval = evaluateGarageDoorFit(
    roofHeight,
    van.id === "storyteller-gxv-hilt" || van.id === "supertramp-megatron",
    profile.garageDoorLimit
  );
  if (garageEval.win) {
    wins.push(garageEval.win);
    score += 8;
  }
  if (garageEval.watchOut) {
    watchOuts.push(garageEval.watchOut);
  }

  // 3. Sleeping capacity
  if (a.party === "group") {
    if (van.sleepsMax >= 3) {
      wins.push({
        weight: 92,
        label: `Sleeps Your Group (${van.sleepingCapacity} Berths)`,
        detail: `${van.sleepsNote ? `${van.sleepsNote}—` : ""}no aftermarket cab-bunk workaround required for 3+ sleepers.`,
      });
      score += 12;
    } else {
      watchOuts.push({
        severity: "conflict",
        weight: 98,
        label: `Sleeps ${van.sleepsMax} Standard (You Need 3+)`,
        detail:
          "Built around a 2-sleeper floor plan—accommodating 3–4 requires an aftermarket front-cab bunk or choosing a pop-top / 4-berth model.",
      });
    }
  } else if (a.party === "couple" && van.sleepsMax >= 2) {
    wins.push({
      weight: 56,
      label: "Dedicated 2-Person Sleeping Layout",
      detail: `Sleeps ${van.sleepingCapacity} without sacrificing galley or aisle storage to unused extra bunks.`,
    });
    score += 5;
  }

  // 4. Pet travel & unplugged A/C safety
  if (a.pets && a.pets !== "no-pets") {
    const pet = buildPetAssessment(van, a);
    if (a.pets === "unplugged-ac-safety") {
      if (kwh >= 8) {
        wins.push({
          weight: 95,
          label: `Pet-Safe Unplugged A/C (${tel.batteryShort})`,
          detail: `${tel.batteryShort} lithium supports ${estimateOffGridAcHours(kwh).replace(/^~/, "roughly ")} at warm trailheads (always pair with a cellular temp alarm).`,
        });
        score += 16;
      } else if (kwh >= 3.5) {
        watchOuts.push({
          severity: "tradeoff",
          weight: 80,
          label: `Short Base Unplugged A/C Window (${tel.batteryShort})`,
          detail:
            "Base lithium bank covers ~2–4 hours of unplugged A/C; option the expanded factory lithium upgrade if pets wait inside the van at stops.",
        });
      } else {
        watchOuts.push({
          severity: "conflict",
          weight: 97,
          label: `Stock ${tel.batteryShort} Cannot Run Unplugged Pet A/C`,
          detail:
            "AGM lead-acid batteries (~1.5–2.2 kWh usable) cannot power rooftop A/C off-grid—requires shore power or a lithium package upgrade.",
        });
      }
    } else if (a.pets === "large-or-multi-dogs") {
      if (kwh >= 5) {
        wins.push({
          weight: 86,
          label: `Strong Dog-Cooling & Water Reserve (${tel.batteryShort})`,
          detail: `${tel.batteryShort} power plus ${tel.freshShort} fresh water for trailhead paw rinses.`,
        });
        score += 10;
      } else if (pet?.status === "caution") {
        watchOuts.push({
          severity: "tradeoff",
          weight: 74,
          label: `Base ${tel.batteryShort} Limits Off-Grid Pet Cooling`,
          detail:
            "Fine when plugged into campground hookups, but upgrade to lithium if your dogs ever wait inside unplugged.",
        });
      }
    } else if (kwh >= 8) {
      wins.push({
        weight: 68,
        label: `Quiet Off-Grid Climate Reserve (${tel.batteryShort})`,
        detail: `Runs cabin climate control silently on battery without waking your pet with a generator.`,
      });
      score += 6;
    }
  }

  // 5. Chassis & dealership service constraint
  if (a.chassis && a.chassis !== "any") {
    if (matchesChassisConstraint(van, a.chassis)) {
      const chassisLabel =
        a.chassis === "sprinter-only"
          ? "Matches Your Mercedes Sprinter Requirement"
          : a.chassis === "ford-only"
            ? "Matches Your Ford Platform & Service Preference"
            : a.chassis === "promaster-only"
              ? "Matches Your Ram ProMaster Cabin Preference"
              : `Zero-Sprinter Domestic Service (${family === "transit" || family === "ford-truck" ? "Ford" : "Ram"})`;
      wins.push({
        weight: 90,
        label: chassisLabel,
        detail:
          family === "sprinter"
            ? `${van.chassis} with factory torque-on-demand AWD availability and deep overland aftermarket support.`
            : `Built on ${van.chassis} for straightforward domestic dealership parts and repair coverage.`,
      });
      score += 12;
    } else {
      watchOuts.push({
        severity: "conflict",
        weight: 96,
        label: "Conflicts With Your Chassis Filter",
        detail: `Built on ${van.chassis}, whereas your saved profile specifies ${
          a.chassis === "sprinter-only"
            ? "Mercedes-Benz Sprinter only"
            : a.chassis === "ford-only"
              ? "Ford platforms only"
              : a.chassis === "promaster-only"
                ? "Ram ProMaster only"
                : "non-Sprinter domestic Ford/Ram service only"
        }.`,
      });
    }
  }

  // 6. Gas vs. Diesel & weekly driving duty cycle
  if (a.fuel) {
    if (!matchesFuelConstraint(van, a.fuel)) {
      watchOuts.push({
        severity: "conflict",
        weight: 94,
        label:
          a.fuel === "gas-only"
            ? "Turbo-Diesel Only (You Selected Gasoline Only)"
            : "Gasoline Only (You Selected Turbo-Diesel Only)",
        detail:
          a.fuel === "gas-only"
            ? "Every new U.S. Sprinter and Class 5 Ram 5500 is turbo-diesel—cross-shop Ford Transit AWD or F-350 7.3L V8 for regular gasoline."
            : "North American Ford Transit and Ram ProMaster rigs run exclusively on gasoline—look at Sprinter or Super Duty 6.7L for diesel.",
      });
    } else {
      const pt = buildPowertrainAssessment(van, a);
      const isShortTripProfile =
        a.fuel === "short-trips-lean-gas" ||
        (a.fuel === "auto-duty" && a.usage === "weekend");
      const isLongHaulProfile =
        a.fuel === "highway-passes-lean-diesel" || a.fuel === "diesel-only";

      if (fuelProfile === "diesel-only" && isShortTripProfile) {
        watchOuts.push({
          severity: "tradeoff",
          weight: 79,
          label: "Diesel Needs Periodic Highway Regen Drives",
          detail:
            "Modern diesel soot filters dislike constant 10-min cold errands—mix in a 30–45 min steady 55–70 MPH highway drive every couple weeks.",
        });
      } else if (
        (fuelProfile === "gas-only" || fuelProfile === "gas-or-diesel") &&
        isShortTripProfile
      ) {
        wins.push({
          weight: 84,
          label: "Worry-Free Gasoline For Short Local Drives",
          detail:
            "No diesel exhaust filter or DEF fluid—handles quick grocery runs, school drop-offs, and cold weekend starts cleanly.",
        });
        score += 10;
      } else if (
        (fuelProfile === "diesel-only" || fuelProfile === "gas-or-diesel") &&
        isLongHaulProfile
      ) {
        wins.push({
          weight: 85,
          label: "Turbo-Diesel Mountain Torque & Highway Range",
          detail:
            pt?.badge
              ? `${pt.badge} pulls 10,000-ft passes effortlessly with strong highway MPG and resale.`
              : "Low-RPM turbo-diesel torque excels on mountain passes, long highway legs, and 5-to-10-year resale.",
        });
        score += 10;
      } else if (family === "promaster" && isLongHaulProfile) {
        watchOuts.push({
          severity: "tradeoff",
          weight: 66,
          label: "Naturally Aspirated Gas V6 at High Altitude",
          detail:
            "Non-turbo 3.6L V6 loses ~3% power per 1,000 ft of elevation—expect higher RPMs on 10,000-ft Western passes than a twin-turbo Sprinter or EcoBoost Transit.",
        });
      }
    }
  }

  // 7. Real winter / four-season camping
  if (a.winter === "serious") {
    if (van.winterRating === "Four-season") {
      wins.push({
        weight: 89,
        label: "True Four-Season Cold-Weather Plumbing",
        detail: van.winterNote,
      });
      score += 12;
    } else {
      watchOuts.push({
        severity: "tradeoff",
        weight: 82,
        label: `${van.winterRating} Plumbing For Sub-Freezing Trips`,
        detail: `${van.winterNote} Expect to winterize tanks during sustained deep-freeze ski trips.`,
      });
    }
  }

  // 8. Bathroom requirement
  if (a.bathroom === "full") {
    if (van.bathroom === "Dry bath") {
      wins.push({
        weight: 84,
        label: "Full Residential Walk-In Dry Bath Included",
        detail:
          "Separate walk-in shower and dry porcelain flush toilet exceed standard wet-bath comfort.",
      });
      score += 10;
    } else if (van.bathroom === "Wet bath") {
      wins.push({
        weight: 78,
        label: "Enclosed Rigid Wet Bath Included",
        detail:
          "Meets your non-negotiable requirement for an enclosed indoor shower and toilet.",
      });
      score += 8;
    } else {
      watchOuts.push({
        severity: "conflict",
        weight: 93,
        label: `No Permanent Enclosed Wet Bath (${van.bathroom})`,
        detail:
          "Uses a flexible/fold-away shower and portable or cassette toilet to free up open cabin floor space.",
      });
    }
  } else if (
    (a.bathroom === "flexible" || a.bathroom === "minimal") &&
    van.bathroom !== "Wet bath"
  ) {
    wins.push({
      weight: 64,
      label: "Open Cabin Floor Without a Permanent Bath Box",
      detail:
        "Skipping a rigid wet-bath closet opens noticeably more living aisle, gear-garage, and sightline room.",
    });
    score += 5;
  }

  // 9. Off-road / terrain capability
  if (a.terrain === "offroad" || a.priority === "offroad") {
    if (
      van.has4x4 &&
      (van.offRoadCapability === "Very High" ||
        van.offRoadCapability === "High")
    ) {
      wins.push({
        weight: 83,
        label: `${van.drive} Backcountry Traction (${van.offRoadCapability})`,
        detail: van.offroadNote,
      });
      score += 10;
    } else if (!van.has4x4) {
      watchOuts.push({
        severity: a.terrain === "offroad" ? "conflict" : "tradeoff",
        weight: a.terrain === "offroad" ? 91 : 75,
        label: `2WD (${van.drive}) On Technical 4WD Routes`,
        detail:
          "Lacks AWD/4x4 traction and transfer-case clearance for steep, loose backcountry two-tracks.",
      });
    }
  }

  // 10. Budget ceiling check
  const budgetCfg = a.budget ? BUDGET_LIMIT_MAP[a.budget] : undefined;
  if (budgetCfg && Number.isFinite(budgetCfg.max)) {
    const over = van.priceFrom - budgetCfg.max;
    if (over <= 0) {
      const cushion = budgetCfg.max - van.priceFrom;
      wins.push({
        weight: cushion >= 15000 ? 81 : 72,
        label: `Inside Your ${budgetCfg.label} Budget Ceiling`,
        detail:
          cushion >= 10000
            ? `Starts at ${van.priceRange}—leaving ~$${Math.round(cushion / 1000)}k of headroom below your ${budgetCfg.label} cap.`
            : `Verified base price (${van.priceRange}) lands inside your ${budgetCfg.label} target.`,
      });
      score += 10;
    } else if (over <= budgetCfg.max * 0.12) {
      watchOuts.push({
        severity: "tradeoff",
        weight: 77,
        label: `Starts $${over.toLocaleString("en-US")} Over Your ${budgetCfg.label} Target`,
        detail: `New MSRP starts at ${van.priceRange} (~${Math.round((over / budgetCfg.max) * 100)}% stretch), or shop a 1–2 year pre-owned unit inside budget.`,
      });
    } else {
      watchOuts.push({
        severity: "conflict",
        weight: 88,
        label: `Starts $${over.toLocaleString("en-US")} Above Your ${budgetCfg.label} Limit`,
        detail: `Verified new starting price is ${van.priceRange}—target pre-owned inventory if ${budgetCfg.label} is a hard cap.`,
      });
    }
  }

  // 11. Fallback high-signal win or honest tradeoff if user only set 1–2 preferences
  if (wins.length === 0) {
    if (kwh >= 8.4) {
      wins.push({
        weight: 50,
        label: `High-Capacity ${tel.batteryShort} Power System`,
        detail: `Supports ${estimateOffGridAcHours(kwh)} without running a generator.`,
      });
    } else if (payload && payload.defaultStickerOcccLbs >= 1800) {
      wins.push({
        weight: 48,
        label: `Generous ~${payload.defaultStickerOcccLbs.toLocaleString("en-US")}-Lb Payload Class`,
        detail: `Leaves real weight margin after filling the ${tel.freshShort} fresh water tank.`,
      });
    } else if (van.highlights[0]) {
      wins.push({
        weight: 45,
        label: "Verified Core Strength",
        detail: `${van.highlights[0]}.`,
      });
    }
  }

  return finalizeEvaluation(van.id, displayName, wins, watchOuts, score);
}

/**
 * Evaluates a specific `/for-sale/[slug]` vehicle listing (including QR scans on a dealer lot!)
 * against the buyer's saved preferences using the exact unit's price, battery kWh, roof height,
 * sleeping count, drivetrain, and 4-season plumbing.
 */
export function evaluateListingPersonalFit(
  listing: VanListing,
  profile: SavedBuyerProfile
): PersonalFitEvaluation | null {
  if (!hasActiveBuyerProfile(profile)) return null;

  const a = profile.answers;
  const wins: WeightedWin[] = [];
  const watchOuts: WeightedWatchOut[] = [];
  let score = 100;

  const isDieselUnit =
    listing.chassisPlatform === "Mercedes-Benz Sprinter" ||
    /diesel|cummins|power stroke|om642|om654/i.test(
      `${listing.buildSheet?.engineAndFuel ?? ""} ${listing.summary}`
    );

  // 1. Garage door fit on exact measured unit height
  const unitHeight = listing.exteriorHeightInches ?? null;
  const garageEval = evaluateGarageDoorFit(
    unitHeight,
    unitHeight !== null && unitHeight > 140,
    profile.garageDoorLimit
  );
  if (garageEval.win) {
    wins.push(garageEval.win);
    score += 8;
  }
  if (garageEval.watchOut) {
    watchOuts.push(garageEval.watchOut);
  }

  // 2. Sleeping capacity
  const requiredSleepers =
    a.party === "group" ? 3 : a.party === "couple" ? 2 : 1;
  const bedDesc =
    listing.buildSheet?.primaryBedDimensions ?? `${listing.sleeps}-berth layout`;
  if (listing.sleeps < requiredSleepers) {
    watchOuts.push({
      severity: "conflict",
      weight: 97,
      label: `Unit Sleeps ${listing.sleeps} (Your Profile Needs ${requiredSleepers}+)`,
      detail: `Configured for ${listing.sleeps} sleepers (${bedDesc}).`,
    });
  } else if (a.party === "group" && listing.sleeps >= 3) {
    wins.push({
      weight: 91,
      label: `Sleeps Your Crew (${listing.sleeps} Berths)`,
      detail: `Verified sleeping setup: ${bedDesc}.`,
    });
    score += 12;
  }

  // 3. Pet unplugged A/C safety
  const kwh = listing.lithiumKwh ?? 0;
  if (a.pets === "unplugged-ac-safety") {
    if (kwh >= 8) {
      wins.push({
        weight: 95,
        label: `Pet-Safe ${kwh} kWh Unplugged A/C Bank`,
        detail: `Supports ${estimateOffGridAcHours(kwh)} on battery power—always pair with a cellular cabin temp monitor.`,
      });
      score += 15;
    } else if (listing.lithiumKwh === null && listing.chemistry !== "AGM") {
      watchOuts.push({
        severity: "tradeoff",
        weight: 76,
        label: "Confirm Exact Lithium kWh For Unplugged Pet A/C",
        detail:
          "Ask seller for exact battery voltage × Ah to verify off-grid air-conditioning runtime for your pet.",
      });
    } else if (kwh < 3.5 || listing.chemistry === "AGM") {
      watchOuts.push({
        severity: "conflict",
        weight: 96,
        label: `${listing.batterySystemLabel} Cannot Run Unplugged Pet A/C`,
        detail:
          "Requires shore power or a high-capacity lithium upgrade before leaving pets inside unplugged in warm weather.",
      });
    } else {
      watchOuts.push({
        severity: "tradeoff",
        weight: 78,
        label: `Moderate ${kwh} kWh Unplugged A/C Reserve`,
        detail: `Provides ${estimateOffGridAcHours(kwh)}—keep unplugged warm-weather stops short and use a cellular temp alarm.`,
      });
    }
  }

  // 4. Chassis filter
  if (a.chassis && a.chassis !== "any") {
    const isSprinter = listing.chassisPlatform === "Mercedes-Benz Sprinter";
    const isFord =
      listing.chassisPlatform === "Ford Transit" ||
      (listing.chassisPlatform === "Other" &&
        /ford|f-350|f-450|f-550|e-350|e-450/i.test(listing.title));
    const isProMaster = listing.chassisPlatform === "Ram ProMaster";

    const ok =
      (a.chassis === "sprinter-only" && isSprinter) ||
      (a.chassis === "no-sprinter" && !isSprinter) ||
      (a.chassis === "ford-only" && isFord) ||
      (a.chassis === "promaster-only" && isProMaster);

    if (ok) {
      wins.push({
        weight: 88,
        label: `Matches Your ${listing.chassisPlatform} Preference`,
        detail: `${listing.year} ${listing.chassisPlatform} (${listing.drivetrain}).`,
      });
      score += 10;
    } else {
      watchOuts.push({
        severity: "conflict",
        weight: 94,
        label: "Different Chassis Than Your Saved Filter",
        detail: `This unit is built on ${listing.chassisPlatform}, which differs from your saved chassis filter.`,
      });
    }
  }

  // 5. Fuel / duty cycle
  if (a.fuel === "gas-only" && isDieselUnit) {
    watchOuts.push({
      severity: "conflict",
      weight: 92,
      label: "Diesel Engine (You Selected Gasoline Only)",
      detail: "This rig runs a turbo-diesel powertrain.",
    });
  } else if (a.fuel === "diesel-only" && !isDieselUnit) {
    watchOuts.push({
      severity: "conflict",
      weight: 92,
      label: "Gasoline Engine (You Selected Diesel Only)",
      detail: "This rig runs a gasoline powertrain.",
    });
  } else if (a.fuel === "short-trips-lean-gas" && isDieselUnit) {
    watchOuts.push({
      severity: "tradeoff",
      weight: 78,
      label: "Diesel Needs Periodic 30+ Min Highway Drives",
      detail:
        "Mix in a steady highway drive every couple weeks if using this diesel rig for short weekday errands.",
    });
  } else if (
    (a.fuel === "highway-passes-lean-diesel" || a.fuel === "diesel-only") &&
    isDieselUnit
  ) {
    wins.push({
      weight: 84,
      label: "Turbo-Diesel Torque For Passes & Long Hauls",
      detail:
        "Matches your long-distance highway and mountain-pass driving profile.",
    });
    score += 9;
  }

  // 6. Winter camping
  if (a.winter === "serious") {
    if (listing.winterTier === "True 4-Season (Heated Interior Plumbing)") {
      wins.push({
        weight: 89,
        label: "Verified 4-Season Cold-Weather Plumbing",
        detail: `Equipped with ${listing.heatingSystem}.`,
      });
      score += 10;
    } else {
      watchOuts.push({
        severity: "tradeoff",
        weight: 82,
        label: `${listing.winterTier} On Sub-Freezing Ski Trips`,
        detail:
          "Plan tank-freeze precautions or winterization during sustained sub-freezing nights.",
      });
    }
  }

  // 7. Asking price vs. saved budget
  const budgetCfg = a.budget ? BUDGET_LIMIT_MAP[a.budget] : undefined;
  if (
    budgetCfg &&
    Number.isFinite(budgetCfg.max) &&
    listing.priceUsd !== null
  ) {
    const over = listing.priceUsd - budgetCfg.max;
    if (over <= 0) {
      wins.push({
        weight: 85,
        label: `Priced Inside Your ${budgetCfg.label} Budget (${listing.priceLabel})`,
        detail:
          budgetCfg.max - listing.priceUsd >= 10000
            ? `Sits $${(budgetCfg.max - listing.priceUsd).toLocaleString("en-US")} below your ${budgetCfg.label} ceiling.`
            : `Asking price (${listing.priceLabel}) lands within your ${budgetCfg.label} cap.`,
      });
      score += 10;
    } else {
      watchOuts.push({
        severity: over <= budgetCfg.max * 0.12 ? "tradeoff" : "conflict",
        weight: over <= budgetCfg.max * 0.12 ? 75 : 88,
        label: `Asking ${listing.priceLabel} ($${over.toLocaleString("en-US")} Over Target)`,
        detail: `Exceeds your saved ${budgetCfg.label} budget ceiling.`,
      });
    }
  }

  if (wins.length === 0 && listing.highlights[0]) {
    wins.push({
      weight: 50,
      label: "Verified Build Strength",
      detail: listing.highlights[0],
    });
  }

  return finalizeEvaluation(listing.slug, listing.title, wins, watchOuts, score);
}

/**
 * Picks the single "Best Overall Fit For Your Profile" winner among 2–3 compared models
 * when at least one model avoids multiple hard conflicts and beats the field cleanly.
 */
export function pickBestComparedFitId(
  evaluations: (PersonalFitEvaluation | null)[]
): string | null {
  const valid = evaluations.filter(
    (e): e is PersonalFitEvaluation => e !== null
  );
  if (valid.length < 2) return null;

  const sorted = [...valid].sort(
    (a, b) =>
      a.conflictCount - b.conflictCount ||
      b.fitScore - a.fitScore ||
      a.tradeoffCount - b.tradeoffCount
  );
  const top = sorted[0];
  const second = sorted[1];
  if (top.conflictCount >= 2) return null;
  if (
    top.conflictCount === second.conflictCount &&
    Math.abs(top.fitScore - second.fitScore) < 3
  ) {
    return null; // Dead heat — don't force an artificial crown
  }
  return top.subjectId;
}

/* ─── Compact URL-Safe Spouse / Friend Share Codec (`?g=...`) ────────────
   Format: `v1.<11-char answers>.<scope><door>.<dash-joined base36 model indices>[.<listing slugs>]`
   Keeps iMessage / WhatsApp / SMS links ~30–45 chars instead of 500-char JSON blobs! */

const SCOPE_CODES: VehicleScope[] = ["all", "class-b-van", "crossover-truck"];
const DOOR_CODES: GarageDoorLimit[] = ["any", "8ft", "10ft", "12ft"];

export function encodeGarageShareToken(state: BuyerGarageState): string {
  const answersChars = steps
    .map((step) => {
      const val = state.profile?.answers[step.id];
      if (!val) return "_";
      const idx = step.options.findIndex((o) => o.id === val);
      return idx >= 0 ? idx.toString(36) : "_";
    })
    .join("");

  const scopeIdx = Math.max(
    0,
    SCOPE_CODES.indexOf(state.profile?.vehicleScope ?? "all")
  );
  const doorIdx = Math.max(
    0,
    DOOR_CODES.indexOf(state.profile?.garageDoorLimit ?? "any")
  );
  const hasProfileBit = hasActiveBuyerProfile(state.profile) ? "1" : "0";

  const modelPart = state.savedModels
    .map((id) => vans.findIndex((v) => v.id === id))
    .filter((idx) => idx >= 0)
    .slice(0, MAX_GARAGE_ITEMS)
    .map((idx) => idx.toString(36))
    .join("-");

  const listingPart = state.savedListings
    .filter((slug) => activeListings.some((l) => l.slug === slug))
    .slice(0, 4)
    .join(",");

  const base = `v1.${hasProfileBit}${answersChars}.${scopeIdx}${doorIdx}.${modelPart}`;
  const listingEncoded = listingPart ? encodeURIComponent(listingPart) : "";

  const kitCatalog = getVerifiedGarageKitCatalog();
  const kitIndices = (state.savedKits ?? [])
    .map((slug) => kitCatalog.findIndex((k) => k.slug === slug))
    .filter((idx) => idx >= 0)
    .slice(0, MAX_GARAGE_KITS)
    .map((idx) => idx.toString(36))
    .join("-");

  const compactPins = (state.savedPins ?? []).slice(0, 6).map((p) => ({
    u: p.url.slice(0, 260),
    t: p.title.slice(0, 100),
    c: p.category,
    n: p.note.slice(0, 160),
    ...(p.priceLabel ? { p: p.priceLabel.slice(0, 40) } : {}),
  }));

  const compactNotes: Record<string, string> = {};
  for (const [k, v] of Object.entries(state.itemNotes ?? {})) {
    const trimmed = v.trim();
    if (trimmed) compactNotes[k.slice(0, 60)] = trimmed.slice(0, 180);
  }

  const trimmedNotebook = (state.builderNotebook ?? "").trim().slice(0, 600);
  const hasExtended =
    kitIndices.length > 0 ||
    compactPins.length > 0 ||
    Object.keys(compactNotes).length > 0 ||
    trimmedNotebook.length > 0;

  if (!hasExtended) {
    return listingEncoded ? `${base}.${listingEncoded}` : base;
  }

  const extPayload = JSON.stringify({
    ...(kitIndices ? { k: kitIndices } : {}),
    ...(compactPins.length > 0 ? { p: compactPins } : {}),
    ...(Object.keys(compactNotes).length > 0 ? { m: compactNotes } : {}),
    ...(trimmedNotebook ? { b: trimmedNotebook } : {}),
  });

  const extB64 = encodeUtf8Base64Url(extPayload);
  return `${base}.${listingEncoded}.${extB64}`;
}

function encodeUtf8Base64Url(str: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(str, "utf8")
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function decodeUtf8Base64Url(b64url: string): string | null {
  try {
    const padded =
      b64url.replace(/-/g, "+").replace(/_/g, "/") +
      "===".slice((b64url.length + 3) % 4);
    if (typeof Buffer !== "undefined") {
      return Buffer.from(padded, "base64").toString("utf8");
    }
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

export function decodeGarageShareToken(
  token: string | null | undefined
): BuyerGarageState | null {
  if (!token || typeof token !== "string") return null;
  const trimmed = token.trim();
  if (!trimmed.startsWith("v1.")) return null;

  const parts = trimmed.split(".");
  if (parts.length < 4) return null;

  const ansPart = parts[1] ?? "";
  const metaPart = parts[2] ?? "00";
  const modelPart = parts[3] ?? "";
  const listingPart = parts[4] ?? "";
  const extPart = parts[5] ?? "";

  const hasProfile = ansPart[0] === "1";
  const rawChars = ansPart.slice(1);
  const answers: Record<string, string> = {};

  steps.forEach((step, idx) => {
    const ch = rawChars[idx];
    if (!ch || ch === "_") return;
    const optIdx = Number.parseInt(ch, 36);
    if (!Number.isNaN(optIdx) && step.options[optIdx]) {
      answers[step.id] = step.options[optIdx].id;
    }
  });

  const scopeIdx = Number.parseInt(metaPart[0] ?? "0", 10);
  const doorIdx = Number.parseInt(metaPart[1] ?? "0", 10);
  const vehicleScope = SCOPE_CODES[scopeIdx] ?? "all";
  const garageDoorLimit = DOOR_CODES[doorIdx] ?? "any";

  const savedModels: string[] = [];
  if (modelPart) {
    for (const code of modelPart.split("-")) {
      const vIdx = Number.parseInt(code, 36);
      if (!Number.isNaN(vIdx) && vans[vIdx]) {
        const id = vans[vIdx].id;
        if (!savedModels.includes(id)) savedModels.push(id);
      }
    }
  }

  const savedListings: string[] = [];
  if (listingPart) {
    try {
      const decoded = decodeURIComponent(listingPart);
      for (const slug of decoded.split(",")) {
        if (
          slug &&
          activeListings.some((l) => l.slug === slug) &&
          !savedListings.includes(slug)
        ) {
          savedListings.push(slug);
        }
      }
    } catch {
      // Ignore malformed trailing listing segment
    }
  }

  const savedKits: string[] = [];
  const savedPins: GaragePin[] = [];
  const itemNotes: Record<string, string> = {};
  let builderNotebook = "";

  if (extPart) {
    const rawExt = decodeUtf8Base64Url(extPart);
    if (rawExt) {
      try {
        const parsedExt = JSON.parse(rawExt) as {
          k?: string;
          p?: Array<{
            u?: string;
            t?: string;
            c?: GaragePinCategory;
            n?: string;
            p?: string;
          }>;
          m?: Record<string, string>;
          b?: string;
        };
        const kitCatalog = getVerifiedGarageKitCatalog();
        if (typeof parsedExt.k === "string" && parsedExt.k.length > 0) {
          for (const code of parsedExt.k.split("-")) {
            const kIdx = Number.parseInt(code, 36);
            if (!Number.isNaN(kIdx) && kitCatalog[kIdx]) {
              const slug = kitCatalog[kIdx].slug;
              if (!savedKits.includes(slug)) savedKits.push(slug);
            }
          }
        }
        if (Array.isArray(parsedExt.p)) {
          for (const [idx, pin] of parsedExt.p.slice(0, 6).entries()) {
            if (
              pin &&
              typeof pin.u === "string" &&
              /^https?:\/\//i.test(pin.u)
            ) {
              const validCat = GARAGE_PIN_CATEGORIES.some(
                (c) => c.id === pin.c
              )
                ? (pin.c as GaragePinCategory)
                : "builder-idea";
              savedPins.push({
                id: `shared-pin-${idx}`,
                url: pin.u.slice(0, 500),
                title:
                  typeof pin.t === "string" && pin.t.trim()
                    ? pin.t.trim().slice(0, 140)
                    : pin.u,
                category: validCat,
                note:
                  typeof pin.n === "string"
                    ? pin.n.slice(0, MAX_NOTE_LENGTH)
                    : "",
                ...(typeof pin.p === "string" && pin.p
                  ? { priceLabel: pin.p.slice(0, 40) }
                  : {}),
                createdAt: "shared",
              });
            }
          }
        }
        if (parsedExt.m && typeof parsedExt.m === "object") {
          for (const [nk, nv] of Object.entries(parsedExt.m)) {
            if (typeof nv === "string" && nv.trim()) {
              itemNotes[nk.slice(0, 60)] = nv.slice(0, MAX_NOTE_LENGTH);
            }
          }
        }
        if (typeof parsedExt.b === "string") {
          builderNotebook = parsedExt.b.slice(0, MAX_NOTEBOOK_LENGTH);
        }
      } catch {
        // Ignore malformed extended segment
      }
    }
  }

  const profile: SavedBuyerProfile | null =
    hasProfile && (Object.keys(answers).length > 0 || garageDoorLimit !== "any")
      ? {
          answers,
          vehicleScope,
          garageDoorLimit,
          updatedAt: "shared",
        }
      : null;

  if (
    !profile &&
    savedModels.length === 0 &&
    savedListings.length === 0 &&
    savedKits.length === 0 &&
    savedPins.length === 0 &&
    !builderNotebook
  ) {
    return null;
  }

  return {
    profile,
    savedModels: savedModels.slice(0, MAX_GARAGE_ITEMS),
    savedListings,
    savedKits: savedKits.slice(0, MAX_GARAGE_KITS),
    savedPins,
    itemNotes,
    builderNotebook,
  };
}

/**
 * Builds a clean spouse / friend shareable link opening `/compare` (when 2+ rigs exist)
 * or `/find-my-van` with both the saved rigs and personalized fit profile encoded in `?g=`.
 */
export function buildPartnerGarageShareUrl(
  origin: string,
  state: BuyerGarageState,
  focusModelIds?: string[]
): string {
  const token = encodeGarageShareToken(state);
  const candidateModels =
    focusModelIds && focusModelIds.length > 0
      ? focusModelIds
      : state.savedModels;
  const validCompareIds = Array.from(
    new Set(candidateModels.filter((id) => vans.some((v) => v.id === id)))
  ).slice(0, 3);

  if (validCompareIds.length >= 2) {
    return `${origin}/compare?vans=${validCompareIds.join(",")}&g=${token}`;
  }
  if (validCompareIds.length === 1) {
    return `${origin}/models/${validCompareIds[0]}?g=${token}`;
  }
  if (
    (state.savedKits?.length ?? 0) > 0 ||
    (state.savedPins?.length ?? 0) > 0 ||
    (state.builderNotebook?.trim().length ?? 0) > 0
  ) {
    return `${origin}/garage?g=${token}`;
  }
  return `${origin}/compare?g=${token}`;
}

/**
 * Builds a shareable Spouse & Builder Notebook URL that always opens the full
 * visual Pinterest-style `/garage` Build Board with rigs, kits, pins, and notes.
 */
export function buildGarageBoardShareUrl(
  origin: string,
  state: BuyerGarageState
): string {
  const token = encodeGarageShareToken(state);
  return `${origin}/garage?g=${token}`;
}

/* ─── Agent / Bot & PWA Share-Sheet Action Resolution ───────────────────
   Allows Grok, ChatGPT, Claude, Muse, Dot, Duet, Siri Shortcuts, and Android
   Web Share Target (`manifest.webmanifest`) to add models, aftermarket wheels/
   suspension/power kits, or external web links directly into a user's Garage. */

export type ResolvedGarageAgentMatch =
  | { kind: "model"; slug: string; name: string }
  | { kind: "kit"; slug: string; name: string }
  | null;

const NATURAL_KIT_ALIASES: Array<{ pattern: RegExp; slug: string }> = [
  { pattern: /\bmethod\b|\b901\b|\b703\b|\bmr901\b|\bmr703\b|\bdually wheel/i, slug: "method-901-703-hd-van-wheels" },
  { pattern: /\bagile\b.*\brip\b|\brip kit\b/i, slug: "agile-rip-kit-sprinter-awd" },
  { pattern: /\bagile\b.*\b(?:bilstein|coilover|fox 2\.5|dually|2wd)\b/i, slug: "agile-2wd-dually-highway-stack" },
  { pattern: /\bvan compass\b.*\b(?:4\.3|stage 4|falcon)\b|\bstage 4\.3\b/i, slug: "van-compass-stage-43-sprinter" },
  { pattern: /\btopo\b|\btransit\b.*\bvan compass\b/i, slug: "van-compass-topo-20-transit" },
  { pattern: /\bsumo\s*springs?\b/i, slug: "sumosprings-damper-promaster" },
  { pattern: /\becoflow\b.*\b15\s*kwh\b/i, slug: "ecoflow-power-kit-15kwh-gen2" },
  { pattern: /\becoflow\b/i, slug: "ecoflow-power-kit-5kwh-gen2" },
  { pattern: /\bbluetti\b|\brv5\b/i, slug: "bluetti-rv5-5kwh-48v" },
  { pattern: /\bvictron\b.*\b48v\b|\bmultiplus-ii 48v\b/i, slug: "victron-multiplus-ii-48v-epoch-bundle" },
  { pattern: /\bepoch\b.*\b460\b|\b12v 460ah\b/i, slug: "epoch-12v-460ah-victron-upgrade" },
  { pattern: /\bbattle\s*born\b|\bgc3\b/i, slug: "battle-born-gc3-270ah-heated" },
];

export function resolveGarageAgentQuery(
  rawQuery: string | null | undefined
): ResolvedGarageAgentMatch {
  if (!rawQuery || typeof rawQuery !== "string") return null;
  const q = rawQuery.trim();
  if (!q) return null;
  const lower = q.toLowerCase();

  // 1. Exact model slug match
  const exactModel = vans.find((v) => v.id === lower);
  if (exactModel) {
    return {
      kind: "model",
      slug: exactModel.id,
      name: formatVanName(exactModel.maker, exactModel.name),
    };
  }

  // 2. Exact kit slug match
  const kitCatalog = getVerifiedGarageKitCatalog();
  const exactKit = kitCatalog.find((k) => k.slug === lower);
  if (exactKit) {
    return { kind: "kit", slug: exactKit.slug, name: exactKit.shortName };
  }

  // 3. Natural-language hardware aliases ("Method 901 wheels", "Agile RIP kit", etc.)
  for (const alias of NATURAL_KIT_ALIASES) {
    if (alias.pattern.test(q)) {
      const kit = kitCatalog.find((k) => k.slug === alias.slug);
      if (kit) return { kind: "kit", slug: kit.slug, name: kit.shortName };
    }
  }

  // 4. Fuzzy model name match ("Winnebago Revel", "Storyteller MODE", "EKKO 22A")
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const normQ = norm(q);
  for (const v of vans) {
    const full = norm(formatVanName(v.maker, v.name));
    const short = norm(v.name);
    if (
      full === normQ ||
      short === normQ ||
      (normQ.length >= 4 && (full.includes(normQ) || normQ.includes(short)))
    ) {
      return {
        kind: "model",
        slug: v.id,
        name: formatVanName(v.maker, v.name),
      };
    }
  }

  // 5. Fuzzy kit name match
  for (const k of kitCatalog) {
    const kNorm = norm(`${k.brand} ${k.shortName}`);
    if (normQ.length >= 4 && kNorm.includes(normQ)) {
      return { kind: "kit", slug: k.slug, name: k.shortName };
    }
  }

  return null;
}

export interface ParsedGarageIncomingAction {
  modelsToAdd: string[];
  kitsToAdd: string[];
  pinToAdd: {
    url: string;
    title?: string;
    category: GaragePinCategory;
    note: string;
    priceLabel?: string;
    addedVia: "agent" | "share-sheet" | "manual";
  } | null;
  noteForAddedItem?: string;
}

function extractFirstHttpsUrl(text: string): string | null {
  const m = text.match(/https?:\/\/[^\s<>"']+/i);
  if (!m) return null;
  try {
    const parsed = new URL(m[0]);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function inferPinCategoryFromText(text: string): GaragePinCategory {
  const lower = text.toLowerCase();
  if (
    /wheel|method|tire|ko2|ko3|suspension|agile|van compass|shock|strut|bumper|rack|ladder|owl vans|aluminess/.test(
      lower
    )
  ) {
    return "wheels-suspension";
  }
  if (
    /lithium|battery|solar|victron|ecoflow|bluetti|epoch|lithionics|battle born|inverter|starlink|air condition|nomadic/.test(
      lower
    )
  ) {
    return "power-solar";
  }
  if (
    /rvtrader|facebook\.com\/marketplace|craigslist|bringatrailer|carsandbids|for-sale|price|msrp|inventory/.test(
      lower
    )
  ) {
    return "van-listing";
  }
  if (/galley|floorplan|layout|bed|shower|cabinet|interior|instagram|pinterest/.test(lower)) {
    return "interior-layout";
  }
  return "builder-idea";
}

export function parseGarageIncomingAction(
  searchParams: URLSearchParams
): ParsedGarageIncomingAction | null {
  const modelsToAdd: string[] = [];
  const kitsToAdd: string[] = [];

  const rawModel = searchParams.get("add_model");
  if (rawModel) {
    for (const token of rawModel.split(",")) {
      const match = resolveGarageAgentQuery(token);
      if (match?.kind === "model" && !modelsToAdd.includes(match.slug)) {
        modelsToAdd.push(match.slug);
      }
    }
  }

  const rawKit = searchParams.get("add_kit") ?? searchParams.get("add_part");
  if (rawKit) {
    for (const token of rawKit.split(",")) {
      const match = resolveGarageAgentQuery(token);
      if (match?.kind === "kit" && !kitsToAdd.includes(match.slug)) {
        kitsToAdd.push(match.slug);
      }
    }
  }

  const rawQuery = searchParams.get("add_query") ?? searchParams.get("q");
  if (rawQuery) {
    const match = resolveGarageAgentQuery(rawQuery);
    if (match?.kind === "model" && !modelsToAdd.includes(match.slug)) {
      modelsToAdd.push(match.slug);
    } else if (match?.kind === "kit" && !kitsToAdd.includes(match.slug)) {
      kitsToAdd.push(match.slug);
    }
  }

  // External link or PWA Web Share Target (`add_url`, `url`, or URL embedded inside `text`)
  const explicitUrl =
    searchParams.get("add_url") ?? searchParams.get("url") ?? "";
  const shareText = searchParams.get("text") ?? "";
  const extractedUrl =
    extractFirstHttpsUrl(explicitUrl) ?? extractFirstHttpsUrl(shareText);

  const rawTitle = (searchParams.get("title") ?? "").trim().slice(0, 140);
  const rawNote = (searchParams.get("note") ?? "").trim().slice(0, MAX_NOTE_LENGTH);
  const rawPrice = (searchParams.get("price") ?? "").trim().slice(0, 40);
  const rawCat = (searchParams.get("cat") ?? searchParams.get("category") ?? "").trim();
  const rawVia = searchParams.get("via");

  const addedVia: "agent" | "share-sheet" | "manual" =
    rawVia === "share-sheet"
      ? "share-sheet"
      : rawVia === "manual"
        ? "manual"
        : "agent";

  let pinToAdd: ParsedGarageIncomingAction["pinToAdd"] = null;
  if (extractedUrl) {
    const validCat = GARAGE_PIN_CATEGORIES.find((c) => c.id === rawCat)?.id;
    const category =
      validCat ??
      inferPinCategoryFromText(`${extractedUrl} ${rawTitle} ${rawNote} ${shareText}`);
    const fallbackNote =
      rawNote ||
      (shareText && shareText.trim() !== extractedUrl
        ? shareText.replace(extractedUrl, "").trim().slice(0, MAX_NOTE_LENGTH)
        : "");
    pinToAdd = {
      url: extractedUrl,
      ...(rawTitle ? { title: rawTitle } : {}),
      category,
      note: fallbackNote,
      ...(rawPrice ? { priceLabel: rawPrice } : {}),
      addedVia,
    };
  }

  if (modelsToAdd.length === 0 && kitsToAdd.length === 0 && !pinToAdd) {
    return null;
  }

  return {
    modelsToAdd,
    kitsToAdd,
    pinToAdd,
    ...(rawNote ? { noteForAddedItem: rawNote } : {}),
  };
}

export interface GarageAgentActionUrlInput {
  query?: string;
  modelSlug?: string;
  kitSlug?: string;
  externalUrl?: string;
  title?: string;
  category?: GaragePinCategory;
  note?: string;
  priceLabel?: string;
}

export function buildGarageAgentActionUrl(
  origin: string,
  input: GarageAgentActionUrlInput
): {
  actionUrl: string;
  resolvedMatch: ResolvedGarageAgentMatch;
  summary: string;
} {
  const baseOrigin = origin.replace(/\/+$/, "");
  const params = new URLSearchParams();
  let resolvedMatch: ResolvedGarageAgentMatch = null;

  if (input.modelSlug) {
    resolvedMatch = resolveGarageAgentQuery(input.modelSlug);
    if (resolvedMatch?.kind === "model") {
      params.set("add_model", resolvedMatch.slug);
    }
  }
  if (input.kitSlug) {
    const kitMatch = resolveGarageAgentQuery(input.kitSlug);
    if (kitMatch?.kind === "kit") {
      params.set("add_kit", kitMatch.slug);
      resolvedMatch = resolvedMatch ?? kitMatch;
    }
  }
  if (input.query && !params.has("add_model") && !params.has("add_kit")) {
    resolvedMatch = resolveGarageAgentQuery(input.query);
    if (resolvedMatch?.kind === "model") {
      params.set("add_model", resolvedMatch.slug);
    } else if (resolvedMatch?.kind === "kit") {
      params.set("add_kit", resolvedMatch.slug);
    } else if (!input.externalUrl) {
      params.set("q", input.query.trim().slice(0, 120));
    }
  }

  if (input.externalUrl && /^https?:\/\//i.test(input.externalUrl.trim())) {
    params.set("add_url", input.externalUrl.trim());
    if (input.title) params.set("title", input.title.trim().slice(0, 140));
    if (input.category) params.set("cat", input.category);
    if (input.priceLabel) params.set("price", input.priceLabel.trim().slice(0, 40));
  }

  if (input.note) {
    params.set("note", input.note.trim().slice(0, MAX_NOTE_LENGTH));
  }
  params.set("via", "agent");

  const actionUrl = `${baseOrigin}/garage?${params.toString()}`;
  const summary = resolvedMatch
    ? `1-click link to add ${resolvedMatch.name} (${resolvedMatch.kind}) to the user's StarryVan Garage.`
    : input.externalUrl
      ? `1-click link to pin ${input.title || input.externalUrl} into the user's StarryVan Garage.`
      : "1-click link to open the user's StarryVan Garage workspace.";

  return { actionUrl, resolvedMatch, summary };
}

export const SAMPLE_GARAGE_BUILD_BOARD: BuyerGarageState = {
  profile: {
    answers: {
      party: "couple",
      pets: "unplugged-ac-safety",
      chassis: "sprinter-only",
      fuel: "highway-passes-lean-diesel",
      winter: "serious",
      terrain: "gravel",
      budget: "200to275",
    },
    vehicleScope: "all",
    garageDoorLimit: "12ft",
    updatedAt: "2026-12-11T12:00:00Z",
  },
  savedModels: [
    "winnebago-revel",
    "storyteller-overland-mode",
    "remote-vans-oasis",
  ],
  savedListings: [],
  savedKits: [
    "method-901-703-hd-van-wheels",
    "agile-rip-kit-sprinter-awd",
    "ecoflow-power-kit-15kwh-gen2",
  ],
  savedPins: [
    {
      id: "sample-pin-1",
      url: "https://www.methodracewheels.com/products/703-matte-black",
      title: "Method MR703 Matte Black Bead Grip Wheels (17x7.5 · 3,640-lb Load Rating)",
      imageUrl: "/images/suspension/sprinter-3500-after-agile-coilover-method-901-golden-hour.webp",
      siteName: "methodracewheels.com",
      priceLabel: "$339 / wheel",
      category: "wheels-suspension",
      note: "Love the matte black stance with 265/70R17 KO3s — verify rear axle GAWR margin with full 35-gal tank.",
      addedVia: "agent",
      createdAt: "2026-12-11T12:00:00Z",
    },
    {
      id: "sample-pin-2",
      url: "https://starryvan.com/builders/yozzy-overland",
      title: "Yozzy Overland (Post Falls, ID) — Remote Vans Dealer & Custom Sprinter Upfits",
      imageUrl: "/images/heroes/pnw-builders-workshop-hero.webp",
      siteName: "starryvan.com",
      category: "builder-idea",
      note: "Ask about walk-through on an Oasis 16.8 kWh 51V build vs. custom 144 AWD gear-garage height for 2 e-MTBs.",
      addedVia: "manual",
      createdAt: "2026-12-11T12:00:00Z",
    },
  ],
  itemNotes: {
    "model:winnebago-revel":
      "35-gal fresh tank + enclosed 31x26 wet bath is huge for winter ski weekends; negotiate off the $261.8k MSRP.",
    "model:storyteller-overland-mode":
      "Open cabin sightlines + 37-gal internal tank; check if spouse is comfortable with fold-away Halo shower.",
    "kit:method-901-703-hd-van-wheels":
      "Added via AI bot — zero roof-height penalty and eliminates OEM steel wheel flex.",
  },
  builderNotebook:
    "Must-haves for our 2027 build:\n• 2 adults + 68-lb Golden Retriever (need >= 8.4 to 16.8 kWh lithium + cellular temp alarm for warm trailhead stops)\n• Must clear our 12-ft RV shop bay with rooftop A/C + Starlink mounted\n• Under-bed gear garage needs 33\" vertical clearance for two e-MTBs with front wheels off\n• Confirm yellow-sticker OCCC payload stays >= 1,400 lbs before signing buyer's order",
  alertPreferences: null,
};

export function isSampleGarageBoard(state: BuyerGarageState): boolean {
  const pins = state.savedPins ?? [];
  const kits = state.savedKits ?? [];
  return (
    pins.some((p) => p.id === "sample-pin-1" || p.id === "sample-pin-2") &&
    state.savedModels.length === SAMPLE_GARAGE_BUILD_BOARD.savedModels.length &&
    state.savedModels.every((id) =>
      SAMPLE_GARAGE_BUILD_BOARD.savedModels.includes(id)
    ) &&
    kits.length === (SAMPLE_GARAGE_BUILD_BOARD.savedKits ?? []).length
  );
}
