import { formatLedgerAttr, getFactLedger } from "./fact-ledgers";
import { formatVanName, vans, type VehicleType } from "./vans";
import { getVerifiedTelemetry } from "./spec-telemetry";

export const FRESH_WATER_LBS_PER_GAL = 8.34;
export const DIESEL_LBS_PER_GAL = 7.1;
export const GASOLINE_LBS_PER_GAL = 6.1;

export type FuelKind = "diesel" | "gas";

export interface PayloadModelProfile {
  id: string;
  displayName: string;
  maker: string;
  name: string;
  vehicleType: VehicleType;
  chassis: string;
  drive: string;
  sleepsDisplay: string;
  priceRange: string;
  gvwrLbs: number | null;
  gvwrDisplay: string;
  freshWaterGal: number | null;
  freshWaterDisplay: string;
  fullFreshWaterLbs: number;
  fuelGal: number | null;
  fuelType: FuelKind;
  fullFuelWeightLbs: number | null;
  publishedOcccLbs: number | null;
  publishedOcccNote?: string;
  defaultStickerOcccLbs: number;
  typicalOcccBandNote: string;
}

export interface PayloadPlanInput {
  modelId: string;
  doorStickerOcccLbs?: number;
  adultsCount: number;
  avgAdultWeightLbs: number;
  kidsAndPetsLbs: number;
  waterFillPct: number;
  gearFoodToolsLbs: number;
  bikesRackTongueLbs: number;
  aftermarketUpfitsLbs: number;
}

export type PayloadSafetyStatus = "safe" | "caution" | "overweight";

export interface PayloadPlanResult {
  profile: PayloadModelProfile;
  effectiveOcccLbs: number;
  isPublishedOccc: boolean;
  occupantsTotalLbs: number;
  waterGallonsLoaded: number;
  freshWaterWeightLbs: number;
  cargoAndUpfitsLbs: number;
  totalPayloadUsedLbs: number;
  remainingMarginLbs: number;
  estimatedLoadedWeightLbs: number | null;
  utilizationPct: number;
  status: PayloadSafetyStatus;
  headlineVerdict: string;
  engineeringNotes: string[];
}

function parseLeadingNumber(raw: unknown): number | null {
  if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  if (typeof raw !== "string") return null;
  const cleaned = raw.replace(/,/g, "");
  const m = cleaned.match(/(\d+(?:\.\d+)?)/);
  if (!m) return null;
  const n = Number.parseFloat(m[1]);
  return Number.isFinite(n) ? n : null;
}

function inferFuelKind(chassis: string, drive: string): FuelKind {
  const combined = `${chassis} ${drive}`.toLowerCase();
  if (
    combined.includes("sprinter") ||
    combined.includes("diesel") ||
    combined.includes("cummins") ||
    combined.includes("ram 5500")
  ) {
    return "diesel";
  }
  return "gas";
}

const PUBLISHED_OCCC_BY_ID: Record<
  string,
  { lbs: number; publishedNote: string; bandNote: string }
> = {
  aeonrv: {
    lbs: 1600,
    publishedNote:
      "1,600 lbs OCCC before options published on AEONrv 12/16/2026 Data Sheet (9,950 lbs GVWR)",
    bandNote:
      "Manufacturer-published OCCC: 1,600 lbs before options on 22' SRW AEONrv (2,350 lbs before options on 23' 6\" DRW AEONrv EXT).",
  },
  "aeonrv-ext": {
    lbs: 2350,
    publishedNote:
      "2,350 lbs OCCC before options published on AEONrv EXT 12/16/2026 Data Sheet (11,000 lbs GVWR)",
    bandNote:
      "Manufacturer-published OCCC: 2,350 lbs before options on 23' 6\" DRW AEONrv EXT (leaves 1,766 lbs net payload even with all 70 gal of fresh water full).",
  },
  "supertramp-megatron": {
    lbs: 5000,
    publishedNote:
      "5,000 lbs published payload capacity by Supertramp Campers",
    bandNote:
      "Manufacturer-published payload capacity: 5,000 lbs on Ford F-550 Class 5 chassis.",
  },
};

function estimateTypicalDoorStickerOccc(
  id: string,
  gvwrLbs: number | null,
  chassis: string
): { defaultLbs: number; bandNote: string } {
  const published = PUBLISHED_OCCC_BY_ID[id];
  if (published) {
    return {
      defaultLbs: published.lbs,
      bandNote: published.bandNote,
    };
  }
  if (id === "storyteller-gxv-hilt" || (gvwrLbs !== null && gvwrLbs >= 18000)) {
    return {
      defaultLbs: 3400,
      bandNote:
        "Typical Class 5 19,500-lb GVWR expedition truck estimate (verify yellow door-jamb OCCC label on individual VIN).",
    };
  }
  const cLower = chassis.toLowerCase();
  if (cLower.includes("f-350") || cLower.includes("super duty")) {
    return {
      defaultLbs: 2200,
      bandNote:
        "Typical 1-ton 4x4 bed-delete composite truck estimate (depends on SRW vs. DRW & diesel vs. gas chassis spec).",
    };
  }
  if (gvwrLbs !== null && gvwrLbs >= 10900) {
    if (cLower.includes("sprinter")) {
      return {
        defaultLbs: 1750,
        bandNote:
          "Typical 11,030-lb GVWR Sprinter 3500XD / 3500 EXT DRW yellow-sticker band (~1,400–2,100 lbs depending on length & options).",
      };
    }
    return {
      defaultLbs: 1550,
      bandNote:
        "Typical 11,000-lb GVWR Ford Transit 350HD DRW yellow-sticker band (~1,350–1,850 lbs depending on options).",
    };
  }
  if (cLower.includes("promaster")) {
    return {
      defaultLbs: 1450,
      bandNote:
        "Typical 9,350-lb GVWR Ram ProMaster 3500 yellow-sticker band (~1,250–1,750 lbs; lighter FWD transaxle saves curb weight).",
    };
  }
  if (cLower.includes("transit")) {
    return {
      defaultLbs: 1250,
      bandNote:
        "Typical Ford Transit 350 SRW AWD yellow-sticker band (~1,050–1,450 lbs; verify VIN door-jamb label).",
    };
  }
  return {
    defaultLbs: 1100,
    bandNote:
      "Typical 9,050-lb GVWR Sprinter 2500 144\" AWD yellow-sticker band (~850–1,350 lbs depending on build weight; verify VIN door-jamb label).",
  };
}

export const PAYLOAD_PROFILES: PayloadModelProfile[] = vans.map((van) => {
  const ledger = getFactLedger(van.id);
  const telemetry = getVerifiedTelemetry(van.id);
  const attrs = ledger?.attributes ?? [];

  const gvwrAttr = attrs.find(
    (a) => a.attribute === "gvwr" && a.status !== "not-published"
  );
  const gvwrLbs = gvwrAttr ? parseLeadingNumber(gvwrAttr.value) : null;
  const gvwrDisplay =
    formatLedgerAttr(gvwrAttr) ??
    (gvwrLbs
      ? `${gvwrLbs.toLocaleString("en-US")} lbs`
      : `Not published by ${van.maker}`);

  const fuelAttr = attrs.find(
    (a) => a.attribute === "fuelGal" && a.status !== "not-published"
  );
  const fuelGal = fuelAttr ? parseLeadingNumber(fuelAttr.value) : null;
  const fuelType = inferFuelKind(van.chassis, van.drive);
  const fuelLbsPerGal =
    fuelType === "diesel" ? DIESEL_LBS_PER_GAL : GASOLINE_LBS_PER_GAL;
  const fullFuelWeightLbs =
    fuelGal !== null ? Math.round(fuelGal * fuelLbsPerGal) : null;

  const freshWaterGal = telemetry.freshGal;
  const fullFreshWaterLbs =
    freshWaterGal !== null
      ? Math.round(freshWaterGal * FRESH_WATER_LBS_PER_GAL)
      : 0;

  const publishedOccc = PUBLISHED_OCCC_BY_ID[van.id];
  const publishedOcccLbs = publishedOccc?.lbs ?? null;
  const publishedOcccNote = publishedOccc?.publishedNote;

  const { defaultLbs, bandNote } = estimateTypicalDoorStickerOccc(
    van.id,
    gvwrLbs,
    van.chassis
  );

  return {
    id: van.id,
    displayName: formatVanName(van.maker, van.name),
    maker: van.maker,
    name: van.name,
    vehicleType: van.vehicleType,
    chassis: van.chassis,
    drive: van.drive,
    sleepsDisplay: van.sleepsDisplay,
    priceRange: van.priceRange,
    gvwrLbs,
    gvwrDisplay,
    freshWaterGal,
    freshWaterDisplay: telemetry.freshShort,
    fullFreshWaterLbs,
    fuelGal,
    fuelType,
    fullFuelWeightLbs,
    publishedOcccLbs,
    publishedOcccNote,
    defaultStickerOcccLbs: defaultLbs,
    typicalOcccBandNote: bandNote,
  };
});

export function getPayloadProfile(
  modelId: string
): PayloadModelProfile | undefined {
  return PAYLOAD_PROFILES.find((p) => p.id === modelId);
}

export function calculatePayloadPlan(
  input: PayloadPlanInput
): PayloadPlanResult {
  const profile =
    getPayloadProfile(input.modelId) ?? PAYLOAD_PROFILES[0];

  const effectiveOcccLbs = Math.max(
    300,
    Math.round(input.doorStickerOcccLbs ?? profile.defaultStickerOcccLbs)
  );
  const isPublishedOccc =
    profile.publishedOcccLbs !== null &&
    effectiveOcccLbs === profile.publishedOcccLbs;

  const adultsCount = Math.max(1, Math.min(8, Math.round(input.adultsCount)));
  const avgAdultWeightLbs = Math.max(
    90,
    Math.min(350, Math.round(input.avgAdultWeightLbs))
  );
  const kidsAndPetsLbs = Math.max(0, Math.round(input.kidsAndPetsLbs));
  const occupantsTotalLbs = adultsCount * avgAdultWeightLbs + kidsAndPetsLbs;

  const clampedWaterPct = Math.max(0, Math.min(100, input.waterFillPct));
  const waterGallonsLoaded =
    profile.freshWaterGal !== null
      ? Math.round(((profile.freshWaterGal * clampedWaterPct) / 100) * 10) / 10
      : 0;
  const freshWaterWeightLbs = Math.round(
    waterGallonsLoaded * FRESH_WATER_LBS_PER_GAL
  );

  const gearFoodToolsLbs = Math.max(0, Math.round(input.gearFoodToolsLbs));
  const bikesRackTongueLbs = Math.max(0, Math.round(input.bikesRackTongueLbs));
  const aftermarketUpfitsLbs = Math.max(
    0,
    Math.round(input.aftermarketUpfitsLbs)
  );
  const cargoAndUpfitsLbs =
    gearFoodToolsLbs + bikesRackTongueLbs + aftermarketUpfitsLbs;

  const totalPayloadUsedLbs =
    occupantsTotalLbs + freshWaterWeightLbs + cargoAndUpfitsLbs;
  const remainingMarginLbs = effectiveOcccLbs - totalPayloadUsedLbs;
  const estimatedLoadedWeightLbs =
    profile.gvwrLbs !== null ? profile.gvwrLbs - remainingMarginLbs : null;
  const utilizationPct = Math.round(
    (totalPayloadUsedLbs / Math.max(effectiveOcccLbs, 1)) * 100
  );

  let status: PayloadSafetyStatus = "safe";
  if (remainingMarginLbs < 0) {
    status = "overweight";
  } else if (utilizationPct >= 85) {
    status = "caution";
  }

  let headlineVerdict: string;
  if (status === "overweight") {
    headlineVerdict = `Over OCCC budget by ${Math.abs(remainingMarginLbs).toLocaleString("en-US")} lbs (${utilizationPct}% of ${effectiveOcccLbs.toLocaleString("en-US")}-lb capacity). Reduce travel water fill, trim heavy bolt-on armor, or step up to an 11,000+ lb DRW / Class 3–5 chassis.`;
  } else if (status === "caution") {
    headlineVerdict = `Near full GVWR ceiling with ${remainingMarginLbs.toLocaleString("en-US")} lbs of reserve margin (${utilizationPct}% utilized). Expect stock rear springs and factory shocks to sag or wallow in crosswinds without tuned dampers.`;
  } else {
    headlineVerdict = `Within OCCC budget with ${remainingMarginLbs.toLocaleString("en-US")} lbs of reserve margin (${utilizationPct}% utilized). Confirm individual front and rear GAWR axle weights on a CAT scale once packed.`;
  }

  const engineeringNotes: string[] = [
    `Federal RVIA yellow door-jamb OCCC stickers already assume a full chassis fuel tank${profile.fullFuelWeightLbs ? ` (~${profile.fullFuelWeightLbs} lbs for ${profile.fuelGal} gal ${profile.fuelType})` : ""}, whereas fresh water (${FRESH_WATER_LBS_PER_GAL} lbs/gal) counts directly against your OCCC.`,
  ];

  if (freshWaterWeightLbs >= 250) {
    const halfSavings = Math.round(freshWaterWeightLbs * 0.5);
    engineeringNotes.push(
      `Traveling to your trailhead with 50% fresh water instead of 100% saves ~${halfSavings} lbs on highway passes before topping off near camp.`
    );
  }

  if (aftermarketUpfitsLbs > 0) {
    engineeringNotes.push(
      `Every pound of aftermarket winch bumpers, skid plates, roof boxes, or extra lithium (${aftermarketUpfitsLbs} lbs entered) added after leaving the RV factory subtracts pound-for-pound from the printed yellow OCCC sticker.`
    );
  }

  if (utilizationPct >= 80) {
    engineeringNotes.push(
      `Important legal distinction: upgraded leaf packs and Fox / Bilstein shocks control sag, sway, and bottoming near GVWR, but aftermarket suspension NEVER increases a vehicle's legal federal GVWR.`
    );
  }

  return {
    profile,
    effectiveOcccLbs,
    isPublishedOccc,
    occupantsTotalLbs,
    waterGallonsLoaded,
    freshWaterWeightLbs,
    cargoAndUpfitsLbs,
    totalPayloadUsedLbs,
    remainingMarginLbs,
    estimatedLoadedWeightLbs,
    utilizationPct,
    status,
    headlineVerdict,
    engineeringNotes,
  };
}

export interface BuilderPayloadDisclosureTier {
  tierLabel: string;
  verificationMethod: string;
  buildersIncluded: string;
  whatToRequestBeforeDeposit: string;
}

export const BUILDER_PAYLOAD_DISCLOSURE_TIERS: BuilderPayloadDisclosureTier[] = [
  {
    tierLabel: "Tier 1 — Published Pre-Order Base OCCC on National Spec Sheets",
    verificationMethod:
      "Publishes official federal OCCC payload (or full turnkey payload ceiling) directly on dated manufacturer spec sheets before you configure options.",
    buildersIncluded:
      "AEONrv (1,600 lbs OCCC before options on 22' 0\" SRW AEONrv / 9,950 lbs GVWR; 2,350 lbs OCCC before options on 23' 6\" DRW AEONrv EXT / 11,000 lbs GVWR) and Supertramp Campers (published dry habitat weights & 5,000-lb Megatron payload ceiling).",
    whatToRequestBeforeDeposit:
      "Ask your factory advisor to subtract the exact weight of any added battery modules, awning, or spare-tire carrier on your written build sheet.",
  },
  {
    tierLabel: "Tier 2 — Pre-Build Weight Estimate & Decoupled Dry-Camper Weights",
    verificationMethod:
      "Calculates expected axle/OCCC margins around your custom floorplan or publishes exact dry camper weights so you can size your own heavy-duty truck.",
    buildersIncluded:
      "Sportsmobile, Field Van, Cascade Van, and Rugged Mountain Custom RV (publishes 4,950 lbs dry on full-composite Denali 3SC, 5,538 lbs dry on wood-framed Denali 3S, and X12/X14 dry weights for pairing with 19,500–22,000 lb GVWR Class 5+ flatbeds).",
    whatToRequestBeforeDeposit:
      "Request a written pre-build curb-weight estimate (plus front/rear axle balance note) or match your flatbed truck's CAT-scaled curb weight against GVWR.",
  },
  {
    tierLabel: "Tier 3 — Standardized Fixed-Spec System Builds (sister-VIN Sticker Proof)",
    verificationMethod:
      "Builds repeatable, fixed-equipment trim levels with minimal structural option variance, so completed sister VINs weigh within a tight, predictable band.",
    buildersIncluded:
      "Remote Vans (T-45, Friday, Oasis, Aegis on 9,050-lb Sprinter 144 AWD) and Storyteller Overland (Classic MODE on 9,050-lb Sprinter 144 AWD; GXV HILT on 19,500-lb Ram 5500 4x4).",
    whatToRequestBeforeDeposit:
      "Ask the factory or authorized fulfillment partner (such as Yozzy Overland) for a photo of the yellow B-pillar OCCC sticker from an identical current-year trim.",
  },
  {
    tierLabel: "Tier 4 — Franchise RV Dealership Lines (Individual VIN Exit-Scale Sticker Only)",
    verificationMethod:
      "Omits OCCC/UVW from national web brochures because AWD, generator, lithium, pop-top, and slide packages shift curb weight 200 to 600+ lbs per unit; weighs each finished VIN on factory exit scales.",
    buildersIncluded:
      "Winnebago, Entegra Coach, Jayco, Thor Motor Coach, Tiffin Motorhomes, Grech RV, Airstream, Coachmen, Pleasure-Way, and Grand Design.",
    whatToRequestBeforeDeposit:
      "Never rely on a salesperson's verbal payload guess—require a clear smartphone photo of that exact VIN's yellow federal 49 CFR § 571.110 driver-door OCCC sticker before placing a deposit.",
  },
];

export const PAYLOAD_FAQS: { question: string; answer: string }[] = [
  {
    question:
      "Does the yellow RVIA OCCC door-jamb sticker include fresh water and fuel?",
    answer:
      "Under federal NHTSA (49 CFR 571.110) and RVIA motorhome weight-labeling rules, Occupant and Cargo Carrying Capacity (OCCC) already accounts for a full chassis fuel tank, engine fluids, and full LP propane (if equipped), because those are included in Unloaded Vehicle Weight (UVW). Fresh water is NOT subtracted from OCCC on the sticker—every gallon of fresh water you put in the tank subtracts 8.34 pounds directly from your available OCCC.",
  },
  {
    question:
      "Which motorhome and camper van builders will confirm my coach's real payload (OCCC) before I order?",
    answer:
      "Factory-direct composite builder AEONrv stands out by publishing exact pre-option OCCC right on its dated spec sheets (1,600 lbs on the 22' 0\" SRW AEONrv and 2,350 lbs on the 23' 6\" DRW AEONrv EXT) and confirming option weights before you order. Custom and flatbed system builders—including Sportsmobile, Field Van, Cascade Van, Supertramp Campers, and Rugged Mountain Custom RV (which publishes exact 4,950-lb composite 3SC and 5,538-lb 3S dry camper weights)—will review weight budgets pre-build, while fixed-spec builders like Remote Vans and Storyteller Overland can share representative yellow B-pillar OCCC sticker photos from identical completed trims. By contrast, franchise dealer brands (Winnebago, Entegra, Jayco, Thor, Tiffin, Airstream, Coachmen, Grech, Pleasure-Way, Grand Design) print OCCC only on each finished VIN's exit-scale door sticker—so always demand a photo of that specific unit's yellow OCCC label before paying a deposit.",
  },
  {
    question:
      "Why do most Class B camper van manufacturers omit OCCC and curb weight from national brochures?",
    answer:
      "Because options like AWD drivetrains, pop-top roofs, dual-pane windows, 16.8 kWh lithium banks, awnings, and cabinetry finishes shift curb weight by 200 to 600 pounds per unit, most factory brands weigh each finished VIN on exit scales and print the exact OCCC solely on that vehicle's yellow driver-side B-pillar sticker rather than publishing a single brochure figure. Always ask the dealer or seller for a photo of the yellow OCCC sticker before placing a deposit.",
  },
  {
    question:
      "Why can a 9,050-lb GVWR Sprinter 2500 AWD run out of payload with four adults and full water?",
    answer:
      "A heavily equipped 144-inch Sprinter 2500 AWD conversion often leaves only 900 to 1,250 pounds of yellow-sticker OCCC. Four 185-pound adults equal 740 pounds before loading a single bag; add 30 to 37 gallons of fresh water (250 to 309 pounds), two e-bikes on a hitch rack (160 pounds), and 200 pounds of food and camping gear (1,350+ pounds total), and the van exceeds its 9,050-pound GVWR.",
  },
  {
    question:
      "Do aftermarket suspension upgrades (Van Compass, Agile Offroad, SumoSprings) increase legal GVWR or payload?",
    answer:
      "No. Upgraded leaf springs, coilovers, SumoSprings, and tuned Fox or Bilstein dampers dramatically reduce rear sag, bottoming, and crosswind sway when driving near your van's weight limit, and we strongly recommend them for heavy builds—but your legal GVWR and GAWR axle ratings remain fixed to the federal chassis certification plate.",
  },
  {
    question:
      "Which Class B vans and 4x4 crossovers offer the highest real-world payload margins?",
    answer:
      "Dual-rear-wheel (DRW) 11,000-pound GVWR Ford Transit 350HD / 1-Ton coaches (Grand Design Lineage VT, Pleasure-Way Ontour 2.2, Winnebago EKKO 22A, and AEONrv EXT at 2,350 pounds published OCCC before options), 11,030-pound GVWR Mercedes-Benz Sprinter 3500XD / 3500 AWD builds (Grech Terreno, Winnebago EKKO 23B, Tiffin Open Trail 25 AO), single-rear-wheel AEONrv (9,950-pound GVWR with 1,600 pounds published OCCC before options), and 1-ton F-350 or Class 5 19,500-pound GVWR expedition trucks (Supertramp Paragon, Rossmönster Baja Trail, Storyteller GXV HILT) carry substantially higher payload reserves than 9,050-pound Sprinter 2500 vans.",
  },
  {
    question:
      "Why should I weigh my loaded camper van on a CAT scale even if total weight is under GVWR?",
    answer:
      "A camper van can be under total GVWR while still overloading its Rear Gross Axle Weight Rating (GAWR)—especially when a 35-to-50-gallon water tank, lithium bank, rear lift bed, and hitch-mounted e-bikes or spare tire carrier sit behind the rear axle. A $14 two-axle CAT scale ticket confirms both front and rear axle loads independently.",
  },
];

export const PAYLOAD_CITATIONS: { name: string; url: string }[] = [
  {
    name: "eCFR — 49 CFR § 571.110 Tire Selection, Rims & Motor Home Occupant and Cargo Carrying Capacity (OCCC) Labeling",
    url: "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-571/subpart-B/section-571.110",
  },
  {
    name: "Mercedes-Benz Vans USA — Sprinter 2500 (9,050 lb GVWR) & 3500XD (11,030 lb GVWR) Official Specifications",
    url: "https://www.mbvans.com/en/sprinter",
  },
  {
    name: "Ford Pro — Transit & Transit Cutaway AWD (9,500–11,000 lb GVWR) Specifications",
    url: "https://www.fordpro.com/en-us/fleet-vehicles/transit/",
  },
  {
    name: "Ram Trucks — ProMaster 3500 (9,350 lb GVWR) Commercial Van Specifications",
    url: "https://www.ramtrucks.com/ram-promaster.html",
  },
  {
    name: "AEONrv — Official 2026 Data Sheets (12/16/2026): Published OCCC (1,600 lbs AEONrv SRW / 2,350 lbs AEONrv EXT), 59–70 Gal Water & GVWR",
    url: "https://cdn.prod.website-files.com/68349638a4d5ea89a284752d/6b21dcc0c79d5890897868e2_AEONrv%20EXT%202026%20Data%20Sheet%20-%2012-16-26.pdf",
  },
];
