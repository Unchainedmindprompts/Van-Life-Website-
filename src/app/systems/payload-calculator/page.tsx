import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ORIGIN } from "@/lib/business";
import {
  FRESH_WATER_LBS_PER_GAL,
  PAYLOAD_CITATIONS,
  PAYLOAD_FAQS,
  PAYLOAD_PROFILES,
} from "@/lib/payload-calculator";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import { VEHICLE_TYPE_SHORT_LABELS } from "@/lib/vans";
import PageHeroBanner from "@/components/PageHeroBanner";
import PayloadCalculator from "@/components/PayloadCalculator";

const PAGE_TITLE =
  "Camper Van Payload (OCCC), GVWR & Fresh Water Weight Calculator (2026–2027) | Starry Van";
const PAGE_DESCRIPTION =
  "Interactive Class B camper van and 4x4 Class C crossover payload (OCCC) calculator: test real 2-to-4-passenger weight, full fresh-water tank weight (8.34 lbs/gal), e-bikes, and aftermarket armor against verified 9,050–19,500 lb GVWR specs across 27 models.";
const HERO_ALT =
  "Close-up of a matte-black alloy van wheel and all-terrain tire showing a heavy-duty front coilover strut spring and aluminum piggyback shock damper supporting a loaded adventure camper van";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/systems/payload-calculator",
  image: "/images/heroes/van-suspension-upgrade-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
  keywords: [
    "camper van payload calculator",
    "Class B RV OCCC calculator",
    "Sprinter 2500 AWD payload capacity",
    "Winnebago Revel OCCC payload",
    "Winnebago EKKO payload capacity",
    "AEONrv payload capacity",
    "RV fresh water weight calculator",
  ],
});

const PAGE_URL = `${ORIGIN}/systems/payload-calculator`;

const jsonLd = buildPageGraph([
  {
    "@type": "WebPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}/images/heroes/van-suspension-upgrade-hero-og-1200x630.jpg`,
    },
    breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
  },
  {
    "@type": "FAQPage",
    "@id": `${PAGE_URL}#faq`,
    mainEntity: PAYLOAD_FAQS.map((faq) => ({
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
    "@id": `${PAGE_URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "Van Systems",
        item: `${ORIGIN}/systems`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Payload & Wet-Weight Calculator",
        item: PAGE_URL,
      },
    ],
  },
]);

export default function PayloadCalculatorPage() {
  const classBProfiles = PAYLOAD_PROFILES.filter(
    (p) => p.vehicleType === "class-b-van"
  );
  const crossoverProfiles = PAYLOAD_PROFILES.filter(
    (p) => p.vehicleType === "crossover-truck"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Payload & Wet-Weight Calculator"
          parentCrumb={{ label: "Van Systems", href: "/systems" }}
          eyebrow="49 CFR § 571.110 OCCC Math · 27 Verified Models"
          title="Real Camper Van Payload (OCCC) & Wet-Weight Calculator."
          subtitle={
            <p>
              Most camper van brochures advertise{" "}
              <strong className="text-sand-100">
                &ldquo;Sleeps 4&rdquo; and 30–120 gallon water tanks
              </strong>{" "}
              while hiding curb weight. Test real passenger weight, fresh water
              at {FRESH_WATER_LBS_PER_GAL} lbs/gal, hitch e-bikes, and bolt-on
              armor against verified GVWR ceilings before you buy.
            </p>
          }
          imageSrc="/images/heroes/van-suspension-upgrade-hero.webp"
          imageAlt={HERO_ALT}
          objectPosition="center center"
          textSide="left"
          unoptimized
        >
          <div className="flex flex-wrap gap-3">
            <a
              href="#payload-calculator"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors shadow-lg shadow-black/35"
            >
              Run Your Payload Math &darr;
            </a>
            <a
              href="#gvwr-ledger"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-950/80 hover:bg-charcoal-800 border border-sand-200/45 text-sand-100 rounded-lg transition-colors backdrop-blur-xs"
            >
              27-Model GVWR &amp; Water Weight Table &darr;
            </a>
          </div>
        </PageHeroBanner>

        {/* Band 1: Interactive Calculator */}
        <section className="py-12 px-4 sm:px-6 bg-charcoal-950 border-b border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-charcoal-700 bg-charcoal-900 p-8 text-sand-300 text-sm">
                  Loading interactive camper van payload calculator…
                </div>
              }
            >
              <PayloadCalculator />
            </Suspense>
          </div>
        </section>

        {/* Band 2: Warm Sunlit Sand 27-Model GVWR & Full Fresh-Water Weight Ledger */}
        <section
          id="gvwr-ledger"
          className="py-16 px-4 sm:px-6 bg-[#f6f1e7] text-charcoal-900 border-b border-sand-300"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-8">
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-700 mb-2">
                Verified Chassis Weight &amp; Fluid Physics Ledger
              </p>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-charcoal-950 leading-tight mb-3">
                GVWR, Full Water Weight &amp; Payload Disclosure Across All 27
                Models
              </h2>
              <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
                Every GVWR and fresh-water figure below comes directly from our
                manufacturer fact ledgers. Where a brand publishes official OCCC
                payload on its national spec sheet (such as{" "}
                <strong>AEONrv</strong> and{" "}
                <strong>Supertramp Megatron</strong>), we cite it directly;
                where brands print OCCC only on individual VIN door-jamb yellow
                stickers, we state that transparently.
              </p>
            </div>

            {[
              {
                title: `Class B Camper Vans (${classBProfiles.length} Verified Models)`,
                rows: classBProfiles,
              },
              {
                title: `Compact 4x4 Class C Crossovers & Expedition Trucks (${crossoverProfiles.length} Verified Models)`,
                rows: crossoverProfiles,
              },
            ].map((group) => (
              <div key={group.title} className="mb-10 last:mb-0">
                <h3 className="font-display font-bold text-sm tracking-wider uppercase text-earth-800 mb-3">
                  {group.title}
                </h3>
                <div className="overflow-x-auto rounded-xl border border-sand-300 bg-white shadow-xs">
                  <table className="w-full min-w-[780px] text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-charcoal-900 text-sand-100 font-display text-[11px] uppercase tracking-wider">
                        <th scope="col" className="px-4 py-3.5">
                          Model
                        </th>
                        <th scope="col" className="px-3.5 py-3.5">
                          Chassis &amp; Drive
                        </th>
                        <th scope="col" className="px-3.5 py-3.5">
                          Verified GVWR
                        </th>
                        <th scope="col" className="px-3.5 py-3.5">
                          100% Fresh Water Weight
                        </th>
                        <th scope="col" className="px-3.5 py-3.5">
                          OEM Payload (OCCC) Disclosure
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sand-200">
                      {group.rows.map((p, idx) => (
                        <tr
                          key={p.id}
                          className={
                            idx % 2 === 0 ? "bg-white" : "bg-sand-100/45"
                          }
                        >
                          <td className="px-4 py-3.5 align-top">
                            <span className="inline-block font-display text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-sand-200 text-charcoal-800 mb-1">
                              {VEHICLE_TYPE_SHORT_LABELS[p.vehicleType]}
                            </span>
                            <Link
                              href={`/models/${p.id}`}
                              className="block font-display font-bold text-charcoal-950 hover:text-earth-700 underline decoration-sand-400 underline-offset-2"
                            >
                              {p.displayName}
                            </Link>
                            <span className="text-xs text-charcoal-600">
                              {p.priceRange} · Sleeps {p.sleepsDisplay}
                            </span>
                          </td>
                          <td className="px-3.5 py-3.5 text-charcoal-800 align-top">
                            {p.chassis}
                            <span className="block text-xs text-charcoal-600 mt-0.5">
                              {p.drive}
                            </span>
                          </td>
                          <td className="px-3.5 py-3.5 font-semibold text-charcoal-950 align-top">
                            {p.gvwrDisplay}
                          </td>
                          <td className="px-3.5 py-3.5 text-charcoal-900 align-top">
                            {p.freshWaterGal !== null ? (
                              <>
                                <strong>{p.fullFreshWaterLbs} lbs</strong>
                                <span className="block text-xs text-charcoal-600">
                                  ({p.freshWaterDisplay} × {FRESH_WATER_LBS_PER_GAL} lbs)
                                </span>
                              </>
                            ) : (
                              <span className="text-charcoal-500 italic">
                                Not published
                              </span>
                            )}
                          </td>
                          <td className="px-3.5 py-3.5 text-xs text-charcoal-700 align-top leading-relaxed">
                            {p.publishedOcccNote ? (
                              <strong className="text-forest-800">
                                {p.publishedOcccNote}
                              </strong>
                            ) : (
                              <span>
                                VIN yellow door-jamb sticker only (calculator
                                baseline: ~
                                {p.defaultStickerOcccLbs.toLocaleString("en-US")}{" "}
                                lbs)
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Band 3: FAQs & Primary Regulatory / Chassis Citations */}
        <section className="py-16 px-6 bg-charcoal-900">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4 mb-14">
              {PAYLOAD_FAQS.map((faq, i) => (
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

            <div className="bg-charcoal-950 border border-charcoal-700 rounded-2xl p-6">
              <h2 className="font-display font-bold text-xs tracking-[0.22em] uppercase text-earth-400 mb-4">
                Primary Federal Standards &amp; Manufacturer Chassis Sources
              </h2>
              <ul className="space-y-2.5 text-sm">
                {PAYLOAD_CITATIONS.map((c) => (
                  <li key={c.url}>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sand-200 hover:text-earth-300 underline"
                    >
                      {c.name} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
