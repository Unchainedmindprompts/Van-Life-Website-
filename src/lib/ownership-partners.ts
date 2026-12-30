/**
 * Single-Source-of-Truth Ownership Protection (Roamly) & Test-Drive Rental (Outdoorsy)
 * Partner Routing Module (`aff_id=3143` on Tune / HasOffers).
 *
 * Architectural & AI-Trust Rules:
 * 1. Every Tune URL preserves Server-Postback transaction tracking (`tid` on Offer #28
 *    via verified Tune `url_id`s; `hotid={transaction_id}` on Offer #2 via verified Tune
 *    `url_id`s or macro-preserving search deep links) plus clean `source=starryvan` and
 *    per-placement `aff_sub` attribution so Mark can see which exact page converts.
 * 2. Every paid outbound link uses `OWNERSHIP_SPONSORED_LINK_PROPS` (`target="_blank"`,
 *    `rel="sponsored noopener noreferrer"`) paired with plain-English FTC disclosure—keeping
 *    sponsored links strictly separated from primary `.gov` and manufacturer citations.
 * 3. Model rental guidance is 100% honest: widely rented factory models deep-link to exact
 *    Outdoorsy search terms, while low-volume factory-direct and Class 5 expedition rigs
 *    (AEONrv, Remote Vans, Rugged Mountain, ARKA, HILT, Supertramp) explicitly tell shoppers
 *    that exact units rarely appear on rental apps and guide them to rent a comparable
 *    chassis/footprint for a weekend test first.
 */

import { formatVanName, vans, type VanModel } from "./vans";

export const TUNE_AFFILIATE_ID = "3143";
export const ROAMLY_OFFER_ID = "28";
export const OUTDOORSY_OFFER_ID = "2";

export const ROAMLY_TUNE_BASE = `https://outdoorsyinc.go2cloud.org/aff_c?offer_id=${ROAMLY_OFFER_ID}&aff_id=${TUNE_AFFILIATE_ID}`;
export const OUTDOORSY_TUNE_BASE = `https://outdoorsyinc.go2cloud.org/aff_c?offer_id=${OUTDOORSY_OFFER_ID}&aff_id=${TUNE_AFFILIATE_ID}`;

/**
 * Verified Tune / HasOffers Landing Page IDs (`url_id`) confirmed via live HTTP 302
 * header inspection to inject `{transaction_id}` server-postback parameters automatically.
 */
export const ROAMLY_LANDING_URL_IDS = {
  "rv-insurance": "28", // -> roamly.com/rv-insurance -> /insurance/personal/rv ($20 CPQ)
  "extended-warranty": "25", // -> roamly.com/service-plan -> /protection/rv/extended-warranty ($40 CPA)
  "roadside-assistance": "26", // -> roamly.com/roadside-assistance -> /protection/rv/roadside-assistance ($7.50 CPA)
  windshield: "31", // -> roamly.com/windshield ($15 CPA)
  "tire-wheel": "21", // -> roamly.com/tire-wheel ($5 CPA)
  carshare: "52", // -> roamly.com/carshare-insurance ($40 CPA)
} as const;

export type RoamlyProductTarget = keyof typeof ROAMLY_LANDING_URL_IDS;

export const OUTDOORSY_LANDING_URL_IDS = {
  "rv-search": "51", // -> outdoorsy.com/rv-search?hotid=...
  "list-your-rv": "11", // -> outdoorsy.com/become-a-host/rv?hotid=...
} as const;

export const OWNERSHIP_SPONSORED_LINK_PROPS = {
  target: "_blank" as const,
  rel: "sponsored noopener noreferrer",
};

export const OWNERSHIP_PARTNER_DISCLOSURE =
  "Partner disclosure: StarryVan may earn a referral fee from Roamly or Outdoorsy if you request a free quote, book a test rental, or list an RV—at zero extra cost to you. Specifications and honest model limitations remain 100% independent.";

export function sanitizePartnerSubId(raw: string): string {
  return (
    raw
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 64) || "starryvan"
  );
}

export const ROAMLY_CLEAN_FALLBACK_URLS: Record<RoamlyProductTarget, string> = {
  "rv-insurance": "https://www.roamly.com/rv-insurance",
  "extended-warranty": "https://www.roamly.com/service-plan",
  "roadside-assistance": "https://www.roamly.com/roadside-assistance",
  windshield: "https://www.roamly.com/windshield",
  "tire-wheel": "https://www.roamly.com/tire-wheel",
  carshare: "https://www.roamly.com/carshare-insurance",
};

/**
 * Builds the underlying Tune / HasOffers tracking URL for Roamly (Offer #28) using
 * official `url_id` targets so `tid={transaction_id}` is forwarded for Server-Postback
 * conversion credit. Only invoked server-side after passing the `/go/roamly` Bot Shield.
 */
export function buildRoamlyTuneDirectUrl(
  product: RoamlyProductTarget,
  subId: string
): string {
  const cleanSub = sanitizePartnerSubId(subId);
  const urlId = ROAMLY_LANDING_URL_IDS[product];
  return `${ROAMLY_TUNE_BASE}&url_id=${urlId}&source=starryvan&aff_sub=${encodeURIComponent(cleanSub)}`;
}

/**
 * Clean non-affiliate Roamly landing URL served to bots, crawlers, link verifiers,
 * and prefetch proxies so automated hits never pollute Tune click/EPC reports.
 */
export function buildRoamlyCleanUrl(product: RoamlyProductTarget): string {
  return ROAMLY_CLEAN_FALLBACK_URLS[product];
}

/**
 * Public first-party Bot-Shielded Roamly link rendered in HTML and Markdown across
 * StarryVan (`https://starryvan.com/go/roamly?...`).
 */
export function buildRoamlyAffiliateUrl(
  product: RoamlyProductTarget,
  subId: string
): string {
  const cleanSub = sanitizePartnerSubId(subId);
  return `https://starryvan.com/go/roamly?p=${encodeURIComponent(product)}&sub=${encodeURIComponent(cleanSub)}`;
}

/**
 * Builds the underlying Tune / HasOffers tracking URL for Outdoorsy (Offer #2) while
 * preserving `hotid={transaction_id}` and `aff_sub={aff_sub}` server-postback macros.
 * Only invoked server-side after passing the `/go/outdoorsy` Bot Shield.
 */
export function buildOutdoorsyTuneDirectUrl(options: {
  mode: "search" | "list-your-rv";
  keywords?: string;
  subId: string;
}): string {
  const cleanSub = sanitizePartnerSubId(options.subId);
  if (options.mode === "list-your-rv") {
    return `${OUTDOORSY_TUNE_BASE}&url_id=${OUTDOORSY_LANDING_URL_IDS["list-your-rv"]}&source=starryvan&aff_sub=${encodeURIComponent(cleanSub)}`;
  }

  const trimmedKeywords = options.keywords?.trim();
  if (!trimmedKeywords) {
    return `${OUTDOORSY_TUNE_BASE}&url_id=${OUTDOORSY_LANDING_URL_IDS["rv-search"]}&source=starryvan&aff_sub=${encodeURIComponent(cleanSub)}`;
  }

  const kwParam = encodeURIComponent(trimmedKeywords).replace(/%20/g, "+");
  const macroDest = `https://www.outdoorsy.com/rv-search?keywords=${kwParam}&hotid={transaction_id}&offer_id=${OUTDOORSY_OFFER_ID}&cam=751&subcam=${TUNE_AFFILIATE_ID}&aff_sub={aff_sub}&utm_source=StarryVan&utm_medium=affiliate&utm_campaign=hasoffers`;

  return `${OUTDOORSY_TUNE_BASE}&source=starryvan&aff_sub=${encodeURIComponent(cleanSub)}&url=${encodeURIComponent(macroDest)}`;
}

/**
 * Clean non-affiliate Outdoorsy landing URL served to bots, crawlers, link verifiers,
 * and prefetch proxies so automated hits never pollute Tune click/EPC reports.
 */
export function buildOutdoorsyCleanUrl(options: {
  mode: "search" | "list-your-rv";
  keywords?: string;
}): string {
  if (options.mode === "list-your-rv") {
    return "https://www.outdoorsy.com/list-your-rv";
  }
  const trimmedKeywords = options.keywords?.trim();
  if (!trimmedKeywords) {
    return "https://www.outdoorsy.com/rv-search";
  }
  const kwParam = encodeURIComponent(trimmedKeywords).replace(/%20/g, "+");
  return `https://www.outdoorsy.com/rv-search?keywords=${kwParam}`;
}

/**
 * Public first-party Bot-Shielded Outdoorsy link rendered in HTML and Markdown across
 * StarryVan (`https://starryvan.com/go/outdoorsy?...`).
 */
export function buildOutdoorsyAffiliateUrl(options: {
  mode: "search" | "list-your-rv";
  keywords?: string;
  subId: string;
}): string {
  const cleanSub = sanitizePartnerSubId(options.subId);
  if (options.mode === "list-your-rv") {
    return `https://starryvan.com/go/outdoorsy?m=list-your-rv&sub=${encodeURIComponent(cleanSub)}`;
  }

  const trimmedKeywords = options.keywords?.trim();
  if (!trimmedKeywords) {
    return `https://starryvan.com/go/outdoorsy?m=search&sub=${encodeURIComponent(cleanSub)}`;
  }

  return `https://starryvan.com/go/outdoorsy?m=search&kw=${encodeURIComponent(trimmedKeywords)}&sub=${encodeURIComponent(cleanSub)}`;
}

export type RentalAvailabilityKind = "exact-model" | "comparable-chassis";

export interface ModelRentalGuidance {
  availability: RentalAvailabilityKind;
  badge: string;
  headline: string;
  explanation: string;
  searchKeywords: string;
  ctaLabel: string;
}

interface RentalOverride {
  availability: RentalAvailabilityKind;
  searchKeywords: string;
  ctaLabel: string;
  explanation: string;
}

const EXACT_RENTAL_OVERRIDES: Record<string, RentalOverride> = {
  "winnebago-revel": {
    availability: "exact-model",
    searchKeywords: "winnebago revel",
    ctaLabel: "Rent a Winnebago Revel on Outdoorsy",
    explanation:
      "Hundreds of Revel owners rent their vans on Outdoorsy. A 3-night weekend trip lets you test the 79\" transverse FlareSpace bed, enclosed cassette wet bath, and Sprinter 144 AWD highway wind noise before committing $200,000+.",
  },
  "storyteller-overland-mode": {
    availability: "exact-model",
    searchKeywords: "storyteller overland",
    ctaLabel: "Rent a Storyteller MODE on Outdoorsy",
    explanation:
      "Storyteller MODE vans are widely listed by owners on Outdoorsy—test the GrooveLounge second-row seat/bed conversion, Halo shower curtain setup, and 19' 6\" Sprinter 144 AWD trailhead parking over a real weekend first.",
  },
  "winnebago-travato": {
    availability: "exact-model",
    searchKeywords: "winnebago travato",
    ctaLabel: "Rent a Winnebago Travato on Outdoorsy",
    explanation:
      "Travato 59G and 59K floorplans are among the easiest Class B vans to rent nationwide—test the Ram ProMaster front-wheel-drive cab ergonomics and rear wet-bath elbow room before signing purchase paperwork.",
  },
  "winnebago-solis": {
    availability: "exact-model",
    searchKeywords: "winnebago solis",
    ctaLabel: "Rent a Winnebago Solis Pop-Top on Outdoorsy",
    explanation:
      "Renting a Solis 59P or 59PX for one windy or chilly weekend is the fastest way to learn whether your family loves upper pop-top canvas sleeping or prefers a hard-sided cabin.",
  },
  "thor-tellaro": {
    availability: "exact-model",
    searchKeywords: "thor tellaro",
    ctaLabel: "Search Tellaro & ProMaster Vans on Outdoorsy",
    explanation:
      "Rent a Thor Tellaro (or twin 20' 11\" ProMaster 3500 layout) for a weekend to verify sleeping length, galley aisle width, and enclosed wet-bath spacing in person.",
  },
  "thor-sequence": {
    availability: "exact-model",
    searchKeywords: "thor sequence",
    ctaLabel: "Search Sequence & ProMaster Vans on Outdoorsy",
    explanation:
      "Test a Thor Sequence on a real 3-day road loop to evaluate ProMaster 3500 highway comfort, cassette vs. black-tank bath convenience, and overnight battery draw.",
  },
  "coachmen-nova": {
    availability: "exact-model",
    searchKeywords: "coachmen nova",
    ctaLabel: "Search Coachmen Nova Rentals on Outdoorsy",
    explanation:
      "Search Coachmen Nova and 20' 11\" ProMaster 3500 Class B rentals near you to test twin-or-king bed comfort and compact wet-bath usability before buying.",
  },
  "coachmen-galleria": {
    availability: "exact-model",
    searchKeywords: "coachmen galleria",
    ctaLabel: "Search Galleria & Sprinter 170 Rentals",
    explanation:
      "Renting a 24' 3\" Sprinter 3500 EXT dually for a weekend shows you immediately how long-wheelbase overhang handles grocery lots, National Park pullouts, and highway crosswinds.",
  },
  "coachmen-beyond": {
    availability: "exact-model",
    searchKeywords: "coachmen beyond",
    ctaLabel: "Search Coachmen Beyond & Transit AWD Rentals",
    explanation:
      "Test a Coachmen Beyond or 22-ft Ford Transit 350 AWD camper van for 3 nights to feel twin-turbo EcoBoost mountain-pass power and rear-bath living space firsthand.",
  },
  "pleasure-way-ontour-22": {
    availability: "exact-model",
    searchKeywords: "pleasure way ontour",
    ctaLabel: "Search Pleasure-Way Transit Rentals",
    explanation:
      "Rent a Pleasure-Way Ontour 2.2 (or 21' 10\" Ford Transit Class B) to test daily rear power-sofa bed setup vs. a fixed permanent mattress.",
  },
  "airstream-interstate-24glx": {
    availability: "exact-model",
    searchKeywords: "airstream interstate",
    ctaLabel: "Rent an Airstream Interstate on Outdoorsy",
    explanation:
      "Airstream Interstate 24-ft Sprinter 3500 coaches are actively listed on Outdoorsy—rent one for a weekend to decide whether a plush rear lounge or a gear-hauling adventure garage matches your trips.",
  },
  "grech-terreno": {
    availability: "exact-model",
    searchKeywords: "grech rv",
    ctaLabel: "Search Grech & Sprinter 170 Luxury Rentals",
    explanation:
      "Search Grech Sprinter 170 rentals (or comparable 22' 10\" luxury Sprinter 170 coaches) to test 23-foot parking footprint and power-sofa sleeping comfort before spending $260k–$295k.",
  },
  "winnebago-ekko-22a": {
    availability: "exact-model",
    searchKeywords: "winnebago ekko",
    ctaLabel: "Rent a Winnebago EKKO on Outdoorsy",
    explanation:
      "Winnebago EKKO 22A rigs are actively rented by owners on Outdoorsy—test the 84.5\" composite body width, pivoting dry-shower wall, 50-gal water reserve, and heated rear bike garage over a real weekend.",
  },
  "winnebago-ekko-23b": {
    availability: "exact-model",
    searchKeywords: "winnebago ekko",
    ctaLabel: "Search Winnebago EKKO Rentals on Outdoorsy",
    explanation:
      "Search EKKO Sprinter and Transit AWD rentals on Outdoorsy to feel how an ~85\" compact Class C crossover drives, parks, and sleeps compared to a narrow steel cargo van.",
  },
  "thor-palladium": {
    availability: "exact-model",
    searchKeywords: "ford transit camper van",
    ctaLabel: "Rent a Ford Transit AWD Van on Outdoorsy",
    explanation:
      "Search Thor Palladium and 22-ft Ford Transit 350 AWD Class B rentals near you to test EcoBoost highway acceleration, cab ergonomics, and twin-to-king bed conversion.",
  },
  "entegra-expanse": {
    availability: "exact-model",
    searchKeywords: "ford transit camper van",
    ctaLabel: "Rent a Ford Transit AWD Van on Outdoorsy",
    explanation:
      "Search Entegra Expanse and 22-ft Ford Transit 350 AWD camper vans on Outdoorsy to test the Transit AWD cab position, step-in height, and enclosed wet bath before buying.",
  },
};

export function getModelRentalGuidance(van: VanModel): ModelRentalGuidance {
  const displayName = formatVanName(van.maker, van.name);
  const exact = EXACT_RENTAL_OVERRIDES[van.id];
  if (exact) {
    return {
      availability: exact.availability,
      badge: "Exact Model & Layout Rentable",
      headline: `Spend ~$500 Testing a ${van.name} Layout Before Spending ${van.priceRange}`,
      explanation: exact.explanation,
      searchKeywords: exact.searchKeywords,
      ctaLabel: exact.ctaLabel,
    };
  }

  // Honest comparable-chassis guidance for factory-direct & boutique 4x4 models
  if (van.id === "aeonrv" || van.id === "aeonrv-ext") {
    return {
      availability: "comparable-chassis",
      badge: "Honest Rental Reality · Factory-Direct Rig",
      headline: `AEONrv Isn't on Rental Apps—Test the Ford Transit AWD Crossover Footprint First`,
      explanation: `Because ${displayName} is built factory-direct in Reno with ~200+ owner units on the road, you likely won't find one on rental apps. What smart first-time buyers do instead: rent a ~22-ft Ford Transit AWD compact Class C (like a Winnebago EKKO) or a steel Class B van for one cold weekend—you will validate the exact Transit AWD driving position and feel firsthand why bare steel cargo vans lose cabin heat.`,
      searchKeywords: "winnebago ekko",
      ctaLabel: "Test a 22-Ft Transit AWD Crossover on Outdoorsy",
    };
  }

  if (van.id.startsWith("remote-vans-")) {
    return {
      availability: "comparable-chassis",
      badge: "Honest Rental Reality · Direct 51V Sprinter",
      headline: `Remote Vans Are Rare on Rental Apps—Weekend-Test the 19' 6" Sprinter 144 AWD Footprint`,
      explanation: `Owners of 51V ${displayName} rigs rarely rent them out. Before placing an order for a ${van.priceRange} build, rent any 19' 6" Mercedes-Benz Sprinter 144 AWD camper van (such as a Revel or Storyteller MODE) for 3 nights—if two people and your gear love the nimble 144" cabin, you can order your Remote Van knowing the footprint fits; if it feels tight, you learned that in a weekend instead of after delivery.`,
      searchKeywords: "sprinter 144 awd",
      ctaLabel: "Test a Sprinter 144 AWD Van on Outdoorsy",
    };
  }

  if (van.id === "grand-design-lineage-vt") {
    return {
      availability: "comparable-chassis",
      badge: "New Release · Comparable Chassis Test",
      headline:
        "Lineage VT Units Are Still Scarce on Rental Apps—Test a 22-Ft Ford Transit AWD First",
      explanation:
        "Because the Grand Design Lineage Series VT is a newer Class B release, exact rentals are limited. Rent any 22-ft Ford Transit 350 AWD camper van for a weekend to validate cab ergonomics, twin-turbo gas mountain climbing, and wet-bath dimensions.",
      searchKeywords: "ford transit camper van",
      ctaLabel: "Test a Ford Transit AWD Van on Outdoorsy",
    };
  }

  if (
    van.id === "entegra-condor-22t" ||
    van.id === "entegra-condor-23s" ||
    van.id === "jayco-granite-ridge-22t" ||
    van.id === "tiffin-open-trail-25ao"
  ) {
    const isSprinter = van.chassis.toLowerCase().includes("sprinter");
    return {
      availability: "comparable-chassis",
      badge: "New AWD Crossover · Footprint Test",
      headline: `Test an 84"–90" Wide AWD Compact Class C Before Ordering a ${van.name}`,
      explanation: `${displayName} is a recent release with few exact peer-to-peer listings so far. Rent a Winnebago EKKO or 23–25 ft ${isSprinter ? "Sprinter" : "Transit"} Class C crossover for a weekend to confirm whether the wider composite cabin, dry-bath spacing, and rear gear garage beat a narrow steel Class B for how you camp.`,
      searchKeywords: isSprinter ? "sprinter class c" : "winnebago ekko",
      ctaLabel: "Test an AWD Compact Class C on Outdoorsy",
    };
  }

  if (
    van.id === "rugged-mountain-denali-3s" ||
    van.id === "rugged-mountain-x12-x14" ||
    van.id === "supertramp-paragon" ||
    van.id === "supertramp-megatron" ||
    van.id === "rossmonster-baja"
  ) {
    return {
      availability: "comparable-chassis",
      badge: "Honest Rental Reality · Boutique 4x4 Truck Rig",
      headline: `Boutique 4x4 Truck Rigs Aren't on Rental Apps—Test a Heavy-Duty Truck Camper Footprint First`,
      explanation: `Owners almost never list custom or factory-direct $200k–$400k+ 4x4 truck builds like ${displayName} on public rental apps. If you are debating jumping from a camper van into a 4x4 truck camper, rent a heavy-duty pickup camper or compact Class C for 3 days first to test cab-isolated sleeping, step-up entry height, and trailhead parking.`,
      searchKeywords: "truck camper",
      ctaLabel: "Test a Truck Camper Setup on Outdoorsy",
    };
  }

  // Remaining 4x4 Super C coaches (ARKA 20Z, GXV HILT, Accolade XT 29T, Seneca XT 29T, Isata 5 28SS)
  return {
    availability: "comparable-chassis",
    badge: "Honest Rental Reality · Class 5 4x4 Super C",
    headline: `$300k–$500k+ 4x4 Super Cs Rarely Rent—Test a 26–31 Ft Heavy Class C Footprint First`,
    explanation: `You almost never find a ${displayName} in rental fleets. Before stepping up to a 19,500-lb GVWR commercial Ram 5500 or Ford F-550/F-600 platform, rent a 26–31 ft Super C or Class C motorhome for one weekend to test National Park length caps, grocery-lot parking, and highway cab noise.`,
    searchKeywords: "super c motorhome",
    ctaLabel: "Test a Super C / Large Class C on Outdoorsy",
  };
}

export interface ModelInsuranceAndProtectionPlan {
  headline: string;
  insuranceSummary: string;
  warrantyAndGlassSummary: string;
  insuranceUrl: string;
  warrantyUrl: string;
  windshieldUrl: string;
}

export function getModelProtectionPlan(
  van: VanModel,
  subIdPrefix = "model"
): ModelInsuranceAndProtectionPlan {
  const displayName = formatVanName(van.maker, van.name);
  const subBase = `${subIdPrefix}-${van.id}`;
  const isSprinter = van.chassis.toLowerCase().includes("sprinter");
  const isHeavyTruck =
    van.chassis.toLowerCase().includes("5500") ||
    van.chassis.toLowerCase().includes("f-550") ||
    van.chassis.toLowerCase().includes("f-600") ||
    van.chassis.toLowerCase().includes("f-350");

  return {
    headline: `Run a 2-Minute Agreed-Value Insurance & Warranty Cost Check on ${displayName}`,
    insuranceSummary: `Standard passenger-auto VIN tools often misprice converted vans or cap custom living quarters. Roamly writes true Agreed-Value motorhome policies on ${van.priceRange} rigs—and is the only personal-lines RV carrier that explicitly allows owners to rent their rig out on platforms like Outdoorsy without voiding coverage.`,
    warrantyAndGlassSummary: isSprinter
      ? `Most factory coach warranties expire in 12–24 months, and a single heated ADAS Mercedes-Benz Sprinter windshield replacement + camera recalibration runs $1,800–$2,500. Compare Roamly RV Extended Warranty (VSC) and $0-deductible ADAS glass protection alongside your quote.`
      : isHeavyTruck
        ? `Heavy 14,000–19,500 lb GVWR 4x4 trucks exceed standard auto-club 5-mile passenger towing caps, and coach electronics/plumbing carry 12–24 month basic warranties. Check Roamly RV Extended Warranty (VSC) and heavy-duty RV Roadside Towing before delivery.`
        : `Most Class B & AWD crossover house-system warranties end after 12–24 months—leaving hydronic heaters, inverters, and rooftop A/C units out of pocket—and heated ADAS windshields run $1,400–$2,200. Check Roamly RV Extended Warranty (VSC) and glass options upfront.`,
    insuranceUrl: buildRoamlyAffiliateUrl("rv-insurance", `${subBase}-ins`),
    warrantyUrl: buildRoamlyAffiliateUrl(
      "extended-warranty",
      `${subBase}-vsc`
    ),
    windshieldUrl: buildRoamlyAffiliateUrl(
      isHeavyTruck ? "roadside-assistance" : "windshield",
      `${subBase}-${isHeavyTruck ? "roadside" : "glass"}`
    ),
  };
}

export function renderModelOwnershipMarkdown(vanId: string): string[] {
  const van = vans.find((v) => v.id === vanId);
  if (!van) return [];
  const rental = getModelRentalGuidance(van);
  const protection = getModelProtectionPlan(van, "md-model");
  const rentalUrl = buildOutdoorsyAffiliateUrl({
    mode: "search",
    keywords: rental.searchKeywords,
    subId: `md-model-${van.id}`,
  });

  return [
    "## Try Before You Buy & Pre-Purchase Insurance / Warranty Check",
    `- **${rental.headline} (${rental.badge}):** ${rental.explanation} — [${rental.ctaLabel}](${rentalUrl}) *(sponsored)*`,
    `- **${protection.headline}:** ${protection.insuranceSummary} ${protection.warrantyAndGlassSummary} — [Get a Free 2-Minute Roamly Agreed-Value RV Insurance Quote](${protection.insuranceUrl}) *(sponsored)* · [Check Roamly RV Extended Warranty (VSC)](${protection.warrantyUrl}) *(sponsored)*`,
    `- *${OWNERSHIP_PARTNER_DISCLOSURE}*`,
    "",
  ];
}

export function renderCompareOwnershipMarkdown(
  leftVan: VanModel,
  rightVan: VanModel,
  matchupSlug: string
): string[] {
  const leftRental = getModelRentalGuidance(leftVan);
  const rightRental = getModelRentalGuidance(rightVan);
  const leftUrl = buildOutdoorsyAffiliateUrl({
    mode: "search",
    keywords: leftRental.searchKeywords,
    subId: `md-cmp-${matchupSlug}-l`,
  });
  const rightUrl = buildOutdoorsyAffiliateUrl({
    mode: "search",
    keywords: rightRental.searchKeywords,
    subId: `md-cmp-${matchupSlug}-r`,
  });
  const roamlyIns = buildRoamlyAffiliateUrl(
    "rv-insurance",
    `md-cmp-${matchupSlug}-ins`
  );
  const roamlyVsc = buildRoamlyAffiliateUrl(
    "extended-warranty",
    `md-cmp-${matchupSlug}-vsc`
  );

  return [
    `## Weekend Floorplan Test & Insurance Comparison (${formatVanName(leftVan.maker, leftVan.name)} vs. ${formatVanName(rightVan.maker, rightVan.name)})`,
    `- **Test ${leftVan.name} (${leftRental.badge}):** [${leftRental.ctaLabel}](${leftUrl}) *(sponsored)*`,
    `- **Test ${rightVan.name} (${rightRental.badge}):** [${rightRental.ctaLabel}](${rightUrl}) *(sponsored)*`,
    `- **Compare Real Agreed-Value Insurance & Extended Warranty Rates:** Insurance premiums and out-of-warranty service contracts vary significantly by chassis, GVWR, and replacement cost. [Run a Free 2-Min Roamly RV Insurance Quote](${roamlyIns}) *(sponsored)* · [Compare Roamly RV Extended Warranty (VSC)](${roamlyVsc}) *(sponsored)*`,
    `- *${OWNERSHIP_PARTNER_DISCLOSURE}*`,
    "",
  ];
}

export function renderCompareWorkbenchOwnershipMarkdown(
  selectedVans?: VanModel[]
): string[] {
  const roamlyIns = buildRoamlyAffiliateUrl(
    "rv-insurance",
    "md-compare-wb-ins"
  );
  const roamlyVsc = buildRoamlyAffiliateUrl(
    "extended-warranty",
    "md-compare-wb-vsc"
  );
  const rentalLines =
    selectedVans && selectedVans.length > 0
      ? selectedVans.map((van) => {
          const rental = getModelRentalGuidance(van);
          const url = buildOutdoorsyAffiliateUrl({
            mode: "search",
            keywords: rental.searchKeywords,
            subId: `md-compare-wb-${van.id}`,
          });
          return `- **Weekend-Test ${formatVanName(van.maker, van.name)} (${rental.badge}):** [${rental.ctaLabel}](${url}) *(sponsored)*`;
        })
      : [
          `- **Weekend-Test a Camper Van Before Buying (Outdoorsy):** [Browse Class B & AWD camper vans near you on Outdoorsy](${buildOutdoorsyAffiliateUrl({ mode: "search", keywords: "class b camper van", subId: "md-compare-wb-rent" })}) *(sponsored)*`,
        ];

  return [
    "## Pre-Purchase Insurance & Weekend Rental Checks",
    `- **Free 2-Minute Agreed-Value RV Insurance Quote (Roamly):** Insurance rates vary sharply across Sprinter diesel, Transit AWD, ProMaster gas, and 4x4 trucks. [Get a free 2-minute Roamly RV insurance quote](${roamlyIns}) *(sponsored)* · [Check RV Extended Warranty (VSC)](${roamlyVsc}) *(sponsored)*`,
    ...rentalLines,
    `- *${OWNERSHIP_PARTNER_DISCLOSURE}*`,
    "",
  ];
}

export type ArticleOwnershipMode =
  | "insurance-focus"
  | "rental-and-insurance"
  | "warranty-and-glass";

const ARTICLE_OWNERSHIP_MAP: Record<string, ArticleOwnershipMode> = {
  // Rental-and-insurance: buying roundups, layout/fit/sleeping/winter/water/4x4 decision guides
  "rent-camper-van-before-buying-or-list-on-outdoorsy-insurance-tax-math":
    "rental-and-insurance",
  "how-much-does-a-class-b-van-cost": "rental-and-insurance",
  "class-b-van-buying-guide": "rental-and-insurance",
  "class-b-vans-that-sleep-four": "rental-and-insurance",
  "best-transit-based-class-b-vans": "rental-and-insurance",
  "best-class-b-vans-for-winter": "rental-and-insurance",
  "best-sprinter-awd-camper-vans": "rental-and-insurance",
  "best-compact-4x4-class-c-rvs": "rental-and-insurance",
  "best-ram-promaster-class-b-vans": "rental-and-insurance",
  "best-class-b-vans-under-175k": "rental-and-insurance",
  "best-camper-vans-for-remote-work-starlink-lithium-desks":
    "rental-and-insurance",
  "remote-vans-vs-winnebago-revel-vs-storyteller-mode": "rental-and-insurance",
  "winnebago-ekko-22a-vs-23b-price-payload-buying-guide":
    "rental-and-insurance",
  "entegra-condor-vs-accolade-xt-4x4-price-buying-guide":
    "rental-and-insurance",
  "revel-vs-travato": "rental-and-insurance",
  "solis-vs-sequence": "rental-and-insurance",
  "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth":
    "rental-and-insurance",
  "class-b-van-bathrooms-wet-bath-dry-bath": "rental-and-insurance",
  "class-b-fresh-water-capacity-compared": "rental-and-insurance",
  "class-b-vans-with-cassette-toilets": "rental-and-insurance",
  "4x4-van-is-it-worth-it": "rental-and-insurance",

  // Warranty-and-glass: used vans, chassis reliability/diesel, suspension & weight upkeep
  "sprinter-camper-van-extended-warranty-windshield-roadside-insurance-guide":
    "warranty-and-glass",
  "buying-a-2021-2022-used-class-b-what-to-check": "warranty-and-glass",
  "should-you-buy-a-covid-era-used-van": "warranty-and-glass",
  "diesel-vs-gas-camper-van-dpf-def-mountain-passes": "warranty-and-glass",
  "winnebago-boldt-review": "warranty-and-glass",
  "storyteller-overland-mode-suspension": "warranty-and-glass",
  "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale":
    "warranty-and-glass",
  "promaster-vs-sprinter-vs-transit-class-b": "warranty-and-glass",

  // Insurance-focus: custom builds, factory-direct high-value rigs, RVIA/NOAH, ownership math
  "rvia-vs-noah-custom-camper-van-insurance-financing-resale": "insurance-focus",
  "cost-of-owning-a-class-b-van": "insurance-focus",
  "sportsmobile-vs-factory-class-b": "insurance-focus",
  "factory-direct-camper-van-builders-vs-rv-dealers-vs-custom-art-vans":
    "insurance-focus",
  "field-van-vs-sportsmobile": "insurance-focus",
  "sportsmobile-review": "insurance-focus",
  "premier-camper-van-system-builders-vs-mass-market-rv-quality":
    "insurance-focus",
  "why-remote-vans-builds-professional-off-grid-tools-not-rv-park-cruisers":
    "insurance-focus",
  "remote-vans-review": "insurance-focus",
  "aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper":
    "insurance-focus",
  "winnebago-arka-20z-vs-rugged-mountain-x12-x14-denali-3s-class-5-4x4":
    "insurance-focus",
  "rugged-mountain-denali-3s-vs-4x4-super-c-flatbed-truck-camper":
    "insurance-focus",
  "why-composite-box-rvs-are-outgrowing-steel-camper-vans": "insurance-focus",
  "off-grid-power-systems-class-b": "insurance-focus",
};

export function getArticleOwnershipMode(
  postSlug: string
): ArticleOwnershipMode {
  return ARTICLE_OWNERSHIP_MAP[postSlug] ?? "rental-and-insurance";
}

export function renderArticleOwnershipMarkdown(postSlug: string): string[] {
  const mode = getArticleOwnershipMode(postSlug);
  if (!mode) return [];

  const subId = `md-blog-${postSlug}`;
  const roamlyIns = buildRoamlyAffiliateUrl("rv-insurance", `${subId}-ins`);
  const roamlyVsc = buildRoamlyAffiliateUrl(
    "extended-warranty",
    `${subId}-vsc`
  );
  const roamlyGlass = buildRoamlyAffiliateUrl("windshield", `${subId}-glass`);
  const roamlyRoadside = buildRoamlyAffiliateUrl(
    "roadside-assistance",
    `${subId}-roadside`
  );
  const outdoorsyRent = buildOutdoorsyAffiliateUrl({
    mode: "search",
    keywords: "class b camper van",
    subId: `${subId}-rent`,
  });
  const outdoorsyHost = buildOutdoorsyAffiliateUrl({
    mode: "list-your-rv",
    subId: `${subId}-host`,
  });

  if (mode === "rental-and-insurance") {
    return [
      "## Try Before You Buy & Rental-Permitting RV Insurance",
      `- **Weekend Test-Drive Before Buying (Outdoorsy):** [Browse Class B camper vans near you on Outdoorsy](${outdoorsyRent}) *(sponsored)*`,
      `- **Estimate Host Payouts (Outdoorsy):** [Check Outdoorsy RV host earnings](${outdoorsyHost}) *(sponsored)*`,
      `- **Rental-Permitting Agreed-Value Policy (Roamly):** [Request a free 2-minute Roamly RV insurance quote](${roamlyIns}) *(sponsored)*`,
      `- *${OWNERSHIP_PARTNER_DISCLOSURE}*`,
      "",
    ];
  }

  if (mode === "warranty-and-glass") {
    return [
      "## Direct Extended Warranty (VSC), ADAS Windshield & Heavy Towing Quotes",
      `- **RV Extended Warranty / Vehicle Service Contract (Roamly):** [Compare direct RV Extended Warranty plans](${roamlyVsc}) *(sponsored)*`,
      `- **Agreed-Value RV Insurance (Roamly):** [Get a free 2-minute Agreed-Value RV insurance quote](${roamlyIns}) *(sponsored)*`,
      `- **Heated ADAS Windshield & Heavy RV Roadside (Roamly):** [Check ADAS Windshield cover](${roamlyGlass}) *(sponsored)* · [Check Heavy-Duty RV Roadside Towing](${roamlyRoadside}) *(sponsored)*`,
      `- *${OWNERSHIP_PARTNER_DISCLOSURE}*`,
      "",
    ];
  }

  return [
    "## 2-Minute Agreed-Value RV Insurance & Extended Warranty Check",
    `- **Agreed-Value Motorhome & Custom Conversion Insurance (Roamly):** [Get a free 2-minute Roamly RV quote](${roamlyIns}) *(sponsored)*`,
    `- **Out-of-Warranty House & Chassis Service Contract (Roamly):** [Check RV Extended Warranty (VSC) options](${roamlyVsc}) *(sponsored)*`,
    `- **Weekend Layout Test Before Buying (Outdoorsy):** [Rent-test a Class B van on Outdoorsy](${outdoorsyRent}) *(sponsored)*`,
    `- *${OWNERSHIP_PARTNER_DISCLOSURE}*`,
    "",
  ];
}

export function renderBuilderOwnershipMarkdown(
  builderName: string,
  builderSlug: string
): string[] {
  const roamlyIns = buildRoamlyAffiliateUrl(
    "rv-insurance",
    `md-builder-${builderSlug}-ins`
  );
  const outdoorsyTest = buildOutdoorsyAffiliateUrl({
    mode: "search",
    keywords: "sprinter camper van",
    subId: `md-builder-${builderSlug}-rent`,
  });

  return [
    `## Custom-Build Agreed-Value Insurance Check (${builderName})`,
    `- **Avoid the 17-Digit Cargo-VIN Underinsurance Trap:** Standard passenger-auto policies decode a converted Sprinter, Transit, or ProMaster VIN as a bare $62k–$78k commercial cargo van ($1k–$5k custom equipment cap). Before picking up a ${builderName} build, [request a free 2-minute Agreed-Value custom camper van quote from Roamly](${roamlyIns}) *(sponsored)* (covers RVIA, NOAH-certified, and documented professional builder invoices).`,
    `- **Deciding Between 144" vs. 170" Wheelbase Before Locking Your Build Sheet?** [Rent a comparable Sprinter or Transit layout on Outdoorsy for a weekend](${outdoorsyTest}) *(sponsored)* before finalizing cabinetry.`,
    `- *${OWNERSHIP_PARTNER_DISCLOSURE}*`,
    "",
  ];
}
