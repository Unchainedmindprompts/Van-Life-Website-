import { ORIGIN } from "./business";
import { COMPARE_PROFILES } from "./compare-data";
import { getModelPage } from "./model-pages";
import { absoluteImageUrl } from "./schema";
import { formatVanName, vans, type VanModel, VEHICLE_TYPE_SHORT_LABELS } from "./vans";
import { getVerifiedTelemetry } from "./spec-telemetry";
import { getStreetPriceIntelligence } from "./street-pricing";

/** Cleared model-specific photography/graphics on disk for OpenGraph & Product JSON-LD image metadata. */
export const MODEL_CLEARED_PHOTOS: Record<
  string,
  { src: string; alt: string }
> = {
  aeonrv: {
    src: "/images/aeonrv-hero.jpg",
    alt: "Grey AEONrv Ford Transit AWD 1-Ton SRW all-electric R-15 composite crossover parked among mountain pine trees at sunset (Photo: AEONrv)",
  },
  "aeonrv-ext": {
    src: "/images/aeonrv-ext-hero.jpg",
    alt: "Tan AEONrv EXT Ford Transit AWD 1-Ton DRW extended 23 ft 6 in all-electric R-15 composite crossover parked in desert hills (Photo: AEONrv)",
  },
  "remote-vans-aegis": {
    src: "/images/remote-vans-aegis-hero.jpg",
    alt: "Gray Remote Vans Aegis Series Mercedes-Benz Sprinter 144 AWD camper van with front bumper, roof rack, side ladder, and all-terrain tires",
  },
  "remote-vans-friday": {
    src: "/images/remote-vans-lineup.png",
    alt: "Remote Vans 2026 Sprinter AWD lineup showing the Friday Series direct price and 16.8 kWh 51V battery",
  },
  "storyteller-overland-mode": {
    src: "/hero-storyteller-profile.jpg",
    alt: "Storyteller Overland MODE Mercedes-Benz Sprinter 2500 AWD camper van crossing a shallow forest creek",
  },
};

export function getModelOgImagePath(slug: string): string {
  return MODEL_CLEARED_PHOTOS[slug]?.src ?? `/api/og/model/${slug}`;
}

export function getModelSchemaImageUrl(slug: string): string {
  return absoluteImageUrl(getModelOgImagePath(slug));
}

/**
 * Concise buyer-query model label (e.g. "Thor Sequence", "Storyteller MODE",
 * "Grand Design Lineage VT") so SERP <title> tags fit inside ~56–66 chars
 * instead of truncating at 95–107 chars on mobile and desktop search.
 */
export function shortSerpModelName(van: VanModel): string {
  const shortMaker = van.maker
    .replace(/^Thor Motor Coach$/, "Thor")
    .replace(/^Storyteller Overland$/, "Storyteller")
    .replace(/^Entegra Coach$/, "Entegra")
    .replace(/^Supertramp Campers$/, "Supertramp")
    .replace(/^Grech RV$/, "Grech")
    .replace(/^Rugged Mountain RV$/, "Rugged Mountain");

  const shortModel = van.name
    .replace(/^Classic MODE OG$/, "MODE")
    .replace(/\s+Series$/, "")
    .replace(/^Lineage Series VT$/, "Lineage VT")
    .replace(/^Isata 5 28SS 4x4$/, "Isata 5 28SS")
    .replace(/^Denali 3S \/ 3SC$/, "Denali 3S")
    .replace(/^X12 \/ X14 & Composite X12C \/ X14C$/, "X12 / X14");

  return formatVanName(shortMaker, shortModel);
}

function formatCompactThousands(usd: number): string {
  return `$${Math.round(usd / 1000)}k`;
}

export interface ModelSeoMeta {
  title: string;
  webPageName: string;
  description: string;
}

const MODEL_SERP_OVERRIDES: Record<
  string,
  { coreTitle: string; description: string }
> = {
  "winnebago-arka-20z": {
    coreTitle: "2027 Winnebago ARKA 20Z: $331,863+ MSRP, Price & Specs",
    description:
      '2027 Winnebago ARKA 20Z price & specs: $331,863+ base MSRP (~$298k–$315k street; ~$320k–$345k Overland 41"), Ram 5500 4x4, 60 gal water & 8.4–16.8 kWh verdict.',
  },
  "storyteller-overland-mode": {
    coreTitle: "2026 Storyteller Overland MODE: $192,206 Price & Specs",
    description:
      "2026 Storyteller Overland MODE ($192,206 see-through price): Sprinter 144 AWD, 8.4 kWh M-Power lithium, 37 gal cabin water, payload & Revel vs MODE verdict.",
  },
  "storyteller-gxv-hilt": {
    coreTitle: "2026 Storyteller Overland GXV HILT: $505,222 4x4 Specs",
    description:
      "2026 Storyteller Overland GXV HILT ($505,222 see-through price): Ram 5500 4x4 Cummins, 120 gal water, 16.8 kWh M-Power lithium, carbon-kevlar cabin & specs.",
  },
};

/**
 * High-CTR ~58–68 char SERP <title> and ~140–162 char meta description leading with
 * buyer query name, verified priceRange, street-vs-MSRP band, water, and lithium kWh.
 */
export function buildModelSeoMeta(slug: string): ModelSeoMeta | null {
  const van = vans.find((v) => v.id === slug);
  const content = getModelPage(slug);
  if (!van || !content) return null;

  const telemetry = getVerifiedTelemetry(slug);
  const priceIntel = getStreetPriceIntelligence(slug);
  const displayName = formatVanName(van.maker, van.name);
  const serpName = shortSerpModelName(van);
  const year = content.ledger.modelYear;
  const driveUpper = van.drive.toUpperCase();
  const driveTag =
    driveUpper.includes("4WD") || driveUpper.includes("4X4")
      ? "4x4"
      : van.has4x4
        ? "AWD"
        : "";

  const override = MODEL_SERP_OVERRIDES[slug];

  const coreTitle =
    override?.coreTitle ??
    (van.orderStatus === "production-hiatus"
      ? `${year} ${serpName}: ${van.priceRange} Specs (Paused)`
      : driveTag
        ? `${year} ${serpName}: ${van.priceRange} ${driveTag} Specs`
        : `${year} ${serpName}: ${van.priceRange} Specs & Price`);

  const webPageName =
    van.orderStatus === "production-hiatus"
      ? `${year} ${displayName}: ${van.priceRange} Price (Orders Paused) & ${telemetry.freshShort} Water Specs`
      : `${year} ${displayName}: ${van.priceRange} Price, ${telemetry.freshShort} Water & ${telemetry.batteryShort} Specs`;

  let priceBasis = `${van.priceRange} MSRP`;
  if (van.orderStatus === "production-hiatus") {
    priceBasis = `${van.priceRange}, orders paused`;
  } else if (priceIntel?.architecture === "dealer-discounted-msrp") {
    priceBasis = `${van.priceRange} MSRP; ~${formatCompactThousands(priceIntel.estimatedStreetLowUsd)}–${formatCompactThousands(priceIntel.estimatedStreetHighUsd)} street`;
  } else if (priceIntel?.architecture === "factory-direct-net") {
    priceBasis = `${van.priceRange} direct`;
  }

  const description =
    override?.description ??
    `${year} ${serpName} (${priceBasis}): ${van.drive}, ${telemetry.freshShort} water, ${telemetry.batteryShort} power, ${van.bathroom.toLowerCase()} & real payload trade-offs.`;

  return {
    title: `${coreTitle} | Starry Van`,
    webPageName,
    description,
  };
}

/**
 * Generates a primary-source-verified 5-line specification receipt formatted
 * for pasting into Reddit, Sprinter-Source, TransitUSA, EKKO forums, or buyer notes.
 */
export function buildModelSpecReceipt(slug: string): string {
  const van = vans.find((v) => v.id === slug);
  const content = getModelPage(slug);
  const profile = COMPARE_PROFILES.find((p) => p.van.id === slug);
  if (!van || !content || !profile) return "";

  const telemetry = getVerifiedTelemetry(slug);
  const displayName = formatVanName(van.maker, van.name);
  const statusTag =
    van.orderStatus === "production-hiatus" ? " [ORDERS PAUSED]" : "";

  const line1 = `${content.ledger.modelYear} ${displayName} (${VEHICLE_TYPE_SHORT_LABELS[van.vehicleType]})${statusTag} — Verified Starting Price: ${van.priceRange}`;
  const line2 = `Chassis & Drive: ${profile.specs.chassis.text} · ${van.drive} · GVWR: ${profile.specs.gvwr.text}`;
  const line3 = `Water & Bath: ${telemetry.freshShort} fresh / ${profile.specs.grayWater.text} gray · ${van.bathroom} · Sleeps ${van.sleepsDisplay}`;
  const line4 = `Power & Clearance: ${telemetry.batteryShort} (${profile.specs.houseBattery.text}) · ${telemetry.garageShort}`;
  const line5 = `Verified spec ledger (${van.maker} primary source): ${ORIGIN}/models/${slug}`;

  return [line1, line2, line3, line4, line5].join("\n");
}

/**
 * Generates a 6-line head-to-head spec receipt for /compare/[matchup] dossiers.
 */
export function buildMatchupSpecReceipt(
  matchupSlug: string,
  leftId: string,
  rightId: string,
  deltaHeadline: string
): string {
  const leftVan = vans.find((v) => v.id === leftId);
  const rightVan = vans.find((v) => v.id === rightId);
  if (!leftVan || !rightVan) return "";

  const leftTel = getVerifiedTelemetry(leftId);
  const rightTel = getVerifiedTelemetry(rightId);
  const leftName = formatVanName(leftVan.maker, leftVan.name);
  const rightName = formatVanName(rightVan.maker, rightVan.name);

  return [
    `${leftName} vs. ${rightName} — Verified Spec Comparison`,
    `• Starting Price: ${leftName} (${leftVan.priceRange}) vs. ${rightName} (${rightVan.priceRange})`,
    `• Fresh Water & Bath: ${leftTel.freshShort} (${leftVan.bathroom}) vs. ${rightTel.freshShort} (${rightVan.bathroom})`,
    `• House Power & Drive: ${leftTel.batteryShort} (${leftVan.drive}) vs. ${rightTel.batteryShort} (${rightVan.drive})`,
    `• Key Spec Delta: ${deltaHeadline}`,
    `Verified comparison ledger: ${ORIGIN}/compare/${matchupSlug}`,
  ].join("\n");
}
