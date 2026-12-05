import Link from "next/link";
import type { Metadata } from "next";
import {
  MARKET,
  MODEL_COUNT,
  BRAND_COUNT,
  VERIFIED_COUNT,
} from "@/lib/market";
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

const PAGE_TITLE =
  `Class B Vans & 4x4 Expedition Crossovers (${MODEL_COUNT}-Model Market Index) | Starry Van`;
const PAGE_DESCRIPTION =
  `Complete market index of ${MODEL_COUNT} current Class B vans and zero-slide 4x4 adventure crossovers & expedition trucks across Sprinter, Transit, ProMaster, Ford Super Duty, and Ram 5500 platforms, with ${VERIFIED_COUNT} manufacturer-verified spec guides.`;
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
      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Market Index"
          eyebrow="The Market Index"
          title="Every Class B van & 4x4 crossover you can buy"
          subtitle={`${MODEL_COUNT} current models from ${BRAND_COUNT} factory brands and builders, in one ledger. ${VERIFIED_COUNT} carry our full manufacturer-verified spec dossier and side-by-side comparison (19 Class B vans + 8 zero-slide 4x4 crossovers & expedition trucks). Filter by vehicle type or chassis in one click.`}
          imageSrc="/images/heroes/sprinter-sunset-pines-camp-hero.webp"
          imageAlt={HERO_ALT}
          objectPosition="center 52%"
          textSide="left"
          unoptimized
        />

        {/* Band 2: Warm Sunlit Sand 82-Model Directory */}
        <section className="bg-sand-100 text-charcoal-950 border-b border-sand-300 py-12 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-charcoal-800 border border-sand-300 rounded-2xl p-5 mb-8 bg-white shadow-xs">
              <p className="leading-relaxed">
                <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded text-forest-900 bg-forest-900/10 border border-forest-700/35 mr-2">
                  Full Dossier
                </span>
                Fact-checked against manufacturer sources. Available in our{" "}
                <Link
                  href="/compare"
                  className="text-earth-800 font-semibold underline"
                >
                  side-by-side spec engine
                </Link>{" "}
                and{" "}
                <Link
                  href="/find-my-van"
                  className="text-earth-800 font-semibold underline"
                >
                  8-question match quiz
                </Link>
                .
              </p>
              <p className="leading-relaxed">
                <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded text-charcoal-700 bg-sand-200 border border-sand-300 mr-2">
                  Listed
                </span>
                On sale now, awaiting full fact-ledger verification. We never
                publish unverified specifications—only confirmed basics and the
                builder&apos;s official site.
              </p>
            </div>

            <MarketDirectory
              brands={MARKET}
              verifiedIds={MODEL_PAGE_SLUGS}
              awdVerifiedIds={awdVerifiedIds}
            />
          </div>
        </section>

        {/* Band 3: Dark Charcoal Verification Queue & Compare Request */}
        <section className="bg-charcoal-900 py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-4">
              Compare two vans or request the next verification
            </h2>
            <p className="text-sand-300 leading-relaxed mb-6 max-w-3xl">
              Pick any two vans from the {MODEL_COUNT}-model index. If both already carry
              verified fact ledgers, click{" "}
              <strong className="text-sand-100">Compare Side-by-Side</strong> to
              open their head-to-head spec matrix immediately. Otherwise, add
              the matchup to our verification queue.
            </p>
            <CompareRequest />

            <p className="text-sm text-sand-400 leading-relaxed mt-12">
              Deliberately excluded from the new-rig index: discontinued models
              such as the Winnebago Boldt and Pleasure-Way Tofino (covered for
              used-market buyers in our{" "}
              <Link href="/blog" className="text-earth-400 underline">
                articles
              </Link>
              ), 2WD slide-out Class C campground motorhomes, Class A motorhomes,
              towables, and slide-in pickup campers. Curated zero-slide 4x4/AWD
              composite crossovers and bed-delete expedition trucks are clearly
              badged and filterable. How we verify every number:{" "}
              <Link href="/about" className="text-earth-400 underline">
                read our editorial verification rule
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
