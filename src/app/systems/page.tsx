import type { Metadata } from "next";
import Link from "next/link";
import { ORIGIN } from "@/lib/business";
import { POWER_KITS } from "@/lib/power-kits";
import { SUSPENSION_KITS } from "@/lib/suspension-kits";
import { PAYLOAD_PROFILES } from "@/lib/payload-calculator";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import PageHeroBanner from "@/components/PageHeroBanner";

const PAGE_TITLE =
  "Van Systems & Hardware Ledgers: 48V Lithium, Winter Heat, Suspension & Water | Starry Van";
const PAGE_DESCRIPTION =
  "Independent engineering ledgers and sizing tools for Class B camper van hardware: compare verified 48V & 12V lithium power kits (EcoFlow Gen 2, BLUETTI RV5, Victron + Epoch, Battle Born), winter hydronic heating, garage roof heights, Sprinter suspension, and water tanks.";
const HERO_ALT =
  "Open rear utility bay of a modern custom Sprinter camper van displaying a symmetrical birch-and-aluminum 48V lithium electrical cabinet with copper bus bars and clean cabling";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/systems",
  image: "/images/heroes/van-48v-power-system-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
  keywords: [
    "camper van electrical systems",
    "48V van power kit comparison",
    "Class B van hardware systems",
    "Sprinter off-grid power sizer",
    "camper van hydronic heating",
    "Class B van suspension upgrades",
  ],
});

const SUBSYSTEM_GUIDES = [
  {
    eyebrow: "Thermal & Four-Season Plumbing",
    title: "Winter & Hydronic Heating Systems",
    summary:
      "Compare Timberline and Rixen diesel hydronic systems, Truma Combi LP/gas units, 12V heated tanks, and in-cabin fresh water placement across all 19 verified Class B models.",
    href: "/blog/best-class-b-vans-for-winter",
    cta: "Read Winter Hardware Ledger",
  },
  {
    eyebrow: "Roof Hardware & Shop Clearance",
    title: "Garage Roof-Clearance & DC A/C Heights",
    summary:
      "Real manufacturer exterior heights (9' 0\" to 10' 1\"), 48V rooftop A/C shrouds, driveway apron breakover geometry, and tape-measured 12-ft RV shop depth math.",
    href: "/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    cta: "Read Roof & Garage Fit Test",
  },
  {
    eyebrow: "Chassis & Ride Control",
    title: "Sprinter Suspension, Sway & Stage Kits",
    summary:
      "Why 9,050–11,030 lb high-roof Sprinters wallow in crosswinds—comparing stock Mercedes struts against Van Compass 4.3, Agile Offroad RIP, and Storyteller MODE tuning.",
    href: "/blog/storyteller-overland-mode-suspension",
    cta: "Read Suspension Deep Dive",
  },
  {
    eyebrow: "Water Autonomy & Waste",
    title: "Fresh, Gray & Cassette Water Math",
    summary:
      "Verified fresh water capacities from 18 gal (Travato) to 37 gal (Storyteller MODE), recirculating Cyber Shower tradeoffs, and cassette toilets vs. macerator black tanks.",
    href: "/blog/class-b-fresh-water-capacity-compared",
    cta: "Read Fresh Water Matrix",
  },
];

const jsonLd = buildPageGraph([
  {
    "@type": "CollectionPage",
    "@id": `${ORIGIN}/systems#webpage`,
    url: `${ORIGIN}/systems`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}/images/heroes/van-48v-power-system-hero-og-1200x630.jpg`,
    },
    breadcrumb: { "@id": `${ORIGIN}/systems#breadcrumb` },
    mainEntity: { "@id": `${ORIGIN}/systems#list` },
  },
  {
    "@type": "ItemList",
    "@id": `${ORIGIN}/systems#list`,
    name: "Starry Van Verified Hardware Ledgers & Subsystem Guides",
    numberOfItems: 3 + SUBSYSTEM_GUIDES.length,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Verified 48V & 12V Off-Grid Power Kits Ledger & A/C Sizer",
        url: `${ORIGIN}/systems/off-grid-power-kits`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Verified Van Suspension, Anti-Sway & Wheel Upgrades Ledger & Matcher",
        url: `${ORIGIN}/systems/van-suspension`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Real Camper Van Payload (OCCC), GVWR & Fresh Water Weight Calculator",
        url: `${ORIGIN}/systems/payload-calculator`,
      },
      ...SUBSYSTEM_GUIDES.map((g, idx) => ({
        "@type": "ListItem",
        position: idx + 4,
        name: g.title,
        url: `${ORIGIN}${g.href}`,
      })),
    ],
  },
  {
    "@type": "BreadcrumbList",
    "@id": `${ORIGIN}/systems#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "Van Systems & Hardware",
        item: `${ORIGIN}/systems`,
      },
    ],
  },
]);

export default function SystemsHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Van Systems & Hardware"
          eyebrow="Verified Electrical · Thermal · Chassis · Water Ledgers"
          title="Camper Van Systems & Hardware—Engineered Without Brochure Hype."
          subtitle={
            <p>
              Whether you are speccing a custom Sprinter build, upgrading an
              older 12V AGM Class B, or cross-checking a factory window sticker,
              our hardware ledgers normalize{" "}
              <strong className="text-sand-100">
                real kilowatt-hours, inverter draw, winter heat, and roof
                heights
              </strong>{" "}
              against primary datasheets.
            </p>
          }
          imageSrc="/images/heroes/van-48v-power-system-hero.webp"
          imageAlt={HERO_ALT}
          objectPosition="center center"
          textSide="left"
          unoptimized
        >
          <div className="flex flex-wrap gap-3">
            <Link
              href="/systems/off-grid-power-kits"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors shadow-lg shadow-black/35"
            >
              48V Power Kits &amp; A/C Sizer &rarr;
            </Link>
            <Link
              href="/systems/van-suspension"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-700 hover:bg-earth-600 text-sand-100 rounded-lg transition-colors shadow-lg shadow-black/35"
            >
              Suspension, Anti-Sway &amp; Wheels &rarr;
            </Link>
            <Link
              href="/systems/payload-calculator"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-950/80 hover:bg-charcoal-800 border border-sand-200/45 text-sand-100 rounded-lg transition-colors backdrop-blur-xs"
            >
              Payload &amp; Water Weight Calc &rarr;
            </Link>
            <Link
              href="/compare"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-950/80 hover:bg-charcoal-800 border border-sand-200/45 text-sand-100 rounded-lg transition-colors backdrop-blur-xs"
            >
              Compare {PAYLOAD_PROFILES.length} Verified Models &rarr;
            </Link>
          </div>
        </PageHeroBanner>

        {/* Warm Sunlit Sand Flagship Pillars Band: Power Kits + Suspension & Wheels */}
        <section className="py-16 px-6 bg-[#f6f1e7] text-charcoal-900 border-b border-sand-300">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="rounded-2xl bg-white border border-sand-300 p-6 sm:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="inline-block rounded bg-charcoal-900 text-earth-300 font-display text-[10px] font-bold tracking-[0.22em] uppercase px-2.5 py-1 mb-3">
                    Live Interactive Ledger · {POWER_KITS.length} Verified Kits
                  </span>
                  <h2 className="font-display font-black text-2xl sm:text-4xl text-charcoal-950 leading-tight mb-3">
                    Off-Grid 48V &amp; 12V Van Power Kits + Interactive Rooftop
                    A/C Sizer
                  </h2>
                  <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-5">
                    Compare plug-and-play 48V hubs (
                    <strong>EcoFlow Power Kit Gen 2</strong>,{" "}
                    <strong>BLUETTI RV5</strong>), worldwide-serviceable modular
                    builds (<strong>Victron MultiPlus-II 48V + Epoch</strong>),
                    and drop-in 12V lithium upgrades (
                    <strong>Epoch 12V 460Ah</strong>,{" "}
                    <strong>Battle Born GC3 270Ah</strong>) across real usable
                    kWh, alternator refill wattage, cold-weather self-heating,
                    and honest tradeoffs.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/systems/off-grid-power-kits"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display text-xs font-bold tracking-wider uppercase transition-colors"
                    >
                      Open 6-Kit Ledger &amp; Power Sizer &rarr;
                    </Link>
                    <Link
                      href="/blog/off-grid-power-systems-class-b"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-charcoal-300 hover:border-earth-600 text-charcoal-900 font-display text-xs font-bold tracking-wider uppercase transition-colors"
                    >
                      Read Class B Power Deep Dive
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {POWER_KITS.slice(0, 4).map((kit) => (
                    <Link
                      key={kit.slug}
                      href="/systems/off-grid-power-kits#kit-matrix"
                      className="rounded-xl bg-[#f6f1e7] border border-sand-300 hover:border-earth-500 p-4 transition-colors group"
                    >
                      <span className="block font-display text-[10px] font-bold tracking-wider uppercase text-earth-700">
                        {kit.voltageLabel} · {kit.usableKwh} kWh
                      </span>
                      <span className="block font-display font-bold text-sm text-charcoal-950 group-hover:text-earth-700 mt-1 leading-snug">
                        {kit.shortName}
                      </span>
                      <span className="block text-xs font-semibold text-charcoal-700 mt-1.5">
                        {kit.priceDisplay}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Second Flagship Pillar Card: Suspension, Anti-Sway & Wheels */}
            <div className="rounded-2xl bg-white border border-sand-300 p-6 sm:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="inline-block rounded bg-charcoal-900 text-earth-300 font-display text-[10px] font-bold tracking-[0.22em] uppercase px-2.5 py-1 mb-3">
                    Live Interactive Matcher · {SUSPENSION_KITS.length} Verified
                    Paths + Founder Rig Case Study
                  </span>
                  <h2 className="font-display font-black text-2xl sm:text-4xl text-charcoal-950 leading-tight mb-3">
                    Verified Van Suspension, Anti-Sway &amp; Wheel Upgrades +
                    Sway/Sag Matcher
                  </h2>
                  <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-5">
                    Eliminate semi-truck crosswind push, driveway &ldquo;boat
                    rocking,&rdquo; and rear bump-stop sag across Sprinter,
                    Transit AWD, and ProMaster—featuring Mark&apos;s own
                    2013 Sprinter 3500 EXT Sportsmobile upgrade (
                    <strong>Agile Bilstein B6 + Fox 2.5 + Method 901</strong>)
                    alongside <strong>Van Compass Stage 4.3 / Topo 2.0</strong>,{" "}
                    <strong>Agile RIP</strong>, and{" "}
                    <strong>SumoSprings</strong>.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/systems/van-suspension"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display text-xs font-bold tracking-wider uppercase transition-colors"
                    >
                      Open 6-Kit Suspension Ledger &amp; Matcher &rarr;
                    </Link>
                    <Link
                      href="/blog/storyteller-overland-mode-suspension"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-charcoal-300 hover:border-earth-600 text-charcoal-900 font-display text-xs font-bold tracking-wider uppercase transition-colors"
                    >
                      Read Sprinter Suspension Deep Dive
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SUSPENSION_KITS.slice(0, 4).map((kit) => (
                    <Link
                      key={kit.slug}
                      href={`/systems/van-suspension#${kit.slug}`}
                      className="rounded-xl bg-[#f6f1e7] border border-sand-300 hover:border-earth-500 p-4 transition-colors group"
                    >
                      <span className="block font-display text-[10px] font-bold tracking-wider uppercase text-earth-700">
                        {kit.brand}
                        {kit.founderTested ? " · Founder-Tested" : ""}
                      </span>
                      <span className="block font-display font-bold text-sm text-charcoal-950 group-hover:text-earth-700 mt-1 leading-snug">
                        {kit.shortName}
                      </span>
                      <span className="block text-xs font-semibold text-charcoal-700 mt-1.5">
                        {kit.partsDisplay}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Third Flagship Pillar Card: Real Payload (OCCC) & Wet-Weight Calculator */}
            <div className="rounded-2xl bg-white border border-sand-300 p-6 sm:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="inline-block rounded bg-charcoal-900 text-earth-300 font-display text-[10px] font-bold tracking-[0.22em] uppercase px-2.5 py-1 mb-3">
                    Live OCCC Weight Audit · {PAYLOAD_PROFILES.length} Verified
                    Models
                  </span>
                  <h2 className="font-display font-black text-2xl sm:text-4xl text-charcoal-950 leading-tight mb-3">
                    Real Camper Van Payload (OCCC), GVWR &amp; 4-Sleeper
                    Wet-Weight Calculator
                  </h2>
                  <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-5">
                    Test real passenger weight, 100% fresh water at{" "}
                    <strong>8.34 lbs/gal</strong> (from 18-gal Class Bs up to
                    59-gal AEONrv and 120-gal GXV HILT), hitch e-bikes, and
                    aftermarket winch bumpers against{" "}
                    <strong>9,050–19,500 lb GVWR ceilings</strong> and federal
                    49 CFR § 571.110 yellow door-jamb OCCC rules.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/systems/payload-calculator"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display text-xs font-bold tracking-wider uppercase transition-colors"
                    >
                      Open Payload &amp; Water Weight Calculator &rarr;
                    </Link>
                    <Link
                      href="/blog/class-b-vans-that-sleep-four"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-charcoal-300 hover:border-earth-600 text-charcoal-900 font-display text-xs font-bold tracking-wider uppercase transition-colors"
                    >
                      Read 4-Sleeper Class B Guide
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      modelId: "winnebago-revel",
                      badge: "9,050 lb GVWR · 21 Gal",
                      title: "Sprinter 2500 AWD",
                      sub: "175 lbs full fresh water",
                    },
                    {
                      modelId: "winnebago-ekko-22a",
                      badge: "11,000 lb GVWR · 50 Gal",
                      title: "Transit 350HD Cutaway",
                      sub: "417 lbs full fresh water",
                    },
                    {
                      modelId: "aeonrv",
                      badge: "1,450–1,650 lb Pub. OCCC",
                      title: "AEONrv Composite AWD",
                      sub: "492 lbs full water (59 gal)",
                    },
                    {
                      modelId: "storyteller-gxv-hilt",
                      badge: "19,500 lb GVWR · 120 Gal",
                      title: "Class 5 Ram 5500 4x4",
                      sub: "1,001 lbs full fresh water",
                    },
                  ].map((card) => (
                    <Link
                      key={card.modelId}
                      href={`/systems/payload-calculator?model=${card.modelId}`}
                      className="rounded-xl bg-[#f6f1e7] border border-sand-300 hover:border-earth-500 p-4 transition-colors group"
                    >
                      <span className="block font-display text-[10px] font-bold tracking-wider uppercase text-earth-700">
                        {card.badge}
                      </span>
                      <span className="block font-display font-bold text-sm text-charcoal-950 group-hover:text-earth-700 mt-1 leading-snug">
                        {card.title}
                      </span>
                      <span className="block text-xs font-semibold text-charcoal-700 mt-1.5">
                        {card.sub}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dark Technical Band: Core Subsystem Engineering Guides */}
        <section className="py-16 px-6 bg-charcoal-950 border-b border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-10">
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
                Core Camper Van Engineering Pillars
              </p>
              <h2 className="font-display font-black text-2xl md:text-4xl text-sand-100 leading-tight mb-3">
                Explore Every Critical Class B Subsystem
              </h2>
              <p className="text-sand-300 text-sm md:text-base leading-relaxed">
                Every subsystem guide below pairs manufacturer specifications
                with firsthand ownership math from a 2013 Sprinter 170 EXT
                Sportsmobile in North Idaho.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SUBSYSTEM_GUIDES.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group bg-charcoal-900 border border-charcoal-700 hover:border-earth-600 rounded-xl p-6 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-2">
                      {guide.eyebrow}
                    </p>
                    <h3 className="font-display font-bold text-xl text-sand-100 group-hover:text-earth-300 transition-colors mb-2">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-sand-300 leading-relaxed mb-5">
                      {guide.summary}
                    </p>
                  </div>
                  <span className="font-display text-xs font-bold tracking-wider uppercase text-earth-400 group-hover:text-earth-300">
                    {guide.cta} &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-Link Band to Factory & Custom Builders */}
        <section className="py-14 px-6 bg-charcoal-900">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl bg-charcoal-800 border border-charcoal-700 p-7">
            <div>
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
                DIY Kit vs. Turnkey Factory or Custom Shop?
              </p>
              <h2 className="font-display font-black text-xl md:text-2xl text-sand-100 mb-2">
                Benchmark your electrical budget against factory 16.8 kWh vans
                and PNW builders.
              </h2>
              <p className="text-sm text-sand-300 max-w-2xl">
                Compare factory 51V lithium Class B models side by side or audit
                8 verified Idaho, Washington, and Oregon custom builders.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/compare"
                className="px-5 py-3 rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display text-xs font-bold tracking-wider uppercase transition-colors"
              >
                Compare 19 Vans &rarr;
              </Link>
              <Link
                href="/builders"
                className="px-5 py-3 rounded-lg border border-charcoal-600 hover:border-earth-500 text-sand-200 hover:text-earth-300 font-display text-xs font-bold tracking-wider uppercase transition-colors"
              >
                PNW Builders &rarr;
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
