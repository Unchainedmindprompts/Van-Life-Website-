import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BRAND_HUBS,
  resolveBrandHubData,
} from "@/lib/brands";
import { formatVanName } from "@/lib/vans";
import { ORIGIN } from "@/lib/business";
import { entityId, resolveEntity } from "@/lib/entities";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import { getVerifiedTelemetry } from "@/components/SpecTelemetry";
import ShowroomRigCard from "@/components/ShowroomRigCard";
import FeelFeltFoundPivotCard from "@/components/FeelFeltFoundPivotCard";
import BuyerConciergeCard from "@/components/BuyerConciergeCard";
import {
  buildTrackedBuilderUrl,
  getFeelFeltFoundPivotForModel,
} from "@/lib/partner-recommendations";

export function generateStaticParams() {
  return BRAND_HUBS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = resolveBrandHubData(slug);
  if (!resolved) return {};
  const { brand, verifiedModels } = resolved;

  const countNote =
    verifiedModels.length > 0
      ? `${verifiedModels.length} Verified Model${verifiedModels.length === 1 ? "" : "s"}, `
      : "";

  return buildPageMetadata({
    title: `${brand.name} Camper Vans & 4x4 RVs: ${countNote}Specs & Pricing | Starry Van`,
    description: `${brand.name} (${brand.headquarters}): ${brand.priceBandHeadline}, ${brand.rviaStatus}, ${brand.chassisPlatforms}, verified specs & buyer alternatives.`,
    path: `/brands/${brand.slug}`,
    image: "/images/heroes/sprinter-sunset-pines-camp-hero-og-1200x630.jpg",
    imageAlt: `${brand.name} camper vans and 4x4 RVs specification and pricing overview on Starry Van`,
  });
}

export default async function BrandHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = resolveBrandHubData(slug);
  if (!resolved) notFound();

  const {
    brand,
    verifiedModels,
    unverifiedMarketModels,
    matchups,
    relatedPosts,
  } = resolved;

  const pageUrl = `${ORIGIN}/brands/${brand.slug}`;
  const brandEntityId = entityId(brand.entityKey);
  const trackedOfficialUrl = buildTrackedBuilderUrl(
    brand.websiteUrl,
    `brand-${brand.slug}`
  );

  const pivotPlan = brand.pivotModelSlug
    ? getFeelFeltFoundPivotForModel(brand.pivotModelSlug)
    : null;

  const compareIds = verifiedModels.slice(0, 3).map((m) => m.van.id);
  const compareHref =
    compareIds.length >= 2
      ? `/compare?vans=${compareIds.join(",")}`
      : compareIds.length === 1
        ? `/compare?vans=${compareIds[0]}`
        : "/compare";

  const listItems = [
    ...verifiedModels.map((m) => ({
      name: formatVanName(m.van.maker, m.van.name),
      url: `${ORIGIN}/models/${m.van.id}`,
    })),
    ...relatedPosts.slice(0, 6).map((p) => ({
      name: p.title,
      url: `${ORIGIN}/blog/${p.slug}`,
    })),
  ];

  const jsonLd = buildPageGraph([
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${brand.name} Camper Vans & 4x4 RVs — Verified Specs, Pricing & Comparisons`,
      description: brand.overview,
      isPartOf: websiteRef,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${ORIGIN}/images/heroes/sprinter-sunset-pines-camp-hero-og-1200x630.jpg`,
      },
      about: { "@id": brandEntityId },
      ...(listItems.length > 0 ? { mainEntity: { "@id": `${pageUrl}#list` } } : {}),
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    resolveEntity(brand.entityKey),
    ...(listItems.length > 0
      ? [
          {
            "@type": "ItemList",
            "@id": `${pageUrl}#list`,
            name: `${brand.name} Verified Models & Buying Guides on Starry Van`,
            numberOfItems: listItems.length,
            itemListElement: listItems.map((item, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: item.name,
              url: item.url,
            })),
          },
        ]
      : []),
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      isPartOf: { "@id": `${pageUrl}#webpage` },
      mainEntity: brand.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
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
          name: brand.name,
          item: pageUrl,
        },
      ],
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* ─── Band 1: Brand Engineering Crown ─── */}
      <header className="relative z-10 bg-basalt-deep text-chalk border-b border-white/14 pt-28 pb-14 md:pt-34 md:pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-chalk/70 mb-6"
          >
            <Link href="/" className="hover:text-champagne transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/market"
              className="hover:text-champagne transition-colors"
            >
              Market Index
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-champagne">{brand.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase px-3 py-1 bg-alpine/30 text-alpine-bright border border-alpine-bright/30">
                  {brand.channelType}
                </span>
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-3 py-1 bg-white/8 text-champagne border border-white/14">
                  {brand.rviaStatus}
                </span>
              </div>

              <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-chalk leading-[0.95]">
                {brand.name} Camper Vans &amp; 4x4 RVs
              </h1>

              <p className="text-base sm:text-lg text-chalk/85 leading-relaxed max-w-3xl">
                {brand.overview}
              </p>

              <div className="bg-basalt border-l-[3px] border-signal px-5 py-4 rounded-xs text-sm sm:text-base text-chalk/90 leading-relaxed max-w-3xl">
                <strong className="text-champagne font-semibold">
                  Real-World Buying Note:{" "}
                </strong>
                {brand.buyingPosture}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#buyer-concierge"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-signal hover:bg-signal-hover text-chalk font-mono text-xs font-bold tracking-[0.16em] uppercase rounded-xs transition-colors"
                >
                  Check Real Pricing &amp; Build Slots →
                </a>
                <Link
                  href={compareHref}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white/8 hover:bg-white/14 text-chalk border border-white/18 font-mono text-xs font-semibold tracking-[0.16em] uppercase rounded-xs transition-colors"
                >
                  Compare Specs Side-by-Side
                </Link>
                {brand.linkedBuilderSlug && (
                  <Link
                    href={`/builders/${brand.linkedBuilderSlug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-alpine/25 hover:bg-alpine/40 text-alpine-bright border border-alpine-bright/35 font-mono text-xs font-semibold tracking-[0.16em] uppercase rounded-xs transition-colors"
                  >
                    {brand.linkedBuilderLabel ?? "View Local PNW Partner"} →
                  </Link>
                )}
              </div>
            </div>

            {/* Key Brand Fact Card */}
            <aside className="lg:col-span-4 bg-basalt border border-white/14 rounded-sm p-6 space-y-4">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne">
                Manufacturer Snapshot
              </p>
              <dl className="space-y-3 text-sm">
                <div className="border-b border-white/10 pb-3">
                  <dt className="font-mono text-[10px] tracking-[0.16em] uppercase text-chalk/60">
                    Headquarters
                  </dt>
                  <dd className="text-chalk font-medium mt-0.5">
                    {brand.headquarters}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="font-mono text-[10px] tracking-[0.16em] uppercase text-chalk/60">
                    Published Price Band
                  </dt>
                  <dd className="text-champagne font-semibold mt-0.5">
                    {brand.priceBandHeadline}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="font-mono text-[10px] tracking-[0.16em] uppercase text-chalk/60">
                    Chassis Platforms
                  </dt>
                  <dd className="text-chalk/90 mt-0.5">
                    {brand.chassisPlatforms}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="font-mono text-[10px] tracking-[0.16em] uppercase text-chalk/60">
                    Certification &amp; Financing
                  </dt>
                  <dd className="text-chalk/90 mt-0.5">{brand.rviaStatus}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.16em] uppercase text-chalk/60">
                    Manufacturer Source
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={trackedOfficialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-champagne hover:text-signal underline underline-offset-4 font-mono text-xs"
                    >
                      {brand.websiteUrl.replace(/^https?:\/\/(www\.)?/, "")} ↗
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </header>

      {/* ─── Band 2: Verified Models & Comparisons ─── */}
      <main className="bg-sandstone text-ink py-14 md:py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          {verifiedModels.length > 0 && (
            <section aria-labelledby="verified-lineup-heading" className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-ink/12 pb-5">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-signal mb-1.5">
                    Primary-Source Verified Lineup
                  </p>
                  <h2
                    id="verified-lineup-heading"
                    className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-ink"
                  >
                    {verifiedModels.length} Verified {brand.name}{" "}
                    {verifiedModels.length === 1 ? "Model" : "Models"}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={compareHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-basalt-deep hover:bg-basalt text-chalk font-mono text-xs font-semibold tracking-[0.15em] uppercase rounded-xs transition-colors"
                  >
                    Compare Side-by-Side →
                  </Link>
                  <Link
                    href="/systems/payload-calculator"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-chalk border border-ink/18 text-ink font-mono text-xs font-semibold tracking-[0.15em] uppercase rounded-xs transition-colors"
                  >
                    Check Wet-Weight Payload
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {verifiedModels.map(({ van, mp }) => (
                  <ShowroomRigCard
                    key={van.id}
                    van={van}
                    modelYear={mp.ledger.modelYear}
                    tagline={mp.tagline}
                    telemetry={getVerifiedTelemetry(van.id)}
                    surface="light"
                  />
                ))}
              </div>
            </section>
          )}

          {unverifiedMarketModels.length > 0 && (
            <section
              aria-labelledby="additional-census-heading"
              className="bg-white border border-ink/14 rounded-sm p-6 sm:p-8 space-y-5"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-ink/60 mb-1">
                  Additional Market Index Models
                </p>
                <h2
                  id="additional-census-heading"
                  className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink"
                >
                  Other {brand.name} Models in Our 116-Rig Market Census
                </h2>
                <p className="text-sm text-ink/75 mt-1">
                  Listed in our market index for buyer awareness; request a full
                  primary-source comparison check below before signing on a lot
                  unit.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {unverifiedMarketModels.map((m) => (
                  <div
                    key={m.id}
                    className="border border-ink/12 bg-sandstone/45 px-4 py-3 rounded-xs flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-semibold text-ink">
                        {brand.name} {m.name}
                      </p>
                      {m.chassis && (
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/65">
                          {m.chassis} Chassis
                        </p>
                      )}
                    </div>
                    <a
                      href="#buyer-concierge"
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-signal hover:underline shrink-0"
                    >
                      Ask Specs →
                    </a>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Head-to-Head Matchups + Buying Guides */}
          {(matchups.length > 0 || relatedPosts.length > 0) && (
            <section
              aria-labelledby="guides-and-comparisons-heading"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {matchups.length > 0 && (
                <div className="bg-white border border-ink/14 rounded-sm p-6 sm:p-8 space-y-4">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-signal">
                    Head-to-Head Spec Matchups
                  </p>
                  <h2
                    id="guides-and-comparisons-heading"
                    className="font-display font-extrabold uppercase text-2xl text-ink"
                  >
                    {brand.name} vs. Direct Competitors
                  </h2>
                  <ul className="divide-y divide-ink/10">
                    {matchups.map((m) => (
                      <li key={m.slug} className="py-3 first:pt-0 last:pb-0">
                        <Link
                          href={`/compare/${m.slug}`}
                          className="group flex items-center justify-between gap-3 text-sm sm:text-base font-semibold text-ink hover:text-signal transition-colors"
                        >
                          <span>{m.shortLabel}</span>
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-signal group-hover:translate-x-0.5 transition-transform"
                          >
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedPosts.length > 0 && (
                <div className="bg-white border border-ink/14 rounded-sm p-6 sm:p-8 space-y-4">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-alpine">
                    Engineering &amp; Buying Guides
                  </p>
                  <h2 className="font-display font-extrabold uppercase text-2xl text-ink">
                    {brand.name} Reviews &amp; Deep Dives
                  </h2>
                  <ul className="divide-y divide-ink/10">
                    {relatedPosts.slice(0, 8).map((p) => (
                      <li key={p.slug} className="py-3 first:pt-0 last:pb-0">
                        <Link
                          href={`/blog/${p.slug}`}
                          className="group block space-y-1"
                        >
                          <p className="text-sm sm:text-base font-semibold text-ink group-hover:text-signal transition-colors">
                            {p.title}
                          </p>
                          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/60">
                            {p.category} · {p.readTime}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Feel-Felt-Found Premier System Builder Alternatives on Mass-Market Brands */}
          {pivotPlan && (
            <FeelFeltFoundPivotCard
              plan={pivotPlan}
              campaign={`brand-${brand.slug}`}
            />
          )}

          {/* Live Buyer Concierge & Quote Check Form (mark@starryvan.com) */}
          <section id="buyer-concierge" className="scroll-mt-24">
            <BuyerConciergeCard
              modelSlug={verifiedModels[0]?.van.id}
              modelDisplayName={
                verifiedModels[0]
                  ? formatVanName(
                      verifiedModels[0].van.maker,
                      verifiedModels[0].van.name
                    )
                  : `${brand.name} Rig`
              }
              sourceRoute={`/brands/${brand.slug}`}
            />
          </section>

          {/* Frequently Asked Questions (100% DOM parity with FAQPage JSON-LD) */}
          <section
            aria-labelledby="brand-faq-heading"
            className="bg-white border border-ink/14 rounded-sm p-6 sm:p-8 space-y-5"
          >
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-signal mb-1">
                Buyer Questions
              </p>
              <h2
                id="brand-faq-heading"
                className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink"
              >
                {brand.name} Frequently Asked Questions
              </h2>
            </div>

            <div className="divide-y divide-ink/12">
              {brand.faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="group py-4 first:pt-0 last:pb-0"
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-base sm:text-lg text-ink">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-signal text-lg shrink-0"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 text-sm sm:text-base text-ink/80 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
