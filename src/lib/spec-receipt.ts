import { ORIGIN } from "./business";
import { COMPARE_PROFILES } from "./compare-data";
import { getModelPage } from "./model-pages";
import { absoluteImageUrl } from "./schema";
import { formatVanName, vans, VEHICLE_TYPE_SHORT_LABELS } from "./vans";
import { getVerifiedTelemetry } from "./spec-telemetry";

/** Cleared model-specific photography/graphics on disk for OpenGraph & Product JSON-LD image metadata. */
export const MODEL_CLEARED_PHOTOS: Record<
  string,
  { src: string; alt: string }
> = {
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

export function getModelSchemaImageUrl(slug: string): string {
  return absoluteImageUrl(
    MODEL_CLEARED_PHOTOS[slug]?.src ?? "/images/chassis-comparison.png"
  );
}

export interface ModelSeoMeta {
  title: string;
  webPageName: string;
  description: string;
}

/**
 * Data-rich SERP <title> and meta description leading with verified dollar price,
 * fresh-water capacity, and house battery spec to maximize Google organic CTR.
 */
export function buildModelSeoMeta(slug: string): ModelSeoMeta | null {
  const van = vans.find((v) => v.id === slug);
  const content = getModelPage(slug);
  if (!van || !content) return null;

  const telemetry = getVerifiedTelemetry(slug);
  const displayName = formatVanName(van.maker, van.name);
  const year = content.ledger.modelYear;

  const coreTitle =
    van.orderStatus === "production-hiatus"
      ? `${year} ${displayName}: ${van.priceRange} Price (Orders Paused) & ${telemetry.freshShort} Water Specs`
      : `${year} ${displayName}: ${van.priceRange} Price, ${telemetry.freshShort} Water & ${telemetry.batteryShort} Specs`;

  const statusClause =
    van.orderStatus === "production-hiatus"
      ? " (currently on production hiatus with orders paused)"
      : "";

  const description = `Verified ${year} ${displayName} spec ledger${statusClause}: ${van.priceRange} base MSRP, ${van.drive} (${van.chassis}), ${telemetry.freshShort} fresh water, ${telemetry.batteryShort} house battery, ${van.bathroom.toLowerCase()}, ${telemetry.garageShort}, and honest trade-offs.`;

  return {
    title: `${coreTitle} | Starry Van`,
    webPageName: coreTitle,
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
