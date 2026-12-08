import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  modelPages,
  getModelPage,
  type FactAttribute,
} from "@/lib/model-pages";
import { formatVanName, vans, VEHICLE_TYPE_LABELS } from "@/lib/vans";
import { posts } from "@/lib/posts";
import { getListingsForModel } from "@/lib/listings";
import { entityId, resolveEntity } from "@/lib/entities";
import { ORIGIN } from "@/lib/business";
import {
  absoluteImageUrl,
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import RichText from "@/components/RichText";
import { stripInlineMarkdown } from "@/lib/text-utils";
import VanVisualHeader from "@/components/VanVisualHeader";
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
} from "@/lib/spec-receipt";
import { getMatchupsForModel } from "@/lib/compare-matchups";

/** Cleared model-specific photography/graphics on disk for OpenGraph & JSON-LD image metadata. */
const MODEL_CLEARED_PHOTOS: Record<string, { src: string; alt: string }> = {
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
    image: clearedPhoto?.src ?? "/images/chassis-comparison.png",
    imageAlt:
      clearedPhoto?.alt ??
      `${displayName} specification guide on Starry Van`,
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

const SPEC_ORDER: { key: string; aliases?: string[]; label: string }[] = [
  { key: "chassis", label: "Chassis" },
  { key: "drivetrain", label: "Drivetrain" },
  { key: "suspension", label: "Suspension hardware" },
  { key: "tires", label: "Factory tires" },
  { key: "groundClearance", label: "Ground clearance" },
  { key: "exteriorLength", label: "Exterior length" },
  { key: "exteriorWidth", label: "Exterior body width" },
  { key: "exteriorHeight", label: "Exterior height" },
  { key: "interiorHeight", label: "Interior standing height" },
  { key: "gvwr", label: "GVWR" },
  { key: "fuelGal", label: "Fuel capacity" },
  { key: "sleeps", label: "Sleeps" },
  { key: "bathroom", label: "Bathroom" },
  { key: "showerNote", label: "Shower note" },
  { key: "wetBath", label: "Wet bath size" },
  { key: "freshWaterGal", aliases: ["freshWaterCapacity"], label: "Fresh water" },
  { key: "grayWaterGal", aliases: ["grayWaterCapacity"], label: "Gray water" },
  { key: "blackWaterGal", label: "Black-water tank" },
  { key: "cassetteToiletGal", label: "Cassette toilet" },
  { key: "battery", aliases: ["batteryCapacity"], label: "House battery" },
  { key: "batteryWarranty", label: "Battery warranty" },
  { key: "inverter", label: "Inverter" },
  { key: "solar", label: "Solar" },
  { key: "alternatorCharging", label: "Alternator charging" },
  { key: "starlink", label: "Satellite connectivity" },
  { key: "airConditioner", label: "Air conditioning" },
  { key: "winter", label: "Cold-weather equipment" },
  { key: "warranty", aliases: ["conversionWarranty"], label: "Conversion warranty" },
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
  const clearedPhoto = MODEL_CLEARED_PHOTOS[slug];
  const ogImgUrl = absoluteImageUrl(
    clearedPhoto?.src ?? "/images/chassis-comparison.png"
  );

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
  }).filter(Boolean) as { key: string; label: string; attr: FactAttribute }[];

  const ledgerNotes = ledger.attributes.filter((a) => a.note);
  const dealerSourced = specRows.filter(
    (r) => !isManufacturerSource(r.attr.sourceType)
  );

  const related = content.relatedSlugs
    .map((s) => posts.find((p) => p.slug === s))
    .filter(Boolean);
  const matchingListings = getListingsForModel(slug);

  const headlineProps = ["freshWaterGal", "sleeps", "exteriorLength", "gvwr"]
    .map((key) => {
      const rowDef = SPEC_ORDER.find((r) => r.key === key);
      const attr = rowDef ? findLedgerAttr(rowDef) : undefined;
      return attr && rowDef
        ? { "@type": "PropertyValue", name: rowDef.label, value: formatValue(attr) }
        : null;
    })
    .filter(Boolean);

  const offerId = `${pageUrl}#offer`;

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
      ...(startingPrice ? { offers: { "@id": offerId } } : {}),
      ...(headlineProps.length > 0 ? { additionalProperty: headlineProps } : {}),
    },
    ...(startingPrice
      ? [
          {
            "@type": "Offer",
            "@id": offerId,
            price: startingPrice,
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
      <div className="pt-20 bg-charcoal-900 min-h-screen">
        {/* ─── Band 1: 2-Column Visual Showcase Hero + Telemetry Gauges ─── */}
        <header className="border-b border-charcoal-700 py-12 md:py-16 px-6 bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-earth-900/20">
          <div className="max-w-6xl mx-auto">
            <nav className="flex items-center gap-2 text-xs text-sand-500 mb-6">
              <Link href="/" className="hover:text-earth-400 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/market"
                className="hover:text-earth-400 transition-colors"
              >
                Market Index
              </Link>
              <span>/</span>
              <span className="text-sand-300">
                {displayName}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Headline, Pill Row, Intro & Actions */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className={`font-display text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 rounded border ${
                      isCrossoverTruck
                        ? "bg-earth-900/50 border-earth-500 text-earth-300"
                        : "bg-charcoal-800 border-charcoal-600 text-sand-300"
                    }`}
                  >
                    {VEHICLE_TYPE_LABELS[van.vehicleType]}
                  </span>
                  {van.orderStatus === "production-hiatus" && (
                    <span className="font-display text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 rounded border bg-amber-950/70 border-amber-500/80 text-amber-300">
                      Production Hiatus — Orders Paused
                    </span>
                  )}
                  <span className="font-display text-earth-400 text-xs font-bold tracking-[0.22em] uppercase">
                    {ledger.modelYear} · {van.maker}
                  </span>
                </div>

                {van.orderStatus === "production-hiatus" && van.orderStatusNote && (
                  <div className="mb-4 rounded-xl border border-amber-500/70 bg-amber-950/35 px-4 py-3 text-sm text-amber-200 leading-relaxed">
                    <strong className="font-display uppercase tracking-wider text-xs text-amber-300 block mb-0.5">
                      Production Hiatus — Orders Paused
                    </strong>
                    {van.orderStatusNote}
                  </div>
                )}

                <h1 className="font-display font-black text-3xl md:text-5xl text-sand-100 leading-tight mb-2">
                  {displayName}
                </h1>
                <p className="text-sand-400 text-sm md:text-base tracking-wide mb-5">
                  {content.tagline}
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

                <p className="article-intro text-sand-200 text-base md:text-lg leading-relaxed border-l-4 border-earth-600 pl-5 mb-6">
                  <RichText text={content.intro} />
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href={
                      modelMatchups[0]
                        ? `/compare/${modelMatchups[0].slug}`
                        : `/compare?vans=${slug},${comparePartner}`
                    }
                    className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors"
                  >
                    Compare Side-by-Side &rarr;
                  </Link>
                  <CopySpecReceiptButton receiptText={specReceipt} />
                  <Link
                    href={`/systems/payload-calculator?model=${slug}`}
                    className="px-4 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 hover:border-earth-500 text-sand-200 rounded-lg transition-colors"
                  >
                    Payload &amp; Water Weight
                  </Link>
                  <Link
                    href={`/for-sale?model=${slug}#buyer-alert`}
                    className="px-4 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 text-sand-200 rounded-lg transition-colors"
                  >
                    Set Buyer Alert
                  </Link>
                </div>
              </div>

              {/* Right Column: Prominent Visual Hero Art + Telemetry Gauges */}
              <div className="lg:col-span-5 bg-charcoal-950/80 border border-charcoal-700 rounded-2xl p-4 shadow-lg">
                <VanVisualHeader
                  modelId={slug}
                  fallbackChassis={van.chassis}
                  aspect="16/10"
                  priority
                  showCaption
                  className="rounded-xl overflow-hidden"
                />

                <div className="mt-4 pt-4 border-t border-charcoal-800 space-y-3">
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
        </header>

        {isCrossoverTruck && (
          <CrossoverTradeoffBanner
            context="model"
            modelName={displayName}
            requires14FtDoor={slug === "storyteller-gxv-hilt"}
          />
        )}

        {/* ─── Band 2: Warm Sunlit Sand Fit Profile & Verified Specification Ledger ─── */}
        <section className="bg-sand-100 text-charcoal-950 border-b border-sand-300 py-14 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-black text-2xl md:text-3xl text-charcoal-950 mb-4">
              Who is the {van.name} for?
            </h2>
            {content.whoFor.map((para, i) => (
              <p
                key={i}
                className="text-charcoal-800 leading-relaxed my-3.5 text-base"
              >
                <RichText text={para} />
              </p>
            ))}
            <div className="flex flex-wrap gap-2 my-6">
              {van.bestFor.map((item, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 bg-white border border-sand-300 rounded-lg px-3 py-1.5 text-charcoal-900 text-sm font-medium shadow-2xs"
                >
                  <span className="text-earth-700 font-bold">+</span>
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <h2 className="font-display font-black text-2xl md:text-3xl text-charcoal-950 mt-12 mb-3">
              What are the {van.name}&apos;s verified specifications?
            </h2>
            <p className="text-charcoal-700 leading-relaxed mb-6 text-sm md:text-base">
              Every figure below is the manufacturer&apos;s published number,
              recorded in our fact ledger with its primary source. Where a figure
              comes from a dealer sticker because the manufacturer omits it, the
              source column states that openly.
            </p>

            <div className="bg-white border border-sand-300 rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-sand-200">
                  {startingPrice && (
                    <tr className="bg-earth-100/45">
                      <td className="py-3.5 px-4 text-charcoal-700 font-semibold w-2/5 align-top">
                        Starting price
                      </td>
                      <td className="py-3.5 px-4 text-charcoal-950 font-bold align-top">
                        ${startingPrice.toLocaleString("en-US")}
                        <span className="block text-xs font-normal text-charcoal-600 mt-0.5">
                          Base MSRP, before options
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right align-top">
                        <a
                          href={priceSourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-earth-800 hover:text-charcoal-950 underline whitespace-nowrap"
                        >
                          {priceIsManufacturer
                            ? `${van.maker} ↗`
                            : "Dealer listing ↗"}
                        </a>
                      </td>
                    </tr>
                  )}
                  {specRows.map(({ key, label, attr }, idx) => (
                    <tr
                      key={key}
                      className={idx % 2 === 0 ? "bg-white" : "bg-sand-100/50"}
                    >
                      <td className="py-3 px-4 text-charcoal-700 font-medium align-top">
                        {label}
                      </td>
                      <td className="py-3 px-4 text-charcoal-950 font-medium align-top">
                        {formatValue(attr)}
                      </td>
                      <td className="py-3 px-4 text-right align-top">
                        <a
                          href={attr.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-earth-800 hover:text-charcoal-950 underline whitespace-nowrap"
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

            <p className="text-xs text-charcoal-600 mt-3 font-medium">
              Specs verified {formatDate(content.verifiedDate)} against{" "}
              {van.maker}&apos;s published data.
            </p>
            {dealerSourced.length > 0 && (
              <p className="text-xs text-charcoal-600 mt-2 leading-relaxed">
                Honesty note: {van.maker} does not publish a figure for{" "}
                {dealerSourced.map((r) => r.label.toLowerCase()).join(", ")}. The
                value shown comes from dealer spec sheets and is labeled as such,
                never presented as a manufacturer figure.
              </p>
            )}
            {ledgerNotes.map((a) => (
              <p
                key={a.attribute}
                className="text-xs text-charcoal-600 mt-2 leading-relaxed"
              >
                {a.note}
              </p>
            ))}
            {ledger.conflicts
              .filter((c) => Boolean(c.note))
              .map((c) => (
                <p
                  key={`conflict-${c.attribute}`}
                  className="text-xs text-charcoal-600 mt-2 leading-relaxed"
                >
                  Source conflict log ({c.attribute}): {c.note}
                </p>
              ))}
          </div>
        </section>

        {/* ─── Band 3: Pricing Story, Strengths/Trade-Offs, FAQs & Buyer Alerts ─── */}
        <div className="max-w-4xl mx-auto px-6 py-14">
          <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-5">
            What does the {van.name} actually cost?
          </h2>
          <p className="text-sand-300 leading-relaxed">
            <RichText text={content.priceStory} />
          </p>
          <p className="text-sand-300 leading-relaxed my-4">
            <RichText text={van.priceNote} /> See how it compares line by line
            in our{" "}
            <Link
              href={`/compare?vans=${slug},${comparePartner}`}
              className="text-earth-400 underline hover:text-earth-300"
            >
              interactive side-by-side comparison
            </Link>
            .
          </p>

          <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mt-14 mb-6">
            Where does the {van.name} shine, and where does it compromise?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6">
              <p className="font-display font-bold text-sm tracking-wider text-earth-400 uppercase mb-4">
                Strengths
              </p>
              <ul className="space-y-3">
                {van.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sand-300 text-sm leading-relaxed"
                  >
                    <span className="text-earth-500 mt-0.5 shrink-0">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6">
              <p className="font-display font-bold text-sm tracking-wider text-sand-400 uppercase mb-4">
                Trade-offs
              </p>
              <ul className="space-y-3">
                {van.considerations.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sand-300 text-sm leading-relaxed"
                  >
                    <span className="text-sand-500 mt-0.5 shrink-0">
                      &ndash;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {content.faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-5"
                >
                  <h3 className="font-display font-bold text-base text-sand-100 mb-2">
                    <RichText text={faq.question} />
                  </h3>
                  <p className="text-sand-300 text-sm leading-relaxed">
                    <RichText text={faq.answer} />
                  </p>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-charcoal-700 my-12" />

          {/* In-Stock Units & Priority Buyer Alerts */}
          <section className="bg-charcoal-950 border border-earth-700/60 rounded-xl p-6 mb-8">
            <p className="font-display font-bold text-xs tracking-[0.2em] uppercase text-earth-400 mb-2">
              In-Stock Units &amp; Priority Buyer Alerts
            </p>
            <h3 className="font-display font-black text-xl text-sand-100 mb-2">
              Shopping for a new, demo, or pre-owned {van.maker} {van.name}?
            </h3>

            {matchingListings.length > 0 ? (
              <div className="space-y-3 my-4">
                {matchingListings.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/for-sale/${item.slug}`}
                    className="block bg-charcoal-900 border border-charcoal-700 hover:border-earth-500 rounded-lg p-4 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-sand-100">
                        {item.title} ({item.location.city},{" "}
                        {item.location.state})
                      </span>
                      <span className="font-display font-bold text-sm text-earth-300">
                        {item.priceLabel} &rarr;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sand-300 text-sm leading-relaxed mb-4">
                No verified {van.maker} {van.name} units are currently active on
                StarryVan—we never pad model pages with fake inventory. Register
                a free Priority Buyer Alert to get notified when a verified new,
                dealer demo, or pre-owned {van.name} is listed, or check a
                Facebook Marketplace unit against our factory ledger.
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/for-sale?model=${slug}#buyer-alert`}
                className="inline-block px-5 py-2.5 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
              >
                Set {van.name} Buyer Alert &rarr;
              </Link>
              <Link
                href="/for-sale#spec-checker"
                className="inline-block px-5 py-2.5 font-display font-bold text-xs tracking-wider uppercase border border-charcoal-600 hover:border-earth-500 text-sand-200 hover:text-earth-300 rounded transition-colors"
              >
                FB Marketplace Spec Checker
              </Link>
              <Link
                href="/sell"
                className="inline-block px-5 py-2.5 font-display font-bold text-xs tracking-wider uppercase text-sand-300 hover:text-earth-300 underline"
              >
                Have One to Sell? List Free
              </Link>
            </div>
          </section>

          <div className="bg-charcoal-800 border border-charcoal-600 rounded-xl p-6 mb-12">
            <p className="font-display font-bold text-xs tracking-[0.2em] uppercase text-earth-400 mb-2">
              Head-to-Head Spec Matrix &amp; Payload Math
            </p>
            <h3 className="font-display font-black text-xl text-sand-100 mb-2">
              Compare the {van.name} against top rivals side by side.
            </h3>
            <p className="text-sand-300 text-sm mb-4">
              Open a verified head-to-head spec dossier, test real passenger + full
              water-tank payload margins, or load any 2–3 models into our interactive
              matrix.
            </p>
            {modelMatchups.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                {modelMatchups.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/compare/${m.slug}`}
                    className="flex items-center justify-between gap-2 bg-charcoal-900 border border-charcoal-700 hover:border-earth-500 rounded-lg px-3.5 py-2.5 text-xs font-display font-bold text-sand-100 hover:text-earth-300 transition-colors"
                  >
                    <span>{m.shortLabel}</span>
                    <span className="text-earth-400 shrink-0">&rarr;</span>
                  </Link>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/compare?vans=${slug},${comparePartner}`}
                className="inline-block px-6 py-3 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
              >
                Interactive 3-Rig Matrix &rarr;
              </Link>
              <Link
                href={`/systems/payload-calculator?model=${slug}`}
                className="inline-block px-6 py-3 font-display font-bold text-xs tracking-wider uppercase border border-charcoal-600 hover:border-earth-500 text-sand-200 hover:text-earth-300 rounded transition-colors"
              >
                Check {van.name} Payload &amp; Water Weight
              </Link>
              <Link
                href="/find-my-van"
                className="inline-block px-6 py-3 font-display font-bold text-xs tracking-wider uppercase border border-charcoal-600 hover:border-earth-500 text-sand-200 hover:text-earth-300 rounded transition-colors"
              >
                Take the Match Quiz
              </Link>
            </div>
          </div>

          {related.length > 0 && (
            <div>
              <h2 className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-6">
                Keep Reading
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {related.map((rel) =>
                  rel ? (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="group bg-charcoal-800 border border-charcoal-600 hover:border-earth-700 rounded-xl p-5 flex flex-col transition-colors"
                    >
                      <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded w-fit mb-3 text-sand-400 bg-charcoal-700">
                        {rel.category}
                      </span>
                      <span className="font-display font-bold text-sm text-sand-100 group-hover:text-earth-300 transition-colors leading-snug">
                        {rel.title}
                      </span>
                    </Link>
                  ) : null
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
