import Link from "next/link";
import type { Metadata } from "next";
import {
  MARKET,
  MODEL_COUNT,
  BRAND_COUNT,
  VERIFIED_COUNT,
} from "@/lib/market";
import { MODEL_PAGE_SLUGS } from "@/lib/model-pages";
import { vans } from "@/lib/vans";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import MarketDirectory from "@/components/MarketDirectory";
import CompareRequest from "@/components/CompareRequest";

const PAGE_TITLE =
  "Every Class B Camper Van You Can Buy (81-Model Market Index) | Starry Van";
const PAGE_DESCRIPTION =
  "The complete Class B camper van market index: 81 current factory models and custom builders across Mercedes Sprinter, Ford Transit, and Ram ProMaster chassis, with direct links to our 12 manufacturer-verified spec guides.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/market",
  image: "/DSC_0795.jpeg",
});

export default function MarketPage() {
  const awdVerifiedIds = vans.filter((v) => v.has4x4).map((v) => v.id);

  const marketItems = MARKET.flatMap((b) =>
    b.models.map((m) => ({
      name: `${b.brand} ${m.name}`,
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
        url: `${ORIGIN}/DSC_0795.jpeg`,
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
        {/* Band 1: Dark Editorial Header */}
        <header className="border-b border-charcoal-700 py-16 px-6 bg-gradient-to-b from-charcoal-950 to-charcoal-900">
          <div className="max-w-5xl mx-auto">
            <nav className="flex items-center gap-2 text-xs text-sand-500 mb-6">
              <Link href="/" className="hover:text-earth-400 transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-sand-400">Market Index</span>
            </nav>
            <p className="font-display text-earth-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">
              The Market Index
            </p>
            <h1 className="font-display font-black text-3xl md:text-5xl text-sand-100 leading-tight mb-5">
              Every Class B camper van you can buy
            </h1>
            <p className="text-sand-300 text-lg leading-relaxed max-w-3xl">
              {MODEL_COUNT} current models from {BRAND_COUNT} factory brands and
              builders, in one ledger. {VERIFIED_COUNT} carry our full
              manufacturer-verified spec dossier and side-by-side comparison.
              The rest are listed with chassis notes and official manufacturer
              links, joining our verification queue in the order shoppers
              request them.
            </p>
          </div>
        </header>

        {/* Band 2: Warm Sunlit Sand 81-Model Directory */}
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
              Pick any two vans from the 81-model index. If both already carry
              verified fact ledgers, click{" "}
              <strong className="text-sand-100">Compare Side-by-Side</strong> to
              open their head-to-head spec matrix immediately. Otherwise, add
              the matchup to our verification queue.
            </p>
            <CompareRequest />

            <p className="text-sm text-sand-400 leading-relaxed mt-12">
              Deliberately excluded from the new-van index: discontinued models
              such as the Winnebago Boldt and Pleasure-Way Tofino (covered for
              used-market buyers in our{" "}
              <Link href="/blog" className="text-earth-400 underline">
                articles
              </Link>
              ), and Class B+ motorhomes built on wider cutaway chassis rather
              than true cargo-van bodies. How we verify every number:{" "}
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
