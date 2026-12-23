import type { Metadata } from "next";
import Link from "next/link";
import {
  formatVanName,
  vans,
  VEHICLE_TYPE_SHORT_LABELS,
  type CapabilityLevel,
  type BuildQuality,
  type VanModel,
} from "@/lib/vans";
import { MODEL_COUNT } from "@/lib/market";
import { posts } from "@/lib/posts";
import { steps } from "@/lib/quiz";
import { COMPARE_MATCHUPS } from "@/lib/compare-matchups";
import CompareWorkbench from "@/components/CompareWorkbench";
import FreeAppInviteCard from "@/components/garage/FreeAppInviteCard";
import PageHeroBanner from "@/components/PageHeroBanner";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import ClippedScrollWindow from "@/components/kinetic/ClippedScrollWindow";

const CLASS_B_COUNT = vans.filter((v) => v.vehicleType === "class-b-van").length;
const CROSSOVER_COUNT = vans.filter(
  (v) => v.vehicleType === "crossover-truck"
).length;

const PAGE_TITLE =
  "Compare Class B Vans & 4x4 Expedition Crossovers (2026–2027 Specs) | Starry Van";
const PAGE_DESCRIPTION = `Interactive side-by-side comparison across ${vans.length} manufacturer-verified models (${CLASS_B_COUNT} Class B vans + ${CROSSOVER_COUNT} zero-slide 4x4 crossovers & expedition trucks): Winnebago Revel & EKKO, Entegra Condor & Accolade XT, Jayco Granite Ridge & Seneca XT, Dynamax Isata 5, AEONrv, Tiffin Open Trail, Storyteller MODE & GXV HILT, Rossmönster Baja, Supertramp, Remote Vans, and Ford Transit AWD coaches.`;
const HERO_ALT =
  "Side-profile elevation of a high-roof Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van parked in the Sonoran Desert beside a giant Saguaro cactus";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/compare",
  image: "/images/heroes/sprinter-sonoran-saguaro-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
});

const offRoadColors: Record<CapabilityLevel, string> = {
  Low: "text-ink-muted bg-chalk border border-ink/15",
  Moderate: "text-signal-ink bg-signal/10 border border-signal/30",
  High: "text-alpine bg-alpine/12 border border-alpine/35",
  "Very High": "text-alpine bg-alpine/20 border border-alpine/45",
};

const buildQualityColors: Record<BuildQuality, string> = {
  Budget: "text-ink-muted",
  "Mid-Range": "text-ink",
  Premium: "text-signal-ink",
  Luxury: "text-alpine",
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
      url: `${ORIGIN}/images/heroes/sprinter-sonoran-saguaro-hero-og-1200x630.jpg`,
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
      name: formatVanName(van.maker, van.name),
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

function LedgerSummaryDrawer({
  heading,
  eyebrow,
  models,
  defaultOpen = false,
}: {
  heading: string;
  eyebrow: string;
  models: VanModel[];
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="cockpit-drawer bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-xs mb-6 last:mb-0"
    >
      <summary className="cursor-pointer select-none px-6 py-5 bg-basalt text-chalk flex items-center justify-between gap-4">
        <div>
          <span className="block font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1">
            {eyebrow}
          </span>
          <span className="block font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk">
            {heading}
          </span>
        </div>
        <span
          aria-hidden="true"
          className="cockpit-plus inline-block font-mono text-2xl leading-none text-signal transition-transform duration-200 shrink-0"
        >
          +
        </span>
      </summary>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead>
            <tr className="bg-chalk border-b border-ink/14">
              <th className="p-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">
                Model
              </th>
              <th className="p-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">
                Starting Price
              </th>
              <th className="p-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">
                AWD / 4x4
              </th>
              <th className="p-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">
                Off-Road
              </th>
              <th className="p-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">
                Sleeps
              </th>
              <th className="p-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">
                Season Rating
              </th>
              <th className="p-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">
                Build Tier
              </th>
              <th className="p-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">
                Chassis
              </th>
            </tr>
          </thead>
          <tbody>
            {models.map((van, i) => (
              <tr
                key={van.id}
                className={`border-b border-ink/10 last:border-b-0 ${
                  i % 2 === 0 ? "bg-stone-card" : "bg-chalk/55"
                }`}
              >
                <td className="p-4">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span
                      className={`font-mono text-[9px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 border ${
                        van.vehicleType === "crossover-truck"
                          ? "bg-signal/12 border-signal/50 text-signal-ink"
                          : "bg-chalk border-ink/15 text-ink-muted"
                      }`}
                    >
                      {VEHICLE_TYPE_SHORT_LABELS[van.vehicleType]}
                    </span>
                    {van.orderStatus === "production-hiatus" && (
                      <span className="font-mono text-[9px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 border bg-amber-100 border-amber-500 text-amber-950">
                        Orders Paused
                      </span>
                    )}
                  </div>
                  <p className="font-display font-bold uppercase text-lg text-ink">
                    <Link
                      href={`/models/${van.id}`}
                      className="underline decoration-ink/25 underline-offset-4 hover:text-signal-ink transition-colors"
                    >
                      {formatVanName(van.maker, van.name)}
                    </Link>
                  </p>
                </td>
                <td className="p-4 font-mono text-sm text-signal-ink font-bold">
                  {van.priceRange}
                </td>
                <td className="p-4">
                  <span
                    className={`inline-block font-mono text-xs font-bold px-2.5 py-0.5 ${
                      van.has4x4
                        ? "text-alpine bg-alpine/12 border border-alpine/35"
                        : "text-ink-muted bg-chalk border border-ink/15"
                    }`}
                  >
                    {van.has4x4 ? "YES" : "NO"}
                  </span>
                </td>
                <td className="p-4">
                  <span
                    className={`inline-block font-mono text-xs font-semibold px-2.5 py-0.5 ${offRoadColors[van.offRoadCapability]}`}
                  >
                    {van.offRoadCapability}
                  </span>
                </td>
                <td className="p-4 text-sm text-ink">{van.sleepsDisplay}</td>
                <td className="p-4 text-sm text-ink font-medium">
                  {van.winterRating}
                </td>
                <td className="p-4">
                  <span
                    className={`text-sm font-semibold ${buildQualityColors[van.buildQuality]}`}
                  >
                    {van.buildQuality}
                  </span>
                </td>
                <td className="p-4 text-xs font-mono text-ink-muted">
                  {van.chassis}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export default function ComparePage() {
  const classBVans = vans.filter((v) => v.vehicleType === "class-b-van");
  const crossoverTrucks = vans.filter(
    (v) => v.vehicleType === "crossover-truck"
  );
  const classBMatchups = COMPARE_MATCHUPS.filter(
    (m) => m.category === "class-b-van"
  );
  const crossoverMatchups = COMPARE_MATCHUPS.filter(
    (m) => m.category !== "class-b-van"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PageHeroBanner
        breadcrumbLabel="Compare Vans"
        eyebrow="01 // Side-by-Side Spec Engine"
        title="Compare Class B Vans & 4x4 Class C RVs."
        subtitle={`Select any 2 or 3 of our ${vans.length} verified models below—${classBVans.length} steel-body Class B vans plus ${crossoverTrucks.length} AWD Class C crossovers & 4x4 Super C / expedition rigs—to compare manufacturer-published pricing, transfer cases, body width, garage door clearance, water tanks, and lithium power side by side.`}
        imageSrc="/images/heroes/sprinter-sonoran-saguaro-hero.webp"
        imageAlt={HERO_ALT}
        objectPosition="center 58%"
        textSide="left"
      />

      {/* Interactive Side-by-Side Comparison Engine (100% SSR Rendered + URL Query Synced) */}
      <CompareWorkbench guideCount={posts.length} />

      {/* Free StarryVan Garage App Discovery Strip */}
      <section className="relative z-10 py-10 px-6 bg-chalk text-ink border-t border-ink/12">
        <div className="max-w-7xl mx-auto">
          <FreeAppInviteCard />
        </div>
      </section>

      {/* ─── Mid-Page Clipped Panoramic Scroll Window ─── */}
      <ClippedScrollWindow
        imageSrc="/images/heroes/sprinter-desert-mtb-hero.webp"
        imageAlt="Off-grid camper van staged in the desert with mountain bikes ready at the trailhead"
        objectPosition="center 52%"
        minHeightClassName="min-h-[400px] md:min-h-[480px]"
      >
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
              Not Sure Which Two Rigs Fit Your Trips?
            </span>
          </div>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl md:text-6xl text-chalk leading-[0.95] mb-4 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">
            Let Our {steps.length}-Question Matcher{" "}
            <span className="text-champagne">Narrow The Field.</span>
          </h2>
          <p className="text-chalk/90 text-base sm:text-lg max-w-2xl leading-relaxed mb-7 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            Filter by real budget ceilings, sleeping berths, enclosed bathroom
            preference, and winter ski-lot plans in sixty seconds—or test full
            water and passenger weight in our OCCC calculator.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/find-my-van"
              className="px-7 py-4 font-display font-bold text-sm tracking-[0.18em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-xl shadow-black/40"
            >
              Take The {steps.length}-Question Quiz &rarr;
            </Link>
            <Link
              href="/systems/payload-calculator"
              className="px-7 py-4 font-display font-bold text-sm tracking-[0.18em] uppercase bg-basalt-deep/85 hover:bg-basalt border border-chalk/35 hover:border-champagne text-chalk hover:text-champagne rounded-sm backdrop-blur-xs transition-colors"
            >
              Run OCCC Payload Math
            </Link>
          </div>
        </div>
      </ClippedScrollWindow>

      {/* ─── Daylight Chalk: Dedicated Head-to-Head Dossiers + Collapsible Quick Reference Ledgers ─── */}
      <section className="relative z-10 py-16 md:py-22 px-6 bg-chalk text-ink">
        <div className="max-w-7xl mx-auto space-y-16">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-3 mb-2">
                  <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                  <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                    Dedicated Head-to-Head Comparisons
                  </p>
                </div>
                <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-ink leading-none">
                  {COMPARE_MATCHUPS.length} Most-Cross-Shopped Buyer Rivalries.
                </h2>
              </div>
              <p className="text-sm text-ink-muted">
                Shopping outside these {vans.length}?{" "}
                <Link
                  href="/builders"
                  className="text-signal-ink font-semibold underline hover:text-ink"
                >
                  PNW custom builders
                </Link>{" "}
                ·{" "}
                <Link
                  href="/market"
                  className="text-signal-ink font-semibold underline hover:text-ink"
                >
                  {MODEL_COUNT}-Model Market Index
                </Link>
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Class B Matchups */}
              <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden shadow-xs">
                <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
                <div className="p-6">
                  <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-signal-ink mb-4">
                    Class B Camper Van Matchups ({classBMatchups.length})
                  </p>
                  <div className="space-y-2.5">
                    {classBMatchups.map((m) => (
                      <Link
                        key={m.slug}
                        href={`/compare/${m.slug}`}
                        className="flex items-center justify-between gap-3 bg-chalk/75 border border-ink/12 hover:border-signal rounded-xs px-4 py-3 transition-colors group"
                      >
                        <div>
                          <span className="font-display font-bold uppercase text-lg text-ink group-hover:text-signal-ink transition-colors block leading-tight">
                            {m.shortLabel}
                          </span>
                          <span className="font-mono text-[11px] text-ink-muted">
                            {m.eyebrow}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-bold text-signal-ink shrink-0">
                          Read &rarr;
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4x4 Class C Matchups */}
              <div className="bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden shadow-xl">
                <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
                <div className="p-6">
                  <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne mb-4">
                    4x4 Class C Crossover &amp; Expedition Matchups (
                    {crossoverMatchups.length})
                  </p>
                  <div className="space-y-2.5">
                    {crossoverMatchups.map((m) => (
                      <Link
                        key={m.slug}
                        href={`/compare/${m.slug}`}
                        className="flex items-center justify-between gap-3 bg-basalt-deep border border-white/12 hover:border-signal rounded-xs px-4 py-3 transition-colors group"
                      >
                        <div>
                          <span className="font-display font-bold uppercase text-lg text-chalk group-hover:text-champagne transition-colors block leading-tight">
                            {m.shortLabel}
                          </span>
                          <span className="font-mono text-[11px] text-chalk/65">
                            {m.eyebrow}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-bold text-champagne shrink-0">
                          Read &rarr;
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Server-Rendered Collapsible Quick Reference Ledgers */}
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink mb-3">
              Complete Pool Reference Ledgers (100% Manufacturer-Verified)
            </p>
            <LedgerSummaryDrawer
              eyebrow={`Class B Pool Ledger · ${classBVans.length} Models`}
              heading={`Open All ${classBVans.length} Verified Class B Camper Vans Table`}
              models={classBVans}
            />
            <LedgerSummaryDrawer
              eyebrow={`4x4 Class C & Expedition Pool Ledger · ${crossoverTrucks.length} Models`}
              heading={`Open All ${crossoverTrucks.length} Verified Compact 4x4 Class C & Expedition Trucks Table`}
              models={crossoverTrucks}
            />
          </div>
        </div>
      </section>
    </>
  );
}
