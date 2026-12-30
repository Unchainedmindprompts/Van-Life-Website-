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
import { vans, VEHICLE_TYPE_SHORT_LABELS } from "@/lib/vans";
import { steps } from "@/lib/quiz";
import VanVisualHeader from "@/components/VanVisualHeader";
import CrossoverTradeoffBanner from "@/components/CrossoverTradeoffBanner";
import CopySpecReceiptButton from "@/components/CopySpecReceiptButton";
import ComparePersonalFitStrip from "@/components/garage/ComparePersonalFitStrip";
import SaveToGarageButton from "@/components/garage/SaveToGarageButton";
import BuyerConciergeCard from "@/components/BuyerConciergeCard";
import OwnershipProtectionCard from "@/components/OwnershipProtectionCard";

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

  const primaryGroups = COMPARE_SPEC_GROUPS.slice(0, 2);
  const secondaryGroups = COMPARE_SPEC_GROUPS.slice(2);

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

      {/* ─── Band 1: Calm Head-to-Head Hero & Clean Visual Cards ─── */}
      <header className="relative z-10 bg-basalt-deep text-chalk border-b border-white/14 pt-28 pb-12 md:pt-34 md:pb-14 px-6">
        <div className="max-w-6xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-chalk/65 mb-6"
          >
            <Link href="/" className="hover:text-champagne transition-colors">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <Link
              href="/compare"
              className="hover:text-champagne transition-colors"
            >
              Compare Vans
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-champagne font-semibold">
              {leftName} vs. {rightName}
            </span>
          </nav>

          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-10 h-[3px] bg-signal" aria-hidden="true" />
            <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-champagne">
              {def.eyebrow} · Primary-Source Verified
            </p>
          </div>

          <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-chalk leading-[0.95] tracking-tight mb-5">
            {leftName} <span className="text-champagne">vs.</span> {rightName}
          </h1>

          <p className="text-chalk/90 text-base md:text-lg leading-relaxed border-l-[3px] border-signal pl-5 max-w-3xl mb-7">
            {def.verdictSummary}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-9">
            <Link
              href={`/compare?vans=${leftVan.id},${rightVan.id}`}
              className="px-6 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-lg shadow-black/35"
            >
              Open Interactive 3-Rig Compare &rarr;
            </Link>
            <Link
              href={`/systems/payload-calculator?model=${leftVan.id}`}
              className="px-5 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.14em] uppercase bg-basalt hover:bg-basalt-mid border border-white/20 hover:border-champagne text-chalk rounded-sm transition-colors"
            >
              Payload &amp; Water Math
            </Link>
          </div>

          {/* Clean Side-by-Side Model Cards (Zero Meter-Bar Clutter) */}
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
                className="bg-basalt border border-white/15 rounded-sm overflow-hidden flex flex-col justify-between shadow-xl"
              >
                <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`font-mono text-[10px] font-semibold tracking-[0.14em] uppercase px-2.5 py-0.5 border ${
                          profile.van.vehicleType === "crossover-truck"
                            ? "bg-signal/15 border-signal text-champagne"
                            : "bg-basalt-deep border-white/16 text-chalk/85"
                        }`}
                      >
                        {VEHICLE_TYPE_SHORT_LABELS[profile.van.vehicleType]}
                      </span>
                      <span className="font-mono font-bold text-base text-champagne">
                        {profile.van.priceRange}
                      </span>
                    </div>
                    <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk mb-1">
                      <Link
                        href={`/models/${profile.van.id}`}
                        className="hover:text-champagne transition-colors"
                      >
                        {displayName}
                      </Link>
                    </h2>
                    <p className="font-mono text-xs text-chalk/65 mb-4">
                      {profile.van.chassis} · {profile.van.drive}
                    </p>

                    <VanVisualHeader
                      modelId={profile.van.id}
                      fallbackChassis={profile.van.chassis}
                      aspect="16/10"
                      showCaption
                      className="rounded-xs overflow-hidden border border-white/12 mb-4"
                    />
                  </div>

                  <div className="pt-3.5 border-t border-white/12">
                    <div className="grid grid-cols-3 gap-2 mb-3.5 text-xs">
                      <div className="bg-basalt-deep border border-white/10 rounded-xs p-2.5">
                        <span className="block font-mono text-[9px] uppercase tracking-wider text-chalk/55">
                          Battery
                        </span>
                        <span className="font-mono font-bold text-chalk truncate block mt-0.5">
                          {telemetry.batteryShort}
                        </span>
                      </div>
                      <div className="bg-basalt-deep border border-white/10 rounded-xs p-2.5">
                        <span className="block font-mono text-[9px] uppercase tracking-wider text-chalk/55">
                          Fresh Water
                        </span>
                        <span className="font-mono font-bold text-chalk truncate block mt-0.5">
                          {telemetry.freshShort}
                        </span>
                      </div>
                      <div className="bg-basalt-deep border border-white/10 rounded-xs p-2.5">
                        <span className="block font-mono text-[9px] uppercase tracking-wider text-chalk/55">
                          Winter
                        </span>
                        <span className="font-mono font-bold text-champagne truncate block mt-0.5">
                          {profile.van.winterRating}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <Link
                        href={`/models/${profile.van.id}`}
                        className="font-display font-bold uppercase tracking-[0.14em] text-champagne hover:text-chalk"
                      >
                        Full {profile.van.name} Specs &rarr;
                      </Link>
                      <SaveToGarageButton
                        modelId={profile.van.id}
                        surface="dark"
                        size="sm"
                      />
                    </div>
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

      {/* ─── Band 2: Calm Daylight Chalk — 4 Deciding Numbers, Decision Split & Tiebreaker ─── */}
      <section className="relative z-10 bg-chalk text-ink border-b border-ink/12 py-14 md:py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="empty:hidden">
            <ComparePersonalFitStrip
              modelIds={[leftVan.id, rightVan.id]}
              visibility="active-only"
            />
          </div>

          <div className="inline-flex items-center gap-3 mb-2.5">
            <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-signal-ink">
              Key Differences at a Glance
            </p>
          </div>
          <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink leading-[0.98] mb-7">
            Four Numbers That Decide {leftName} vs. {rightName}.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {deltas.map((d) => (
              <div
                key={d.label}
                className="bg-stone-card border border-ink/14 border-t-[3px] border-t-signal rounded-sm p-5 shadow-2xs"
              >
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-signal-ink mb-1.5">
                  {d.label}
                </p>
                <p className="font-display font-extrabold uppercase text-xl text-ink leading-tight mb-2">
                  {d.headline}
                </p>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {d.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            <div className="bg-stone-card border border-ink/14 border-t-[3px] border-t-alpine rounded-sm p-6 shadow-2xs">
              <p className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-alpine mb-3.5">
                Choose {leftName} ({leftVan.priceRange}) When
              </p>
              <ul className="space-y-3">
                {def.chooseLeftWhen.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 text-sm sm:text-[15px] text-ink/90 leading-relaxed"
                  >
                    <span className="font-mono font-bold text-alpine shrink-0">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-stone-card border border-ink/14 border-t-[3px] border-t-signal rounded-sm p-6 shadow-2xs">
              <p className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-signal-ink mb-3.5">
                Choose {rightName} ({rightVan.priceRange}) When
              </p>
              <ul className="space-y-3">
                {def.chooseRightWhen.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 text-sm sm:text-[15px] text-ink/90 leading-relaxed"
                  >
                    <span className="font-mono font-bold text-signal-ink shrink-0">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <OwnershipProtectionCard
            variant="compare"
            leftVan={leftVan}
            rightVan={rightVan}
            matchupSlug={def.slug}
          />

          {/* ─── Head-to-Head Specification Matrix + Expandable Secondary Groups ─── */}
          <div className="pt-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-3 mb-2">
                  <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-signal-ink">
                    Line-by-Line Specifications
                  </p>
                </div>
                <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink">
                  {leftName} vs. {rightName} Spec Table
                </h2>
                <p className="text-sm text-ink-muted mt-1.5 max-w-2xl">
                  Every number traces to manufacturer disclosures. Secondary
                  spec groups open on demand below.
                </p>
              </div>
              <div className="shrink-0">
                <CopySpecReceiptButton
                  receiptText={receiptText}
                  label="Copy Spec Summary"
                  surface="light"
                />
              </div>
            </div>

            <div className="space-y-5">
              {primaryGroups.map((group) => (
                <MatchupGroupTable
                  key={group.id}
                  group={group}
                  leftName={leftName}
                  rightName={rightName}
                  leftProfile={leftProfile}
                  rightProfile={rightProfile}
                />
              ))}

              {secondaryGroups.map((group) => (
                <details
                  key={group.id}
                  className="cockpit-drawer rounded-sm border border-ink/16 overflow-hidden bg-stone-card shadow-2xs"
                >
                  <summary className="cursor-pointer select-none bg-basalt text-chalk px-5 py-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-champagne">
                      Open {group.title} ({group.rows.length} Verified Rows)
                    </span>
                    <span
                      aria-hidden="true"
                      className="cockpit-plus inline-block font-mono text-xl leading-none text-signal transition-transform duration-200"
                    >
                      +
                    </span>
                  </summary>
                  <MatchupGroupTable
                    group={group}
                    leftName={leftName}
                    rightName={rightName}
                    leftProfile={leftProfile}
                    rightProfile={rightProfile}
                    hideHeaderBar
                  />
                </details>
              ))}
            </div>
          </div>

          <div className="empty:hidden mt-10">
            <ComparePersonalFitStrip
              modelIds={[leftVan.id, rightVan.id]}
              visibility="empty-only"
            />
          </div>
        </div>
      </section>

      {/* ─── Band 3: Calm Trade-Offs, FAQs, Direct Questions & Related Matchups ─── */}
      <section className="relative z-10 py-14 md:py-20 px-6 bg-sand-warm/45 text-ink">
        <div className="max-w-5xl mx-auto space-y-14">
          {/* Calm 3-Rig Compare & Quiz Bridge */}
          <div className="bg-stone-card border border-ink/14 rounded-sm p-6 sm:p-8 shadow-2xs">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-signal-ink mb-2">
              Add a Third Contender
            </p>
            <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink leading-tight mb-2.5">
              Want a Third Rig Next to {leftVan.name} &amp; {rightVan.name}?
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl mb-5">
              Load this exact pair inside our interactive 3-rig workbench to add
              any of our {vans.length} verified Class B vans or 4x4 crossovers
              and check monthly payments.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/compare?vans=${leftVan.id},${rightVan.id}`}
                className="px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
              >
                Open in 3-Rig Workbench &rarr;
              </Link>
              <Link
                href="/find-my-van"
                className="px-5 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase bg-chalk hover:bg-sand-warm border border-ink/20 text-ink rounded-sm transition-colors"
              >
                Take {steps.length}-Question Match Quiz
              </Link>
            </div>
          </div>

          {/* Honest Trade-Offs (Calm Daylight Stone Cards) */}
          <div>
            <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink mb-6">
              Honest Trade-Offs to Weigh Before Ordering
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { van: leftVan, displayName: leftName },
                { van: rightVan, displayName: rightName },
              ].map(({ van, displayName }) => (
                <div
                  key={van.id}
                  className="bg-stone-card border border-ink/14 border-t-[3px] border-t-signal rounded-sm p-6 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display font-extrabold uppercase text-2xl text-ink mb-3.5">
                      {displayName} Trade-Offs
                    </h3>
                    <ul className="space-y-2.5 mb-5">
                      {van.considerations.map((c, idx) => (
                        <li
                          key={idx}
                          className="flex gap-2.5 text-sm text-ink/85 leading-relaxed"
                        >
                          <span className="font-mono text-signal-ink font-bold shrink-0">
                            &ndash;
                          </span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={van.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-semibold uppercase tracking-wider text-signal-ink hover:text-ink underline underline-offset-4"
                  >
                    Official {van.maker} Spec Page ↗
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-stone-card border border-ink/15 rounded-sm p-6 shadow-2xs"
                >
                  <h3 className="font-display font-bold text-xl text-ink mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <BuyerConciergeCard
            comparedModels={[leftName, rightName]}
            sourceRoute={`/compare/${slug}`}
            defaultExpanded={false}
          />

          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink mb-4">
              More Verified Head-to-Head Comparisons
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {siblingMatchups.map((m) => (
                <Link
                  key={m.slug}
                  href={`/compare/${m.slug}`}
                  className="group bg-stone-card border border-ink/14 hover:border-signal rounded-sm overflow-hidden transition-all flex flex-col justify-between shadow-2xs"
                >
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-10 group-hover:w-full bg-signal transition-all duration-500"
                  />
                  <div className="p-4">
                    <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-1.5">
                      {m.eyebrow}
                    </span>
                    <span className="font-display font-bold uppercase text-lg text-ink group-hover:text-signal-ink leading-snug">
                      {m.shortLabel} &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function MatchupGroupTable({
  group,
  leftName,
  rightName,
  leftProfile,
  rightProfile,
  hideHeaderBar = false,
}: {
  group: (typeof COMPARE_SPEC_GROUPS)[number];
  leftName: string;
  rightName: string;
  leftProfile: NonNullable<ReturnType<typeof buildMatchupAnalysis>>["leftProfile"];
  rightProfile: NonNullable<
    ReturnType<typeof buildMatchupAnalysis>
  >["rightProfile"];
  hideHeaderBar?: boolean;
}) {
  return (
    <div
      className={
        hideHeaderBar
          ? ""
          : "rounded-sm border border-ink/16 overflow-hidden bg-stone-card shadow-xs"
      }
    >
      {!hideHeaderBar && (
        <div className="bg-basalt text-chalk px-5 py-3.5">
          <h3 className="font-mono font-semibold text-xs tracking-[0.2em] uppercase text-champagne">
            {group.title}
          </h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-ink/14 bg-chalk">
              <th className="text-left py-3 px-5 w-1/4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">
                Specification
              </th>
              <th className="text-left py-3 px-5 w-[37.5%] font-display font-extrabold uppercase text-base text-ink">
                {leftName}
              </th>
              <th className="text-left py-3 px-5 w-[37.5%] font-display font-extrabold uppercase text-base text-ink">
                {rightName}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {group.rows.map((row) => {
              const lSpec = leftProfile.specs[row.key];
              const rSpec = rightProfile.specs[row.key];
              const isDiff = lSpec.text !== rSpec.text;
              return (
                <tr
                  key={row.key}
                  className={isDiff ? "bg-stone-card" : "bg-chalk/55"}
                >
                  <td className="py-3.5 px-5 font-mono text-xs text-ink-muted font-medium align-top">
                    {row.label}
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    <span
                      className={
                        lSpec.unpublished
                          ? "text-ink-muted italic"
                          : "text-ink font-semibold"
                      }
                    >
                      {lSpec.text}
                    </span>
                    {lSpec.subtext && (
                      <span className="block text-xs text-ink-muted mt-1 leading-relaxed">
                        {lSpec.subtext}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    <span
                      className={
                        rSpec.unpublished
                          ? "text-ink-muted italic"
                          : "text-ink font-semibold"
                      }
                    >
                      {rSpec.text}
                    </span>
                    {rSpec.subtext && (
                      <span className="block text-xs text-ink-muted mt-1 leading-relaxed">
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
  );
}
