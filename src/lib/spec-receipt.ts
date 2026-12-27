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
  "entegra-accolade-xt-29t": {
    src: "/images/models/entegra-accolade-xt-29t.jpg",
    alt: "Entegra Coach Accolade XT 29T Ford F-550 4x4 Super C diesel motorhome in dark studio three-quarter view (Photo: Entegra Coach)",
  },
  "entegra-condor-23s": {
    src: "/images/models/entegra-condor-23s.jpg",
    alt: "Entegra Coach Condor 23S Mercedes-Benz Sprinter 3500 AWD diesel Class C motorhome in studio three-quarter view (Photo: Entegra Coach)",
  },
  "jayco-seneca-xt-29t": {
    src: "/images/models/jayco-seneca-xt-29t.png",
    alt: "Jayco Seneca XT 29T Ford F-550 4x4 Super C diesel motorhome exterior three-quarter view (Photo: Jayco)",
  },
  "remote-vans-aegis": {
    src: "/images/remote-vans-aegis-hero.jpg",
    alt: "Gray Remote Vans Aegis Series Mercedes-Benz Sprinter 144 AWD camper van with front bumper, roof rack, side ladder, and all-terrain tires (Photo: Remote Vans)",
  },
  "remote-vans-friday": {
    src: "/images/models/remote-vans-friday.jpg",
    alt: "Tan Remote Vans Friday Series Mercedes-Benz Sprinter 2500 144 AWD camper van with orange Friday graphics, 17-inch Codsworth wheels, and awning (Photo: Remote Vans)",
  },
  "remote-vans-oasis": {
    src: "/images/models/remote-vans-oasis.webp",
    alt: "Gray Remote Vans Oasis Series Mercedes-Benz Sprinter 2500 144 AWD camper van profile with blue Oasis graphics, side ladder, and rear spare tire carrier (Photo: Remote Vans)",
  },
  "remote-vans-t45": {
    src: "/images/models/remote-vans-t45.webp",
    alt: "Silver Remote Vans T-45 Series Mercedes-Benz Sprinter 2500 144 AWD camper van profile with teal T-45 graphics, side ladder, and all-terrain tires (Photo: Remote Vans)",
  },
  "rugged-mountain-denali-3s": {
    src: "/images/models/rugged-mountain-denali-3s.jpg",
    alt: "Rugged Mountain Denali 3S triple-slide four-season flatbed truck camper mounted on a red Class 5 Ram 5500 4x4 chassis (Photo: Rugged Mountain Custom RV)",
  },
  "rugged-mountain-x12-x14": {
    src: "/images/models/rugged-mountain-x12-x14.jpg",
    alt: "Rugged Mountain X14 zero-slide four-season flatbed truck camper mounted on an Elevation Off Grid Ford F-550 4x4 chassis in winter snow (Photo: Rugged Mountain Custom RV)",
  },
  "storyteller-gxv-hilt": {
    src: "/images/models/storyteller-gxv-hilt.jpg",
    alt: "Storyteller Overland GXV HILT Ram 5500 4x4 carbon-Kevlar expedition truck driving down an off-road desert trail (Photo: Storyteller Overland)",
  },
  "storyteller-overland-mode": {
    src: "/hero-storyteller-profile.jpg",
    alt: "Storyteller Overland MODE Mercedes-Benz Sprinter 2500 AWD camper van crossing a shallow forest creek (Photo: Storyteller Overland)",
  },
  "tiffin-open-trail-25ao": {
    src: "/images/models/tiffin-open-trail-25ao.webp",
    alt: "Tiffin Open Trail 25 AO Mercedes-Benz Sprinter 3500XD AWD compact Class C motorhome with front bumper and all-terrain tires (Photo: Tiffin Motorhomes)",
  },
  "winnebago-arka-20z": {
    src: "/images/models/winnebago-arka-20z.jpg",
    alt: "2027 Winnebago ARKA 20Z Ram 5500 4x4 torsion-free composite expedition motorhome with Buckstop super-single tires overlooking a red-rock canyon (Photo: Winnebago Industries)",
  },
  "winnebago-ekko-22a": {
    src: "/images/models/winnebago-ekko-22a.jpg",
    alt: "Winnebago EKKO 22A Ford Transit AWD dually composite crossover motorhome parked in Joshua Tree desert rocks (Photo: Winnebago Industries)",
  },
  "winnebago-ekko-23b": {
    src: "/images/models/winnebago-ekko-23b.jpg",
    alt: "Winnebago EKKO 23B Mercedes-Benz Sprinter 3500 AWD composite crossover motorhome parked at a canyon lake overlook (Photo: Winnebago Industries)",
  },
  "winnebago-revel": {
    src: "/images/models/winnebago-revel.jpg",
    alt: "Winnebago Revel Mercedes-Benz Sprinter 2500 144 AWD camper van driving on a backcountry dirt trail with roof light bar illuminated (Photo: Winnebago Industries)",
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

/**
 * High-CTR ~58–66 char SERP <title> and ~140–158 char meta description leading with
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

  const coreTitle =
    van.orderStatus === "production-hiatus"
      ? `${year} ${serpName}: ${van.priceRange} Specs (Paused)`
      : driveTag
        ? `${year} ${serpName}: ${van.priceRange} ${driveTag} Specs`
        : `${year} ${serpName}: ${van.priceRange} Specs & Price`;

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

  const description = `${year} ${serpName} (${priceBasis}): ${van.drive}, ${telemetry.freshShort} water, ${telemetry.batteryShort} power, ${van.bathroom.toLowerCase()} & real payload trade-offs.`;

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
