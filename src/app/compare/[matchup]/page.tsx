import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ORIGIN } from "@/lib/business";
import { COMPARE_SPEC_GROUPS } from "@/lib/compare-data";
import {
  buildMatchupAnalysis,
  COMPARE_MATCHUPS,
  COMPARE_MATCHUP_SLUGS,
  getCompareMatchup,
} from "@/lib/compare-matchups";
import { entityId, resolveEntity } from "@/lib/entities";
import { getModelPage } from "@/lib/model-pages";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import {
  buildMatchupSpecReceipt,
  getModelSchemaImageUrl,
} from "@/lib/spec-receipt";
import { stripInlineMarkdown } from "@/lib/text-utils";
import { VEHICLE_TYPE_SHORT_LABELS } from "@/lib/vans";
import VanVisualHeader from "@/components/VanVisualHeader";
import CrossoverTradeoffBanner from "@/components/CrossoverTradeoffBanner";
import CopySpecReceiptButton from "@/components/CopySpecReceiptButton";
import { SpecMeterBar } from "@/components/SpecTelemetry";

function makerToOrgKey(maker: string): string {
  return `org:${maker
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

export function generateStaticParams() {
  return COMPARE_MATCHUP_SLUGS.map((matchup) => ({ matchup }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ matchup: string }>;
}): Promise<Metadata> {
  const { matchup: slug } = await params;
  const def = getCompareMatchup(slug);
  if (!def) return {};
  const analysis = buildMatchupAnalysis(def);
  if (!analysis) return {};

  return buildPageMetadata({
    title: analysis.seoTitle,
    description: analysis.seoDescription,
    path: `/compare/${slug}`,
    image: "/images/heroes/sprinter-sonoran-saguaro-hero-og-1200x630.jpg",
    imageAlt: `${analysis.leftName} vs. ${analysis.rightName} side-by-side specification comparison on Starry Van`,
  });
}

export default async function CompareMatchupPage({
  params,
}: {
  params: Promise<{ matchup: string }>;
}) {
  const { matchup: slug } = await params;
  const def = getCompareMatchup(slug);
  if (!def) notFound();

  const analysis = buildMatchupAnalysis(def);
  if (!analysis) notFound();

  const {
    leftProfile,
    rightProfile,
    leftTelemetry,
    rightTelemetry,
    leftName,
    rightName,
    deltas,
    faqs,
    deltaHeadline,
  } = analysis;

  const leftVan = leftProfile.van;
  const rightVan = rightProfile.van;
  const pageUrl = `${ORIGIN}/compare/${slug}`;

  const leftModelKey = `model:${leftVan.id}`;
  const rightModelKey = `model:${rightVan.id}`;
  const leftOrgKey = makerToOrgKey(leftVan.maker);
  const rightOrgKey = makerToOrgKey(rightVan.maker);
  const uniqueOrgKeys = [...new Set([leftOrgKey, rightOrgKey])];

  const leftOfferId = `${pageUrl}#offer-left`;
  const rightOfferId = `${pageUrl}#offer-right`;
  const leftPrice = leftTelemetry.priceUsd ?? leftVan.priceFrom;
  const rightPrice = rightTelemetry.priceUsd ?? rightVan.priceFrom;
  const leftModelContent = getModelPage(leftVan.id);
  const rightModelContent = getModelPage(rightVan.id);
  const leftProductDesc = stripInlineMarkdown(
    leftModelContent?.intro ?? `${leftName}: ${leftProfile.tagline}`
  );
  const rightProductDesc = stripInlineMarkdown(
    rightModelContent?.intro ?? `${rightName}: ${rightProfile.tagline}`
  );
  const leftImageUrl = getModelSchemaImageUrl(leftVan.id);
  const rightImageUrl = getModelSchemaImageUrl(rightVan.id);

  const hasCrossover =
    leftVan.vehicleType === "crossover-truck" ||
    rightVan.vehicleType === "crossover-truck";
  const maxPriceAxis = hasCrossover ? 510000 : 315000;
  const maxWaterAxis = hasCrossover ? 120 : 40;

  const receiptText = buildMatchupSpecReceipt(
    slug,
    leftVan.id,
    rightVan.id,
    deltaHeadline
  );

  const siblingMatchups = COMPARE_MATCHUPS.filter((m) => m.slug !== slug).slice(
    0,
    6
  );

  const jsonLd = buildPageGraph([
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: analysis.webPageName,
      description: analysis.seoDescription,
      isPartOf: websiteRef,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${ORIGIN}/images/heroes/sprinter-sonoran-saguaro-hero-og-1200x630.jpg`,
      },
      mainEntity: { "@id": `${pageUrl}#matchup-list` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#matchup-list`,
      name: `${leftName} vs. ${rightName} Verified Specification Comparison`,
      numberOfItems: 2,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: { "@id": entityId(leftModelKey) },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: { "@id": entityId(rightModelKey) },
        },
      ],
    },
    {
      ...resolveEntity(leftModelKey),
      description: leftProductDesc,
      image: leftImageUrl,
      sameAs: [leftVan.sourceUrl],
      brand: { "@id": entityId(leftOrgKey) },
      offers: { "@id": leftOfferId },
    },
    {
      "@type": "Offer",
      "@id": leftOfferId,
      price: leftPrice,
      priceCurrency: "USD",
      availability:
        leftVan.orderStatus === "production-hiatus"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      url: leftVan.sourceUrl,
    },
    {
      ...resolveEntity(rightModelKey),
      description: rightProductDesc,
      image: rightImageUrl,
      sameAs: [rightVan.sourceUrl],
      brand: { "@id": entityId(rightOrgKey) },
      offers: { "@id": rightOfferId },
    },
    {
      "@type": "Offer",
      "@id": rightOfferId,
      price: rightPrice,
      priceCurrency: "USD",
      availability:
        rightVan.orderStatus === "production-hiatus"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      url: rightVan.sourceUrl,
    },
    ...uniqueOrgKeys.map((k) => resolveEntity(k)),
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
        {
          "@type": "ListItem",
          position: 2,
          name: "Compare Vans",
          item: `${ORIGIN}/compare`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `${leftName} vs. ${rightName}`,
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        {/* ─── Band 1: Hero Verdict & Side-by-Side Scale Visual Cards ─── */}
        <header className="border-b border-charcoal-700 py-12 md:py-16 px-6 bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-earth-900/20">
          <div className="max-w-6xl mx-auto">
            <nav className="flex flex-wrap items-center gap-2 text-xs text-sand-500 mb-6">
              <Link href="/" className="hover:text-earth-400 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/compare"
                className="hover:text-earth-400 transition-colors"
              >
                Compare Vans
              </Link>
              <span>/</span>
              <span className="text-sand-300">
                {leftName} vs. {rightName}
              </span>
            </nav>

            <p className="font-display text-earth-400 text-xs font-bold tracking-[0.25em] uppercase mb-3">
              {def.eyebrow} · Primary-Source Verified
            </p>
            <h1 className="font-display font-black text-3xl md:text-5xl text-sand-100 leading-tight mb-4">
              {leftName} vs. {rightName}
            </h1>
            <p className="text-sand-200 text-base md:text-lg leading-relaxed border-l-4 border-earth-600 pl-5 max-w-4xl mb-7">
              {def.verdictSummary}
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href={`/compare?vans=${leftVan.id},${rightVan.id}`}
                className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors"
              >
                Open Interactive 3-Rig Matrix &amp; Payment Calc &rarr;
              </Link>
              <CopySpecReceiptButton
                receiptText={receiptText}
                label="Copy Matchup Spec Receipt"
              />
              <Link
                href={`/systems/payload-calculator?model=${leftVan.id}`}
                className="px-4 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 hover:border-earth-500 text-sand-200 rounded-lg transition-colors"
              >
                Payload &amp; Water Weight Calc
              </Link>
            </div>

            {/* Side-by-Side Visual Elevation & Telemetry Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  profile: leftProfile,
                  telemetry: leftTelemetry,
                  displayName: leftName,
                },
                {
                  profile: rightProfile,
                  telemetry: rightTelemetry,
                  displayName: rightName,
                },
              ].map(({ profile, telemetry, displayName }) => (
                <div
                  key={profile.van.id}
                  className="bg-charcoal-950/90 border border-charcoal-700 rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded border ${
                          profile.van.vehicleType === "crossover-truck"
                            ? "bg-earth-900/50 border-earth-500 text-earth-300"
                            : "bg-charcoal-800 border-charcoal-600 text-sand-300"
                        }`}
                      >
                        {VEHICLE_TYPE_SHORT_LABELS[profile.van.vehicleType]}
                      </span>
                      <span className="font-display font-bold text-sm text-earth-300">
                        {profile.van.priceRange}
                      </span>
                    </div>
                    <h2 className="font-display font-black text-xl text-sand-100 mb-1">
                      <Link
                        href={`/models/${profile.van.id}`}
                        className="hover:text-earth-300 transition-colors"
                      >
                        {displayName}
                      </Link>
                    </h2>
                    <p className="text-xs text-sand-400 mb-4">
                      {profile.van.chassis} · {profile.van.drive}
                    </p>

                    <VanVisualHeader
                      modelId={profile.van.id}
                      fallbackChassis={profile.van.chassis}
                      aspect="16/10"
                      showCaption
                      className="rounded-xl overflow-hidden mb-4"
                    />
                  </div>

                  <div className="pt-3 border-t border-charcoal-800 space-y-2.5">
                    <SpecMeterBar
                      label="Base Price"
                      icon="price"
                      valueText={profile.van.priceRange}
                      numericValue={telemetry.priceUsd}
                      maxValue={maxPriceAxis}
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
                      maxValue={maxWaterAxis}
                      tone="forest"
                      surface="dark"
                    />
                    <div className="pt-2 flex items-center justify-between text-xs">
                      <Link
                        href={`/models/${profile.van.id}`}
                        className="font-display font-bold uppercase tracking-wider text-earth-400 hover:text-earth-300"
                      >
                        Full {profile.van.name} Dossier &rarr;
                      </Link>
                      <Link
                        href={`/systems/payload-calculator?model=${profile.van.id}`}
                        className="text-sand-400 hover:text-sand-200 underline"
                      >
                        Check Payload
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </header>

        {hasCrossover && (
          <CrossoverTradeoffBanner
            context="compare"
            requires14FtDoor={
              leftVan.id === "storyteller-gxv-hilt" ||
              rightVan.id === "storyteller-gxv-hilt"
            }
          />
        )}

        {/* ─── Band 2: 4 Computed Delta Verdict Cards & Buyer Decision Split ─── */}
        <section className="bg-sand-100 text-charcoal-950 border-b border-sand-300 py-14 px-6">
          <div className="max-w-6xl mx-auto">
            <p className="font-display font-bold text-xs tracking-[0.25em] uppercase text-earth-800 mb-2">
              Verified Spec Deltas
            </p>
            <h2 className="font-display font-black text-2xl md:text-3xl text-charcoal-950 mb-6">
              Four Numbers That Decide {leftName} vs. {rightName}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {deltas.map((d) => (
                <div
                  key={d.label}
                  className="bg-white border border-sand-300 rounded-xl p-5 shadow-2xs"
                >
                  <p className="font-display font-bold text-[10px] tracking-[0.2em] uppercase text-earth-800 mb-1.5">
                    {d.label}
                  </p>
                  <p className="font-display font-black text-base text-charcoal-950 leading-snug mb-2">
                    {d.headline}
                  </p>
                  <p className="text-xs text-charcoal-700 leading-relaxed">
                    {d.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-sand-300 rounded-2xl p-6 shadow-2xs">
                <p className="font-display font-bold text-xs tracking-wider uppercase text-earth-800 mb-2">
                  Choose {leftName} ({leftVan.priceRange}) When
                </p>
                <ul className="space-y-2.5">
                  {def.chooseLeftWhen.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 text-sm text-charcoal-800 leading-relaxed"
                    >
                      <span className="font-bold text-earth-700 shrink-0">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-sand-300 rounded-2xl p-6 shadow-2xs">
                <p className="font-display font-bold text-xs tracking-wider uppercase text-earth-800 mb-2">
                  Choose {rightName} ({rightVan.priceRange}) When
                </p>
                <ul className="space-y-2.5">
                  {def.chooseRightWhen.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 text-sm text-charcoal-800 leading-relaxed"
                    >
                      <span className="font-bold text-earth-700 shrink-0">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Band 3: Complete Line-by-Line Manufacturer Specification Matrix ─── */}
        <section className="py-14 px-6 border-b border-charcoal-700">
          <div className="max-w-6xl mx-auto">
            <p className="font-display font-bold text-xs tracking-[0.25em] uppercase text-earth-400 mb-2">
              Line-by-Line Fact Ledger
            </p>
            <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-3">
              {leftName} vs. {rightName} Full Specification Table
            </h2>
            <p className="text-sm text-sand-400 mb-8 max-w-3xl">
              Every specification below comes directly from our primary-source
              fact ledgers. Where a manufacturer omits a measurement from
              published spec sheets, we state that explicitly rather than
              guessing.
            </p>

            <div className="space-y-8">
              {COMPARE_SPEC_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl border border-charcoal-700 overflow-hidden bg-charcoal-950/60"
                >
                  <div className="bg-charcoal-800 px-5 py-3.5 border-b border-charcoal-700">
                    <h3 className="font-display font-bold text-xs tracking-[0.2em] uppercase text-earth-300">
                      {group.title}
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-sm">
                      <thead>
                        <tr className="border-b border-charcoal-800 bg-charcoal-900/70">
                          <th className="text-left py-3 px-5 w-1/4 font-display text-[10px] font-bold tracking-widest uppercase text-sand-400">
                            Specification
                          </th>
                          <th className="text-left py-3 px-5 w-[37.5%] font-display text-xs font-bold text-sand-100">
                            {leftName}
                          </th>
                          <th className="text-left py-3 px-5 w-[37.5%] font-display text-xs font-bold text-sand-100">
                            {rightName}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-charcoal-800">
                        {group.rows.map((row) => {
                          const lSpec = leftProfile.specs[row.key];
                          const rSpec = rightProfile.specs[row.key];
                          const isDiff = lSpec.text !== rSpec.text;
                          return (
                            <tr
                              key={row.key}
                              className={
                                isDiff
                                  ? "bg-charcoal-900/40"
                                  : "bg-charcoal-950/40"
                              }
                            >
                              <td className="py-3.5 px-5 text-sand-400 font-medium align-top">
                                {row.label}
                              </td>
                              <td className="py-3.5 px-5 align-top">
                                <span
                                  className={
                                    lSpec.unpublished
                                      ? "text-sand-500 italic"
                                      : "text-sand-100 font-medium"
                                  }
                                >
                                  {lSpec.text}
                                </span>
                                {lSpec.subtext && (
                                  <span className="block text-xs text-sand-400 mt-1 leading-relaxed">
                                    {lSpec.subtext}
                                  </span>
                                )}
                              </td>
                              <td className="py-3.5 px-5 align-top">
                                <span
                                  className={
                                    rSpec.unpublished
                                      ? "text-sand-500 italic"
                                      : "text-sand-100 font-medium"
                                  }
                                >
                                  {rSpec.text}
                                </span>
                                {rSpec.subtext && (
                                  <span className="block text-xs text-sand-400 mt-1 leading-relaxed">
                                    {rSpec.subtext}
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Band 4: Strengths, Trade-Offs, FAQs & Related Matchups ─── */}
        <section className="py-14 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-6">
              Honest Trade-Offs to Weigh Before Ordering
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
              {[
                { van: leftVan, displayName: leftName },
                { van: rightVan, displayName: rightName },
              ].map(({ van, displayName }) => (
                <div
                  key={van.id}
                  className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6"
                >
                  <h3 className="font-display font-bold text-base text-sand-100 mb-3">
                    {displayName} Compromises
                  </h3>
                  <ul className="space-y-2.5 mb-4">
                    {van.considerations.map((c, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2.5 text-sm text-sand-300 leading-relaxed"
                      >
                        <span className="text-sand-500 shrink-0">&ndash;</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={van.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-display font-bold uppercase tracking-wider text-earth-400 hover:text-earth-300 underline"
                  >
                    Official {van.maker} Spec Page ↗
                  </a>
                </div>
              ))}
            </div>

            <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4 mb-14">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-5"
                >
                  <h3 className="font-display font-bold text-base text-sand-100 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sand-300 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            {/* Add a 3rd Rig CTA + More Head-to-Head Dossiers */}
            <div className="bg-charcoal-950 border border-earth-700/60 rounded-2xl p-6 mb-12">
              <p className="font-display font-bold text-xs tracking-[0.2em] uppercase text-earth-400 mb-2">
                Add a Third Contender or Run 20-Year RV Payment Math
              </p>
              <h3 className="font-display font-black text-xl text-sand-100 mb-2">
                Want to put a 3rd model next to {leftVan.name} and{" "}
                {rightVan.name}?
              </h3>
              <p className="text-sand-300 text-sm mb-4">
                Open this pair inside our interactive 3-rig workbench to add any
                of our 27 verified Class B vans or 4x4 crossovers and calculate
                true monthly cost after suspension and lithium upfits.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/compare?vans=${leftVan.id},${rightVan.id}`}
                  className="inline-block px-6 py-3 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors"
                >
                  Open in 3-Rig Workbench &rarr;
                </Link>
                <Link
                  href="/find-my-van"
                  className="inline-block px-6 py-3 font-display font-bold text-xs tracking-wider uppercase border border-charcoal-600 hover:border-earth-500 text-sand-200 hover:text-earth-300 rounded-lg transition-colors"
                >
                  Take the 8-Question Match Quiz
                </Link>
              </div>
            </div>

            <div>
              <h2 className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-4">
                More Verified Head-to-Head Dossiers
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {siblingMatchups.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/compare/${m.slug}`}
                    className="bg-charcoal-800 border border-charcoal-700 hover:border-earth-500 rounded-xl p-4 transition-colors flex flex-col justify-between"
                  >
                    <span className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1.5">
                      {m.eyebrow}
                    </span>
                    <span className="font-display font-bold text-sm text-sand-100 leading-snug">
                      {m.shortLabel} &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
