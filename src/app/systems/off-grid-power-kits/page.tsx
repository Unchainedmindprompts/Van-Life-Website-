import type { Metadata } from "next";
import Link from "next/link";
import { ORIGIN } from "@/lib/business";
import {
  POWER_KITS,
  POWER_KIT_CITATIONS,
  POWER_KIT_FAQS,
} from "@/lib/power-kits";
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
import PowerSystemSizer from "@/components/PowerSystemSizer";

const PAGE_TITLE =
  "Verified 48V & 12V Camper Van Off-Grid Power Kits + A/C Sizer (2026) | Starry Van";
const PAGE_DESCRIPTION =
  "Side-by-side verified specification ledger and interactive rooftop A/C power sizer comparing EcoFlow Power Kit Gen 2 (5kWh & 15kWh), BLUETTI RV5 48V, Victron MultiPlus-II 48V + Epoch 100Ah, Epoch 12V 460Ah, and Battle Born GC3 270Ah heated lithium kits.";
const HERO_ALT =
  "Open rear utility bay of a custom Sprinter camper van showcasing a neatly wired 48V lithium battery bank, copper bus bars, and birch-plywood electrical cabinet";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/systems/off-grid-power-kits",
  image: "/images/heroes/van-48v-power-system-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
  keywords: [
    "48V camper van power kit",
    "EcoFlow Power Kit Gen 2 vs BLUETTI RV5",
    "Victron MultiPlus II 48V camper van",
    "Epoch 12V 460Ah RV lithium upgrade",
    "Battle Born GC3 270Ah heated",
    "camper van rooftop AC battery sizer",
    "off-grid Sprinter lithium system",
  ],
});

const PAGE_URL = `${ORIGIN}/systems/off-grid-power-kits`;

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
      url: `${ORIGIN}/images/heroes/van-48v-power-system-hero-og-1200x630.jpg`,
    },
    breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    mainEntity: { "@id": `${PAGE_URL}#kit-list` },
  },
  {
    "@type": "ItemList",
    "@id": `${PAGE_URL}#kit-list`,
    name: "Verified 48V & 12V Camper Van Off-Grid Power Kits",
    numberOfItems: POWER_KITS.length,
    itemListElement: POWER_KITS.map((kit, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Product",
        "@id": `${PAGE_URL}#${kit.slug}`,
        name: kit.name,
        image: `${ORIGIN}/images/heroes/van-48v-power-system-hero-og-1200x630.jpg`,
        description: `${kit.voltageLabel} · ${kit.usableKwh} kWh usable · ${kit.inverterLabel} · ${kit.coldHeatingNote}. Tradeoff: ${kit.honestTradeoff}`,
        category: "Camper Van Off-Grid Electrical Power Kit",
        brand: {
          "@type": "Brand",
          name: kit.brand,
          url: kit.brandUrl,
        },
        url: kit.sourceUrl,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: kit.priceLowUsd,
          highPrice: kit.priceHighUsd,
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
    mainEntity: POWER_KIT_FAQS.map((faq) => ({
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
        name: "Off-Grid 48V & 12V Power Kits",
        item: PAGE_URL,
      },
    ],
  },
]);

export default function OffGridPowerKitsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Off-Grid 48V & 12V Power Kits"
          parentCrumb={{ label: "Van Systems", href: "/systems" }}
          eyebrow="Verified Electrical Ledger · Updated Dec 2026"
          title="Verified 48V & 12V Camper Van Power Kits + Interactive A/C Sizer."
          subtitle={
            <p>
              Six real-world aftermarket and custom-upfit lithium architectures
              audited across{" "}
              <strong className="text-sand-100">
                usable kWh, continuous inverter wattage, alternator &amp; solar
                refill caps, sub-32°F self-heating, and honest serviceability
                tradeoffs
              </strong>
              —plus live load sizing for off-grid air conditioning.
            </p>
          }
          imageSrc="/images/heroes/van-48v-power-system-hero.webp"
          imageAlt={HERO_ALT}
          objectPosition="center center"
          textSide="left"
          unoptimized
        >
          <div className="flex flex-wrap gap-3">
            <a
              href="#power-sizer"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors shadow-lg shadow-black/35"
            >
              Size Your Battery Bank &darr;
            </a>
            <a
              href="#kit-matrix"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-950/80 hover:bg-charcoal-800 border border-sand-200/45 text-sand-100 rounded-lg transition-colors backdrop-blur-xs"
            >
              Jump to 6-Kit Spec Table &darr;
            </a>
          </div>
        </PageHeroBanner>

        {/* Interactive Sizer Band */}
        <section className="py-12 px-4 sm:px-6 bg-charcoal-950 border-b border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <PowerSystemSizer />
          </div>
        </section>

        {/* Semantic 6-Kit Side-by-Side Comparison Table (Warm Editorial Band) */}
        <section
          id="kit-matrix"
          className="py-16 px-4 sm:px-6 bg-[#f6f1e7] text-charcoal-900 border-b border-sand-300"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-8">
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-700 mb-2">
                Apples-to-Apples Electrical Specification Ledger
              </p>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-charcoal-950 leading-tight mb-3">
                6 Verified Van Power Kits Compared Side by Side
              </h2>
              <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
                Every bank below is normalized to real usable kilowatt-hours (
                <code>Volts × Amp-hours ÷ 1,000</code>) and verified for
                cold-weather LiFePO4 self-heating. Street price ranges reflect
                typical North American retail bands before custom shop labor.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-sand-300 bg-white shadow-xs">
              <table className="w-full min-w-[820px] text-left border-collapse">
                <caption className="sr-only">
                  Comparison of 6 verified 48V and 12V camper van off-grid
                  lithium power kits across voltage, usable kWh, continuous
                  inverter output, alternator and solar limits, self-heating,
                  and street price bands.
                </caption>
                <thead>
                  <tr className="bg-charcoal-900 text-sand-100 font-display text-[11px] uppercase tracking-wider">
                    <th scope="col" className="px-4 py-3.5">
                      Power Kit &amp; Architecture
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Voltage
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Usable kWh
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Continuous Inverter
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Alternator / Solar Max
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Self-Heating
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Street Price &amp; $/kWh
                    </th>
                    <th scope="col" className="px-3.5 py-3.5">
                      Best Fit
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-200 text-xs sm:text-sm">
                  {POWER_KITS.map((kit) => {
                    const linkProps = getPartnerLinkProps(kit.partnerKey);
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
                            href={`#${kit.slug}`}
                            className="hover:text-earth-700 underline decoration-sand-400 underline-offset-4"
                          >
                            {kit.shortName}
                          </a>
                          <span className="block font-sans font-normal text-[11px] text-charcoal-600 mt-1">
                            {kit.architecture}
                          </span>
                        </th>
                        <td className="px-3.5 py-4 text-charcoal-800 whitespace-nowrap font-medium">
                          {kit.voltageLabel}
                        </td>
                        <td className="px-3.5 py-4 text-charcoal-950 font-display font-bold whitespace-nowrap">
                          {kit.usableKwh} kWh
                          <span className="block font-sans font-normal text-[11px] text-charcoal-600 whitespace-normal mt-0.5">
                            Max {kit.expandableMaxKwh} kWh
                          </span>
                        </td>
                        <td className="px-3.5 py-4 text-charcoal-800">
                          <span className="font-semibold text-charcoal-950">
                            {kit.inverterContinuousW.toLocaleString("en-US")}W
                          </span>
                          <span className="block text-[11px] text-charcoal-600 mt-0.5">
                            Surge {kit.inverterSurgeW.toLocaleString("en-US")}W
                          </span>
                        </td>
                        <td className="px-3.5 py-4 text-charcoal-700 text-xs leading-snug">
                          Alt: up to{" "}
                          <strong>
                            {kit.maxAlternatorInputW.toLocaleString("en-US")}W
                          </strong>
                          <br />
                          Solar: up to{" "}
                          <strong>
                            {kit.maxSolarInputW.toLocaleString("en-US")}W
                          </strong>
                        </td>
                        <td className="px-3.5 py-4">
                          <span className="inline-block rounded-full bg-forest-900/10 text-forest-900 border border-forest-700/30 px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider">
                            {kit.coldWeatherSelfHeating ? "Yes · Heated" : "No"}
                          </span>
                        </td>
                        <td className="px-3.5 py-4">
                          <span className="font-display font-bold text-charcoal-950 whitespace-nowrap">
                            {kit.priceDisplay}
                          </span>
                          <span className="block text-[11px] text-charcoal-600 mt-0.5 leading-snug">
                            {kit.dollarsPerKwhNote}
                          </span>
                          <a
                            href={linkProps.href}
                            target={linkProps.target}
                            rel={linkProps.rel}
                            className="inline-block mt-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-earth-700 hover:text-earth-900 underline underline-offset-2"
                          >
                            Official Specs &#8599;
                          </a>
                        </td>
                        <td className="px-3.5 py-4 text-xs text-charcoal-700 leading-snug">
                          {kit.bestFor[0]}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Detailed Kit-by-Kit Engineering Cards (Dark Band) */}
        <section className="py-16 px-4 sm:px-6 bg-charcoal-950 border-b border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-10">
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
                Kit-by-Kit Engineering Dossiers
              </p>
              <h2 className="font-display font-black text-2xl md:text-4xl text-sand-100 leading-tight mb-3">
                Strengths, Limits &amp; Honest Tradeoffs for Every Architecture
              </h2>
              <p className="text-sand-300 text-sm md:text-base leading-relaxed">
                No camper van electrical system is perfect: integrated hubs save
                cabinet space but concentrate warranty risk; modular Victron
                systems repair anywhere on earth but demand skilled crimping;
                12V upgrades save labor on older vans but hit copper ampacity
                ceilings quickly.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {POWER_KITS.map((kit) => {
                const linkProps = getPartnerLinkProps(kit.partnerKey);
                return (
                  <article
                    key={kit.slug}
                    id={kit.slug}
                    className="rounded-xl bg-charcoal-900 border border-charcoal-700 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-block rounded bg-earth-900/50 border border-earth-700/60 text-earth-300 font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1">
                          {kit.architecture} · {kit.voltageLabel}
                        </span>
                        <span className="font-display font-black text-base text-sand-100">
                          {kit.priceDisplay}
                        </span>
                      </div>

                      <h3 className="font-display font-black text-xl text-sand-100 leading-snug mb-2">
                        {kit.name}
                      </h3>
                      <p className="text-xs text-sand-400 mb-4">
                        {kit.dollarsPerKwhNote} · Est. weight: {kit.weightLbs}
                      </p>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-charcoal-950/70 border border-charcoal-800 rounded-lg p-4 mb-4">
                        <div>
                          <dt className="text-sand-400 font-medium">
                            Usable Capacity &amp; Expansion
                          </dt>
                          <dd className="text-sand-100 font-semibold mt-0.5">
                            {kit.usableKwh} kWh ({kit.expandableLabel})
                          </dd>
                        </div>
                        <div>
                          <dt className="text-sand-400 font-medium">
                            Inverter Output
                          </dt>
                          <dd className="text-sand-100 font-semibold mt-0.5">
                            {kit.inverterLabel}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-sand-400 font-medium">
                            Alternator &amp; Solar Charging
                          </dt>
                          <dd className="text-sand-200 mt-0.5">
                            {kit.alternatorNote}. {kit.solarNote}.
                          </dd>
                        </div>
                        <div>
                          <dt className="text-sand-400 font-medium">
                            Sub-Freezing LiFePO4 Protection
                          </dt>
                          <dd className="text-sand-200 mt-0.5">
                            {kit.coldHeatingNote}
                          </dd>
                        </div>
                      </dl>

                      <div className="mb-4">
                        <p className="font-display text-[11px] font-bold tracking-wider uppercase text-forest-400 mb-1.5">
                          Best Suited For
                        </p>
                        <ul className="space-y-1.5 text-xs text-sand-200">
                          {kit.bestFor.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-earth-400 shrink-0">+</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border-l-4 border-earth-600 bg-earth-900/20 px-4 py-3 mb-5">
                        <p className="text-xs text-sand-200 leading-relaxed">
                          <strong className="text-earth-300 uppercase font-display tracking-wider text-[10px] mr-1.5">
                            Honest Tradeoff:
                          </strong>
                          {kit.honestTradeoff}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-charcoal-800">
                      <span className="text-[11px] text-sand-400">
                        Verified {kit.verifiedDate} · Brand: {kit.brand}
                      </span>
                      <a
                        href={linkProps.href}
                        target={linkProps.target}
                        rel={linkProps.rel}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display text-[11px] font-bold tracking-wider uppercase transition-colors"
                      >
                        View Official Specs &amp; Pricing &#8599;
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Factory Class B Comparison Callout */}
        <section className="py-14 px-4 sm:px-6 bg-charcoal-900 border-b border-charcoal-700">
          <div className="max-w-5xl mx-auto rounded-2xl bg-charcoal-800 border border-charcoal-600 p-6 sm:p-8">
            <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
              Aftermarket Upfit vs. Factory 51V Turnkey Class B
            </p>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-sand-100 mb-3">
              How Do These Kits Compare Against Factory 8.4–16.8 kWh Class B
              Vans?
            </h2>
            <p className="text-sm text-sand-300 leading-relaxed mb-5">
              Installing a 15 kWh 48V kit, 48V secondary alternator, and 48V
              rooftop A/C into a custom van easily totals $18,000–$26,000+ once
              shop labor, brackets, and cabling are billed—and aftermarket shop
              invoices usually come out of pocket rather than rolling into a
              20-year RV loan. Benchmark your upfit math directly against
              factory vans that already ship with 8.4–16.8 kWh 51V Lithionics
              banks:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {[
                {
                  href: "/models/remote-vans-t45",
                  name: "Remote Vans T-45",
                  meta: "$174,900 · 8.4 kWh 51V",
                },
                {
                  href: "/models/storyteller-overland-mode",
                  name: "Storyteller MODE",
                  meta: "$192,206 · 8.4 kWh M-Power",
                },
                {
                  href: "/models/remote-vans-oasis",
                  name: "Remote Vans Oasis",
                  meta: "$224,900 · 16.8 kWh 51V",
                },
                {
                  href: "/models/grech-terreno",
                  name: "Grech Terreno-ion",
                  meta: "$290,400 · 16.8 kWh 51V",
                },
              ].map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  className="rounded-lg bg-charcoal-900 border border-charcoal-700 hover:border-earth-500 p-3.5 transition-colors"
                >
                  <span className="block font-display font-bold text-sm text-sand-100">
                    {m.name}
                  </span>
                  <span className="block text-xs text-earth-300 mt-1">
                    {m.meta}
                  </span>
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/compare"
                className="px-5 py-3 rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display text-xs font-bold tracking-wider uppercase transition-colors"
              >
                Compare Vans + 20-Yr Payment Math &rarr;
              </Link>
              <Link
                href="/builders"
                className="px-5 py-3 rounded-lg border border-charcoal-500 hover:border-earth-400 text-sand-200 font-display text-xs font-bold tracking-wider uppercase transition-colors"
              >
                Find PNW Custom Electrical Upfitters &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Visible FAQs + Primary Manufacturer Citations */}
        <section className="py-16 px-4 sm:px-6 bg-charcoal-950">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-sand-100 mb-6">
              Frequently Asked Questions: 48V &amp; 12V Van Power Kits
            </h2>
            <div className="space-y-4 mb-12">
              {POWER_KIT_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-charcoal-900 border border-charcoal-700 rounded-xl p-5"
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

            {/* Primary Manufacturer Spec Sheets & Citations */}
            <section
              aria-labelledby="power-kits-sources-heading"
              className="bg-charcoal-900 border border-charcoal-700 rounded-xl p-6"
            >
              <h2
                id="power-kits-sources-heading"
                className="font-display font-bold text-xs tracking-[0.25em] uppercase text-earth-400 mb-3"
              >
                Primary Manufacturer Spec Sheets &amp; Citations
              </h2>
              <p className="text-xs text-sand-400 mb-4 leading-relaxed">
                {PARTNER_DISCLOSURE_TEXT}
              </p>
              <ul className="space-y-2">
                {POWER_KIT_CITATIONS.map((c) => (
                  <li
                    key={c.url}
                    className="text-sm text-sand-300 flex gap-2.5"
                  >
                    <span className="text-earth-500 shrink-0">&rarr;</span>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sand-200 underline decoration-charcoal-600 underline-offset-4 hover:text-earth-300 hover:decoration-earth-500 transition-colors"
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>
      </div>
    </>
  );
}
