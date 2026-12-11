import { BUSINESS, ORIGIN } from "./business";
import { absoluteImageUrl, type JsonLdNode, websiteRef } from "./schema";
import { vans, type VanModel } from "./vans";
import { getModelPage, type ModelPageContent } from "./model-pages";
import { COMPARE_PROFILES, type CompareVanProfile } from "./compare-data";

export type ListingMode = "turnkey" | "build-slot" | "consignment";
export type ListingStatus =
  | "available"
  | "pending"
  | "sold"
  | "reference-preview";
export type ListingCondition = "New" | "Used" | "Build Slot";
export type SellerType =
  | "Authorized Dealer"
  | "Custom Van Builder"
  | "Private Owner"
  | "Founder Reference";
export type BatteryChemistry =
  | "LiFePO4 / Lithium"
  | "AGM"
  | "Custom / Spec to Order";
export type GarageDoorFit =
  | "8-ft Home Door"
  | "10-ft Door (Verify Apron)"
  | "12-ft RV Shop Door"
  | "Measure Exact Rig";
export type ListingToiletType =
  | "Cassette"
  | "Dry-Flush / Composting"
  | "Black Tank (Flush)"
  | "Portable / Modular"
  | "Optional / None";
export type ListingWinterTier =
  | "True 4-Season (Heated Interior Plumbing)"
  | "Extended Season (Tank Pads + Hydronic/Diesel)"
  | "3-Season";
export type ChassisPlatform =
  | "Mercedes-Benz Sprinter"
  | "Ford Transit"
  | "Ram ProMaster"
  | "Other";
export type ListingDrivetrain = "AWD" | "4x4 Low-Range" | "RWD" | "FWD";
export type NominalBatteryVolts = 12 | 12.8 | 24 | 25.6 | 48 | 51.2;

export interface ListingBuildSheet {
  // 01. Chassis, Powertrain & Ownership
  engineAndFuel?: string;
  transmissionAndAxle?: string;
  odometerOrSlotStatus?: string;
  titleAndStorageHistory?: string;

  // 02. Electrical, Charging & Off-Grid A/C
  inverterAndShorePower?: string;
  rooftopAirConditioning?: string;

  // 03. Water, Plumbing & 4-Season Heating
  showerConfiguration?: string;
  plumbingFreezeProtection?: string;

  // 04. Suspension, Wheels & Exterior Armor
  suspensionStage?: string;
  wheelsAndTires?: string;
  roofRackAndAwning?: string;
  ladderAndRearCarriers?: string;
  exteriorLightingAndHitch?: string;

  // 05. Cabin Layout, Sleeping & Galley
  beltedSeatingFmvss?: string;
  primaryBedDimensions?: string;
  galleyAndRefrigeration?: string;
  connectivityAndVentilation?: string;

  // 06. Dimensions, Payload & Garage Fit
  gvwrAndPayloadMargin?: string;
  underBedGearGarage?: string;
}

export interface BuildSheetRow {
  label: string;
  value: string;
}

export interface BuildSheetSection {
  code: string;
  title: string;
  rows: BuildSheetRow[];
}

export interface VanListing {
  slug: string;
  shortCode: string;
  listingMode: ListingMode;
  status: ListingStatus;
  title: string;
  year: number;
  maker: string;
  modelName: string;
  linkedModelId?: string;
  priceUsd: number | null;
  priceLabel: string;
  mileage?: number | null;
  vin?: string | null;
  condition: ListingCondition;
  location: {
    city: string;
    state: string;
    regionLabel: string;
  };
  seller: {
    name: string;
    type: SellerType;
    websiteUrl?: string;
    repName?: string;
  };

  // 1. Normalized House Power
  lithiumKwh: number | null;
  batterySystemLabel: string;
  chemistry: BatteryChemistry;
  solarWatts?: number | null;
  alternatorCharging?: string | null;

  // 2. Exterior Roof & Garage-Door Fit
  exteriorLengthDisplay: string;
  exteriorLengthInches?: number | null;
  exteriorHeightDisplay: string;
  exteriorHeightInches?: number | null;
  garageDoorFit: GarageDoorFit;

  // 3. Interior Standing & Gear Garage
  interiorStandingHeightDisplay: string;
  interiorStandingHeightInches?: number | null;
  gearGarageClearanceInches?: number | null;
  sleeps: number;

  // 4. Water & Toilet Architecture
  freshWaterGal: number | null;
  grayWaterGal: number | null;
  blackOrCassetteGal?: number | null;
  toiletType: ListingToiletType;

  // 5. 4-Season Winter Readiness
  winterTier: ListingWinterTier;
  heatingSystem: string;

  // 6. Chassis & Drivetrain
  chassisPlatform: ChassisPlatform;
  wheelbaseInches?: number | null;
  drivetrain: ListingDrivetrain;

  heroImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  gallery: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
  summary: string;
  highlights: string[];
  upgradesOverStock?: string[];
  buildSlotWindow?: string;
  buildSheet?: ListingBuildSheet;
  verifiedByStarryVan: boolean;
  publishedDate: string;
}

/**
 * Converts battery amp-hours (`Ah`) and nominal system voltage (`12V` to `51.2V`)
 * into normalized kilowatt-hours (`kWh`), rounded cleanly to 1 decimal place.
 */
export function ampHoursToKwh(
  ampHours: number,
  nominalVolts: NominalBatteryVolts
): number {
  if (!Number.isFinite(ampHours) || ampHours <= 0) return 0;
  return Math.round(((ampHours * nominalVolts) / 1000) * 10) / 10;
}

/**
 * Estimates usable off-grid air-conditioning runtime assuming an 85% usable
 * depth of discharge against a typical `1.1–1.3 kW` high-efficiency DC rooftop A/C load.
 */
export function estimateOffGridAcHours(lithiumKwh: number | null): string {
  if (lithiumKwh === null || !Number.isFinite(lithiumKwh) || lithiumKwh <= 0) {
    return "Verify house kWh with seller";
  }
  if (lithiumKwh < 2.5) {
    return "Shore power required for sustained A/C";
  }
  const usableKwh = lithiumKwh * 0.85;
  const lowHrs = Math.max(1, Math.round(usableKwh / 1.3));
  const highHrs = Math.max(lowHrs, Math.round(usableKwh / 1.1));
  if (lowHrs === highHrs) {
    return `~${lowHrs} hrs off-grid A/C`;
  }
  return `~${lowHrs}–${highHrs} hrs off-grid A/C`;
}

/**
 * Classifies residential vs. RV-shop garage door fit from measured peak exterior height
 * (including rooftop A/C shroud, vent hoods, solar rack, or Starlink dish).
 */
export function classifyGarageDoorFit(
  exteriorHeightInches: number | null
): GarageDoorFit {
  if (
    exteriorHeightInches === null ||
    !Number.isFinite(exteriorHeightInches) ||
    exteriorHeightInches <= 0
  ) {
    return "Measure Exact Rig";
  }
  if (exteriorHeightInches <= 92) return "8-ft Home Door";
  if (exteriorHeightInches <= 114) return "10-ft Door (Verify Apron)";
  if (exteriorHeightInches <= 140) return "12-ft RV Shop Door";
  return "Measure Exact Rig";
}

export interface ResolvedListingLedger {
  van: VanModel;
  modelPage?: ModelPageContent;
  compareProfile?: CompareVanProfile;
  modelUrl: string;
  compareUrl: string;
}

/**
 * Resolves a listing's `linkedModelId` against StarryVan's 12-model verified
 * manufacturer baseline ledger so buyers can compare asking price & upgrades
 * directly against factory specifications.
 */
export function resolveListingLedger(
  listing: Pick<VanListing, "linkedModelId">
): ResolvedListingLedger | null {
  if (!listing.linkedModelId) return null;
  const van = vans.find((v) => v.id === listing.linkedModelId);
  if (!van) return null;
  const modelPage = getModelPage(van.id);
  const compareProfile = COMPARE_PROFILES.find((p) => p.van.id === van.id);
  const partner =
    van.id === "winnebago-revel"
      ? "storyteller-overland-mode"
      : "winnebago-revel";

  return {
    van,
    modelPage,
    compareProfile,
    modelUrl: `/models/${van.id}`,
    compareUrl: `/compare?vans=${van.id},${partner}`,
  };
}

/**
 * Live active marketplace inventory.
 * Starts as an honest empty array (`[]`)—never populated with dummy vehicles.
 */
export const activeListings: VanListing[] = [];

/**
 * Founder Mark Abplanalp's real 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile,
 * used strictly as a transparent format & 1200x1200 Facebook Spec-Card showcase on `/sell`
 * (`status: "reference-preview"`, Not For Sale, zero `Offer` JSON-LD).
 */
export const FOUNDER_REFERENCE_SHOWCASE: VanListing = {
  slug: "demo",
  shortCode: "demo",
  listingMode: "turnkey",
  status: "reference-preview",
  title: "2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile",
  year: 2013,
  maker: "Sportsmobile",
  modelName: "Sprinter 3500 170 EXT Custom Conversion",
  priceUsd: null,
  priceLabel: "Format Preview · Not For Sale",
  mileage: null,
  vin: null,
  condition: "Used",
  location: {
    city: BUSINESS.address.addressLocality,
    state: BUSINESS.address.addressRegion,
    regionLabel: "Post Falls, ID · Inland Northwest",
  },
  seller: {
    name: `${BUSINESS.founder.name} (Starry Van Founder)`,
    type: "Founder Reference",
    websiteUrl: `${ORIGIN}/about`,
    repName: BUSINESS.founder.name,
  },
  lithiumKwh: null,
  batterySystemLabel: "Custom per-client bank (verified listings show exact kWh)",
  chemistry: "Custom / Spec to Order",
  solarWatts: null,
  alternatorCharging: "30A shore inlet (tested w/ 50A 14-50R shop dogbone)",
  exteriorLengthDisplay: "24 ft 2 in (290\" overall)",
  exteriorLengthInches: 290,
  exteriorHeightDisplay: "10' 8\"–11' 0\" class (verify w/ rooftop A/C)",
  exteriorHeightInches: null,
  garageDoorFit: "12-ft RV Shop Door",
  interiorStandingHeightDisplay: "High-Roof Sprinter (~6' 2\"–6' 3\")",
  interiorStandingHeightInches: null,
  gearGarageClearanceInches: null,
  sleeps: 2,
  freshWaterGal: null,
  grayWaterGal: null,
  blackOrCassetteGal: null,
  toiletType: "Portable / Modular",
  winterTier: "Extended Season (Tank Pads + Hydronic/Diesel)",
  heatingSystem: "Four-season Sportsmobile insulation + auxiliary cabin heat",
  chassisPlatform: "Mercedes-Benz Sprinter",
  wheelbaseInches: 170,
  drivetrain: "RWD",
  heroImage: {
    src: "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test.webp",
    alt: "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile parked inside a 12-ft residential RV garage bay",
    width: 2880,
    height: 1920,
  },
  gallery: [
    {
      src: "/images/garage-fit-test/sprinter-170-ext-inside-35ft-heated-shop.webp",
      alt: "2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile 3500 parked inside a 35-ft heated RV shop bay",
      caption:
        "24 ft 2 in bumper-to-bumper Sprinter 3500 EXT inside a 35 ft 0 in clear-depth RV bay (10 ft 10 in spare length).",
      width: 2880,
      height: 1920,
    },
    {
      src: "/images/garage-fit-test/high-lift-rv-door-tracks-sprinter-ac-clearance.webp",
      alt: "Side ladder, rooftop A/C shroud, and high-lift sectional door tracks hugging a 14 ft 3 in shop ceiling",
      caption:
        "High-lift door tracks hugging a 14 ft 3 in ceiling clear the rooftop A/C shroud and side ladder.",
      width: 2880,
      height: 1920,
    },
    {
      src: "/images/sportsmobile-interior-rear.jpg",
      alt: "Twin opposing rear lounge benches and warm hardwood cabinetry inside the 2013 Sportsmobile Sprinter 170 EXT",
      caption:
        "Opposing rear twin benches and custom hardwood cabinetry after 13 years of ownership.",
      width: 1600,
      height: 1067,
    },
    {
      src: "/images/sportsmobile-interior-galley.jpg",
      alt: "Stone-pattern galley counter, sink, microwave/refrigerator stack, and tall bathroom/wardrobe core",
      caption:
        "Mid-ship galley, refrigerator/microwave stack, and tall wardrobe/bath core.",
      width: 1600,
      height: 1067,
    },
  ],
  summary:
    "Founder Mark Abplanalp's personal 2013 Mercedes-Benz Sprinter 3500 170 EXT built by Sportsmobile—owned for 13 years with zero conversion failures and fit-tested on December 1, 2026 inside 12-foot RV shop bays. Displayed here solely as a sample preview of how StarryVan standardizes verified specs against factory baselines.",
  highlights: [
    "Verified 24 ft 2 in (290 in) bumper-to-bumper length on the dually Sprinter 3500 170\" EXT chassis",
    "Verified 12-ft (144 in) RV garage door fit with 10 ft 10 in spare depth inside a 35 ft clear shop bay",
    "13-year single-family ownership durability benchmark: zero roof leaks, zero cabinet delamination",
    "Mid-ship stone-pattern galley, opposing rear lounge/berth, and swiveling front cab dinette",
  ],
  upgradesOverStock: [
    "Agile Offroad Bilstein B6 front coil-over conversion + Fox 2.5 tuned rear shocks",
    "Matte-black Method Race Wheels MR901 dually wheels + LT all-terrain tires",
    "Rooftop Thule cargo box on crossbars + 2-bike rear hitch tray carrier",
  ],
  buildSheet: {
    engineAndFuel: "3.0L OM642 BlueTEC V6 Turbo-Diesel (5-Speed Auto)",
    transmissionAndAxle: "RWD Dual-Rear-Wheel (3500 6-Wheel Heavy-Duty Axle)",
    odometerOrSlotStatus: "Reference Owner Build · Not For Sale",
    titleAndStorageHistory:
      "13-Yr Verified Durability · Heated Indoor 12-Ft RV Shop Winter Storage",
    inverterAndShorePower:
      "Pure Sine Inverter/Charger · 30A Shore Inlet (Tested w/ 50A 14-50R Adapter)",
    rooftopAirConditioning:
      "Low-Profile Rooftop A/C Unit (Shore / Generator Powered on 2013 Architecture)",
    showerConfiguration:
      "Tall Wardrobe / Utility Core + Exterior Camp Washdown Flexibility",
    plumbingFreezeProtection:
      "Four-Season Sportsmobile Wall/Ceiling Insulation + Heated Shop Storage",
    suspensionStage:
      "Agile Offroad Bilstein Front Coilovers + Fox 2.5 Rear Shocks",
    wheelsAndTires:
      "Matte-Black Method 901 Dually Alloy Wheels + LT All-Terrain Tires",
    roofRackAndAwning: "Rooftop Crossbars + Black Thule Alpine Cargo Box",
    ladderAndRearCarriers:
      "Driver-Side Vertical Access Ladder + 2-Bike Rear Hitch Tray Rack",
    exteriorLightingAndHitch:
      "LED Side Porch Camp Light + Factory Sprinter Class IV Tow Hitch",
    beltedSeatingFmvss:
      "Swivel Front Cab Captain Chairs + Opposing Rear Lounge Benches",
    primaryBedDimensions:
      "Sleeps 2 · Rear Opposing Twin Benches Converting to Full-Width Berth",
    galleyAndRefrigeration:
      "Mid-Ship Stone-Pattern Galley, Stainless Sink, Compressor Fridge & Microwave",
    connectivityAndVentilation:
      "Dual Pop-Open Tinted Awning Windows + Blackout Insulated Window Shades",
    gvwrAndPayloadMargin: "11,030 lb Sprinter 3500 DRW Heavy-Duty GVWR Class",
    underBedGearGarage:
      "Open Center Pass-Through Aisle for Gear, Coolers & Dog Bed",
  },
  verifiedByStarryVan: true,
  publishedDate: "2026-12-01",
};

/**
 * Builds the exhaustive 6-Category, 30-Line-Item Structured Build Sheet for any `VanListing`
 * (powering both the `/for-sale/[slug]` Bring-a-Trailer-depth web dossier and the printable
 * `8.5×11"` Monroney Lot & Overland-Show Window Sticker).
 */
export function buildListingSpecSections(
  listing: VanListing
): BuildSheetSection[] {
  const bs = listing.buildSheet ?? {};
  const ledger = resolveListingLedger(listing);
  const cp = ledger?.compareProfile;

  const chassisLine = `${listing.chassisPlatform}${
    listing.wheelbaseInches ? ` ${listing.wheelbaseInches}" WB` : ""
  }`;

  const odometerLine =
    bs.odometerOrSlotStatus ??
    (listing.listingMode === "build-slot"
      ? listing.buildSlotWindow ?? "Open 2026 / 2027 Production Slot"
      : typeof listing.mileage === "number"
        ? `${listing.mileage.toLocaleString("en-US")} miles${
            listing.vin ? ` · VIN ${listing.vin}` : ""
          }`
        : `${listing.condition} · Contact seller for current odometer`);

  const batteryLine =
    listing.lithiumKwh !== null
      ? `${listing.lithiumKwh} kWh (${listing.chemistry}) — ${listing.batterySystemLabel}`
      : listing.batterySystemLabel;

  const acLine =
    bs.rooftopAirConditioning ??
    (listing.lithiumKwh !== null
      ? `High-Efficiency Rooftop A/C (${estimateOffGridAcHours(listing.lithiumKwh)})`
      : "Verify rooftop A/C voltage & unplugged runtime");

  const waterSplitLine =
    listing.freshWaterGal !== null
      ? `${listing.freshWaterGal} gal Fresh${
          listing.grayWaterGal !== null
            ? ` / ${listing.grayWaterGal} gal Gray`
            : ""
        }`
      : cp
        ? `${cp.specs.freshWater.text} Fresh / ${cp.specs.grayWater.text} Gray`
        : "Custom per-build fresh & gray tank capacities";

  const toiletLine = `${listing.toiletType}${
    listing.blackOrCassetteGal ? ` (${listing.blackOrCassetteGal} gal)` : ""
  }`;

  const gearLine =
    bs.underBedGearGarage ??
    (listing.gearGarageClearanceInches
      ? `${listing.gearGarageClearanceInches}" vertical under-bed gear clearance`
      : "Rear gear storage bay / pass-through cabin layout");

  return [
    {
      code: "01",
      title: "Chassis, Powertrain & Ownership",
      rows: [
        { label: "Base Chassis & Wheelbase", value: chassisLine },
        {
          label: "Engine & Fuel Capacity",
          value:
            bs.engineAndFuel ??
            (cp?.specs.fuelCapacity?.text
              ? `${listing.chassisPlatform} Powertrain · ${cp.specs.fuelCapacity.text}`
              : `${listing.chassisPlatform} OEM Powertrain`),
        },
        {
          label: "Drivetrain & Axle Config",
          value:
            bs.transmissionAndAxle ??
            cp?.specs.drivetrain?.text ??
            `${listing.drivetrain} Drivetrain`,
        },
        { label: "Mileage / Build Window", value: odometerLine },
        {
          label: "Title, Warranty & Storage",
          value:
            bs.titleAndStorageHistory ??
            cp?.specs.buildAndWarranty?.text ??
            `${listing.condition} · Listed by ${listing.seller.name} (${listing.seller.type})`,
        },
      ],
    },
    {
      code: "02",
      title: "Electrical, Charging & Off-Grid A/C",
      rows: [
        { label: "House Battery Bank", value: batteryLine },
        {
          label: "Inverter & Shore Power",
          value:
            bs.inverterAndShorePower ??
            cp?.specs.inverter?.text ??
            "Pure Sine Inverter + 30A Shore Power Inlet",
        },
        {
          label: "Alternator / DC-DC Charge",
          value:
            listing.alternatorCharging ??
            cp?.specs.solarAndCharging?.text ??
            "Dedicated alternator / DC-DC house charging",
        },
        {
          label: "Rooftop Solar Array",
          value: listing.solarWatts
            ? `${listing.solarWatts}W Rooftop Solar + MPPT Controller`
            : cp?.specs.solarAndCharging?.text ??
              "Rooftop / Portable Solar Input",
        },
        { label: "Rooftop Air Conditioning", value: acLine },
      ],
    },
    {
      code: "03",
      title: "Water, Plumbing & 4-Season Heating",
      rows: [
        { label: "Fresh & Gray Tank Split", value: waterSplitLine },
        { label: "Toilet & Waste System", value: toiletLine },
        { label: "Cabin & Water Heating", value: listing.heatingSystem },
        {
          label: "Winter Freeze Protection",
          value:
            bs.plumbingFreezeProtection ??
            cp?.specs.winterCapability?.text ??
            listing.winterTier,
        },
        {
          label: "Bath & Shower Setup",
          value:
            bs.showerConfiguration ??
            cp?.specs.bathroomAndToilet?.text ??
            "Verify interior wet/dry bath & exterior shower",
        },
      ],
    },
    {
      code: "04",
      title: "Suspension, Wheels & Exterior Armor",
      rows: [
        {
          label: "Suspension Architecture",
          value:
            bs.suspensionStage ??
            cp?.specs.suspensionAndTires?.text ??
            "OEM / Upfitter-Tuned Suspension (Verify Stage Kit)",
        },
        {
          label: "Wheels & Tires",
          value:
            bs.wheelsAndTires ??
            cp?.specs.suspensionAndTires?.text ??
            "LT-Rated All-Terrain / Highway Tires",
        },
        {
          label: "Roof Rack, Box & Awning",
          value:
            bs.roofRackAndAwning ?? "Rooftop Equipment Rail / Awning Package",
        },
        {
          label: "Ladder & Rear Carriers",
          value:
            bs.ladderAndRearCarriers ??
            "Exterior Access & Rear Hitch Accessory Mount",
        },
        {
          label: "Lighting & Ground Clearance",
          value:
            bs.exteriorLightingAndHitch ??
            (cp?.specs.groundClearance?.text
              ? `Published Ground Clearance: ${cp.specs.groundClearance.text}`
              : "Exterior Camp Lighting + Factory Hitch Receiver"),
        },
      ],
    },
    {
      code: "05",
      title: "Cabin Layout, Sleeping & Galley",
      rows: [
        {
          label: "Belted Seating (FMVSS)",
          value:
            bs.beltedSeatingFmvss ??
            "Swivel Front Cab Seats + Cabin Seating",
        },
        {
          label: "Sleeping & Bed Layout",
          value:
            bs.primaryBedDimensions ??
            cp?.specs.sleepingCapacity?.text ??
            `Sleeps ${listing.sleeps}`,
        },
        {
          label: "Interior Standing Height",
          value: listing.interiorStandingHeightDisplay,
        },
        {
          label: "Galley, Stove & Fridge",
          value:
            bs.galleyAndRefrigeration ??
            "Galley Counter, Sink, 12V Compressor Fridge & Cooktop",
        },
        {
          label: "Ventilation & Connectivity",
          value:
            bs.connectivityAndVentilation ??
            cp?.specs.connectivity?.text ??
            "Roof Vent Fan, Tinted Cabin Windows & Starlink Prep",
        },
      ],
    },
    {
      code: "06",
      title: "Dimensions, Payload & Garage Fit",
      rows: [
        {
          label: "Bumper-to-Bumper Length",
          value: listing.exteriorLengthDisplay,
        },
        {
          label: "Peak Exterior Roof Height",
          value: listing.exteriorHeightDisplay,
        },
        { label: "Verified Garage Door Fit", value: listing.garageDoorFit },
        {
          label: "GVWR & Payload Class",
          value:
            bs.gvwrAndPayloadMargin ??
            cp?.specs.gvwr?.text ??
            `${listing.chassisPlatform} GVWR Class`,
        },
        { label: "Gear Garage & Storage", value: gearLine },
      ],
    },
  ];
}

export function getListingBySlug(slug: string): VanListing | undefined {
  return activeListings.find((item) => item.slug === slug);
}

export function getListingByShortCode(code: string): VanListing | undefined {
  const normalized = code.trim().toLowerCase();
  return activeListings.find(
    (item) => item.shortCode.toLowerCase() === normalized
  );
}

export function getSpecCardSubject(slug: string): VanListing | undefined {
  const normalized = slug.trim().toLowerCase();
  if (normalized === "demo") return FOUNDER_REFERENCE_SHOWCASE;
  return activeListings.find((item) => item.slug.toLowerCase() === normalized);
}

export function getListingsForModel(modelId: string): VanListing[] {
  return activeListings.filter(
    (item) =>
      item.linkedModelId === modelId &&
      (item.status === "available" || item.status === "pending")
  );
}

/**
 * Generates clean, copy-paste plain text summarizing the verified build sheet
 * with `StarryVan.com/v/<code>` for dealer emails, show flyers, or social classifieds.
 */
export function buildFacebookMarketplaceCopy(subject: VanListing): string {
  const isPreview = subject.status === "reference-preview";
  const sections = buildListingSpecSections(subject);

  const lines = [
    isPreview
      ? `[SAMPLE BUILD DOSSIER PREVIEW — NOT FOR SALE] ${subject.title}`
      : `${subject.title} — ${subject.priceLabel}`,
    `Location: ${subject.location.city}, ${subject.location.state} (${subject.seller.type})`,
    "",
    "STARRYVAN 30-POINT VERIFIED BUILD SHEET SUMMARY:",
    ...sections.flatMap((sec) => [
      `[${sec.code} · ${sec.title.toUpperCase()}]`,
      ...sec.rows.map((r) => `• ${r.label}: ${r.value}`),
      "",
    ]),
    ...subject.highlights.map((h) => `✓ ${h}`),
    "",
    `Full 4K gallery, printable 8.5×11" window sticker & side-by-side rival comparison: StarryVan.com/v/${subject.shortCode}`,
  ];

  return lines.join("\n");
}

/**
 * Builds route-specific JSON-LD `@graph` nodes for a live `/for-sale/[slug]` listing,
 * using multi-typed `["Vehicle", "Product"]` + `@id`-deduplicated `Offer` for Google
 * Vehicle Listings & AI commerce parity. Never emits `Offer` on `reference-preview`.
 */
export function buildListingSchemaNodes(listing: VanListing): JsonLdNode[] {
  const pageUrl = `${ORIGIN}/for-sale/${listing.slug}`;
  const vehicleId = `${pageUrl}#vehicle`;
  const offerId = `${pageUrl}#offer`;
  const imageUrl = absoluteImageUrl(listing.heroImage.src);

  const availabilityMap: Record<ListingStatus, string> = {
    available: "https://schema.org/InStock",
    pending: "https://schema.org/LimitedAvailability",
    sold: "https://schema.org/SoldOut",
    "reference-preview": "https://schema.org/OutOfStock",
  };

  const conditionUrl =
    listing.condition === "Used"
      ? "https://schema.org/UsedCondition"
      : "https://schema.org/NewCondition";

  const driveConfigMap: Record<ListingDrivetrain, string> = {
    AWD: "https://schema.org/AllWheelDriveConfiguration",
    "4x4 Low-Range": "https://schema.org/FourWheelDriveConfiguration",
    RWD: "https://schema.org/RearWheelDriveConfiguration",
    FWD: "https://schema.org/FrontWheelDriveConfiguration",
  };

  const hasValidOffer =
    listing.status !== "reference-preview" &&
    typeof listing.priceUsd === "number" &&
    listing.priceUsd > 0;

  const nodes: JsonLdNode[] = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${listing.title} — ${listing.priceLabel} | Starry Van`,
      description: listing.summary,
      isPartOf: websiteRef,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: imageUrl,
      },
      mainEntity: { "@id": vehicleId },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": ["Vehicle", "Product"],
      "@id": vehicleId,
      name: listing.title,
      description: listing.summary,
      image: [imageUrl, ...listing.gallery.map((g) => absoluteImageUrl(g.src))],
      brand: {
        "@type": "Brand",
        name: listing.maker,
      },
      model: listing.modelName,
      vehicleModelDate: String(listing.year),
      itemCondition: conditionUrl,
      driveWheelConfiguration: driveConfigMap[listing.drivetrain],
      ...(listing.vin ? { vehicleIdentificationNumber: listing.vin } : {}),
      ...(typeof listing.mileage === "number"
        ? {
            mileageFromOdometer: {
              "@type": "QuantitativeValue",
              value: listing.mileage,
              unitCode: "SMI",
            },
          }
        : {}),
      ...(hasValidOffer ? { offers: { "@id": offerId } } : {}),
    },
    ...(hasValidOffer
      ? [
          {
            "@type": "Offer",
            "@id": offerId,
            url: pageUrl,
            price: listing.priceUsd,
            priceCurrency: "USD",
            availability: availabilityMap[listing.status],
            itemCondition: conditionUrl,
            seller: {
              "@type":
                listing.seller.type === "Private Owner" ? "Person" : "Organization",
              name: listing.seller.name,
              ...(listing.seller.websiteUrl
                ? { url: listing.seller.websiteUrl }
                : {}),
            },
          } satisfies JsonLdNode,
        ]
      : []),
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
        {
          "@type": "ListItem",
          position: 2,
          name: "Vans For Sale",
          item: `${ORIGIN}/for-sale`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: listing.title,
          item: pageUrl,
        },
      ],
    },
  ];

  return nodes;
}

