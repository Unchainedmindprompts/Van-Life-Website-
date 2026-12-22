import Link from "next/link";
import type { Metadata } from "next";
import {
  MARKET,
  MODEL_COUNT,
  BRAND_COUNT,
  VERIFIED_COUNT,
} from "@/lib/market";
import { BUILDERS } from "@/lib/builders";
import { BRAND_HUBS } from "@/lib/brands";
import { MODEL_PAGE_SLUGS } from "@/lib/model-pages";
import { formatVanName, vans } from "@/lib/vans";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import MarketDirectory from "@/components/MarketDirectory";
import CompareRequest from "@/components/CompareRequest";
import PageHeroBanner from "@/components/PageHeroBanner";
import ClippedScrollWindow from "@/components/kinetic/ClippedScrollWindow";

const PAGE_TITLE = `Class B Vans & 4x4 Expedition Crossovers (${MODEL_COUNT}-Model Market Index) | Starry Van`;
const PAGE_DESCRIPTION = `Complete market index of ${MODEL_COUNT} current Class B vans and zero-slide 4x4 adventure crossovers & expedition trucks across Sprinter, Transit, ProMaster, Ford Super Duty, and Ram 5500 platforms, with ${VERIFIED_COUNT} manufacturer-verified spec guides.`;
const HERO_ALT =
  "Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van parked beside golden-hour ponderosa pines at sunset";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/market",
  image: "/images/heroes/sprinter-sunset-pines-camp-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
});

export default function MarketPage() {
  const awdVerifiedIds = vans.filter((v) => v.has4x4).map((v) => v.id);

  const marketItems = MARKET.flatMap((b) =>
    b.models.map((m) => ({
      name: formatVanName(b.brand, m.name),
      url: MODEL_PAGE_SLUGS.includes(m.id)
        ? `${ORIGIN}/models/${m.id}`
        : b.url,
    }))
  );

  const jsonLd = buildPageGraph([
    {
      "@type": "CollectionPage",
      "@id": `${ORIGIN}/market#webpage`,
      url: `${ORIGIN}/market`,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      isPartOf: websiteRef,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${ORIGIN}/images/heroes/sprinter-sunset-pines-camp-hero-og-1200x630.jpg`,
      },
      breadcrumb: { "@id": `${ORIGIN}/market#breadcrumb` },
      mainEntity: { "@id": `${ORIGIN}/market#list` },
    },
    {
      "@type": "ItemList",
      "@id": `${ORIGIN}/market#list`,
      name: "Class B Camper Van Market Index",
      numberOfItems: MODEL_COUNT,
      itemListElement: marketItems.map((m, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: m.name,
        url: m.url,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${ORIGIN}/market#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
        {
          "@type": "ListItem",
          position: 2,
          name: "Market Index",
          item: `${ORIGIN}/market`,
        },
      ],
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PageHeroBanner
        breadcrumbLabel="Market Index"
        eyebrow="01 // North American Overland Census"
        title="Every Class B, AWD Class C & 4x4 Super C On Sale."
        subtitle={`${MODEL_COUNT} current models from ${BRAND_COUNT} factory brands and production upfitters in one master index. ${VERIFIED_COUNT} carry our full manufacturer-verified spec dossier and side-by-side comparison across Class B vans, AWD Class Cs, and 4x4 Super Cs.`}
        imageSrc="/images/heroes/sprinter-sunset-pines-camp-hero.webp"
        imageAlt={HERO_ALT}
        objectPosition="center 52%"
        textSide="left"
      />

      {/* ─── Band 2: Daylight Desert Chalk Showroom Canvas + Basalt Command Bar ─── */}
      <section className="relative z-10 bg-chalk text-ink border-b border-ink/14 py-14 md:py-20 px-6 overflow-x-clip">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-ink-muted border border-ink/14 rounded-sm p-5 mb-8 bg-stone-card shadow-2xs">
            <p className="leading-relaxed">
              <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 bg-alpine text-chalk mr-2.5">
                Full Dossier
              </span>
              Fact-checked against primary manufacturer sources. Ready inside
              our{" "}
              <Link
                href="/compare"
                className="text-signal-ink font-semibold underline hover:text-ink"
              >
                side-by-side spec engine
              </Link>{" "}
              and{" "}
              <Link
                href="/find-my-van"
                className="text-signal-ink font-semibold underline hover:text-ink"
              >
                11-question match quiz
              </Link>
              .
            </p>
            <p className="leading-relaxed">
              <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 bg-basalt text-champagne mr-2.5">
                Listed
              </span>
              Active production rig awaiting full fact-ledger audit. We never
              publish guessed specifications—only confirmed platform basics and
              the builder&apos;s official link.
            </p>
          </div>

          <MarketDirectory
            brands={MARKET}
            verifiedIds={MODEL_PAGE_SLUGS}
            awdVerifiedIds={awdVerifiedIds}
          />

          {/* SSR-Crawlable Brand & Regional Builder Hub Directory */}
          <div className="mt-12 pt-10 border-t border-ink/14 space-y-4">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-signal">
                Manufacturer &amp; Builder Hubs
              </p>
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink mt-1">
                Browse by RV Manufacturer or Custom System Builder
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {BRAND_HUBS.map((b) => (
                <Link
                  key={b.slug}
                  href={`/brands/${b.slug}`}
                  className="px-3.5 py-2 bg-stone-card hover:bg-basalt-deep hover:text-chalk border border-ink/14 rounded-xs font-mono text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                >
                  {b.name}
                </Link>
              ))}
              {BUILDERS.map((b) => (
                <Link
                  key={b.slug}
                  href={`/builders/${b.slug}`}
                  className="px-3.5 py-2 bg-white hover:bg-alpine hover:text-chalk border border-ink/14 rounded-xs font-mono text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                >
                  {b.name} ({b.address.addressRegion})
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Band 3: Mid-Page Clipped Panoramic Scroll Window (3 Monumental Market Figures) ─── */}
      <ClippedScrollWindow
        imageSrc="/images/heroes/sprinter-twilight-horizon-hero.webp"
        imageAlt="Adventure camper van parked along an open western mountain horizon at twilight"
        objectPosition="center 55%"
        minHeightClassName="min-h-[420px] md:min-h-[480px]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
              02 // Independent Ledger Scope
            </span>
          </div>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-chalk leading-[0.95] max-w-2xl mb-10 drop-shadow-[0_3px_16px_rgba(0,0,0,0.8)]">
            Every Active Platform Tracked.{" "}
            <span className="text-champagne">Zero Paid Placements.</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/20">
            <div>
              <span className="block font-display font-extrabold text-5xl sm:text-7xl text-chalk leading-none">
                {MODEL_COUNT}
              </span>
              <span className="block font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne mt-2">
                Active Production Models
              </span>
              <span className="block text-xs text-chalk/75 mt-1">
                Class B vans + zero-slide 4x4 crossovers &amp; trucks
              </span>
            </div>
            <div>
              <span className="block font-display font-extrabold text-5xl sm:text-7xl text-chalk leading-none">
                {BRAND_COUNT}
              </span>
              <span className="block font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne mt-2">
                Factory &amp; Custom Brands
              </span>
              <span className="block text-xs text-chalk/75 mt-1">
                Sprinter, Transit, ProMaster, F-350/F-550 &amp; Ram 5500
              </span>
            </div>
            <div>
              <span className="block font-display font-extrabold text-5xl sm:text-7xl text-chalk leading-none">
                {VERIFIED_COUNT}
              </span>
              <span className="block font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne mt-2">
                Full Fact-Ledger Dossiers
              </span>
              <span className="block text-xs text-chalk/75 mt-1">
                Primary-source audited with water, OCCC &amp; lithium math
              </span>
            </div>
          </div>
        </div>
      </ClippedScrollWindow>

      {/* ─── Band 4: Daylight Chalk Verification Queue & Inclusion Standard ─── */}
      <section className="relative z-10 bg-chalk text-ink py-16 md:py-22 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
              03 // Head-to-Head Launcher &amp; Audit Queue
            </span>
          </div>
          <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-ink leading-[0.96] mb-4">
            Compare Two Rigs Or Request The Next Verification.
          </h2>
          <p className="text-ink-muted text-base md:text-lg leading-relaxed mb-8 max-w-3xl">
            Pick any two models from the {MODEL_COUNT}-model index. If both
            already carry verified fact ledgers, click{" "}
            <strong className="text-ink">Compare Side-by-Side</strong> to open
            their head-to-head spec matrix immediately. Otherwise, drop the
            pairing straight into our verification queue.
          </p>

          <CompareRequest />

          <p className="text-sm text-ink-muted leading-relaxed mt-10 pt-8 border-t border-ink/14">
            Deliberately excluded from the new-rig index: discontinued models
            such as the Winnebago Boldt and Pleasure-Way Tofino (covered for
            used-market buyers in our{" "}
            <Link
              href="/blog"
              className="text-signal-ink font-semibold underline hover:text-ink"
            >
              field guides
            </Link>
            ), 2WD slide-out Class C campground motorhomes, Class A motorhomes,
            towables, and slide-in pickup campers. Curated zero-slide 4x4/AWD
            composite crossovers and bed-delete expedition trucks are clearly
            badged and filterable. How we verify every number:{" "}
            <Link
              href="/about"
              className="text-signal-ink font-semibold underline hover:text-ink"
            >
              read our editorial verification rule
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
