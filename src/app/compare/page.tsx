import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  formatVanName,
  vans,
  VEHICLE_TYPE_SHORT_LABELS,
  type CapabilityLevel,
  type BuildQuality,
  type VanModel,
} from "@/lib/vans";
import { MODEL_COUNT } from "@/lib/market";
import { COMPARE_PROFILES } from "@/lib/compare-data";
import { COMPARE_MATCHUPS } from "@/lib/compare-matchups";
import CompareWorkbench from "@/components/CompareWorkbench";
import PageHeroBanner from "@/components/PageHeroBanner";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";

const PAGE_TITLE =
  "Compare Class B Vans & 4x4 Expedition Crossovers (2026–2027 Specs) | Starry Van";
const PAGE_DESCRIPTION =
  `Interactive side-by-side comparison across ${vans.length} manufacturer-verified models (19 Class B vans + 8 zero-slide 4x4 crossovers & expedition trucks): Winnebago Revel & EKKO, AEONrv, Tiffin Open Trail, Storyteller MODE & GXV HILT, Rossmönster Baja, Supertramp Paragon, Remote Vans, and Ford Transit AWD coaches.`;
const HERO_ALT =
  "Side-profile elevation of a high-roof Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van parked in the Sonoran Desert beside a giant Saguaro cactus";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/compare",
  image: "/images/heroes/sprinter-sonoran-saguaro-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
});

const offRoadColors: Record<CapabilityLevel, string> = {
  Low: "text-red-400 bg-red-950/40",
  Moderate: "text-yellow-400 bg-yellow-950/40",
  High: "text-forest-400 bg-forest-900/40",
  "Very High": "text-forest-400 bg-forest-900/60",
};

const buildQualityColors: Record<BuildQuality, string> = {
  Budget: "text-sand-400",
  "Mid-Range": "text-sand-300",
  Premium: "text-earth-400",
  Luxury: "text-yellow-400",
};

const jsonLd = buildPageGraph([
  {
    "@type": "CollectionPage",
    "@id": `${ORIGIN}/compare#webpage`,
    url: `${ORIGIN}/compare`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}/images/heroes/sprinter-sonoran-saguaro-hero-og-1200x630.jpg`,
    },
    breadcrumb: { "@id": `${ORIGIN}/compare#breadcrumb` },
    mainEntity: { "@id": `${ORIGIN}/compare#list` },
  },
  {
    "@type": "ItemList",
    "@id": `${ORIGIN}/compare#list`,
    name: "Manufacturer-Verified Class B Camper Van Comparison Pool",
    numberOfItems: vans.length,
    itemListElement: vans.map((van, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: formatVanName(van.maker, van.name),
      url: `${ORIGIN}/models/${van.id}`,
    })),
  },
  {
    "@type": "BreadcrumbList",
    "@id": `${ORIGIN}/compare#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "Compare Vans",
        item: `${ORIGIN}/compare`,
      },
    ],
  },
]);

function LedgerSummaryTable({
  heading,
  eyebrow,
  models,
}: {
  heading: string;
  eyebrow: string;
  models: VanModel[];
}) {
  return (
    <div className="mb-14 last:mb-0">
      <p className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-2">
        {eyebrow}
      </p>
      <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-6">
        {heading}
      </h2>

      <div className="overflow-x-auto rounded-lg border border-charcoal-700">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="bg-charcoal-800 border-b border-charcoal-700">
              <th className="text-left p-4 font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
                Model
              </th>
              <th className="text-left p-4 font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
                Starting Price
              </th>
              <th className="text-left p-4 font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
                AWD / 4x4
              </th>
              <th className="text-left p-4 font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
                Off-Road
              </th>
              <th className="text-left p-4 font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
                Sleeps
              </th>
              <th className="text-left p-4 font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
                Season Rating
              </th>
              <th className="text-left p-4 font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
                Build Tier
              </th>
              <th className="text-left p-4 font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
                Chassis
              </th>
            </tr>
          </thead>
          <tbody>
            {models.map((van, i) => (
              <tr
                key={van.id}
                className={`border-b border-charcoal-700 last:border-b-0 ${
                  i % 2 === 0 ? "bg-charcoal-900/50" : "bg-charcoal-800/30"
                }`}
              >
                <td className="p-4">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span
                      className={`font-display text-[9px] font-bold tracking-widest uppercase px-1.5 py-0.5 rounded border ${
                        van.vehicleType === "crossover-truck"
                          ? "bg-earth-900/50 border-earth-600 text-earth-300"
                          : "bg-charcoal-800 border-charcoal-600 text-sand-300"
                      }`}
                    >
                      {VEHICLE_TYPE_SHORT_LABELS[van.vehicleType]}
                    </span>
                    {van.orderStatus === "production-hiatus" && (
                      <span className="font-display text-[9px] font-bold tracking-widest uppercase px-1.5 py-0.5 rounded border bg-amber-950/70 border-amber-500/80 text-amber-300">
                        Orders Paused
                      </span>
                    )}
                  </div>
                  <p className="font-display font-bold text-sm text-sand-100">
                    <Link
                      href={`/models/${van.id}`}
                      className="underline decoration-charcoal-600 underline-offset-4 hover:text-earth-300 transition-colors"
                    >
                      {van.name}
                    </Link>
                  </p>
                  <p className="text-xs text-sand-400">{van.maker}</p>
                </td>
                <td className="p-4 text-sm text-earth-300 font-semibold">
                  {van.priceRange}
                </td>
                <td className="p-4">
                  <span
                    className={`inline-block text-xs font-bold px-2 py-0.5 rounded ${
                      van.has4x4
                        ? "text-forest-400 bg-forest-900/40"
                        : "text-sand-400 bg-charcoal-700"
                    }`}
                  >
                    {van.has4x4 ? "Yes" : "No"}
                  </span>
                </td>
                <td className="p-4">
                  <span
                    className={`inline-block text-xs font-bold px-2 py-0.5 rounded ${offRoadColors[van.offRoadCapability]}`}
                  >
                    {van.offRoadCapability}
                  </span>
                </td>
                <td className="p-4 text-sm text-sand-200">
                  {van.sleepsDisplay}
                </td>
                <td className="p-4 text-sm text-sand-300">
                  {van.winterRating}
                </td>
                <td className="p-4">
                  <span
                    className={`text-sm font-semibold ${buildQualityColors[van.buildQuality]}`}
                  >
                    {van.buildQuality}
                  </span>
                </td>
                <td className="p-4 text-sm text-sand-400">{van.chassis}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ComparePage() {
  const classBVans = vans.filter((v) => v.vehicleType === "class-b-van");
  const crossoverTrucks = vans.filter(
    (v) => v.vehicleType === "crossover-truck"
  );
  const classBMatchups = COMPARE_MATCHUPS.filter(
    (m) => m.category === "class-b-van"
  );
  const crossoverMatchups = COMPARE_MATCHUPS.filter(
    (m) => m.category !== "class-b-van"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Compare Vans"
          eyebrow="Side-by-Side Spec Engine"
          title="Compare Class B Vans & 4x4 Crossovers"
          subtitle={`Select any 2 or 3 of our ${vans.length} verified models below—19 steel-body Class B vans plus 8 zero-slide 4x4 crossovers & expedition trucks—to compare manufacturer-published pricing, body width, garage door clearance, water tanks, lithium capacity, and four-season plumbing side by side.`}
          imageSrc="/images/heroes/sprinter-sonoran-saguaro-hero.webp"
          imageAlt={HERO_ALT}
          objectPosition="center 58%"
          textSide="left"
          unoptimized
        />

        {/* Interactive Side-by-Side Comparison Engine + 12-Model Cards */}
        <Suspense
          fallback={
            <div className="py-12 px-6 max-w-7xl mx-auto text-sand-300 text-sm">
              Loading interactive specification comparison matrix…
            </div>
          }
        >
          <CompareWorkbench profiles={COMPARE_PROFILES} />
        </Suspense>

        {/* Clean Two-Column Head-to-Head Dossier Directory (Class B vs. 4x4 Class C) */}
        <section className="py-14 px-6 bg-charcoal-900 border-t border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-2">
                  Dedicated Head-to-Head Dossiers
                </p>
                <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100">
                  12 Most-Cross-Shopped Buyer Rivalries
                </h2>
              </div>
              <Link
                href="/systems/payload-calculator"
                className="text-xs font-display font-bold uppercase tracking-wider text-earth-400 hover:text-earth-300 underline"
              >
                Check Real 4-Adult &amp; Full-Water Payload Math &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-charcoal-950/70 border border-charcoal-700 rounded-2xl p-6">
                <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-sand-400 mb-4">
                  Class B Camper Van Matchups ({classBMatchups.length})
                </p>
                <div className="space-y-2.5">
                  {classBMatchups.map((m) => (
                    <Link
                      key={m.slug}
                      href={`/compare/${m.slug}`}
                      className="flex items-center justify-between gap-3 bg-charcoal-900 border border-charcoal-800 hover:border-earth-500 rounded-xl px-4 py-3 transition-colors group"
                    >
                      <div>
                        <span className="font-display font-bold text-sm text-sand-100 group-hover:text-earth-300 transition-colors block">
                          {m.shortLabel}
                        </span>
                        <span className="text-xs text-sand-400">
                          {m.eyebrow}
                        </span>
                      </div>
                      <span className="font-display font-bold text-xs text-earth-400 shrink-0">
                        Read &rarr;
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-charcoal-950/70 border border-earth-800/60 rounded-2xl p-6">
                <p className="font-display font-bold text-[11px] tracking-[0.22em] uppercase text-earth-300 mb-4">
                  4x4 Class C Crossover &amp; Expedition Matchups (
                  {crossoverMatchups.length})
                </p>
                <div className="space-y-2.5">
                  {crossoverMatchups.map((m) => (
                    <Link
                      key={m.slug}
                      href={`/compare/${m.slug}`}
                      className="flex items-center justify-between gap-3 bg-charcoal-900 border border-charcoal-800 hover:border-earth-500 rounded-xl px-4 py-3 transition-colors group"
                    >
                      <div>
                        <span className="font-display font-bold text-sm text-sand-100 group-hover:text-earth-300 transition-colors block">
                          {m.shortLabel}
                        </span>
                        <span className="text-xs text-sand-400">
                          {m.eyebrow}
                        </span>
                      </div>
                      <span className="font-display font-bold text-xs text-earth-400 shrink-0">
                        Read &rarr;
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Server-Rendered Separate Quick Reference Ledgers (Class B vs. Class C) */}
        <section className="py-16 px-6 bg-charcoal-950 border-t border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <LedgerSummaryTable
              eyebrow="Class B Pool Ledger"
              heading={`All ${classBVans.length} Verified Class B Camper Vans at a Glance`}
              models={classBVans}
            />
            <LedgerSummaryTable
              eyebrow="4x4 Class C & Expedition Pool Ledger"
              heading={`All ${crossoverTrucks.length} Verified Compact 4x4 Class C & Expedition Trucks`}
              models={crossoverTrucks}
            />
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 bg-charcoal-900 text-center">
          <p className="font-display text-earth-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Not Sure Which Two to Pick?
          </p>
          <h2 className="font-display font-black text-3xl md:text-4xl text-sand-100 mb-6">
            Let our 8-question matcher narrow the field.
          </h2>
          <p className="text-sand-300 text-lg max-w-xl mx-auto mb-8">
            Filter by real budget ceilings, sleeping berths, enclosed bathroom
            needs, and winter plans in sixty seconds.
          </p>
          <Link
            href="/find-my-van"
            className="inline-block px-8 py-4 font-display font-bold text-sm tracking-widest uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
          >
            Take the Match Quiz
          </Link>
          <p className="text-sand-400 mt-8">
            Shopping a custom builder or model outside these {vans.length}?{" "}
            <Link
              href="/builders"
              className="text-earth-400 underline hover:text-earth-300"
            >
              Explore verified PNW custom builders
            </Link>{" "}
            or{" "}
            <Link
              href="/market"
              className="text-earth-400 underline hover:text-earth-300"
            >
              browse all {MODEL_COUNT} models in the Market Index
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
