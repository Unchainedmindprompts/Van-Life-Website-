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
import SaveToGarageButton from "@/components/garage/SaveToGarageButton";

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

      <div className="bg-basalt-deep min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Off-Grid 48V & 12V Power Kits"
          parentCrumb={{ label: "Van Systems", href: "/systems" }}
          eyebrow="Verified Electrical Ledger · Updated Dec 2026"
          title="Verified 48V & 12V Camper Van Power Kits + Interactive A/C Sizer."
          subtitle={
            <p>
              Six real-world aftermarket and custom-upfit lithium architectures
              audited across{" "}
              <strong className="text-chalk">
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
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-signal hover:bg-signal-hover text-white rounded-lg transition-colors shadow-lg shadow-black/35"
            >
              Size Your Battery Bank &darr;
            </a>
            <a
              href="#kit-matrix"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-basalt/90 hover:bg-basalt-mid border border-white/25 text-chalk rounded-lg transition-colors backdrop-blur-xs"
            >
              Jump to 6-Kit Spec Table &darr;
            </a>
          </div>
        </PageHeroBanner>

        {/* Band 1: Daylight Chalk Sheet Hosting the Basalt Electrical Cockpit */}
        <section className="py-16 px-4 sm:px-6 bg-chalk border-b border-ink/12">
          <div className="max-w-7xl mx-auto">
            <PowerSystemSizer />
          </div>
        </section>

        {/* Band 2: Alpine Stone 6-Kit Side-by-Side Comparison Table */}
        <section
          id="kit-matrix"
          className="py-20 px-4 sm:px-6 bg-stone-card text-ink border-b border-ink/12"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-10">
              <div className="w-13 h-[3px] bg-signal mb-4" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink mb-2">
                Apples-to-Apples Electrical Specification Ledger
              </p>
              <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-ink leading-none mb-3">
                6 Verified Van Power Kits Compared Side by Side
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Every bank below is normalized to real usable kilowatt-hours (
                <code className="font-mono text-xs bg-chalk px-1.5 py-0.5 rounded border border-ink/12">
                  Volts × Amp-hours ÷ 1,000
                </code>
                ) and verified for cold-weather LiFePO4 self-heating. Street
                price ranges reflect typical North American retail bands before
                custom shop labor.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-ink/14 bg-chalk shadow-md">
              <table className="w-full min-w-[820px] text-left border-collapse">
                <caption className="sr-only">
                  Comparison of 6 verified 48V and 12V camper van off-grid
                  lithium power kits across voltage, usable kWh, continuous
                  inverter output, alternator and solar limits, self-heating,
                  and street price bands.
                </caption>
                <thead>
                  <tr className="bg-basalt text-champagne font-mono text-[11px] uppercase tracking-wider border-b border-white/12">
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
                <tbody className="divide-y divide-ink/10 text-xs sm:text-sm">
                  {POWER_KITS.map((kit, idx) => {
                    const linkProps = getPartnerLinkProps(kit.partnerKey);
                    return (
                      <tr
                        key={kit.slug}
                        className={`align-top transition-colors ${
                          idx % 2 === 0 ? "bg-stone-card" : "bg-chalk"
                        } hover:bg-sand-warm/50`}
                      >
                        <th
                          scope="row"
                          className="px-4 py-4 font-display font-bold text-base uppercase tracking-wide text-ink"
                        >
                          <a
                            href={`#${kit.slug}`}
                            className="hover:text-signal-ink underline decoration-signal/50 underline-offset-4"
                          >
                            {kit.shortName}
                          </a>
                          <span className="block font-mono font-normal text-[11px] text-ink-muted mt-1">
                            {kit.architecture}
                          </span>
                        </th>
                        <td className="px-3.5 py-4 font-mono text-ink whitespace-nowrap font-semibold">
                          {kit.voltageLabel}
                        </td>
                        <td className="px-3.5 py-4 font-mono font-bold text-ink whitespace-nowrap">
                          {kit.usableKwh} kWh
                          <span className="block font-sans font-normal text-[11px] text-ink-muted whitespace-normal mt-0.5">
                            Max {kit.expandableMaxKwh} kWh
                          </span>
                        </td>
                        <td className="px-3.5 py-4 text-ink">
                          <span className="font-mono font-bold text-ink">
                            {kit.inverterContinuousW.toLocaleString("en-US")}W
                          </span>
                          <span className="block font-mono text-[11px] text-ink-muted mt-0.5">
                            Surge {kit.inverterSurgeW.toLocaleString("en-US")}W
                          </span>
                        </td>
                        <td className="px-3.5 py-4 text-ink-muted text-xs leading-snug">
                          Alt: up to{" "}
                          <strong className="font-mono text-ink">
                            {kit.maxAlternatorInputW.toLocaleString("en-US")}W
                          </strong>
                          <br />
                          Solar: up to{" "}
                          <strong className="font-mono text-ink">
                            {kit.maxSolarInputW.toLocaleString("en-US")}W
                          </strong>
                        </td>
                        <td className="px-3.5 py-4">
                          <span className="inline-block rounded bg-alpine/15 text-alpine border border-alpine/35 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                            {kit.coldWeatherSelfHeating ? "Yes · Heated" : "No"}
                          </span>
                        </td>
                        <td className="px-3.5 py-4">
                          <span className="font-mono font-bold text-ink whitespace-nowrap">
                            {kit.priceDisplay}
                          </span>
                          <span className="block text-[11px] text-ink-muted mt-0.5 leading-snug">
                            {kit.dollarsPerKwhNote}
                          </span>
                          <a
                            href={linkProps.href}
                            target={linkProps.target}
                            rel={linkProps.rel}
                            className="inline-block mt-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-signal-ink hover:text-signal underline underline-offset-3"
                          >
                            Official Specs &#8599;
                          </a>
                        </td>
                        <td className="px-3.5 py-4 text-xs text-ink-muted leading-snug">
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

        {/* Band 3: Detailed Kit-by-Kit Basalt Monolith Dossiers */}
        <section className="py-20 px-4 sm:px-6 bg-basalt-deep text-chalk border-b border-white/12">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-12">
              <div className="w-13 h-[3px] bg-signal mb-4" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne mb-2">
                Kit-by-Kit Engineering Dossiers
              </p>
              <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-chalk leading-none mb-3">
                Strengths, Limits &amp; Honest Tradeoffs for Every Architecture
              </h2>
              <p className="text-chalk/75 text-sm md:text-base leading-relaxed">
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
                    className="relative overflow-hidden rounded-2xl bg-basalt border border-white/14 p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div className="absolute top-0 left-0 h-[3px] w-16 bg-signal" />
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-block rounded bg-basalt-deep border border-white/15 text-champagne font-mono text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1">
                          {kit.architecture} · {kit.voltageLabel}
                        </span>
                        <span className="font-mono font-bold text-base text-champagne">
                          {kit.priceDisplay}
                        </span>
                      </div>

                      <h3 className="font-display font-black text-2xl uppercase tracking-tight text-chalk leading-snug mb-1.5">
                        {kit.name}
                      </h3>
                      <p className="font-mono text-xs text-chalk/65 mb-4">
                        {kit.dollarsPerKwhNote} · Est. weight: {kit.weightLbs}
                      </p>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-basalt-deep border border-white/10 rounded-xl p-4 mb-5">
                        <div>
                          <dt className="font-mono text-[10px] uppercase tracking-wider text-chalk/60">
                            Usable Capacity &amp; Expansion
                          </dt>
                          <dd className="text-chalk font-semibold mt-1">
                            {kit.usableKwh} kWh ({kit.expandableLabel})
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] uppercase tracking-wider text-chalk/60">
                            Inverter Output
                          </dt>
                          <dd className="text-chalk font-semibold mt-1">
                            {kit.inverterLabel}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] uppercase tracking-wider text-chalk/60">
                            Alternator &amp; Solar Charging
                          </dt>
                          <dd className="text-chalk/80 mt-1">
                            {kit.alternatorNote}. {kit.solarNote}.
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] uppercase tracking-wider text-chalk/60">
                            Sub-Freezing LiFePO4 Protection
                          </dt>
                          <dd className="text-alpine-bright font-medium mt-1">
                            {kit.coldHeatingNote}
                          </dd>
                        </div>
                      </dl>

                      <div className="mb-4">
                        <p className="font-mono text-[11px] font-semibold tracking-wider uppercase text-alpine-bright mb-2">
                          Best Suited For
                        </p>
                        <ul className="space-y-1.5 text-xs text-chalk/85">
                          {kit.bestFor.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-alpine-bright font-bold shrink-0">
                                +
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border-l-4 border-signal bg-signal/12 px-4 py-3 mb-5">
                        <p className="text-xs text-chalk/90 leading-relaxed">
                          <strong className="text-champagne uppercase font-mono tracking-wider text-[10px] mr-1.5">
                            Honest Tradeoff:
                          </strong>
                          {kit.honestTradeoff}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/12">
                      <SaveToGarageButton
                        kitSlug={kit.slug}
                        surface="dark"
                        size="sm"
                        showOpenLink
                      />
                      <a
                        href={linkProps.href}
                        target={linkProps.target}
                        rel={linkProps.rel}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-signal hover:bg-signal-hover text-white font-display text-xs font-bold tracking-wider uppercase transition-colors"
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

        {/* Band 4: Daylight Chalk Sheet — Factory 51V Turnkey Comparison */}
        <section className="py-16 px-4 sm:px-6 bg-chalk text-ink border-b border-ink/12">
          <div className="max-w-5xl mx-auto relative overflow-hidden rounded-2xl bg-stone-card border border-ink/14 p-6 sm:p-10 shadow-md">
            <div className="absolute top-0 left-0 h-[3px] w-20 bg-signal" />
            <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink mb-2">
              Aftermarket Upfit vs. Factory 51V Turnkey Class B
            </p>
            <h2 className="font-display font-black text-2xl sm:text-4xl uppercase tracking-tight text-ink leading-none mb-3">
              How Do These Kits Compare Against Factory 8.4–16.8 kWh Class B
              Vans?
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed mb-6">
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
                  className="rounded-xl bg-basalt text-chalk border border-white/12 hover:border-signal p-4 transition-colors group"
                >
                  <span className="block font-display font-bold text-base uppercase tracking-wide text-chalk group-hover:text-signal transition-colors">
                    {m.name}
                  </span>
                  <span className="block font-mono text-xs text-champagne mt-1">
                    {m.meta}
                  </span>
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/compare"
                className="px-5 py-3 rounded-lg bg-signal hover:bg-signal-hover text-white font-display text-xs font-bold tracking-wider uppercase transition-colors"
              >
                Compare Vans + 20-Yr Payment Math &rarr;
              </Link>
              <Link
                href="/builders"
                className="px-5 py-3 rounded-lg border border-ink/25 hover:border-signal text-ink font-display text-xs font-bold tracking-wider uppercase transition-colors"
              >
                Find PNW Custom Electrical Upfitters &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Band 5: Visible FAQs + Primary Manufacturer Citations */}
        <section className="py-20 px-4 sm:px-6 bg-basalt-deep text-chalk">
          <div className="max-w-4xl mx-auto">
            <div className="w-13 h-[3px] bg-signal mb-4" />
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-chalk mb-8">
              Frequently Asked Questions: 48V &amp; 12V Van Power Kits
            </h2>
            <div className="space-y-4 mb-12">
              {POWER_KIT_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="relative overflow-hidden bg-basalt border border-white/14 rounded-xl p-6"
                >
                  <div className="absolute top-0 left-0 h-[3px] w-12 bg-signal" />
                  <h3 className="font-display font-bold text-xl uppercase tracking-wide text-chalk mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-chalk/80 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            {/* Primary Manufacturer Spec Sheets & Citations */}
            <section
              aria-labelledby="power-kits-sources-heading"
              className="bg-basalt border border-white/15 rounded-2xl p-6 sm:p-8"
            >
              <h2
                id="power-kits-sources-heading"
                className="font-mono font-semibold text-xs tracking-[0.22em] uppercase text-champagne mb-3"
              >
                Primary Manufacturer Spec Sheets &amp; Citations
              </h2>
              <p className="text-xs text-chalk/65 mb-4 leading-relaxed">
                {PARTNER_DISCLOSURE_TEXT}
              </p>
              <ul className="space-y-2.5">
                {POWER_KIT_CITATIONS.map((c) => (
                  <li
                    key={c.url}
                    className="text-sm text-chalk/80 flex gap-2.5"
                  >
                    <span className="text-signal shrink-0">&rarr;</span>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-chalk underline decoration-white/30 underline-offset-4 hover:text-signal hover:decoration-signal transition-colors"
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
