import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ORIGIN } from "@/lib/business";
import {
  FACTORY_SUSPENSION_BENCHMARKS,
  FOUNDER_SUSPENSION_CASE_STUDY,
  SUSPENSION_CITATIONS,
  SUSPENSION_FAQS,
  SUSPENSION_KITS,
} from "@/lib/suspension-kits";
import {
  getPartnerLinkProps,
  PARTNER_DISCLOSURE_TEXT,
} from "@/lib/partner-links";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import PageHeroBanner from "@/components/PageHeroBanner";
import SuspensionMatcher from "@/components/SuspensionMatcher";

const PAGE_TITLE =
  "Verified Camper Van Suspension, Anti-Sway & Wheel Upgrades (Sprinter, Transit & ProMaster) | Starry Van";
const PAGE_DESCRIPTION =
  "Engineering ledger, founder's 2013 Sprinter 3500 EXT Sportsmobile case study, and interactive sway/sag matcher comparing Agile Offroad Bilstein & RIP kits, Van Compass Stage 4.3 & Topo 2.0, SumoSprings, and Method 901/703 van wheels.";
const HERO_ALT =
  "Close-up of a matte-black alloy van wheel and all-terrain tire showing a golden-yellow front coilover strut spring and brushed aluminum piggyback shock damper inside the wheel well of a white adventure camper van";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/systems/van-suspension",
  image: "/images/heroes/van-suspension-upgrade-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
  keywords: [
    "Sprinter suspension upgrade",
    "Agile Offroad RIP kit vs Van Compass Stage 4.3",
    "Sprinter 3500 dually Fox 2.5 shocks",
    "Ford Transit AWD Van Compass Topo 2.0",
    "Ram ProMaster SumoSprings anti-sway",
    "Method 901 van dually wheels Sprinter",
    "Class B camper van crosswind sway fix",
  ],
});

const PAGE_URL = `${ORIGIN}/systems/van-suspension`;

const jsonLd = buildPageGraph([
  {
    "@type": "CollectionPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}/images/heroes/van-suspension-upgrade-hero-og-1200x630.jpg`,
    },
    image: [
      {
        "@type": "ImageObject",
        url: `${ORIGIN}/images/suspension/sprinter-3500-before-stock-suspension-steel-wheels.webp`,
        caption:
          "Before upgrade: 2013 Mercedes-Benz Sprinter 3500 170 EXT Sportsmobile on stock suspension and silver steel dually wheels with nose-down rake.",
      },
      {
        "@type": "ImageObject",
        url: `${ORIGIN}/images/suspension/sprinter-3500-after-agile-coilover-method-901-golden-hour.webp`,
        caption:
          "After upgrade: 2013 Sprinter 3500 EXT lifted ~1.5–2.0 inches up front with Agile Bilstein coilovers, Fox 2.5 rear shocks, and matte-black Method 901 dually wheels.",
      },
    ],
    breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    mainEntity: { "@id": `${PAGE_URL}#suspension-list` },
  },
  {
    "@type": "ItemList",
    "@id": `${PAGE_URL}#suspension-list`,
    name: "Verified Camper Van Suspension, Anti-Sway & Wheel Upgrade Paths",
    numberOfItems: SUSPENSION_KITS.length,
    itemListElement: SUSPENSION_KITS.map((kit, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Product",
        "@id": `${PAGE_URL}#${kit.slug}`,
        name: kit.name,
        image: `${ORIGIN}/images/heroes/van-suspension-upgrade-hero-og-1200x630.jpg`,
        description: `${kit.platformFit} · ${kit.liftLabel} · ${kit.dampingLabel}. Tradeoff: ${kit.honestTradeoff}`,
        category: "Camper Van Suspension & Wheel Hardware",
        brand: {
          "@type": "Brand",
          name: kit.brand,
          url: kit.brandUrl,
        },
        url: kit.sourceUrl,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: kit.partsLowUsd,
          highPrice: kit.partsHighUsd,
          offerCount: 1,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          url: kit.sourceUrl,
        },
      },
    })),
  },
  {
    "@type": "FAQPage",
    "@id": `${PAGE_URL}#faq`,
    mainEntity: SUSPENSION_FAQS.map((faq) => ({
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
        name: "Van Suspension, Anti-Sway & Wheels",
        item: PAGE_URL,
      },
    ],
  },
]);

export default function VanSuspensionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Van Suspension, Anti-Sway & Wheels"
          parentCrumb={{ label: "Van Systems", href: "/systems" }}
          eyebrow="Verified Chassis & Ride Control Ledger · Updated Dec 2026"
          title="Camper Van Suspension, Anti-Sway & Wheel Upgrades—Without Overbuying Lift."
          subtitle={
            <p>
              Six real-world upgrade paths for{" "}
              <strong className="text-sand-100">
                Mercedes-Benz Sprinter (2WD, AWD &amp; 3500 Dually), Ford
                Transit AWD, and Ram ProMaster FWD
              </strong>{" "}
              camper vans—grounded in Mark&apos;s own 24&apos; 2&quot; Sprinter
              3500 EXT Sportsmobile upgrade and honest garage-height math.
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
              href="#suspension-matcher"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors shadow-lg shadow-black/35"
            >
              Match Your Chassis &amp; Ride Fix &darr;
            </a>
            <a
              href="#founder-case-study"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-950/80 hover:bg-charcoal-800 border border-sand-200/45 text-sand-100 rounded-lg transition-colors backdrop-blur-xs"
            >
              Read Mark&apos;s Sprinter 3500 Case Study &darr;
            </a>
          </div>
        </PageHeroBanner>

        {/* Answer-First Physics Summary Band */}
        <section className="py-12 px-4 sm:px-6 bg-charcoal-950 border-b border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-xl bg-charcoal-900 border border-charcoal-700 p-5">
                <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-2">
                  1. Spring Rate Fixes Sag
                </p>
                <p className="text-sm text-sand-300 leading-relaxed">
                  Shocks cannot hold up a sagging tail. When permanent water
                  tanks, lithium banks, and cabinetry flatten commercial leaves
                  onto the bump stops, restore arch first with{" "}
                  <strong className="text-sand-100">
                    weight-matched leaf packs, Opti-Leaf, or SumoSprings
                  </strong>
                  .
                </p>
              </div>
              <div className="rounded-xl bg-charcoal-900 border border-charcoal-700 p-5">
                <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-2">
                  2. Valved Damping Kills Sway
                </p>
                <p className="text-sm text-sand-300 leading-relaxed">
                  Passing-semi crosswind push and diagonal driveway &ldquo;boat
                  rocking&rdquo; happen because stock commercial dampers are too
                  soft for a 10-ft center of gravity.{" "}
                  <strong className="text-sand-100">
                    Front coilovers + Fox 2.5 or Falcon 3.3 shocks
                  </strong>{" "}
                  stop cabin roll in one clean stroke.
                </p>
              </div>
              <div className="rounded-xl bg-charcoal-900 border border-charcoal-700 p-5">
                <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-2">
                  3. Wheels &amp; Legal GVWR Reality
                </p>
                <p className="text-sm text-sand-300 leading-relaxed">
                  Load-rated alloy wheels (Method 901/703) + CAT-scale LT tire
                  pressures sharpen steering feel—but remember:{" "}
                  <strong className="text-sand-100">
                    no suspension upgrade ever increases legal GVWR
                  </strong>{" "}
                  above the OEM door-jamb certification plate.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Founder's Real-World Rig Case Study — 4-Photo First-Party Gallery (Warm Sunlit Editorial Band) */}
        <section
          id="founder-case-study"
          className="py-16 px-4 sm:px-6 bg-[#f6f1e7] text-charcoal-900 border-b border-sand-300"
        >
          <div className="max-w-7xl mx-auto">
            <div className="rounded-2xl bg-white border border-sand-300 overflow-hidden shadow-sm p-6 sm:p-8 lg:p-10 space-y-8">
              {/* Header */}
              <div className="max-w-4xl">
                <span className="inline-block rounded bg-forest-900/15 text-forest-900 border border-forest-700/35 font-display text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 mb-2.5">
                  Founder-Tested First-Party Before &amp; After Case Study
                </span>
                <h2 className="font-display font-black text-2xl sm:text-4xl text-charcoal-950 leading-tight">
                  {FOUNDER_SUSPENSION_CASE_STUDY.vehicleTitle}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-earth-800 mt-1.5">
                  {FOUNDER_SUSPENSION_CASE_STUDY.lengthAndWeight} ·{" "}
                  ~1.5&quot;–2.0&quot; Front Ride-Height Gain · Better Ground
                  Clearance · Zero Sway
                </p>
              </div>

              {/* Top Row: Equal 16:9 BEFORE vs. AFTER Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {FOUNDER_SUSPENSION_CASE_STUDY.gallery
                  .slice(0, 2)
                  .map((photo) => (
                    <figure
                      key={photo.id}
                      className="rounded-xl overflow-hidden border border-sand-300 bg-[#faf6ee] flex flex-col"
                    >
                      <div className="relative aspect-video bg-charcoal-900">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <span
                          className={`absolute top-3 left-3 rounded px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.16em] uppercase shadow-md ${
                            photo.id === "after"
                              ? "bg-forest-900 text-sand-100 border border-forest-600/60"
                              : "bg-charcoal-950/90 text-sand-200 border border-sand-200/20"
                          }`}
                        >
                          {photo.badge}
                        </span>
                      </div>
                      <figcaption className="p-4 flex-1">
                        <p className="font-display font-bold text-sm text-charcoal-950 leading-snug">
                          {photo.title}
                        </p>
                        <p className="text-xs text-charcoal-700 leading-relaxed mt-1.5">
                          {photo.caption}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
              </div>

              {/* Bottom Row: 2 Wheel-Well Installation Detail Close-Ups */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {FOUNDER_SUSPENSION_CASE_STUDY.gallery
                  .slice(2, 4)
                  .map((photo) => (
                    <figure
                      key={photo.id}
                      className="rounded-xl overflow-hidden border border-sand-300 bg-[#faf6ee] flex flex-col sm:flex-row"
                    >
                      <div className="relative aspect-[4/3] sm:w-52 sm:aspect-auto shrink-0 bg-charcoal-900">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, 220px"
                        />
                      </div>
                      <figcaption className="p-4 flex flex-col justify-center">
                        <span className="font-display text-[10px] font-bold tracking-[0.18em] uppercase text-earth-800">
                          {photo.badge}
                        </span>
                        <p className="font-display font-bold text-sm text-charcoal-950 leading-snug mt-1">
                          {photo.title}
                        </p>
                        <p className="text-xs text-charcoal-700 leading-relaxed mt-1.5">
                          {photo.caption}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
              </div>

              {/* Symptoms + Installed Hardware + Verdict */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-sand-200">
                <div className="lg:col-span-5 space-y-4">
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-2">
                      Before Upgrade: Classic Extended-Dually Symptoms
                    </p>
                    <ul className="space-y-1.5 text-sm text-charcoal-700 list-disc pl-5">
                      {FOUNDER_SUSPENSION_CASE_STUDY.beforeSymptoms.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-charcoal-900 text-sand-100 p-4 border border-charcoal-700">
                    <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-earth-400">
                      Real-World Owner Verdict ·{" "}
                      {FOUNDER_SUSPENSION_CASE_STUDY.totalHardwareBand}
                    </p>
                    <p className="text-sm text-sand-200 leading-relaxed mt-1.5">
                      {FOUNDER_SUSPENSION_CASE_STUDY.verdict}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-charcoal-800 mb-2.5">
                    Exact Installed Hardware Stack
                  </p>
                  <div className="space-y-2.5">
                    {FOUNDER_SUSPENSION_CASE_STUDY.installedHardware.map(
                      (item) => {
                        const lp = getPartnerLinkProps(item.partnerKey);
                        return (
                          <div
                            key={item.product}
                            className="rounded-lg bg-[#faf6ee] border border-sand-300 p-3.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-display text-[10px] font-bold uppercase tracking-wider text-earth-800">
                                {item.position}
                              </span>
                              <span className="font-display text-xs font-bold text-charcoal-950">
                                {item.priceNote}
                              </span>
                            </div>
                            <p className="font-display font-bold text-sm text-charcoal-950 mt-0.5">
                              <a
                                href={lp.href}
                                target={lp.target}
                                rel={lp.rel}
                                className="underline decoration-earth-600/60 underline-offset-2 hover:text-earth-800"
                              >
                                {item.product}
                              </a>
                            </p>
                            <p className="text-xs text-charcoal-700 leading-relaxed mt-1">
                              {item.engineeringRole}
                            </p>
                          </div>
                        );
                      }
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Suspension Matcher Band */}
        <section className="py-12 px-4 sm:px-6 bg-charcoal-950 border-b border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <SuspensionMatcher />
          </div>
        </section>

        {/* 6-Kit Side-by-Side Comparison Matrix + Detailed Cards (Warm Editorial Band) */}
        <section
          id="suspension-matrix"
          className="py-16 px-4 sm:px-6 bg-[#f6f1e7] text-charcoal-900 border-b border-sand-300"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-8">
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-700 mb-2">
                Verified Hardware Ledger · 6 Upgrade Paths
              </p>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-charcoal-950 leading-tight mb-3">
                Sprinter, Ford Transit &amp; Ram ProMaster Suspension Kits
                Compared
              </h2>
              <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
                Every kit below separates parts cost from turnkey installed shop
                pricing, flags exact lift height for garage clearance, and
                states the honest tradeoff before you buy.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-sand-300 bg-white shadow-xs mb-10">
              <table className="w-full min-w-[860px] text-left border-collapse">
                <caption className="sr-only">
                  Comparison of 6 verified camper van suspension, anti-sway, and
                  heavy-duty wheel upgrades across chassis fitment, lift height,
                  damping hardware, parts cost, installed cost, and honest
                  tradeoffs.
                </caption>
                <thead>
                  <tr className="bg-charcoal-900 text-sand-100 font-display text-[11px] uppercase tracking-wider">
                    <th scope="col" className="px-4 py-3.5">
                      Upgrade Path &amp; Brand
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Chassis Fitment
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Lift Impact
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Core Hardware
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Parts / Installed Est.
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Honest Tradeoff
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-200 text-xs sm:text-sm">
                  {SUSPENSION_KITS.map((kit) => {
                    const lp = getPartnerLinkProps(kit.partnerKey);
                    return (
                      <tr
                        key={kit.slug}
                        className="hover:bg-[#faf6ee] transition-colors align-top"
                      >
                        <th
                          scope="row"
                          className="px-4 py-4 font-display font-bold text-charcoal-950"
                        >
                          <a
                            href={lp.href}
                            target={lp.target}
                            rel={lp.rel}
                            className="underline decoration-earth-600/60 underline-offset-2 hover:text-earth-800"
                          >
                            {kit.shortName}
                          </a>
                          <span className="block text-[11px] font-normal text-charcoal-600 mt-0.5">
                            {kit.brand}
                            {kit.founderTested ? " · Founder-Tested" : ""}
                          </span>
                        </th>
                        <td className="px-3.5 py-4 text-charcoal-800">
                          {kit.platformFit}
                        </td>
                        <td className="px-3.5 py-4 text-charcoal-800 font-medium">
                          {kit.liftLabel}
                        </td>
                        <td className="px-3.5 py-4 text-charcoal-700">
                          {kit.dampingLabel}
                        </td>
                        <td className="px-3.5 py-4 text-charcoal-900">
                          <span className="block font-semibold">
                            {kit.partsDisplay}
                          </span>
                          <span className="block text-[11px] text-charcoal-600 mt-0.5">
                            {kit.installedDisplay}
                          </span>
                        </td>
                        <td className="px-3.5 py-4 text-charcoal-700">
                          {kit.honestTradeoff}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Detailed 6-Kit Engineering Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SUSPENSION_KITS.map((kit) => {
                const lp = getPartnerLinkProps(kit.partnerKey);
                return (
                  <article
                    key={kit.slug}
                    id={kit.slug}
                    className="rounded-2xl bg-white border border-sand-300 p-6 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <span className="inline-block rounded bg-charcoal-900 text-earth-300 font-display text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5">
                          {kit.categoryLabel}
                        </span>
                        {kit.founderTested && (
                          <span className="inline-block rounded bg-forest-900/15 text-forest-900 border border-forest-700/35 font-display text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5">
                            Founder-Tested
                          </span>
                        )}
                      </div>

                      <h3 className="font-display font-black text-xl text-charcoal-950 leading-snug">
                        {kit.name}
                      </h3>
                      <p className="text-xs font-semibold text-earth-800 mt-1">
                        {kit.platformFit} · {kit.partsDisplay} (
                        {kit.installedDisplay})
                      </p>

                      <p className="text-sm text-charcoal-700 leading-relaxed mt-3">
                        {kit.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5 text-xs text-charcoal-800 list-disc pl-5">
                        {kit.keySpecs.map((spec) => (
                          <li key={spec}>{spec}</li>
                        ))}
                      </ul>

                      <div className="mt-4 rounded-lg bg-[#faf6ee] border border-sand-200 p-3 text-xs text-charcoal-700 leading-relaxed">
                        <strong className="text-charcoal-950">
                          Honest Tradeoff:
                        </strong>{" "}
                        {kit.honestTradeoff}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-sand-200 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[11px] text-charcoal-600 max-w-xs">
                        {kit.factoryCrossRef}
                      </span>
                      <a
                        href={lp.href}
                        target={lp.target}
                        rel={lp.rel}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-earth-700 hover:bg-earth-600 text-sand-100 font-display text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                      >
                        Check {kit.brand} Specs &rarr;
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="text-xs text-charcoal-600 leading-relaxed mt-6">
              {PARTNER_DISCLOSURE_TEXT}
            </p>
          </div>
        </section>

        {/* Factory Class B Suspension Cross-Reference Band */}
        <section className="py-16 px-4 sm:px-6 bg-charcoal-950 border-b border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-3xl">
                <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
                  Factory Class B Cross-Reference
                </p>
                <h2 className="font-display font-black text-2xl sm:text-3xl text-sand-100 leading-tight">
                  How Leading Factory Class B Vans Come Equipped Off the Lot
                </h2>
              </div>
              <Link
                href="/compare?vans=remote-vans-aegis,storyteller-overland-mode,winnebago-revel"
                className="px-4 py-2.5 rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display text-xs font-bold tracking-wider uppercase transition-colors w-fit shrink-0"
              >
                Compare Factory Rigs Side by Side &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {FACTORY_SUSPENSION_BENCHMARKS.map((row) => (
                <Link
                  key={row.modelId}
                  href={`/models/${row.modelId}`}
                  className="group rounded-xl bg-charcoal-900 border border-charcoal-700 hover:border-earth-600 p-5 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <span className="font-display text-[10px] font-bold uppercase tracking-wider text-earth-400">
                      {row.chassis}
                    </span>
                    <h3 className="font-display font-bold text-lg text-sand-100 group-hover:text-earth-300 transition-colors mt-1">
                      {row.modelName}
                    </h3>
                    <p className="text-xs text-sand-200 leading-relaxed mt-2">
                      <strong>Factory Spec:</strong> {row.factorySetup}
                    </p>
                    <p className="text-xs text-sand-400 leading-relaxed mt-2">
                      {row.upgradeNote}
                    </p>
                  </div>
                  <span className="font-display text-[11px] font-bold uppercase tracking-wider text-earth-400 group-hover:text-earth-300 mt-4">
                    Read Verified Dossier &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs + Primary Citations + Related Internal Hubs */}
        <section className="py-16 px-4 sm:px-6 bg-charcoal-900">
          <div className="max-w-5xl mx-auto space-y-12">
            <div>
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
                Common Owner Questions
              </p>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-sand-100 mb-6">
                Van Suspension, Anti-Sway &amp; Wheel Upgrade FAQs
              </h2>
              <div className="space-y-4">
                {SUSPENSION_FAQS.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl bg-charcoal-800/80 border border-charcoal-700 p-5"
                  >
                    <h3 className="font-display font-bold text-base text-sand-100 mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-sand-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-charcoal-950 border border-charcoal-700 p-6">
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-earth-400 mb-3">
                Primary Manufacturer Sources &amp; Related Starry Van Guides
              </h2>
              <ul className="space-y-2 text-sm text-sand-300">
                {SUSPENSION_CITATIONS.map((c) => (
                  <li key={c.url}>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-earth-400 underline hover:text-earth-300"
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-charcoal-800 flex flex-wrap gap-3 text-xs">
                <Link
                  href="/systems/off-grid-power-kits"
                  className="text-earth-400 underline hover:text-earth-300"
                >
                  48V &amp; 12V Off-Grid Power Kits Ledger &rarr;
                </Link>
                <Link
                  href="/builders"
                  className="text-earth-400 underline hover:text-earth-300"
                >
                  PNW Custom Builders &amp; Suspension Installers &rarr;
                </Link>
                <Link
                  href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
                  className="text-earth-400 underline hover:text-earth-300"
                >
                  RV Garage Door Height &amp; Roof Clearance Guide &rarr;
                </Link>
                <Link
                  href="/blog/storyteller-overland-mode-suspension"
                  className="text-earth-400 underline hover:text-earth-300"
                >
                  Storyteller MODE &amp; Sprinter Suspension Deep Dive &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
