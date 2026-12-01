import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { vans } from "@/lib/vans";
import type { CapabilityLevel, BuildQuality } from "@/lib/vans";
import { COMPARE_PROFILES } from "@/lib/compare-data";
import CompareWorkbench from "@/components/CompareWorkbench";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";

const PAGE_TITLE =
  "Compare Class B Camper Vans Side-by-Side (2026–2027 Specs) | Starry Van";
const PAGE_DESCRIPTION =
  "Interactive side-by-side Class B camper van comparison engine: compare Winnebago Revel, Storyteller Overland MODE, Winnebago Travato, Solis, Thor Sequence, Grech Terreno, Airstream Interstate, and Remote Vans across verified manufacturer specs.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/compare",
  image: "/images/chassis-comparison.png",
  imageAlt:
    "Class B camper van chassis standing height and width comparison chart across Mercedes Sprinter, Ford Transit, and Ram ProMaster",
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
      url: `${ORIGIN}/images/chassis-comparison.png`,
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
      name: `${van.maker} ${van.name}`,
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

export default function ComparePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        {/* Page Header */}
        <section className="relative py-20 px-6 border-b border-charcoal-700 overflow-hidden bg-charcoal-950">
          <Image
            src="/tire-tread.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/75 via-charcoal-950/65 to-charcoal-950/90" />
          <div className="relative z-10 max-w-7xl mx-auto">
            <nav className="flex items-center gap-2 text-xs text-sand-400 mb-6">
              <Link href="/" className="hover:text-earth-300 transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-sand-200">Compare Vans</span>
            </nav>
            <p className="font-display text-earth-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Side-by-Side Spec Engine
            </p>
            <h1 className="font-display font-black text-4xl md:text-5xl text-sand-100 leading-tight mb-4">
              Compare Class B Camper Vans
            </h1>
            <p className="text-sand-200 text-lg max-w-3xl leading-relaxed">
              Select any 2 or 3 verified Class B models below—or tap a popular
              matchup—to compare manufacturer-published pricing, chassis,
              drivetrain, water tanks, toilet type, lithium capacity, and
              four-season plumbing side by side.
            </p>
          </div>
        </section>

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

        {/* Server-Rendered All-12 Quick Reference Table */}
        <section className="py-16 px-6 bg-charcoal-950 border-t border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <p className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-2">
              Complete Pool Ledger
            </p>
            <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-10">
              All 12 Verified Models at a Glance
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
                  {vans.map((van, i) => (
                    <tr
                      key={van.id}
                      className={`border-b border-charcoal-700 last:border-b-0 ${
                        i % 2 === 0 ? "bg-charcoal-900/50" : "bg-charcoal-800/30"
                      }`}
                    >
                      <td className="p-4">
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
                      <td className="p-4 text-sm text-sand-400">
                        {van.chassis}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
            Shopping a builder or model outside these twelve?{" "}
            <Link
              href="/market"
              className="text-earth-400 underline hover:text-earth-300"
            >
              Browse all 81 Class B vans in the Market Index
            </Link>{" "}
            and request the next comparison.
          </p>
        </section>
      </div>
    </>
  );
}
