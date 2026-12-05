import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { formatVanName, vans } from "@/lib/vans";
import { MODEL_COUNT } from "@/lib/market";
import { getModelPage } from "@/lib/model-pages";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  organizationRef,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import VanVisualHeader from "@/components/VanVisualHeader";
import {
  SpecMeterBar,
  SpecPillRow,
  getVerifiedTelemetry,
} from "@/components/SpecTelemetry";

const PAGE_TITLE =
  "Starry Van | Manufacturer-Verified Class B Camper Van Comparisons & Buyer Guide";
const PAGE_DESCRIPTION =
  "Compare Class B adventure and camper vans side by side with manufacturer-verified specs, real four-season and water capacities, and owner-led guidance—zero dealer spin.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/",
  image: "/DSC_0795.jpeg",
  imageAlt:
    "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van parked at a coastal campsite with mountain bikes",
});

/** Featured full-guide models, ordered from the lowest starting price up. */
const FEATURED_SLUGS = [
  "thor-tellaro",
  "winnebago-travato",
  "storyteller-overland-mode",
  "winnebago-revel",
  "remote-vans-aegis",
  "airstream-interstate-24glx",
];

const featuredVans = FEATURED_SLUGS.map((slug) => {
  const van = vans.find((v) => v.id === slug);
  const content = getModelPage(slug);
  if (!van || !content) return null;
  const telemetry = getVerifiedTelemetry(slug);
  return { van, content, telemetry };
}).filter((f): f is NonNullable<typeof f> => f !== null);

const FEATURED_CLASS_C_SLUGS = [
  "winnebago-ekko-22a",
  "aeonrv",
  "rossmonster-baja",
  "storyteller-gxv-hilt",
];

const featuredClassCRigs = FEATURED_CLASS_C_SLUGS.map((slug) => {
  const van = vans.find((v) => v.id === slug);
  const content = getModelPage(slug);
  if (!van || !content) return null;
  const telemetry = getVerifiedTelemetry(slug);
  return { van, content, telemetry };
}).filter((f): f is NonNullable<typeof f> => f !== null);

const classBCount = vans.filter((v) => v.vehicleType === "class-b-van").length;
const classCCount = vans.filter(
  (v) => v.vehicleType === "crossover-truck"
).length;

const jsonLd = buildPageGraph([
  {
    "@type": "WebPage",
    "@id": `${ORIGIN}/#webpage`,
    url: ORIGIN,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    about: organizationRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}/DSC_0795.jpeg`,
    },
    mainEntity: { "@id": `${ORIGIN}/#featured-models` },
  },
  {
    "@type": "ItemList",
    "@id": `${ORIGIN}/#featured-models`,
    name: "Featured Manufacturer-Verified Class B Camper Van Guides",
    numberOfItems: featuredVans.length,
    itemListElement: featuredVans.map(({ van }, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${van.maker} ${van.name}`,
      url: `${ORIGIN}/models/${van.id}`,
    })),
  },
]);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* ─── Band 1: Full-Bleed Camera Hero (Dark Dramatic Anchor) ─── */}
      <section className="relative flex flex-col overflow-hidden bg-charcoal-950 pt-20 md:pt-0 md:min-h-screen md:items-center md:justify-center">
        <div className="relative aspect-[16/10] w-full shrink-0 md:absolute md:inset-0 md:aspect-auto md:h-full">
          <Image
            src="/DSC_0795.jpeg"
            alt="Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van at a coastal campsite"
            fill
            priority
            sizes="100vw"
            quality={90}
            className="object-cover object-[center_42%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-charcoal-950 md:hidden" />
        </div>

        <div
          aria-hidden
          className="absolute inset-0 hidden md:block bg-gradient-to-b from-charcoal-950/35 via-charcoal-950/12 to-charcoal-950/55"
        />

        <div className="relative z-10 mx-auto w-full max-w-4xl px-6 py-12 text-center md:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-6 -inset-y-4 hidden md:block bg-[radial-gradient(ellipse_at_center,rgba(13,13,13,0.48)_0%,rgba(13,13,13,0.2)_50%,transparent_75%)]"
          />
          <div className="relative">
            <p className="font-display text-earth-300 text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              Manufacturer-Verified Class B Buyer Guide
            </p>
            <h1 className="font-display font-black text-4xl md:text-6xl lg:text-7xl text-sand-100 leading-[1.05] tracking-tight mb-6 drop-shadow-[0_3px_18px_rgba(0,0,0,0.85)]">
              Find Your
              <br />
              <span className="text-earth-300">Perfect Van.</span>
            </h1>
            <p className="text-sand-100 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              Every specification checked against the manufacturer. Every price
              conflict and four-season compromise stated in plain English—written
              by a {BUSINESS.founder.vanOwned} owner so you buy the right rig the
              first time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/compare"
                className="px-8 py-4 font-display font-bold text-sm tracking-widest uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors shadow-lg shadow-black/45"
              >
                Compare Vans Side-by-Side
              </Link>
              <Link
                href="/find-my-van"
                className="px-8 py-4 font-display font-bold text-sm tracking-widest uppercase bg-charcoal-950/65 border border-sand-100/60 hover:border-earth-300 text-sand-100 hover:text-earth-300 rounded transition-colors backdrop-blur-xs shadow-lg shadow-black/35"
              >
                Take the 8-Question Quiz
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Band 2: Warm Sunlit Sand Editorial Standard & 4 Buyer Tools ─── */}
      <section className="py-20 px-6 bg-sand-100 text-charcoal-950 border-b border-sand-300">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="font-display text-earth-800 text-xs font-bold tracking-[0.3em] uppercase mb-3">
              Our Verification Standard &amp; Buyer Workbench
            </p>
            <h2 className="font-display font-black text-3xl md:text-5xl text-charcoal-950 leading-tight mb-5">
              The Class B market is crowded. We verify the numbers before you
              shop.
            </h2>
            <p className="text-charcoal-800 text-base md:text-lg leading-relaxed">
              From trail-focused AWD Sprinters like the Winnebago Revel and
              Storyteller Overland MODE to family ProMasters like the Winnebago
              Solis, luxury touring coaches like the Airstream Interstate, and
              custom builders like Sportsmobile—we audit chassis limits, tank
              sizes, lithium kWh, winter plumbing, and true starting prices
              directly from manufacturer spec sheets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Tool 1 — Compare Side-by-Side */}
            <Link
              href="/compare"
              className="group bg-white border border-sand-300 rounded-2xl p-6 flex flex-col shadow-sm hover:shadow-md hover:border-earth-600 transition-all"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-earth-100 border border-earth-200 flex items-center justify-center text-earth-800 group-hover:bg-earth-700 group-hover:text-sand-100 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                    />
                  </svg>
                </div>
                <span className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-800 bg-earth-100 border border-earth-200 px-2.5 py-1 rounded-full">
                  {vans.length} Ledger Models
                </span>
              </div>
              <h3 className="font-display font-black text-lg text-charcoal-950 mb-2 group-hover:text-earth-800 transition-colors">
                Compare Side-by-Side
              </h3>
              <p className="text-charcoal-700 text-sm leading-relaxed flex-1 mb-5">
                Put 2 or 3 Class B vans head to head across MSRP, AWD/FWD,
                fresh/gray tanks, cassette vs. black tank, and lithium kWh.
              </p>
              <span className="text-xs font-display font-bold tracking-wider uppercase text-earth-800 group-hover:text-earth-900">
                Open Spec Engine &rarr;
              </span>
            </Link>

            {/* Tool 2 — Find My Van Quiz */}
            <Link
              href="/find-my-van"
              className="group bg-white border border-sand-300 rounded-2xl p-6 flex flex-col shadow-sm hover:shadow-md hover:border-earth-600 transition-all"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-earth-100 border border-earth-200 flex items-center justify-center text-earth-800 group-hover:bg-earth-700 group-hover:text-sand-100 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <span className="font-display text-[10px] font-bold tracking-widest uppercase text-forest-800 bg-forest-900/10 border border-forest-700/30 px-2.5 py-1 rounded-full">
                  8 Questions
                </span>
              </div>
              <h3 className="font-display font-black text-lg text-charcoal-950 mb-2 group-hover:text-earth-800 transition-colors">
                Find My Van Quiz
              </h3>
              <p className="text-charcoal-700 text-sm leading-relaxed flex-1 mb-5">
                Filter by budget, berths, bathroom preference, winter camping,
                and AWD terrain—ungated and ranked in under 60 seconds.
              </p>
              <span className="text-xs font-display font-bold tracking-wider uppercase text-earth-800 group-hover:text-earth-900">
                Take Match Quiz &rarr;
              </span>
            </Link>

            {/* Tool 3 — Vans For Sale & Spec Checker */}
            <Link
              href="/for-sale"
              className="group bg-white border border-sand-300 rounded-2xl p-6 flex flex-col shadow-sm hover:shadow-md hover:border-earth-600 transition-all"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-earth-100 border border-earth-200 flex items-center justify-center text-earth-800 group-hover:bg-earth-700 group-hover:text-sand-100 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                </div>
                <span className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-800 bg-earth-100 border border-earth-200 px-2.5 py-1 rounded-full">
                  FB Spec Checker
                </span>
              </div>
              <h3 className="font-display font-black text-lg text-charcoal-950 mb-2 group-hover:text-earth-800 transition-colors">
                For Sale &amp; Spec Checker
              </h3>
              <p className="text-charcoal-700 text-sm leading-relaxed flex-1 mb-5">
                Audit any Facebook Marketplace or dealer Class B price against
                verified factory baselines and set Priority Buyer Alerts.
              </p>
              <span className="text-xs font-display font-bold tracking-wider uppercase text-earth-800 group-hover:text-earth-900">
                Inspect &amp; Check Price &rarr;
              </span>
            </Link>

            {/* Tool 4 — 24 Owner Guides */}
            <Link
              href="/blog"
              className="group bg-white border border-sand-300 rounded-2xl p-6 flex flex-col shadow-sm hover:shadow-md hover:border-earth-600 transition-all"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-earth-100 border border-earth-200 flex items-center justify-center text-earth-800 group-hover:bg-earth-700 group-hover:text-sand-100 transition-colors">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <span className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-800 bg-earth-100 border border-earth-200 px-2.5 py-1 rounded-full">
                  24 Owner Guides
                </span>
              </div>
              <h3 className="font-display font-black text-lg text-charcoal-950 mb-2 group-hover:text-earth-800 transition-colors">
                Owner-Led Field Guides
              </h3>
              <p className="text-charcoal-700 text-sm leading-relaxed flex-1 mb-5">
                Garage door &amp; shop depth math, 51V lithium runtime tables,
                NHTSA used-van recall checks, and zero sponsored fluff.
              </p>
              <span className="text-xs font-display font-bold tracking-wider uppercase text-earth-800 group-hover:text-earth-900">
                Read the Guides &rarr;
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Band 3: Featured Class B Models (Visual Photo/Blueprint + Telemetry) ─── */}
      <section className="py-20 px-6 bg-charcoal-900 border-b border-charcoal-700">
        <div className="max-w-7xl mx-auto">
          <p className="font-display text-earth-400 text-xs font-bold tracking-[0.3em] uppercase mb-3 text-center">
            Fact-Checked Dossiers
          </p>
          <h2 className="font-display font-black text-3xl md:text-4xl text-sand-100 text-center mb-4">
            Featured Class B Models
          </h2>
          <p className="text-sand-400 text-base md:text-lg leading-relaxed text-center max-w-2xl mx-auto mb-14">
            Six of our {classBCount} verified steel-body Class B van guides,
            spanning entry-price ProMasters to flagship AWD Sprinters—paired
            with scale chassis profiles and visual spec meters.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {featuredVans.map(({ van, content, telemetry }) => (
              <Link
                key={van.id}
                href={`/models/${van.id}`}
                className="group bg-charcoal-800 border border-charcoal-600 rounded-2xl overflow-hidden flex flex-col hover:border-earth-500 transition-all"
              >
                <VanVisualHeader
                  modelId={van.id}
                  fallbackChassis={van.chassis}
                  aspect="16/10"
                  className="border-b border-charcoal-700"
                />

                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-3">
                    <span className="block font-display text-[10px] font-bold tracking-[0.22em] uppercase text-earth-400 mb-1">
                      {van.maker} · {content.ledger.modelYear}
                    </span>
                    <h3 className="font-display font-black text-2xl text-sand-100 group-hover:text-earth-300 transition-colors">
                      {van.name}
                    </h3>
                    <p className="text-sand-300 text-sm line-clamp-1 mt-1">
                      {content.tagline}
                    </p>
                  </div>

                  <div className="mb-4">
                    <SpecPillRow
                      surface="dark"
                      items={[
                        {
                          icon: "drive",
                          label: van.drive,
                          highlight: van.has4x4,
                        },
                        {
                          icon: "winter",
                          label: van.winterRating,
                          highlight: van.winterRating === "Four-season",
                        },
                        {
                          icon: "sleeps",
                          label: `Sleeps ${van.sleepingCapacity}${
                            van.sleepsMax > van.sleepingCapacity
                              ? `–${van.sleepsMax}`
                              : ""
                          }`,
                        },
                      ]}
                    />
                  </div>

                  <div className="space-y-3 mb-5">
                    <SpecMeterBar
                      label="Fresh Water"
                      icon="water"
                      valueText={telemetry.freshShort}
                      numericValue={telemetry.freshGal}
                      maxValue={40}
                      tone="forest"
                      surface="dark"
                    />
                    <SpecMeterBar
                      label="Base Price"
                      icon="price"
                      valueText={van.priceRange}
                      numericValue={telemetry.priceUsd}
                      maxValue={315000}
                      tone="earth"
                      surface="dark"
                    />
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-4 pt-3.5 border-t border-charcoal-700">
                    <span className="text-xs text-sand-400">
                      {telemetry.batteryShort}
                    </span>
                    <span className="text-xs font-display font-bold tracking-wider uppercase text-earth-400 group-hover:text-earth-300 transition-colors whitespace-nowrap">
                      Read Dossier &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <p className="text-center mt-10 text-sand-400 text-sm md:text-base">
            <Link
              href="/market"
              className="text-earth-400 underline hover:text-earth-300 font-medium"
            >
              Browse the full {MODEL_COUNT}-model market index
            </Link>{" "}
            — every factory and builder Class B on sale today.
          </p>
        </div>
      </section>

      {/* ─── Band 3B: Dedicated Separate Wing — Compact 4x4 Class C & Expedition Trucks ─── */}
      <section className="py-20 px-6 bg-charcoal-950 border-b border-charcoal-700">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-display text-earth-400 text-xs font-bold tracking-[0.3em] uppercase mb-3">
                Separate Wing · {classCCount} Verified Composite &amp; 4x4 Rigs
              </p>
              <h2 className="font-display font-black text-3xl md:text-4xl text-sand-100 leading-tight">
                Compact 4x4 Class C Crossovers &amp; Expedition Trucks
              </h2>
              <p className="text-sand-400 text-base leading-relaxed max-w-2xl mt-3">
                Outgrowing a steel Class B&apos;s water tank or gear storage without
                wanting a slide-out motorhome? We track {classCCount} zero-slide AWD
                composite Class Cs and 4x4 bed-delete trucks in their own dedicated
                section—with honest 84&Prime;&ndash;96&Prime; width and 12-ft/14-ft
                shop door disclosures.
              </p>
            </div>
            <Link
              href="/compare#class-c-section"
              className="px-5 py-3 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors shrink-0 w-fit"
            >
              Compare All {classCCount} Class C &amp; 4x4 Rigs &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {featuredClassCRigs.map(({ van, content, telemetry }) => (
              <Link
                key={van.id}
                href={`/models/${van.id}`}
                className="group bg-charcoal-900 border border-charcoal-700 rounded-2xl overflow-hidden flex flex-col hover:border-earth-500 transition-all"
              >
                <VanVisualHeader
                  modelId={van.id}
                  fallbackChassis={van.chassis}
                  aspect="16/10"
                  compact
                  className="border-b border-charcoal-800"
                />

                <div className="p-5 flex flex-col flex-1">
                  <span className="block font-display text-[10px] font-bold tracking-[0.2em] uppercase text-earth-400 mb-1">
                    {van.maker} · {content.ledger.modelYear}
                  </span>
                  <h3 className="font-display font-black text-xl text-sand-100 group-hover:text-earth-300 transition-colors mb-1">
                    {formatVanName(van.maker, van.name)}
                  </h3>
                  <p className="text-xs text-sand-400 mb-4 line-clamp-2">
                    {telemetry.garageShort}
                  </p>

                  <div className="space-y-2.5 mb-4">
                    <SpecMeterBar
                      label="Fresh Water"
                      icon="water"
                      valueText={telemetry.freshShort}
                      numericValue={telemetry.freshGal}
                      maxValue={120}
                      tone="forest"
                      surface="dark"
                    />
                    <SpecMeterBar
                      label="Base Price"
                      icon="price"
                      valueText={van.priceRange}
                      numericValue={telemetry.priceUsd}
                      maxValue={510000}
                      tone="earth"
                      surface="dark"
                    />
                  </div>

                  <div className="mt-auto pt-3 border-t border-charcoal-800 flex items-center justify-between text-xs">
                    <span className="text-sand-400 truncate pr-2">
                      {telemetry.batteryShort}
                    </span>
                    <span className="font-display font-bold tracking-wider uppercase text-earth-400 group-hover:text-earth-300 shrink-0">
                      Dossier &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Band 4: Warm Sunlit Sand 4K Sprinter RV Garage Fit-Test Spotlight ─── */}
      <section className="py-20 px-6 bg-sand-100 text-charcoal-950 border-b border-sand-300">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: 4K Primary Fit-Test Photo + High-Lift Track Thumbnail */}
          <div className="lg:col-span-7 space-y-3">
            <Link
              href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
              className="group block relative aspect-[16/10] rounded-2xl overflow-hidden border border-sand-300 shadow-md bg-charcoal-900"
            >
              <Image
                src="/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test.webp"
                alt="Mark Abplanalp's 24 ft 2 in 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile centered inside a 12-foot residential RV shop bay"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute top-3 left-3 rounded-full bg-charcoal-950/85 border border-charcoal-700 px-3 py-1 font-display text-[10px] font-bold tracking-widest uppercase text-earth-300">
                Dec 1, 2026 Tape-Measure Field Test · 4K Nikon Z8
              </div>
            </Link>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-white border border-sand-300 rounded-xl p-3 shadow-xs">
              <div className="sm:col-span-4 relative aspect-[16/10] rounded-lg overflow-hidden bg-charcoal-900">
                <Image
                  src="/images/garage-fit-test/high-lift-rv-door-tracks-sprinter-ac-clearance.webp"
                  alt="High-lift RV garage door tracks clearing the rooftop air conditioner shroud on a high-roof Sprinter camper van"
                  fill
                  sizes="(max-width: 640px) 100vw, 220px"
                  className="object-cover"
                />
              </div>
              <div className="sm:col-span-8 px-1">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-800 mb-0.5">
                  Overhead Track Trap Verified
                </p>
                <p className="text-xs text-charcoal-800 leading-relaxed">
                  Why standard horizontal garage tracks clip rooftop A/C shrouds
                  even behind tall doors—and how{" "}
                  <strong className="text-charcoal-950">
                    high-lift ceiling tracks + jackshaft openers
                  </strong>{" "}
                  preserve full clearance.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy + Tape-Measure Stat Chips */}
          <div className="lg:col-span-5">
            <p className="font-display text-xs font-bold tracking-[0.28em] uppercase text-earth-800 mb-3">
              Firsthand Owner Measurement Report
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-charcoal-950 leading-tight mb-4">
              Will a Class B Camper Van Actually Fit in Your Garage or RV Shop?
            </h2>
            <p className="text-charcoal-800 text-base leading-relaxed mb-6">
              Standard 7-ft and 8-ft home doors block every high-roof Class B on
              sale, 10-ft doors leave razor-thin margin on sloped aprons, and
              nominal &ldquo;30-foot&rdquo; RV bays lose over 3.5 feet to stem
              walls and door tracks. We backed our{" "}
              <strong className="text-charcoal-950">
                24&apos; 2&quot; Sprinter 170 EXT Sportsmobile
              </strong>{" "}
              into two new residential RV bays with a tape measure to verify the
              real numbers.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-7">
              <div className="bg-white border border-sand-300 rounded-xl p-3.5 shadow-xs">
                <span className="block font-display text-[10px] font-bold tracking-widest uppercase text-earth-800 mb-0.5">
                  Tested Bay Depths
                </span>
                <span className="font-display font-black text-lg text-charcoal-950">
                  35&apos;0&quot; vs. 26&apos;5&quot;
                </span>
                <span className="block text-[11px] text-charcoal-600">
                  Clear interior wall-to-door
                </span>
              </div>
              <div className="bg-white border border-sand-300 rounded-xl p-3.5 shadow-xs">
                <span className="block font-display text-[10px] font-bold tracking-widest uppercase text-earth-800 mb-0.5">
                  Verified Door Spec
                </span>
                <span className="font-display font-black text-lg text-charcoal-950">
                  12-Ft (144&quot;)
                </span>
                <span className="block text-[11px] text-charcoal-600">
                  Zero apron breakover stress
                </span>
              </div>
              <div className="bg-white border border-sand-300 rounded-xl p-3.5 shadow-xs">
                <span className="block font-display text-[10px] font-bold tracking-widest uppercase text-earth-800 mb-0.5">
                  Rig Bumper Length
                </span>
                <span className="font-display font-black text-lg text-charcoal-950">
                  24&apos; 2&quot; (290&quot;)
                </span>
                <span className="block text-[11px] text-charcoal-600">
                  Sprinter 3500 170&quot; EXT
                </span>
              </div>
              <div className="bg-white border border-sand-300 rounded-xl p-3.5 shadow-xs">
                <span className="block font-display text-[10px] font-bold tracking-widest uppercase text-earth-800 mb-0.5">
                  Winter LiFePO4 Bay
                </span>
                <span className="font-display font-black text-lg text-charcoal-950">
                  50A + 45–55&deg;F
                </span>
                <span className="block text-[11px] text-charcoal-600">
                  NEMA 14-50 &amp; mini-split
                </span>
              </div>
            </div>

            <Link
              href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
              className="inline-block px-7 py-3.5 font-display font-bold text-xs tracking-widest uppercase bg-charcoal-950 hover:bg-earth-800 text-sand-100 rounded-lg transition-colors shadow-sm"
            >
              Read the 12-Model Garage Fit Guide &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Band 5: Authentic Sprinter Coastal Camp CTA Strip ─── */}
      <section className="relative py-28 px-6 overflow-hidden bg-charcoal-950">
        <Image
          src="/IMG_1329.jpeg"
          alt="Mark Abplanalp's 2013 Sportsmobile Sprinter Class B camper van parked at an ocean overlook with mountain bikes on the rear hitch"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-charcoal-950/45 via-charcoal-950/35 to-charcoal-950/60"
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-display font-black text-3xl md:text-5xl text-sand-100 leading-tight mb-6 drop-shadow">
            The right van changes{" "}
            <span className="text-earth-300">everything.</span>
          </h2>
          <p className="text-sand-200 text-lg leading-relaxed mb-10 drop-shadow">
            Weekend warrior or full-timer, forest-road boondocker or highway
            tourer—match your budget, sleeping count, and winter needs to the
            Class B platform actually built for your trips.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/find-my-van"
              className="inline-block px-8 py-4 font-display font-bold text-sm tracking-widest uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
            >
              Find My Van
            </Link>
            <Link
              href="/compare"
              className="inline-block px-8 py-4 font-display font-bold text-sm tracking-widest uppercase bg-charcoal-950/80 border border-sand-200/50 hover:border-earth-300 text-sand-100 hover:text-earth-300 rounded transition-colors"
            >
              Compare All {vans.length} Models
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
