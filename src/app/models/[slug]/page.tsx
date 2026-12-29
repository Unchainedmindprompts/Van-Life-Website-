import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  modelPages,
  getModelPage,
  type FactAttribute,
} from "@/lib/model-pages";
import {
  formatVanName,
  getVehicleWing,
  vans,
  VEHICLE_WING_LABELS,
} from "@/lib/vans";
import { posts } from "@/lib/posts";
import { getListingsForModel } from "@/lib/listings";
import { entityId, resolveEntity } from "@/lib/entities";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  founderRef,
  organizationRef,
  serializeJsonLd,
  toUtcIso8601,
  websiteRef,
} from "@/lib/schema";
import RichText from "@/components/RichText";
import { stripInlineMarkdown } from "@/lib/text-utils";
import VanVisualHeader, {
  resolveVanVisualSpec,
} from "@/components/VanVisualHeader";
import CrossoverTradeoffBanner from "@/components/CrossoverTradeoffBanner";
import {
  SpecMeterBar,
  SpecPillRow,
  getVerifiedTelemetry,
} from "@/components/SpecTelemetry";
import CopySpecReceiptButton from "@/components/CopySpecReceiptButton";
import {
  buildModelSeoMeta,
  buildModelSpecReceipt,
  getModelOgImagePath,
  getModelSchemaImageUrl,
  MODEL_CLEARED_PHOTOS,
} from "@/lib/spec-receipt";
import { getMatchupsForModel } from "@/lib/compare-matchups";
import { getPayloadProfile } from "@/lib/payload-calculator";
import ClippedScrollWindow from "@/components/kinetic/ClippedScrollWindow";
import SideGlideShowcase from "@/components/kinetic/SideGlideShowcase";
import PersonalFitReceiptCard from "@/components/garage/PersonalFitReceiptCard";
import SaveToGarageButton from "@/components/garage/SaveToGarageButton";
import FloorplanAndScaleStudio from "@/components/FloorplanAndScaleStudio";
import StreetPriceAndPdiCockpit from "@/components/StreetPriceAndPdiCockpit";
import FeelFeltFoundPivotCard from "@/components/FeelFeltFoundPivotCard";
import OwnershipProtectionCard from "@/components/OwnershipProtectionCard";
import { getFeelFeltFoundPivotForModel } from "@/lib/partner-recommendations";
import {
  getStreetPriceIntelligence,
  resolveModelFloorplanGeometry,
} from "@/lib/street-pricing";

export function generateStaticParams() {
  return modelPages.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const content = getModelPage(slug);
  const van = vans.find((v) => v.id === slug);
  if (!content || !van) return {};
  const clearedPhoto = MODEL_CLEARED_PHOTOS[slug];
  const displayName = formatVanName(van.maker, van.name);
  const seoMeta = buildModelSeoMeta(slug);

  return buildPageMetadata({
    title:
      seoMeta?.title ??
      `${displayName} (${content.ledger.modelYear}): Price, Specs & Trade-Offs | Starry Van`,
    description:
      seoMeta?.description ??
      `${displayName} model guide: verified starting price (${van.priceRange}), full manufacturer specification ledger, water and battery capacities, strengths, and honest trade-offs.`,
    path: `/models/${slug}`,
    image: getModelOgImagePath(slug),
    imageAlt:
      clearedPhoto?.alt ??
      `${displayName} verified specification card on Starry Van`,
  });
}

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function isManufacturerSource(sourceType: string): boolean {
  return sourceType.startsWith("manufacturer");
}

function formatValue(attr: FactAttribute): string {
  if (typeof attr.value === "number") {
    const n = attr.value.toLocaleString("en-US");
    return attr.unit ? `${n} ${attr.unit}` : n;
  }
  const str = String(attr.value).trim();
  if (
    attr.unit &&
    !str.toLowerCase().endsWith(attr.unit.toLowerCase()) &&
    attr.unit !== "USD"
  ) {
    return `${str} ${attr.unit}`;
  }
  return str;
}

const SPEC_ORDER: {
  key: string;
  aliases?: string[];
  label: string;
  tier: "core" | "extended";
}[] = [
  { key: "chassis", label: "Chassis", tier: "core" },
  { key: "drivetrain", label: "Drivetrain", tier: "core" },
  { key: "transferCase", label: "4WD / AWD transfer case", tier: "core" },
  { key: "gvwr", label: "GVWR", tier: "core" },
  { key: "towingCapacity", label: "Towing & hitch rating", tier: "core" },
  { key: "shellConstruction", label: "Body shell & cab-over construction", tier: "core" },
  { key: "slideOuts", label: "Slide-outs", tier: "core" },
  { key: "exteriorLength", label: "Exterior length", tier: "core" },
  { key: "exteriorWidth", label: "Exterior body width", tier: "core" },
  { key: "exteriorHeight", label: "Exterior height", tier: "core" },
  { key: "sleeps", label: "Sleeps", tier: "core" },
  { key: "bathroom", label: "Bathroom", tier: "core" },
  {
    key: "freshWaterGal",
    aliases: ["freshWaterCapacity"],
    label: "Fresh water",
    tier: "core",
  },
  {
    key: "grayWaterGal",
    aliases: ["grayWaterCapacity"],
    label: "Gray water",
    tier: "core",
  },
  {
    key: "battery",
    aliases: ["batteryCapacity"],
    label: "House battery",
    tier: "core",
  },
  { key: "winter", label: "Cold-weather equipment", tier: "core" },
  { key: "suspension", label: "Suspension hardware", tier: "extended" },
  { key: "tires", label: "Factory tires", tier: "extended" },
  { key: "groundClearance", label: "Ground clearance", tier: "extended" },
  { key: "interiorHeight", label: "Interior standing height", tier: "extended" },
  { key: "fuelGal", label: "Fuel capacity", tier: "extended" },
  { key: "showerNote", label: "Shower note", tier: "extended" },
  { key: "wetBath", label: "Wet bath size", tier: "extended" },
  { key: "blackWaterGal", label: "Black-water tank", tier: "extended" },
  { key: "cassetteToiletGal", label: "Cassette toilet", tier: "extended" },
  { key: "batteryWarranty", label: "Battery warranty", tier: "extended" },
  { key: "inverter", label: "Inverter", tier: "extended" },
  { key: "solar", label: "Solar", tier: "extended" },
  { key: "alternatorCharging", label: "Alternator charging", tier: "extended" },
  { key: "starlink", label: "Satellite connectivity", tier: "extended" },
  { key: "airConditioner", label: "Air conditioning", tier: "extended" },
  {
    key: "warranty",
    aliases: ["conversionWarranty"],
    label: "Conversion warranty",
    tier: "extended",
  },
];

export default async function ModelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = getModelPage(slug);
  const van = vans.find((v) => v.id === slug);
  if (!content || !van) notFound();

  const ledger = content.ledger;
  const telemetry = getVerifiedTelemetry(slug);
  const payload = getPayloadProfile(slug);
  const visualSpec = resolveVanVisualSpec(slug, van.chassis);
  const floorplanGeometry = resolveModelFloorplanGeometry(van);
  const priceIntel = getStreetPriceIntelligence(slug);
  const pivotPlan = getFeelFeltFoundPivotForModel(slug);
  const wingLabel = VEHICLE_WING_LABELS[getVehicleWing(van)];
  const pageUrl = `${ORIGIN}/models/${slug}`;
  const modelKey = `model:${slug}`;
  const orgKey = `org:${van.maker
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
  const isCrossoverTruck = van.vehicleType === "crossover-truck";
  const displayName = formatVanName(van.maker, van.name);
  const seoMeta = buildModelSeoMeta(slug);
  const specReceipt = buildModelSpecReceipt(slug);
  const modelMatchups = getMatchupsForModel(slug);
  const manufacturerUrl = van.sourceUrl;
  const ogImgUrl = getModelSchemaImageUrl(slug);

  const comparePartner =
    slug === "winnebago-revel" || slug === "remote-vans-t45"
      ? "storyteller-overland-mode"
      : "winnebago-revel";

  const priceConflict = ledger.conflicts.find(
    (c) => c.attribute === "startingPrice"
  );
  const priceAttr = ledger.attributes.find(
    (a) => a.attribute === "startingPrice"
  );
  const startingPrice =
    priceConflict?.chosen.value ??
    (typeof priceAttr?.value === "number" ? priceAttr.value : undefined);
  const priceSourceUrl =
    priceConflict?.values[0]?.sourceUrl ??
    priceAttr?.sourceUrl ??
    manufacturerUrl;
  const priceIsManufacturer = priceConflict
    ? true
    : priceAttr
      ? isManufacturerSource(priceAttr.sourceType)
      : true;

  const findLedgerAttr = (row: { key: string; aliases?: string[] }) => {
    const keys = [row.key, ...(row.aliases ?? [])];
    return ledger.attributes.find(
      (a) => keys.includes(a.attribute) && a.status !== "not-published"
    );
  };

  const specRows = SPEC_ORDER.map((row) => {
    const attr = findLedgerAttr(row);
    return attr ? { ...row, attr } : null;
  }).filter(Boolean) as {
    key: string;
    label: string;
    tier: "core" | "extended";
    attr: FactAttribute;
  }[];

  const coreSpecRows = specRows.filter((r) => r.tier === "core");
  const extendedSpecRows = specRows.filter((r) => r.tier === "extended");

  const ledgerNotes = ledger.attributes.filter((a) => a.note);
  const dealerSourced = specRows.filter(
    (r) => !isManufacturerSource(r.attr.sourceType)
  );

  const related = content.relatedSlugs
    .map((s) => posts.find((p) => p.slug === s))
    .filter(Boolean);
  const matchingListings = getListingsForModel(slug);

  const occcNumeral = payload?.publishedOcccLbs
    ? `${payload.publishedOcccLbs.toLocaleString("en-US")} LB`
    : payload
      ? `~${payload.defaultStickerOcccLbs.toLocaleString("en-US")} LB`
      : "VERIFY VIN";
  const occcCaption = payload?.publishedOcccLbs
    ? "Published Payload"
    : "Est. Sticker OCCC";

  const headlineProps = ["freshWaterGal", "sleeps", "exteriorLength", "gvwr"]
    .map((key) => {
      const rowDef = SPEC_ORDER.find((r) => r.key === key);
      const attr = rowDef ? findLedgerAttr(rowDef) : undefined;
      return attr && rowDef
        ? {
            "@type": "PropertyValue",
            name: rowDef.label,
            value: formatValue(attr),
          }
        : null;
    })
    .filter(Boolean);

  const offerId = `${pageUrl}#offer`;
  const reviewId = `${pageUrl}#editorial-review`;
  const numericStartingPrice =
    typeof startingPrice === "number"
      ? startingPrice
      : startingPrice !== undefined
        ? Number(startingPrice)
        : undefined;
  const resolvedHighPrice =
    numericStartingPrice !== undefined && Number.isFinite(numericStartingPrice)
      ? numericStartingPrice
      : undefined;

  const jsonLd = buildPageGraph([
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name:
        seoMeta?.webPageName ??
        `${displayName} (${ledger.modelYear}): Price, Specs & Trade-Offs`,
      description: stripInlineMarkdown(content.intro),
      isPartOf: websiteRef,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: ogImgUrl,
      },
      mainEntity: { "@id": entityId(modelKey) },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      ...(content.relatedSlugs.length > 0
        ? {
            significantLink: `${ORIGIN}/blog/${content.relatedSlugs[0]}`,
            relatedLink: content.relatedSlugs.map((s) => `${ORIGIN}/blog/${s}`),
          }
        : {}),
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".article-intro"],
      },
    },
    {
      ...resolveEntity(modelKey),
      description: stripInlineMarkdown(content.intro),
      image: ogImgUrl,
      brand: { "@id": entityId(orgKey) },
      sameAs: [manufacturerUrl],
      review: { "@id": reviewId },
      ...(resolvedHighPrice !== undefined ? { offers: { "@id": offerId } } : {}),
      ...(headlineProps.length > 0 ? { additionalProperty: headlineProps } : {}),
      ...(content.relatedSlugs.length > 0
        ? {
            subjectOf: content.relatedSlugs.map((s) => ({
              "@id": `${ORIGIN}/blog/${s}#article`,
            })),
          }
        : {}),
    },
    {
      "@type": "Review",
      "@id": reviewId,
      name: `${displayName} (${ledger.modelYear}) Independent Specification & Trade-Off Review`,
      author: founderRef,
      publisher: organizationRef,
      datePublished: toUtcIso8601(content.verifiedDate),
      reviewBody: stripInlineMarkdown(content.whoFor[0] ?? content.intro),
      itemReviewed: { "@id": entityId(modelKey) },
      ...(van.highlights.length > 0
        ? {
            positiveNotes: {
              "@type": "ItemList",
              itemListElement: van.highlights.map((note, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: stripInlineMarkdown(note),
              })),
            },
          }
        : {}),
      ...(van.considerations.length > 0
        ? {
            negativeNotes: {
              "@type": "ItemList",
              itemListElement: van.considerations.map((note, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: stripInlineMarkdown(note),
              })),
            },
          }
        : {}),
    },
    ...(resolvedHighPrice !== undefined
      ? [
          {
            "@type": "Offer",
            "@id": offerId,
            price: resolvedHighPrice,
            priceCurrency: "USD",
            availability:
              van.orderStatus === "production-hiatus"
                ? "https://schema.org/OutOfStock"
                : "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
            url: priceSourceUrl,
          },
        ]
      : []),
    resolveEntity(orgKey),
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
        {
          "@type": "ListItem",
          position: 2,
          name: "Market Index",
          item: `${ORIGIN}/market`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: displayName,
          item: pageUrl,
        },
      ],
    },
    ...(content.faqs.length > 0
      ? [
          {
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: content.faqs.map((f) => ({
              "@type": "Question",
              name: stripInlineMarkdown(f.question),
              acceptedAnswer: {
                "@type": "Answer",
                text: stripInlineMarkdown(f.answer),
              },
            })),
          },
        ]
      : []),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* ─── Band 1: Sculpted Basalt-Obsidian Showroom Crown + 4-Cell Monumental Cockpit Strip ─── */}
      <header className="relative z-10 bg-basalt-deep text-chalk border-b border-white/14 pt-28 pb-14 md:pt-34 md:pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-chalk/70 mb-6"
          >
            <Link href="/" className="hover:text-champagne transition-colors">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <Link
              href="/market"
              className="hover:text-champagne transition-colors"
            >
              Market Index
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-champagne font-semibold">{displayName}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Showroom Monument, Tagline, Answer-First Intro & Quick Actions */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="w-10 h-[3px] bg-signal shrink-0" aria-hidden="true" />
                <span
                  className={`font-mono text-[10px] font-semibold tracking-[0.2em] uppercase px-2.5 py-1 border ${
                    isCrossoverTruck
                      ? "bg-signal/15 border-signal text-champagne"
                      : "bg-basalt border-white/18 text-chalk/90"
                  }`}
                >
                  {wingLabel}
                </span>
                {van.orderStatus === "production-hiatus" && (
                  <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase px-2.5 py-1 border bg-amber-950/75 border-amber-500/80 text-amber-300">
                    Production Hiatus — Orders Paused
                  </span>
                )}
                <span className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne">
                  MY{ledger.modelYear} · {van.maker}
                </span>
              </div>

              {van.orderStatus === "production-hiatus" &&
                van.orderStatusNote && (
                  <div className="mb-5 rounded-sm border border-amber-500/70 bg-amber-950/35 px-4 py-3 text-sm text-amber-200 leading-relaxed">
                    <strong className="font-mono uppercase tracking-wider text-xs text-amber-300 block mb-1">
                      Production Hiatus — Orders Paused
                    </strong>
                    {van.orderStatusNote}
                  </div>
                )}

              <div className="flex flex-wrap items-end justify-between gap-4 mb-3">
                <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-chalk leading-[0.94] tracking-tight">
                  {displayName}
                </h1>
                <div className="bg-basalt border border-white/15 px-4 py-2 rounded-sm">
                  <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-chalk/60">
                    Verified Base MSRP
                  </span>
                  <span className="block font-mono font-bold text-lg sm:text-xl text-champagne">
                    {van.priceRange}
                  </span>
                </div>
              </div>

              <p className="font-mono text-xs sm:text-sm tracking-wide text-champagne/90 mb-5">
                {van.chassis} · {content.tagline}
              </p>

              <div className="mb-6">
                <SpecPillRow
                  surface="dark"
                  items={[
                    {
                      icon: "drive",
                      label: van.drive,
                      highlight: van.has4x4,
                    },
                    {
                      icon: "winter",
                      label: van.winterRating,
                      highlight: van.winterRating === "Four-season",
                    },
                    {
                      icon: "sleeps",
                      label: `Sleeps ${van.sleepsDisplay}`,
                    },
                    {
                      icon: "garage",
                      label: telemetry.garageShort,
                    },
                  ]}
                />
              </div>

              <p className="article-intro text-chalk/90 text-base md:text-lg leading-relaxed border-l-[3px] border-signal pl-5 mb-7">
                <RichText text={content.intro} />
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={
                    modelMatchups[0]
                      ? `/compare/${modelMatchups[0].slug}`
                      : `/compare?vans=${slug},${comparePartner}`
                  }
                  className="px-6 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-lg shadow-black/35"
                >
                  Compare Side-by-Side &rarr;
                </Link>
                <SaveToGarageButton
                  modelId={slug}
                  surface="dark"
                  showOpenLink
                />
                <CopySpecReceiptButton receiptText={specReceipt} />
                <Link
                  href={`/systems/payload-calculator?model=${slug}`}
                  className="px-4 py-3 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt hover:bg-basalt-mid border border-white/20 hover:border-champagne text-chalk rounded-sm transition-colors"
                >
                  Payload &amp; Water Math
                </Link>
                <Link
                  href={`/for-sale?model=${slug}#buyer-alert`}
                  className="px-4 py-3 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt hover:bg-basalt-mid border border-white/20 hover:border-champagne text-chalk rounded-sm transition-colors"
                >
                  Set Buyer Alert
                </Link>
              </div>
            </div>

            {/* Right Column: Sculpted Basalt Monolith Stage */}
            <div className="lg:col-span-5 bg-basalt border border-white/15 rounded-sm overflow-hidden shadow-2xl">
              <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
              <div className="p-4 sm:p-5">
                <VanVisualHeader
                  modelId={slug}
                  fallbackChassis={van.chassis}
                  aspect="16/10"
                  priority
                  showCaption
                  className="rounded-xs overflow-hidden border border-white/12"
                />

                <div className="mt-4 pt-4 border-t border-white/12 space-y-3">
                  <SpecMeterBar
                    label="Verified Base Price"
                    icon="price"
                    valueText={van.priceRange}
                    numericValue={telemetry.priceUsd}
                    maxValue={isCrossoverTruck ? 510000 : 315000}
                    tone="earth"
                    surface="dark"
                  />
                  <SpecMeterBar
                    label="House Power"
                    icon="power"
                    valueText={telemetry.batteryShort}
                    numericValue={telemetry.batteryKwh}
                    maxValue={17}
                    tone="forest"
                    surface="dark"
                  />
                  <SpecMeterBar
                    label="Fresh Water"
                    icon="water"
                    valueText={telemetry.freshShort}
                    numericValue={telemetry.freshGal}
                    maxValue={isCrossoverTruck ? 120 : 40}
                    tone="forest"
                    surface="dark"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ─── 4-Cell Monumental Cockpit Strip ─── */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-white/16 bg-basalt rounded-sm overflow-hidden">
            <div className="p-5 border-b lg:border-b-0 border-r border-white/14">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-chalk/60">
                  01 // {occcCaption}
                </span>
                <span className="font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 bg-alpine/30 text-alpine-bright">
                  OCCC
                </span>
              </div>
              <span className="block font-display font-extrabold text-3xl sm:text-4xl text-chalk leading-none tracking-tight">
                {occcNumeral}
              </span>
              <span className="block font-mono text-[11px] text-champagne/85 mt-1.5 truncate">
                GVWR: {payload?.gvwrDisplay ?? "See ledger"}
              </span>
            </div>

            <div className="p-5 border-b lg:border-b-0 lg:border-r border-white/14">
              <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-chalk/60 mb-1">
                02 // House Lithium / Bank
              </span>
              <span className="block font-display font-extrabold text-3xl sm:text-4xl text-chalk leading-none tracking-tight truncate">
                {telemetry.batteryShort}
              </span>
              <span className="block font-mono text-[11px] text-champagne/85 mt-1.5">
                {telemetry.batteryKwh && telemetry.batteryKwh >= 8
                  ? "Off-grid A/C capable"
                  : "Shore / generator A/C"}
              </span>
            </div>

            <div className="p-5 border-r border-white/14">
              <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-chalk/60 mb-1">
                03 // 4-Season Plumbing
              </span>
              <span
                className={`block font-display font-extrabold text-3xl sm:text-4xl leading-none tracking-tight uppercase ${
                  van.winterRating === "Four-season"
                    ? "text-alpine-bright"
                    : "text-chalk"
                }`}
              >
                {van.winterRating}
              </span>
              <span className="block font-mono text-[11px] text-champagne/85 mt-1.5 truncate">
                Fresh: {telemetry.freshShort} (
                {payload && payload.fullFreshWaterLbs > 0
                  ? `${payload.fullFreshWaterLbs} lbs full`
                  : "verified"}
                )
              </span>
            </div>

            <div className="p-5">
              <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-chalk/60 mb-1">
                04 // Exterior Length &amp; Bay
              </span>
              <span className="block font-display font-extrabold text-3xl sm:text-4xl text-chalk leading-none tracking-tight truncate">
                {visualSpec.lengthLabel}
              </span>
              <span className="block font-mono text-[11px] text-champagne/85 mt-1.5">
                {visualSpec.garageRefFeet}-Ft Garage / Shop Door Ref
              </span>
            </div>
          </div>
        </div>
      </header>

      {isCrossoverTruck && (
        <CrossoverTradeoffBanner
          context="model"
          modelName={displayName}
          requires14FtDoor={visualSpec.garageRefFeet === 14}
        />
      )}

      {/* ─── Band 2: Daylight Desert Chalk Editorial Review & Sculpted Basalt Monolith Callouts ─── */}
      <section className="relative z-10 bg-chalk text-ink border-b border-ink/14 py-16 md:py-22 px-6 overflow-x-clip">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <PersonalFitReceiptCard modelId={slug} />
          </div>

          <FloorplanAndScaleStudio
            modelName={displayName}
            sleepsDisplay={van.sleepsDisplay}
            geometry={floorplanGeometry}
          />

          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
              01 // Real-World Buyer Fit &amp; Pricing Reality
            </span>
          </div>

          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl md:text-5xl text-ink leading-[0.96] mb-5">
            Who is the {van.name} for?
          </h2>

          <div className="space-y-4 text-ink/90 text-base md:text-lg leading-relaxed max-w-4xl">
            {content.whoFor.map((para, i) => (
              <p key={i}>
                <RichText text={para} />
              </p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 my-7">
            {van.bestFor.map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 bg-stone-card border border-ink/16 rounded-sm px-3.5 py-2 text-ink text-sm font-medium shadow-2xs"
              >
                <span className="font-mono text-signal-ink font-bold">+</span>
                <span>{item}</span>
              </span>
            ))}
          </div>

          {/* Sculpted Basalt Monoliths: Strengths vs. Trade-Offs */}
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-ink mt-14 mb-6">
            Where does the {van.name} shine, and where does it compromise?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <SideGlideShowcase direction="left" distancePx={48}>
              <div className="bg-basalt text-chalk border border-white/14 rounded-sm overflow-hidden h-full shadow-xl">
                <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
                <div className="p-6 sm:p-7">
                  <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne mb-4">
                    Who It Fits // Verified Strengths
                  </p>
                  <ul className="space-y-3.5">
                    {van.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-chalk/90 text-sm sm:text-base leading-relaxed"
                      >
                        <span className="font-mono text-alpine-bright font-bold mt-0.5 shrink-0">
                          +
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SideGlideShowcase>

            <SideGlideShowcase direction="right" distancePx={48}>
              <div className="bg-basalt text-chalk border border-white/14 rounded-sm overflow-hidden h-full shadow-xl">
                <div className="h-[3px] w-full bg-champagne" aria-hidden="true" />
                <div className="p-6 sm:p-7">
                  <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-chalk/65 mb-4">
                    Who Should Pass // Honest Trade-Offs
                  </p>
                  <ul className="space-y-3.5">
                    {van.considerations.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-chalk/85 text-sm sm:text-base leading-relaxed"
                      >
                        <span className="font-mono text-signal font-bold mt-0.5 shrink-0">
                          &ndash;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SideGlideShowcase>
          </div>

          {/* Pricing Story on Alpine Stone */}
          <div className="bg-stone-card border border-ink/14 rounded-sm overflow-hidden shadow-xs mb-14">
            <div className="h-[3px] w-16 bg-signal" aria-hidden="true" />
            <div className="p-6 sm:p-8">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-signal-ink mb-2">
                MSRP vs. Real Out-the-Door Sticker
              </p>
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-ink mb-4">
                What does the {van.name} actually cost?
              </h2>
              <div className="space-y-4 text-ink/90 text-base leading-relaxed">
                <p>
                  <RichText text={content.priceStory} />
                </p>
                <p>
                  <RichText text={van.priceNote} /> See how it compares line by
                  line in our{" "}
                  <Link
                    href={`/compare?vans=${slug},${comparePartner}`}
                    className="text-signal-ink font-semibold underline hover:text-ink"
                  >
                    interactive side-by-side comparison
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          {priceIntel && <StreetPriceAndPdiCockpit intel={priceIntel} />}

          {pivotPlan && (
            <FeelFeltFoundPivotCard
              plan={pivotPlan}
              campaign={`model-${slug}`}
            />
          )}

          <OwnershipProtectionCard variant="model" van={van} />

          {/* Primary-Source Specification Ledger + Progressive <details> Cockpit Drawer */}
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                02 // Primary-Source Fact Ledger
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-ink mb-3">
              What are the {van.name}&apos;s verified specifications?
            </h2>
            <p className="text-ink-muted leading-relaxed mb-6 text-sm md:text-base max-w-3xl">
              Every figure below is the manufacturer&apos;s published number,
              recorded in our fact ledger with its primary source. Where a
              figure comes from a dealer sticker because the manufacturer omits
              it, the source column states that openly.
            </p>

            {/* Core Decision Specs Table */}
            <div className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-xs">
              <div className="bg-basalt text-chalk px-5 py-3 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-champagne">
                  Core Platform &amp; Off-Grid Specs
                </span>
                <span className="font-mono text-[11px] text-chalk/70">
                  Verified {formatDate(content.verifiedDate)}
                </span>
              </div>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-ink/10">
                  {startingPrice && (
                    <tr className="bg-sand-warm/55">
                      <td className="py-3.5 px-5 text-ink font-semibold w-2/5 align-top">
                        Starting price
                      </td>
                      <td className="py-3.5 px-5 font-mono font-bold text-ink align-top">
                        ${startingPrice.toLocaleString("en-US")}
                        <span className="block font-sans text-xs font-normal text-ink-muted mt-0.5">
                          Base MSRP, before options
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right align-top">
                        <a
                          href={priceSourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs font-semibold text-signal-ink hover:text-ink underline whitespace-nowrap"
                        >
                          {priceIsManufacturer
                            ? `${van.maker} ↗`
                            : "Dealer listing ↗"}
                        </a>
                      </td>
                    </tr>
                  )}
                  {coreSpecRows.map(({ key, label, attr }, idx) => (
                    <tr
                      key={key}
                      className={
                        idx % 2 === 0 ? "bg-stone-card" : "bg-chalk/65"
                      }
                    >
                      <td className="py-3 px-5 text-ink-muted font-medium align-top">
                        {label}
                      </td>
                      <td className="py-3 px-5 text-ink font-semibold align-top">
                        {formatValue(attr)}
                      </td>
                      <td className="py-3 px-5 text-right align-top">
                        <a
                          href={attr.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs font-semibold text-signal-ink hover:text-ink underline whitespace-nowrap"
                        >
                          {isManufacturerSource(attr.sourceType)
                            ? `${van.maker} ↗`
                            : "Dealer listing ↗"}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Extended Hardware & Audit Notes inside Server-Rendered <details> Cockpit Drawer */}
            {(extendedSpecRows.length > 0 ||
              dealerSourced.length > 0 ||
              ledgerNotes.length > 0 ||
              ledger.conflicts.length > 0) && (
              <details className="cockpit-drawer mt-4 bg-stone-card border border-ink/18 rounded-sm overflow-hidden shadow-2xs">
                <summary className="cursor-pointer select-none px-5 py-4 bg-basalt text-chalk flex items-center justify-between gap-3">
                  <div>
                    <span className="block font-mono text-xs font-semibold tracking-[0.18em] uppercase text-champagne">
                      Open Extended Engineering &amp; Electrical Hardware Ledger (
                      {extendedSpecRows.length} Additional Specs)
                    </span>
                    <span className="block text-xs text-chalk/70 mt-0.5">
                      Inverter, solar, alternator charging, tires, ground
                      clearance, warranties &amp; primary-source conflict logs
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="cockpit-plus inline-block font-mono text-xl leading-none text-signal transition-transform duration-200 shrink-0"
                  >
                    +
                  </span>
                </summary>

                <div>
                  {extendedSpecRows.length > 0 && (
                    <table className="w-full text-sm border-b border-ink/12">
                      <tbody className="divide-y divide-ink/10">
                        {extendedSpecRows.map(({ key, label, attr }, idx) => (
                          <tr
                            key={key}
                            className={
                              idx % 2 === 0 ? "bg-stone-card" : "bg-chalk/65"
                            }
                          >
                            <td className="py-3 px-5 text-ink-muted font-medium w-2/5 align-top">
                              {label}
                            </td>
                            <td className="py-3 px-5 text-ink font-semibold align-top">
                              {formatValue(attr)}
                            </td>
                            <td className="py-3 px-5 text-right align-top">
                              <a
                                href={attr.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-xs font-semibold text-signal-ink hover:text-ink underline whitespace-nowrap"
                              >
                                {isManufacturerSource(attr.sourceType)
                                  ? `${van.maker} ↗`
                                  : "Dealer listing ↗"}
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  <div className="p-5 space-y-2 text-xs text-ink-muted bg-chalk/60">
                    <p className="font-mono font-semibold text-ink">
                      Specs verified {formatDate(content.verifiedDate)} against{" "}
                      {van.maker}&apos;s published data.
                    </p>
                    {dealerSourced.length > 0 && (
                      <p className="leading-relaxed">
                        Honesty note: {van.maker} does not publish a figure for{" "}
                        {dealerSourced
                          .map((r) => r.label.toLowerCase())
                          .join(", ")}
                        . The value shown comes from dealer spec sheets and is
                        labeled as such, never presented as a manufacturer
                        figure.
                      </p>
                    )}
                    {ledgerNotes.map((a) => (
                      <p key={a.attribute} className="leading-relaxed">
                        {a.note}
                      </p>
                    ))}
                    {ledger.conflicts
                      .filter((c) => Boolean(c.note))
                      .map((c) => (
                        <p
                          key={`conflict-${c.attribute}`}
                          className="leading-relaxed"
                        >
                          Source conflict log ({c.attribute}): {c.note}
                        </p>
                      ))}
                  </div>
                </div>
              </details>
            )}
          </div>
        </div>
      </section>

      {/* ─── Band 3: Mid-Page Clipped Panoramic Scroll Window ─── */}
      <ClippedScrollWindow
        imageSrc={
          isCrossoverTruck
            ? "/images/heroes/sportsmobile-canyon-hero-4k.webp"
            : "/images/heroes/sprinter-open-doors-meadow-hero.webp"
        }
        imageAlt={
          isCrossoverTruck
            ? "Off-grid 4x4 expedition rig camped below desert canyon cliffs"
            : "High-roof camper van overlooking a sunlit mountain meadow"
        }
        objectPosition="center 52%"
        minHeightClassName="min-h-[420px] md:min-h-[500px]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
                03 // Test Real Passenger &amp; Water Physics
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-chalk leading-[0.95] mb-4 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">
              Put The {van.name} On Our{" "}
              <span className="text-champagne">Payload &amp; Rivalry Bench.</span>
            </h2>
            <p className="text-chalk/90 text-base sm:text-lg leading-relaxed max-w-2xl mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              Check how two to four passengers, full fresh water at 8.34
              lbs/gallon, and rear hitch bikes fit inside {displayName}&apos;s{" "}
              {payload?.gvwrDisplay ?? "GVWR"} ceiling—or stack it head-to-head
              against its closest rivals.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/systems/payload-calculator?model=${slug}`}
                className="px-6 py-3.5 font-display font-bold text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-xl shadow-black/40"
              >
                Run {van.name} Payload Math &rarr;
              </Link>
              <Link
                href={`/compare?vans=${slug},${comparePartner}`}
                className="px-6 py-3.5 font-display font-bold text-sm tracking-[0.16em] uppercase bg-basalt-deep/85 hover:bg-basalt border border-chalk/35 hover:border-champagne text-chalk hover:text-champagne rounded-sm backdrop-blur-xs transition-colors"
              >
                Open 3-Rig Spec Matrix
              </Link>
            </div>
          </div>

          {modelMatchups.length > 0 && (
            <div className="lg:col-span-5 bg-basalt/92 backdrop-blur-md border border-white/18 rounded-sm overflow-hidden shadow-2xl">
              <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
              <div className="p-6">
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne mb-4">
                  Direct Head-to-Head Comparisons
                </p>
                <div className="space-y-2.5">
                  {modelMatchups.map((m) => (
                    <Link
                      key={m.slug}
                      href={`/compare/${m.slug}`}
                      className="flex items-center justify-between gap-2 bg-basalt-deep/85 border border-white/14 hover:border-signal px-4 py-3 font-display font-bold text-base uppercase tracking-wide text-chalk hover:text-champagne transition-colors"
                    >
                      <span>{m.shortLabel}</span>
                      <span className="font-mono text-signal shrink-0">
                        &rarr;
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </ClippedScrollWindow>

      {/* ─── Band 4: Daylight Chalk FAQs, Buyer Alert Monolith & Related Field Guides ─── */}
      <section className="relative z-10 bg-chalk text-ink py-16 md:py-22 px-6">
        <div className="max-w-5xl mx-auto space-y-14">
          {content.faqs.length > 0 && (
            <div>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                  04 // Verified Buyer Q&amp;A
                </span>
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-ink mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {content.faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="bg-stone-card border border-ink/14 rounded-sm p-6 shadow-2xs"
                  >
                    <h3 className="font-display font-bold text-xl text-ink mb-2">
                      <RichText text={faq.question} />
                    </h3>
                    <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                      <RichText text={faq.answer} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sculpted Basalt Monolith: In-Stock Units & Priority Buyer Alerts */}
          <div className="bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-xl">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne mb-2">
                In-Stock Units &amp; Priority Buyer Alerts
              </p>
              <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk mb-3">
                Shopping for a new, demo, or pre-owned {displayName}?
              </h3>

              {matchingListings.length > 0 ? (
                <div className="space-y-3 my-5">
                  {matchingListings.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/for-sale/${item.slug}`}
                      className="block bg-basalt-deep border border-white/15 hover:border-signal rounded-sm p-4 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display font-bold text-lg text-chalk">
                          {item.title} ({item.location.city},{" "}
                          {item.location.state})
                        </span>
                        <span className="font-mono font-bold text-sm text-champagne">
                          {item.priceLabel} &rarr;
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-chalk/80 text-sm sm:text-base leading-relaxed mb-6 max-w-3xl">
                  No verified {displayName} units are currently active on
                  StarryVan—we never pad model pages with fake inventory.
                  Register a free Priority Buyer Alert to get notified when a
                  verified new, dealer demo, or pre-owned {van.name} is listed,
                  or audit any Facebook Marketplace unit against our factory
                  ledger.
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/for-sale?model=${slug}#buyer-alert`}
                  className="inline-block px-6 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                >
                  Set {van.name} Buyer Alert &rarr;
                </Link>
                <Link
                  href="/for-sale#spec-checker"
                  className="inline-block px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase border border-white/25 hover:border-champagne text-chalk hover:text-champagne rounded-sm transition-colors"
                >
                  FB Marketplace Spec Checker
                </Link>
                <Link
                  href="/find-my-van"
                  className="inline-block px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase border border-white/25 hover:border-champagne text-chalk hover:text-champagne rounded-sm transition-colors"
                >
                  Take 11-Question Match Quiz
                </Link>
                <Link
                  href="/sell"
                  className="inline-flex items-center px-3 py-3 font-mono text-xs tracking-wider uppercase text-champagne hover:text-chalk underline"
                >
                  Have One to Sell? List Free
                </Link>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink mb-4">
                05 // Related Field Guides
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {related.map((rel) =>
                  rel ? (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="group bg-stone-card border border-ink/14 hover:border-signal rounded-sm overflow-hidden flex flex-col transition-all shadow-2xs"
                    >
                      <div
                        aria-hidden="true"
                        className="h-[3px] w-12 group-hover:w-full bg-signal transition-all duration-500"
                      />
                      <div className="p-5">
                        <span className="inline-block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase px-2.5 py-0.5 mb-3 text-champagne bg-basalt">
                          {rel.category}
                        </span>
                        <span className="block font-display font-extrabold uppercase text-xl text-ink group-hover:text-signal-ink transition-colors leading-snug">
                          {rel.title} &rarr;
                        </span>
                      </div>
                    </Link>
                  ) : null
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
