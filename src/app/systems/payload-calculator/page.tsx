import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ORIGIN } from "@/lib/business";
import {
  BUILDER_PAYLOAD_DISCLOSURE_TIERS,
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
const PAGE_DESCRIPTION = `Interactive Class B camper van and 4x4 Class C crossover payload (OCCC) calculator: test real 2-to-4-passenger weight, full fresh-water tank weight (8.34 lbs/gal), e-bikes, and aftermarket armor against verified 9,050–19,500 lb GVWR specs across ${PAYLOAD_PROFILES.length} models.`;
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

      <div className="bg-basalt-deep min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Payload & Wet-Weight Calculator"
          parentCrumb={{ label: "Van Systems", href: "/systems" }}
          eyebrow={`49 CFR § 571.110 OCCC Math · ${PAYLOAD_PROFILES.length} Verified Models`}
          title="Real Camper Van Payload (OCCC) & Wet-Weight Calculator."
          subtitle={
            <p>
              Most camper van brochures advertise{" "}
              <strong className="text-chalk">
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
        >
          <div className="flex flex-wrap gap-3">
            <a
              href="#payload-calculator"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-signal hover:bg-signal-hover text-white rounded-lg transition-colors shadow-lg shadow-black/35"
            >
              Run Your Payload Math &darr;
            </a>
            <a
              href="#gvwr-ledger"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-basalt/90 hover:bg-basalt-mid border border-white/25 text-chalk rounded-lg transition-colors backdrop-blur-xs"
            >
              {PAYLOAD_PROFILES.length}-Model GVWR &amp; Water Weight Table &darr;
            </a>
            <Link
              href="/blog/camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-basalt/90 hover:bg-basalt-mid border border-champagne/40 text-champagne rounded-lg transition-colors backdrop-blur-xs"
            >
              Rear-Axle Limits, &ldquo;Sprinter Lean&rdquo; &amp; CAT Scale Guide &rarr;
            </Link>
          </div>
        </PageHeroBanner>

        {/* Band 1: Daylight Chalk Sheet Hosting the Basalt Instrument Cockpit */}
        <section className="py-16 px-4 sm:px-6 bg-chalk border-b border-ink/12">
          <div className="max-w-7xl mx-auto">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-white/15 bg-basalt p-8 text-chalk text-sm font-mono">
                  Loading interactive camper van payload cockpit…
                </div>
              }
            >
              <PayloadCalculator />
            </Suspense>
          </div>
        </section>

        {/* Band 2: Alpine Stone GVWR & Full Fresh-Water Weight Ledger */}
        <section
          id="gvwr-ledger"
          className="py-20 px-4 sm:px-6 bg-stone-card text-ink border-b border-ink/12"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-10">
              <div className="w-13 h-[3px] bg-signal mb-4" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink mb-2">
                Verified Chassis Weight &amp; Fluid Physics Ledger
              </p>
              <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-ink leading-none mb-3">
                GVWR, Full Water Weight &amp; Payload Disclosure Across All{" "}
                {PAYLOAD_PROFILES.length}
                Models
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Every GVWR and fresh-water figure below comes directly from our
                manufacturer fact ledgers. Where a brand publishes official OCCC
                payload on its national spec sheet (such as{" "}
                <strong className="text-ink">AEONrv</strong> and{" "}
                <strong className="text-ink">Supertramp Megatron</strong>), we
                cite it directly; where brands print OCCC only on individual VIN
                door-jamb yellow stickers, we state that transparently. To learn
                why rear axles max out before total GVWR, how system builders
                counterbalance driver-side &ldquo;Sprinter lean,&rdquo; and how
                to run a $14 truck-stop axle weigh, read our{" "}
                <Link
                  href="/blog/camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale"
                  className="text-signal-ink font-semibold underline hover:text-ink"
                >
                  Camper Van Weight Distribution, Rear-Axle GAWR &amp; CAT Scale
                  Guide
                </Link>
                .
              </p>
            </div>

            {[
              {
                title: `Class B Camper Vans (${classBProfiles.length} Verified Models)`,
                rows: classBProfiles,
                defaultOpen: true,
              },
              {
                title: `Compact 4x4 Class C Crossovers & Expedition Trucks (${crossoverProfiles.length} Verified Models)`,
                rows: crossoverProfiles,
                defaultOpen: true,
              },
            ].map((group) => (
              <details
                key={group.title}
                open={group.defaultOpen}
                className="cockpit-drawer group mb-8 last:mb-0 rounded-2xl border border-ink/14 bg-chalk overflow-hidden shadow-sm"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 bg-basalt text-chalk cursor-pointer select-none">
                  <div className="flex items-center gap-3">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-signal" />
                    <h3 className="font-display font-bold text-lg uppercase tracking-wide text-chalk">
                      {group.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-wider text-champagne">
                    Toggle Ledger
                  </span>
                </summary>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-basalt-deep text-champagne font-mono text-[11px] uppercase tracking-wider border-b border-white/12">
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
                    <tbody className="divide-y divide-ink/10">
                      {group.rows.map((p, idx) => (
                        <tr
                          key={p.id}
                          className={
                            idx % 2 === 0 ? "bg-stone-card" : "bg-chalk"
                          }
                        >
                          <td className="px-4 py-3.5 align-top">
                            <span className="inline-block font-mono text-[9px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded bg-basalt text-champagne mb-1">
                              {VEHICLE_TYPE_SHORT_LABELS[p.vehicleType]}
                            </span>
                            <Link
                              href={`/models/${p.id}`}
                              className="block font-display font-bold text-base uppercase tracking-wide text-ink hover:text-signal-ink underline decoration-signal/50 underline-offset-3"
                            >
                              {p.displayName}
                            </Link>
                            <span className="font-mono text-xs text-ink-muted">
                              {p.priceRange} · Sleeps {p.sleepsDisplay}
                            </span>
                          </td>
                          <td className="px-3.5 py-3.5 text-ink align-top">
                            {p.chassis}
                            <span className="block font-mono text-xs text-ink-muted mt-0.5">
                              {p.drive}
                            </span>
                          </td>
                          <td className="px-3.5 py-3.5 font-mono font-bold text-ink align-top">
                            {p.gvwrDisplay}
                          </td>
                          <td className="px-3.5 py-3.5 text-ink align-top">
                            {p.freshWaterGal !== null ? (
                              <>
                                <strong className="font-mono">
                                  {p.fullFreshWaterLbs} lbs
                                </strong>
                                <span className="block font-mono text-xs text-ink-muted">
                                  ({p.freshWaterDisplay} ×{" "}
                                  {FRESH_WATER_LBS_PER_GAL} lbs)
                                </span>
                              </>
                            ) : (
                              <span className="text-ink-muted italic">
                                Not published
                              </span>
                            )}
                          </td>
                          <td className="px-3.5 py-3.5 text-xs text-ink-muted align-top leading-relaxed">
                            {p.publishedOcccNote ? (
                              <strong className="text-alpine">
                                {p.publishedOcccNote}
                              </strong>
                            ) : (
                              <span>
                                VIN yellow door-jamb sticker only (calculator
                                baseline: ~
                                {p.defaultStickerOcccLbs.toLocaleString(
                                  "en-US"
                                )}{" "}
                                lbs)
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            ))}

            <div
              id="builder-payload-disclosure"
              className="mt-12 rounded-2xl border border-ink/14 bg-chalk overflow-hidden shadow-sm"
            >
              <div className="px-5 py-4 bg-basalt text-chalk">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne mb-1">
                  Pre-Order Buyer Verification Guide
                </p>
                <h3 className="font-display font-bold text-xl uppercase tracking-wide text-chalk">
                  Which Builders Confirm Real Coach Payload (OCCC) Before You Order?
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-basalt-deep text-champagne font-mono text-[11px] uppercase tracking-wider border-b border-white/12">
                      <th scope="col" className="px-4 py-3.5">
                        Disclosure Tier
                      </th>
                      <th scope="col" className="px-3.5 py-3.5">
                        Builders &amp; Verified Examples
                      </th>
                      <th scope="col" className="px-3.5 py-3.5">
                        How Payload Is Verified
                      </th>
                      <th scope="col" className="px-3.5 py-3.5">
                        What to Request Before Deposit
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {BUILDER_PAYLOAD_DISCLOSURE_TIERS.map((tier, idx) => (
                      <tr
                        key={tier.tierLabel}
                        className={idx % 2 === 0 ? "bg-stone-card" : "bg-chalk"}
                      >
                        <td className="px-4 py-3.5 font-display font-bold text-sm uppercase tracking-wide text-ink align-top">
                          {tier.tierLabel}
                        </td>
                        <td className="px-3.5 py-3.5 text-xs text-ink align-top leading-relaxed">
                          {tier.buildersIncluded}
                        </td>
                        <td className="px-3.5 py-3.5 text-xs text-ink-muted align-top leading-relaxed">
                          {tier.verificationMethod}
                        </td>
                        <td className="px-3.5 py-3.5 text-xs text-ink align-top leading-relaxed font-medium">
                          {tier.whatToRequestBeforeDeposit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: Basalt Monolith FAQs & Primary Regulatory / Chassis Citations */}
        <section className="py-20 px-6 bg-basalt-deep text-chalk">
          <div className="max-w-4xl mx-auto">
            <div className="w-13 h-[3px] bg-signal mb-4" />
            <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne mb-2">
              49 CFR § 571.110 OCCC Reference
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tight text-chalk mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4 mb-14">
              {PAYLOAD_FAQS.map((faq, i) => (
                <div
                  key={i}
                  className="relative overflow-hidden bg-basalt border border-white/14 rounded-xl p-6"
                >
                  <div className="absolute top-0 left-0 h-[3px] w-12 bg-signal" />
                  <h3 className="font-display font-bold text-xl uppercase tracking-wide text-chalk mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-chalk/80 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-basalt border border-white/15 rounded-2xl p-6 sm:p-8">
              <h2 className="font-mono font-semibold text-xs tracking-[0.22em] uppercase text-champagne mb-4">
                Primary Federal Standards &amp; Manufacturer Chassis Sources
              </h2>
              <ul className="space-y-2.5 text-sm">
                {PAYLOAD_CITATIONS.map((c) => (
                  <li key={c.url}>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-chalk hover:text-signal underline decoration-white/30 hover:decoration-signal underline-offset-4 transition-colors"
                    >
                      {c.name} &#8599;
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
