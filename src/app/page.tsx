import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { vans } from "@/lib/vans";
import { getModelPage } from "@/lib/model-pages";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  organizationRef,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";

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
  const freshWater = content.ledger.attributes.find(
    (a) => a.attribute === "freshWaterGal"
  );
  const freshLabel = freshWater
    ? typeof freshWater.value === "number"
      ? `${freshWater.value} gal`
      : String(freshWater.value)
    : "See guide";
  return { van, content, freshLabel };
}).filter((f): f is NonNullable<typeof f> => f !== null);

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

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative flex flex-col overflow-hidden bg-charcoal-950 pt-20 md:pt-0 md:min-h-screen md:items-center md:justify-center">
        {/* Optimized camera hero via next/image priority */}
        <div className="relative aspect-[16/10] w-full shrink-0 md:absolute md:inset-0 md:aspect-auto md:h-full">
          <Image
            src="/DSC_0795.jpeg"
            alt="Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van at a coastal campsite"
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover object-[center_42%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-charcoal-950 md:hidden" />
        </div>

        {/* Light edge gradient keeps the coastal photo bright while grounding nav & section transition */}
        <div
          aria-hidden
          className="absolute inset-0 hidden md:block bg-gradient-to-b from-charcoal-950/35 via-charcoal-950/12 to-charcoal-950/55"
        />

        <div className="relative z-10 mx-auto w-full max-w-4xl px-6 py-12 text-center md:py-24">
          {/* Soft, tightly feathered local cushion behind text only—leaves the surrounding Sprinter, bikes & hillside bright */}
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

      {/* ─── Intro ────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-charcoal-900">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-display text-earth-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Our Rule
          </p>
          <h2 className="font-display font-black text-3xl md:text-4xl text-sand-100 leading-tight mb-6">
            The Class B market is crowded.
            <br />
            We verify the numbers before you shop.
          </h2>
          <p className="text-sand-300 text-lg leading-relaxed">
            From trail-focused AWD Sprinters like the Winnebago Revel and
            Storyteller Overland MODE to family ProMasters like the Winnebago
            Solis, luxury touring coaches like the Airstream Interstate, and
            custom builders like Sportsmobile—every van makes real compromises.
            We document chassis limits, tank sizes, lithium capacity, winter
            plumbing, and true starting prices directly from manufacturer spec
            sheets, with zero sponsored fluff or dealer spin.
          </p>
        </div>
      </section>

      {/* ─── Feature Cards ────────────────────────────────────── */}
      <section className="py-20 px-6 bg-charcoal-800">
        <div className="max-w-7xl mx-auto">
          <p className="font-display text-earth-400 text-xs font-bold tracking-[0.3em] uppercase mb-4 text-center">
            Buyer Tools
          </p>
          <h2 className="font-display font-black text-3xl md:text-4xl text-sand-100 text-center mb-14">
            Everything You Need to Decide.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 — Compare Vans */}
            <div className="group bg-charcoal-700 border border-charcoal-600 rounded-lg p-8 flex flex-col hover:border-earth-600 transition-colors">
              <div className="flex items-start justify-between mb-6">
                <svg
                  className="w-8 h-8 text-earth-500 group-hover:text-earth-400 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                  />
                </svg>
                <span className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-300 bg-earth-900/60 px-2 py-1 rounded">
                  Interactive Tool
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-sand-100 mb-3">
                Side-by-Side Spec Engine
              </h3>
              <p className="text-sand-300 text-sm leading-relaxed flex-1 mb-8">
                Put 2 or 3 verified Class B vans head to head across MSRP,
                chassis, AWD/4x4 drivetrain, water tanks, cassette vs. black
                tank, lithium kWh, and cold-weather hardware.
              </p>
              <Link
                href="/compare"
                className="inline-block w-fit text-sm font-display font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300 transition-colors"
              >
                Open Spec Engine &rarr;
              </Link>
            </div>

            {/* Card 2 — Find Your Match */}
            <div className="group bg-charcoal-700 border border-charcoal-600 rounded-lg p-8 flex flex-col hover:border-earth-600 transition-colors">
              <div className="flex items-start justify-between mb-6">
                <svg
                  className="w-8 h-8 text-earth-500 group-hover:text-earth-400 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                <span className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-300 bg-earth-900/60 px-2 py-1 rounded">
                  8 Questions
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-sand-100 mb-3">
                Find Your Match
              </h3>
              <p className="text-sand-300 text-sm leading-relaxed flex-1 mb-8">
                Answer eight questions on budget, sleeping count, bathroom
                needs, winter camping, and terrain—with hard constraints
                enforced—to get an instant, ungated Class B recommendation.
              </p>
              <Link
                href="/find-my-van"
                className="inline-block w-fit text-sm font-display font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300 transition-colors"
              >
                Take the Match Quiz &rarr;
              </Link>
            </div>

            {/* Card 3 — Owner-Led Guides */}
            <div className="group bg-charcoal-700 border border-charcoal-600 rounded-lg p-8 flex flex-col hover:border-earth-600 transition-colors">
              <div className="flex items-start justify-between mb-6">
                <svg
                  className="w-8 h-8 text-earth-500 group-hover:text-earth-400 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                <span className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-300 bg-earth-900/60 px-2 py-1 rounded">
                  Field Guides
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-sand-100 mb-3">
                Owner-Led Buying Guides
              </h3>
              <p className="text-sand-300 text-sm leading-relaxed flex-1 mb-8">
                Manufacturer-verified spec ledgers, honest payload and
                four-season plumbing realities, NHTSA recall checklists for used
                vans, and zero sponsored vanfluencer fluff.
              </p>
              <Link
                href="/blog"
                className="inline-block w-fit text-sm font-display font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300 transition-colors"
              >
                Read the Guides &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured Vans (Sculpted Spec Dossier Cards) ──────── */}
      <section className="py-20 px-6 bg-charcoal-900">
        <div className="max-w-7xl mx-auto">
          <p className="font-display text-earth-400 text-xs font-bold tracking-[0.3em] uppercase mb-4 text-center">
            Fact-Checked Dossiers
          </p>
          <h2 className="font-display font-black text-3xl md:text-4xl text-sand-100 text-center mb-4">
            Featured Class B Models
          </h2>
          <p className="text-sand-400 text-lg leading-relaxed text-center max-w-2xl mx-auto mb-14">
            Six of our twelve full model guides, spanning entry-price ProMasters
            to flagship AWD Sprinters—every number sourced from manufacturer
            publications.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {featuredVans.map(({ van, content, freshLabel }) => (
              <Link
                key={van.id}
                href={`/models/${van.id}`}
                className="group bg-charcoal-800 border border-charcoal-600 rounded-xl overflow-hidden flex flex-col hover:border-earth-500 transition-colors"
              >
                {/* Sculpted Typographic Spec Dossier Header */}
                <div className="p-6 bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-earth-900/25 border-b border-charcoal-700">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-earth-400">
                      {van.maker} · {content.ledger.modelYear}
                    </span>
                    <span
                      className={`font-display text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border ${
                        van.has4x4
                          ? "text-forest-400 bg-forest-900/40 border-forest-800"
                          : "text-sand-300 bg-charcoal-800 border-charcoal-600"
                      }`}
                    >
                      {van.drive}
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-sand-100 group-hover:text-earth-300 transition-colors mb-1">
                    {van.name}
                  </h3>
                  <p className="text-xs text-sand-400">{van.chassis}</p>
                </div>

                {/* Spec Strip */}
                <div className="px-6 py-3.5 bg-charcoal-900/60 border-b border-charcoal-700 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="block font-display text-[9px] font-bold tracking-widest uppercase text-sand-500">
                      Sleeps
                    </span>
                    <span className="text-sand-200 font-semibold">
                      {van.sleepingCapacity}
                    </span>
                  </div>
                  <div>
                    <span className="block font-display text-[9px] font-bold tracking-widest uppercase text-sand-500">
                      Fresh Water
                    </span>
                    <span className="text-sand-200 font-semibold truncate block">
                      {freshLabel.split("(")[0].trim()}
                    </span>
                  </div>
                  <div>
                    <span className="block font-display text-[9px] font-bold tracking-widest uppercase text-sand-500">
                      Season
                    </span>
                    <span className="text-sand-200 font-semibold">
                      {van.winterRating}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-sand-300 text-sm leading-relaxed mb-6">
                    {content.tagline}
                  </p>
                  <div className="mt-auto flex items-end justify-between gap-4 pt-4 border-t border-charcoal-700">
                    <div>
                      <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-0.5">
                        Verified Base Price
                      </p>
                      <p className="text-earth-300 font-semibold">
                        {van.priceRange}
                      </p>
                    </div>
                    <span className="text-xs font-display font-bold tracking-wider uppercase text-earth-400 group-hover:text-earth-300 transition-colors whitespace-nowrap">
                      Read Dossier &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <p className="text-center mt-10 text-sand-400">
            <Link
              href="/market"
              className="text-earth-400 underline hover:text-earth-300"
            >
              Browse the full 81-van market index
            </Link>{" "}
            — every factory and builder Class B on sale today.
          </p>
        </div>
      </section>

      {/* ─── Authentic Sprinter Coastal Camp CTA Strip ─────────── */}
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
              Compare All 12 Models
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
