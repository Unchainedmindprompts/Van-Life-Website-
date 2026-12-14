import Link from "next/link";
import type { Metadata } from "next";
import { formatVanName, vans } from "@/lib/vans";
import { BRAND_COUNT, MODEL_COUNT } from "@/lib/market";
import { getModelPage } from "@/lib/model-pages";
import { posts } from "@/lib/posts";
import { steps } from "@/lib/quiz";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  organizationRef,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import { getVerifiedTelemetry } from "@/lib/spec-telemetry";
import ShowroomRigCard from "@/components/ShowroomRigCard";
import ClippedScrollWindow from "@/components/kinetic/ClippedScrollWindow";
import ExpandingTerrainRail, {
  type TerrainPillarItem,
} from "@/components/kinetic/ExpandingTerrainRail";
import PinnedCurtainHero from "@/components/kinetic/PinnedCurtainHero";
import ScrollZoomAperture from "@/components/kinetic/ScrollZoomAperture";
import SideGlideShowcase from "@/components/kinetic/SideGlideShowcase";

const PAGE_TITLE =
  "Starry Van | Manufacturer-Verified Class B Camper Van & 4x4 Expedition Guide";
const PAGE_DESCRIPTION =
  "Compare Class B camper vans and compact 4x4 expedition rigs side by side with manufacturer-verified specs, real OCCC payload and four-season capacities, and owner-led guidance—zero dealer spin.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/",
  image: "/images/heroes/starryvan-home-og-1200x630.jpg",
  imageAlt:
    "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van parked at a coastal campsite with mountain bikes",
});

/** Featured Class B camper van dossiers, spanning entry ProMasters to AWD Sprinters. */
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
  return {
    van,
    modelYear: content.ledger.modelYear,
    tagline: content.tagline,
    telemetry,
  };
}).filter((f): f is NonNullable<typeof f> => f !== null);

/** Dedicated Separate Wing: AWD Compact Class C Crossovers, 4x4 Super Cs & Expedition Trucks. */
const FEATURED_CLASS_C_SLUGS = [
  "winnebago-ekko-22a",
  "entegra-condor-22t",
  "aeonrv",
  "entegra-accolade-xt-29t",
  "dynamax-isata-5-28ss-4x4",
  "storyteller-gxv-hilt",
];

const featuredClassCRigs = FEATURED_CLASS_C_SLUGS.map((slug) => {
  const van = vans.find((v) => v.id === slug);
  const content = getModelPage(slug);
  if (!van || !content) return null;
  const telemetry = getVerifiedTelemetry(slug);
  return {
    van,
    modelYear: content.ledger.modelYear,
    tagline: content.tagline,
    telemetry,
  };
}).filter((f): f is NonNullable<typeof f> => f !== null);

const classBCount = vans.filter((v) => v.vehicleType === "class-b-van").length;
const classCCount = vans.filter(
  (v) => v.vehicleType === "crossover-truck"
).length;

const TERRAIN_PILLARS: TerrainPillarItem[] = [
  {
    index: "01",
    subtitle: "Starlink · 48V Lithium · Silent A/C",
    title: "Remote Work & Coastal Basecamp",
    specTag: "16.8 KWH · 51V LITHIUM",
    description:
      "Run dual monitors, Starlink High Performance, induction cooking, and whisper-quiet overnight air conditioning from a coastal bluff—zero generator drone required.",
    imageSrc: "/images/heroes/sprinter-open-doors-meadow-hero.webp",
    imageAlt:
      "High-roof Mercedes-Benz Sprinter camper van with rear doors open overlooking an alpine meadow workspace",
    objectPosition: "center 52%",
    rigs: [
      { label: "Remote Vans Aegis (16.8 kWh)", href: "/models/remote-vans-aegis" },
      { label: "Grech Terreno AWD", href: "/models/grech-terreno" },
      { label: "Grand Design Lineage VT", href: "/models/grand-design-lineage-vt" },
    ],
    ctaLabel: "Size Your 48V Power Bank",
    ctaHref: "/systems/off-grid-power-kits",
  },
  {
    index: "02",
    subtitle: "Sub-21-Ft Nimble · Pop-Top Berths",
    title: "National Parks & Family Weekenders",
    specTag: "SLEEPS 2–4 · 10-FT DOOR",
    description:
      "Slip into standard national park trailhead stalls where 30-foot motorhomes get turned away, with pop-top sky bunks for kids, rear bike racks, and enclosed wet baths.",
    imageSrc: "/images/blog-covers/family-poptop-camper-van-twilight.jpg",
    imageAlt:
      "Pop-top Class B family camper van illuminated warmly at a forest campsite at twilight",
    objectPosition: "center 46%",
    rigs: [
      { label: "Winnebago Solis 59P", href: "/models/winnebago-solis" },
      { label: "Winnebago Travato", href: "/models/winnebago-travato" },
      { label: "Thor Tellaro", href: "/models/thor-tellaro" },
    ],
    ctaLabel: `Take ${steps.length}-Question Family & Pet Match Quiz`,
    ctaHref: "/find-my-van",
  },
  {
    index: "03",
    subtitle: "AWD Twin-Turbo · 10°F Hydronic Heat",
    title: "Forest Service Roads & Ski-Lot Winters",
    specTag: "INTERNAL TANKS · AWD",
    description:
      "Chase powder storms and washboard USFS fire roads in high-clearance Sprinter AWD and Transit Trail rigs built with heated interior water plumbing and diesel hydronic heat.",
    imageSrc: "/hero-storyteller-profile.jpg",
    imageAlt:
      "Storyteller Overland Classic MODE Mercedes-Benz Sprinter 2500 AWD camper van crossing a shallow mountain forest creek",
    objectPosition: "center 55%",
    rigs: [
      { label: "Storyteller MODE AWD", href: "/models/storyteller-overland-mode" },
      { label: "Winnebago Revel AWD", href: "/models/winnebago-revel" },
      { label: "Pleasure-Way Ontour 2.2", href: "/models/pleasure-way-ontour-22" },
    ],
    ctaLabel: "Read Winter Class B Engineering Guide",
    ctaHref: "/blog/best-class-b-vans-for-winter",
  },
  {
    index: "04",
    subtitle: "True 4WD Low-Range · Composite Cabins",
    title: "Extreme Off-Grid 4x4 Expedition",
    specTag: "50–120 GAL WATER · R-15",
    description:
      "Step beyond steel van walls into zero-slide R-15 and Carbon-Kevlar composite cabins on Ford F-350, Ram 5500, and AWD cutaway chassis built for multi-week backcountry autonomy.",
    imageSrc: "/images/heroes/sportsmobile-canyon-hero-4k.webp",
    imageAlt:
      "Off-grid 4x4 expedition camper van staged below towering desert canyon walls",
    objectPosition: "center 54%",
    rigs: [
      { label: "Storyteller GXV HILT", href: "/models/storyteller-gxv-hilt" },
      { label: "Rossmönster Baja 4x4", href: "/models/rossmonster-baja" },
      { label: "AEONrv", href: "/models/aeonrv" },
      { label: "Winnebago EKKO 22A", href: "/models/winnebago-ekko-22a" },
    ],
    ctaLabel: "Explore 4x4 Crossover & Truck Wing",
    ctaHref: "#expedition-4x4-wing",
  },
];

const FLAGSHIP_GUIDE_SLUGS = [
  "best-transit-based-class-b-vans",
  "best-compact-4x4-class-c-rvs",
  "best-sprinter-awd-camper-vans",
  "promaster-vs-sprinter-vs-transit-class-b",
];

const flagshipGuides = FLAGSHIP_GUIDE_SLUGS.map((slug) =>
  posts.find((p) => p.slug === slug)
).filter((p): p is NonNullable<typeof p> => Boolean(p));

const TACTICAL_COCKPITS = [
  {
    index: "01",
    badge: "60-Second Match",
    title: `${steps.length}-Question Rig Matcher`,
    metric: `${vans.length} Rigs Ranked`,
    summary:
      "Filter by Sprinter vs. Ford/Ram dealerships, Gas vs. Diesel driving habits, budget, sleeping berths, pets & unplugged A/C safety, wet vs. dry bath, and winter rating.",
    href: "/find-my-van",
    cta: "Launch Match Quiz",
  },
  {
    index: "02",
    badge: "Water & Gear Math",
    title: "Real OCCC Payload Calculator",
    metric: "8.34 LB / GAL",
    summary:
      "Load passengers, dogs, hitch e-bikes, and full fresh water against verified 9,050–19,500 lb GVWR ceilings before signing a build sheet.",
    href: "/systems/payload-calculator",
    cta: "Run Payload Audit",
  },
  {
    index: "03",
    badge: "6 Verified Kits",
    title: "48V Power & Rooftop A/C Sizer",
    metric: "1.5–16.8 KWH",
    summary:
      "Calculate real overnight air-conditioning, Starlink, and induction draw across EcoFlow, BLUETTI, Victron + Epoch, and factory 51V systems.",
    href: "/systems/off-grid-power-kits",
    cta: "Size Lithium Bank",
  },
  {
    index: "04",
    badge: "Founder Tested",
    title: "Suspension & Anti-Sway Matcher",
    metric: "AGILE · VC 4.3",
    summary:
      "Dial out interstate crosswind push, trailhead rocking, and rear leaf sag across Agile Offroad RIP, Van Compass Stage 4.3 / Topo 2.0, and SumoSprings.",
    href: "/systems/van-suspension",
    cta: "Match Your Chassis",
  },
] as const;

const allFeaturedShowroomRigs = [...featuredVans, ...featuredClassCRigs];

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
      url: `${ORIGIN}/images/heroes/starryvan-home-og-1200x630.jpg`,
    },
    mainEntity: { "@id": `${ORIGIN}/#featured-models` },
  },
  {
    "@type": "ItemList",
    "@id": `${ORIGIN}/#featured-models`,
    name: "Featured Manufacturer-Verified Class B Camper Vans & 4x4 Expedition Rigs",
    numberOfItems: allFeaturedShowroomRigs.length,
    itemListElement: allFeaturedShowroomRigs.map(({ van }, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: formatVanName(van.maker, van.name),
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

      {/* ─── Band 1: Pinned Full-Viewport Curtain Hero (Desert Chalk Sheet Scrolls Over It) ─── */}
      <PinnedCurtainHero
        src="/DSC_0795.jpeg"
        alt="Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van parked at a coastal campsite with mountain bikes"
        eyebrow="Manufacturer-Verified Class B & 4x4 Overland Ledger"
        headlineTop="Engineered For The"
        headlineAccent="Wild Beyond."
        description="From nimble AWD Sprinter and Transit camper vans to composite 4x4 Class C crossovers and expedition trucks—every tank, lithium kWh, payload ceiling, and four-season rating verified directly against official factory build sheets."
        primaryCta={{
          label: "Find Your Rig in 60 Seconds",
          href: "/find-my-van",
        }}
        secondaryCta={{
          label: `Compare All ${vans.length} Verified Rigs`,
          href: "/compare",
        }}
        metrics={[
          { value: `${vans.length}`, label: "Audited Rig Dossiers" },
          { value: `${MODEL_COUNT}`, label: `${BRAND_COUNT}-Brand Market Index` },
          { value: `${classBCount}`, label: "Class B Camper Vans" },
          { value: `${classCCount}`, label: "4x4 Crossovers & Trucks" },
        ]}
      />

      {/* ─── Band 2: OGroup-Style 4-Panel Expanding Terrain Rail (Daylight Desert Chalk Sheet) ─── */}
      <ExpandingTerrainRail
        eyebrow="01 // Choose Your Terrain & Travel Rhythm"
        heading="Four Ways To Live Out There."
        intro="Hover or tap each terrain stage to explore the rigs, power architectures, and four-season systems actually built for how you camp, work, and roam."
        pillars={TERRAIN_PILLARS}
      />

      {/* ─── Band 3: Class B Camper Van Showroom (Daylight Chalk + Side-Glide Entrances + Cockpit Drawers) ─── */}
      <section
        id="class-b-showroom"
        className="relative z-10 py-20 md:py-26 px-6 bg-chalk text-ink overflow-x-clip border-b border-ink/14"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                  02 // Steel-Body Class B Showroom · {classBCount} Verified Vans
                </span>
              </div>
              <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-ink leading-[0.95] tracking-tight">
                Flagship Class B Camper Vans.
              </h2>
              <p className="text-ink-muted text-base md:text-lg leading-relaxed mt-4">
                Clean showroom comparisons up front—with verified OCCC payload,
                full fresh-water mass, and winter plumbing disclosures tucked
                inside each rig&apos;s{" "}
                <strong className="text-ink font-semibold">
                  Engineering &amp; Payload Cockpit
                </strong>{" "}
                drawer whenever you want the deep telemetry.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/compare"
                className="px-5 py-3 font-display font-bold text-sm tracking-[0.16em] uppercase bg-basalt text-chalk hover:bg-signal rounded-sm transition-colors"
              >
                Compare All {classBCount} Class B Vans &rarr;
              </Link>
              <Link
                href="/market"
                className="px-5 py-3 font-display font-bold text-sm tracking-[0.16em] uppercase border border-ink/25 text-ink hover:border-signal-ink hover:text-signal-ink rounded-sm transition-colors"
              >
                {MODEL_COUNT}-Model Market Index
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {featuredVans.map(({ van, modelYear, tagline, telemetry }, idx) => (
              <SideGlideShowcase
                key={van.id}
                direction={idx % 2 === 0 ? "left" : "right"}
                distancePx={40}
                className="h-full"
              >
                <ShowroomRigCard
                  van={van}
                  modelYear={modelYear}
                  tagline={tagline}
                  telemetry={telemetry}
                  surface="light"
                />
              </SideGlideShowcase>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Band 4: Scroll-Driven Zoom Aperture (Expands Inset Desert Frame to 100vw Stage) ─── */}
      <ScrollZoomAperture
        imageSrc="/images/heroes/sprinter-sonoran-saguaro-hero.webp"
        imageAlt="Side-profile elevation of Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van parked in the Sonoran Desert beside a giant Saguaro cactus"
        objectPosition="center 56%"
        eyebrow="03 // Zero Brochure Spin · Primary-Source Fact Ledgers"
        heading="We Verify The Physics Before You Place A Deposit."
        description="Every model in our database is audited directly against official manufacturer spec sheets—exposing real yellow-sticker OCCC payload after full fresh water, true 48V lithium air-conditioning runtime, and 10-ft vs. 12-ft garage door clearance."
        ctaLabel="Open Side-by-Side Spec Workbench"
        ctaHref="/compare"
        stats={[
          {
            value: `${vans.length}`,
            label: "Fact-Ledger Dossiers",
            detail: `${classBCount} Class B vans + ${classCCount} 4x4 expedition rigs`,
          },
          {
            value: "16.8 kWh",
            label: "Peak 48V / 51V Lithium",
            detail: "Audited off-grid A/C & alternator recovery",
          },
          {
            value: "19,500 LB",
            label: "Class 5 4x4 Ceiling",
            detail: "From 9,050-lb Sprinters to Ram 5500 HILT",
          },
          {
            value: "$0",
            label: "Paid Builder Rankings",
            detail: "100% independent corroboration standard",
          },
        ]}
      />

      {/* ─── Band 5: Dedicated Separate Wing — Compact 4x4 Class C & Expedition Trucks (Starry-Night Basalt) ─── */}
      <section
        id="expedition-4x4-wing"
        className="relative z-10 py-22 md:py-28 px-6 bg-basalt-deep text-chalk overflow-x-clip border-b border-white/14"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
                  04 // 4x4 Class C &amp; Super C Wing · {classCCount} Verified Dossiers
                </span>
              </div>
              <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-chalk leading-[0.95] tracking-tight">
                AWD Class C Crossovers &amp; 4x4 Super Cs.
              </h2>
              <p className="text-chalk/78 text-base md:text-lg leading-relaxed mt-4">
                Outgrowing a steel van&apos;s 20–37 gallon water tank, wet bath,
                or towing limit? Explore all {classCCount} verified AWD Compact
                Class C crossovers and 2-speed 4x4 Super C / expedition rigs—with
                honest 84&Prime;&ndash;101&Prime; width, cab-over seam, and
                12-ft / 14-ft shop door disclosures.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/4x4-class-c-rvs"
                className="px-5 py-3.5 font-display font-bold text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
              >
                Open 4x4 Class C Showroom ({classCCount}) &rarr;
              </Link>
              <Link
                href="/compare?vans=entegra-condor-22t,jayco-granite-ridge-22t,winnebago-ekko-22a"
                className="px-5 py-3.5 font-display font-bold text-sm tracking-[0.16em] uppercase border border-white/25 text-chalk hover:border-champagne hover:text-champagne rounded-sm transition-colors"
              >
                Compare AWD Class C Trio
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredClassCRigs.map(
              ({ van, modelYear, tagline, telemetry }, idx) => (
                <SideGlideShowcase
                  key={van.id}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  distancePx={40}
                  className="h-full"
                >
                  <ShowroomRigCard
                    van={van}
                    modelYear={modelYear}
                    tagline={tagline}
                    telemetry={telemetry}
                    surface="dark"
                  />
                </SideGlideShowcase>
              )
            )}
          </div>
        </div>
      </section>

      {/* ─── Band 6: Clipped Panoramic Scroll Window (Page Scrolls Literally Over Coastal Imagery) ─── */}
      <ClippedScrollWindow
        imageSrc="/IMG_1329.jpeg"
        imageAlt="Mark Abplanalp's 2013 Sportsmobile Sprinter Class B camper van parked at an ocean overlook with mountain bikes on the rear hitch"
        objectPosition="center 52%"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
                05 // Owner-Built In North Idaho · Custom &amp; Pre-Owned
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-chalk leading-[0.95] tracking-tight mb-5 drop-shadow-[0_3px_16px_rgba(0,0,0,0.8)]">
              Ordering Custom Or Shopping Used?{" "}
              <span className="text-champagne">Check The Build First.</span>
            </h2>
            <p className="text-chalk/92 text-base sm:text-lg leading-relaxed max-w-2xl mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              After thirteen model years in a pre-owned{" "}
              {BUSINESS.founder.vanOwned}—zero conversion failures, coastal bike
              trips to single-digit ski lots—we built direct directories for
              vetted custom overland shops and a live price-audit tool for
              Facebook Marketplace and dealer listings.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5">
              <Link
                href="/builders"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 font-display font-bold text-sm tracking-[0.18em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-xl shadow-black/40"
              >
                <span>Explore Custom Overland Builders</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/for-sale"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 font-display font-bold text-sm tracking-[0.18em] uppercase bg-basalt-deep/85 hover:bg-basalt border border-chalk/35 hover:border-champagne text-chalk hover:text-champagne rounded-sm backdrop-blur-xs transition-colors"
              >
                <span>Vans For Sale &amp; FB Spec Checker</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-basalt/92 backdrop-blur-md border border-white/18 rounded-sm overflow-hidden shadow-2xl">
              <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
              <div className="p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/12">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne">
                    Direct Shop &amp; Market Access
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 bg-alpine/30 border border-alpine-bright/40 text-alpine-bright uppercase tracking-wider">
                    Verified
                  </span>
                </div>

                <div className="space-y-3.5">
                  <Link
                    href="/blog/field-van-vs-sportsmobile"
                    className="group block p-3.5 bg-basalt-deep/80 border border-white/12 hover:border-signal transition-colors"
                  >
                    <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-champagne mb-1">
                      Custom Converter Head-to-Head
                    </span>
                    <span className="block font-display font-bold text-lg uppercase tracking-wide text-chalk group-hover:text-champagne transition-colors">
                      Field Van vs. Sportsmobile: Split, Pricing &amp; Warranty &rarr;
                    </span>
                  </Link>

                  <Link
                    href="/for-sale"
                    className="group block p-3.5 bg-basalt-deep/80 border border-white/12 hover:border-signal transition-colors"
                  >
                    <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-champagne mb-1">
                      Used &amp; Dealer Audit Tool
                    </span>
                    <span className="block font-display font-bold text-lg uppercase tracking-wide text-chalk group-hover:text-champagne transition-colors">
                      Check Any Used Listing Against Factory MSRP &rarr;
                    </span>
                  </Link>

                  <Link
                    href="/builders"
                    className="group block p-3.5 bg-basalt-deep/80 border border-white/12 hover:border-signal transition-colors"
                  >
                    <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-champagne mb-1">
                      ID · WA · OR Overland Shops
                    </span>
                    <span className="block font-display font-bold text-lg uppercase tracking-wide text-chalk group-hover:text-champagne transition-colors">
                      Compare Custom Build Slots &amp; Lead Times &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ClippedScrollWindow>

      {/* ─── Band 7: Tactical Engineering Calculators & #1-Ranking Decision Guides (Daylight Chalk) ─── */}
      <section className="relative z-10 py-20 md:py-26 px-6 bg-chalk text-ink">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                06 // Interactive Engineering Cockpits &amp; Field Dossiers
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-ink leading-[0.95] tracking-tight mb-4">
              Dial In Your Build Like An Expedition Engineer.
            </h2>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed">
              Run your actual passenger, water, air-conditioning, and suspension
              numbers before walking onto a showroom floor—then dive into our
              most-cited chassis and 4x4 lineup guides.
            </p>
          </div>

          {/* 4 Tactical Cockpit Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {TACTICAL_COCKPITS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group bg-basalt text-chalk rounded-sm overflow-hidden flex flex-col justify-between border border-basalt hover:border-signal shadow-lg transition-all"
              >
                <div>
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full bg-signal"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-champagne">
                        {tool.index}
                      </span>
                      <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 bg-basalt-mid border border-white/14 text-chalk/85">
                        {tool.badge}
                      </span>
                    </div>

                    <p className="font-mono text-xs font-bold tracking-[0.18em] uppercase text-signal mb-1.5">
                      {tool.metric}
                    </p>
                    <h3 className="font-display font-extrabold uppercase text-2xl text-chalk group-hover:text-champagne transition-colors leading-[1.02] mb-3">
                      {tool.title}
                    </h3>
                    <p className="text-chalk/75 text-sm leading-relaxed">
                      {tool.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-basalt-deep/75 border-t border-white/12 flex items-center justify-between">
                  <span className="font-display font-bold text-xs tracking-[0.18em] uppercase text-champagne group-hover:text-chalk transition-colors">
                    {tool.cta}
                  </span>
                  <span className="font-mono text-sm text-signal group-hover:translate-x-1 transition-transform">
                    &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* 4 Flagship Editorial Decision Guides on Crisp Alpine Stone */}
          <div className="bg-stone-card border border-ink/14 rounded-sm overflow-hidden shadow-sm">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-6 sm:p-9">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-ink/12">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-signal-ink mb-1.5">
                    Primary-Source Editorial Deep Dives
                  </p>
                  <h3 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-ink leading-none">
                    Start With Our 4 Core Platform Guides
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-5 font-display font-bold text-sm tracking-[0.14em] uppercase">
                  <Link
                    href="/systems"
                    className="text-ink-muted hover:text-signal-ink underline underline-offset-4"
                  >
                    All Van Systems
                  </Link>
                  <Link
                    href="/blog"
                    className="text-signal-ink hover:text-ink underline underline-offset-4"
                  >
                    Browse All {posts.length} Field Guides &rarr;
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {flagshipGuides.map((guide, idx) => (
                  <Link
                    key={guide.slug}
                    href={`/blog/${guide.slug}`}
                    className="group rounded-xs bg-chalk/70 hover:bg-chalk border border-ink/12 hover:border-signal p-5 sm:p-6 flex flex-col justify-between transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase px-2.5 py-0.5 bg-basalt text-champagne">
                          0{idx + 1} · {guide.category}
                        </span>
                        <span className="font-mono text-[11px] text-ink-muted">
                          {guide.readTime} read
                        </span>
                      </div>
                      <h4 className="font-display font-extrabold uppercase text-2xl text-ink group-hover:text-signal-ink transition-colors leading-[1.04] mb-2.5">
                        {guide.title}
                      </h4>
                      <p className="text-sm text-ink-muted leading-relaxed line-clamp-2 mb-4">
                        {guide.excerpt}
                      </p>
                    </div>
                    <span className="font-display font-bold text-xs tracking-[0.18em] uppercase text-signal-ink group-hover:text-ink">
                      Read Verified Guide &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
