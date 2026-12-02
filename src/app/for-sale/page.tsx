import type { Metadata } from "next";
import Link from "next/link";
import { ORIGIN } from "@/lib/business";
import { activeListings } from "@/lib/listings";
import { vans } from "@/lib/vans";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import ForSaleDirectory from "@/components/ForSaleDirectory";
import MarketplaceSpecChecker from "@/components/MarketplaceSpecChecker";
import VanVisualHeader from "@/components/VanVisualHeader";
import { SpecMeterBar, getVerifiedTelemetry } from "@/components/SpecTelemetry";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Verified Class B Camper Vans For Sale & Builder Slots | Starry Van",
  description:
    "Browse specification-verified Class B camper vans, custom Sprinter & Transit builder slots, and our interactive Facebook Marketplace Van Spec Checker—audited across lithium kWh, garage clearance, water capacity, and four-season plumbing.",
  path: "/for-sale",
  image:
    "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test-og-1200x630.jpg",
  imageAlt:
    "Mercedes-Benz Sprinter 170 EXT Class B camper van parked inside a 12-foot residential RV shop bay",
  keywords: [
    "Class B camper vans for sale",
    "verified Sprinter camper van marketplace",
    "custom van builder slots",
    "Facebook Marketplace camper van spec checker",
    "4x4 AWD Class B vans for sale",
    "Remote Vans vs Winnebago Revel specs",
  ],
});

interface ChallengerHighlight {
  badge: string;
  title: string;
  modelId: string;
  priceLabel: string;
  compareHref: string;
  compareLabel: string;
  body: string;
}

const CHALLENGER_HIGHLIGHTS: ChallengerHighlight[] = [
  {
    badge: "Sprinter 144 AWD · Remote Work Powerhouse",
    title: "Remote Vans Friday ($194,900 Direct) vs. Winnebago Revel ($223,495)",
    modelId: "remote-vans-friday",
    priceLabel: "$194,900 Direct",
    compareHref: "/compare?vans=remote-vans-friday,winnebago-revel",
    compareLabel: "Compare Friday vs. Revel",
    body: "Packs a standard 16.8 kWh 51V Lithionics battery, 48V 100A second alternator, 30 gal fresh water, and factory Starlink Mini at $28,595 below the Revel's published base MSRP.",
  },
  {
    badge: "Sprinter 144 AWD · Four-Season Overland Benchmark",
    title:
      "Storyteller Classic MODE OG ($192,206) vs. Remote Vans Aegis ($247,900)",
    modelId: "storyteller-overland-mode",
    priceLabel: "$192,206 Direct",
    compareHref:
      "/compare?vans=storyteller-overland-mode,remote-vans-aegis,winnebago-revel",
    compareLabel: "Compare 3-Way Sprinter Trio",
    body: "Carries 37 gallons of fresh water inside the heated cabin with 10.5 inches of published ground clearance at $192,206, while Aegis steps up to Van Compass 4.3 suspension and 16.8 kWh.",
  },
  {
    badge: "ProMaster 159 FWD · Sub-$160k Value & Family Berths",
    title: "Winnebago Solis 59P ($156,254) vs. Thor Tellaro ($140,560)",
    modelId: "winnebago-solis",
    priceLabel: "$156,254 MSRP",
    compareHref: "/compare?vans=winnebago-solis,thor-tellaro,thor-sequence",
    compareLabel: "Compare Sub-$175k Vans",
    body: "Only three verified Class B vans start under $175,000 on manufacturer MSRPs: Tellaro leads on base price ($140,560), while Solis 59P includes a standard fiberglass pop-top sleeping four.",
  },
  {
    badge: "Sprinter 170 AWD · True Heated-Tank Luxury Coaches",
    title:
      "Grech Terreno-ion ($290,400) vs. Coachmen Galleria (~$236,822 Sticker)",
    modelId: "grech-terreno",
    priceLabel: "$290,400 MSRP",
    compareHref:
      "/compare?vans=grech-terreno,coachmen-galleria,airstream-interstate-24glx",
    compareLabel: "Compare 170\" Luxury Sprinters",
    body: "Grech heats all three holding tanks with 12V pads as standard alongside 16.8 kWh 51V Lithionics and air suspension, whereas Galleria pairs R-15/R-38 insulation with optional Polar pads.",
  },
];

export default function ForSalePage() {
  const pageUrl = `${ORIGIN}/for-sale`;
  const publicListings = activeListings.filter(
    (l) => l.status !== "reference-preview"
  );

  const jsonLd = buildPageGraph([
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Verified Class B Camper Vans For Sale & Custom Builder Slots | Starry Van",
      description:
        "Specification-verified Class B camper vans, custom builder production slots, and interactive Facebook Marketplace factory baseline checker.",
      isPartOf: websiteRef,
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      ...(publicListings.length > 0
        ? { mainEntity: { "@id": `${pageUrl}#itemlist` } }
        : {}),
    },
    ...(publicListings.length > 0
      ? [
          {
            "@type": "ItemList",
            "@id": `${pageUrl}#itemlist`,
            numberOfItems: publicListings.length,
            itemListElement: publicListings.map((item, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: item.title,
              url: `${ORIGIN}/for-sale/${item.slug}`,
            })),
          },
        ]
      : []),
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
        {
          "@type": "ListItem",
          position: 2,
          name: "Vans For Sale & Builder Slots",
          item: pageUrl,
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
        {/* Hero */}
        <header className="border-b border-charcoal-700 py-14 px-6 bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-earth-900/20">
          <div className="max-w-7xl mx-auto">
            <nav className="flex items-center gap-2 text-xs text-sand-500 mb-5">
              <Link href="/" className="hover:text-earth-400 transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-sand-300">For Sale &amp; Builder Slots</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="font-display text-xs font-bold tracking-[0.28em] uppercase text-earth-400 mb-3">
                  Stage 1 Specification-Verified Marketplace
                </p>
                <h1 className="font-display font-black text-3xl md:text-5xl text-sand-100 leading-tight mb-4">
                  Class B Vans &amp; Custom Builder Slots—Audited by Real Specs.
                </h1>
                <p className="text-sand-300 text-base md:text-lg leading-relaxed">
                  Every turnkey camper van and open custom-builder slot on
                  StarryVan is standardized across the six numbers generic RV
                  classifieds and Facebook Marketplace omit:{" "}
                  <strong className="text-sand-100">
                    normalized lithium kWh, garage-door height &amp; bumper
                    length, interior standing room, fresh/gray/toilet split,
                    4-season plumbing, and drivetrain
                  </strong>
                  .
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href="#spec-checker"
                  className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 text-sand-100 rounded-lg transition-colors"
                >
                  Check a FB Marketplace Van &darr;
                </a>
                <Link
                  href="/sell"
                  className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors"
                >
                  List a Van or Build Slot &rarr;
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Directory + Honest Onboarding Launch State + Buyer Alert */}
        <ForSaleDirectory listings={publicListings} />

        {/* Interactive Facebook Marketplace & Used Van Spec Checker (Warm Sand Clipboard Band) */}
        <MarketplaceSpecChecker />

        {/* Challenger Brand & Factory Baseline Cards (Visual Header + Lithium kWh & Price Bars) */}
        <section className="py-16 px-6 bg-charcoal-900">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
                  Manufacturer-Verified Baselines ({vans.length} Full Dossiers)
                </p>
                <h2 className="font-display font-black text-2xl md:text-4xl text-sand-100 leading-tight">
                  Compare Verified Factory Baselines While You Shop
                </h2>
                <p className="text-sand-400 text-sm mt-2 leading-relaxed">
                  Before wiring a deposit on a dealer unit or pre-owned listing,
                  benchmark asking prices and lithium capacity against our
                  primary manufacturer fact ledgers.
                </p>
              </div>
              <Link
                href="/compare"
                className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 text-sand-200 rounded-lg transition-colors w-fit"
              >
                Open Full 12-Model Spec Engine &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CHALLENGER_HIGHLIGHTS.map((card) => {
                const tel = getVerifiedTelemetry(card.modelId);
                return (
                  <article
                    key={card.modelId}
                    className="group bg-charcoal-800 border border-charcoal-700 hover:border-earth-600 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <VanVisualHeader
                        modelId={card.modelId}
                        aspect="16/9"
                        className="border-b border-charcoal-700"
                      />
                      <div className="p-6">
                        <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-2">
                          {card.badge}
                        </p>
                        <h3 className="font-display font-bold text-lg md:text-xl text-sand-100 leading-snug mb-2.5">
                          {card.title}
                        </h3>
                        <p className="text-sm text-sand-300 leading-relaxed mb-5">
                          {card.body}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-charcoal-700">
                          <SpecMeterBar
                            label="House Lithium"
                            icon="power"
                            valueText={tel.batteryShort}
                            numericValue={tel.batteryKwh}
                            maxValue={17}
                            tone="forest"
                            surface="dark"
                          />
                          <SpecMeterBar
                            label="Base Price"
                            icon="price"
                            valueText={card.priceLabel}
                            numericValue={tel.priceUsd}
                            maxValue={315000}
                            tone="earth"
                            surface="dark"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-charcoal-900/60 border-t border-charcoal-700 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={card.compareHref}
                        className="px-4 py-2 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
                      >
                        {card.compareLabel} &rarr;
                      </Link>
                      <Link
                        href={`/models/${card.modelId}`}
                        className="text-xs font-display font-bold tracking-wider uppercase text-sand-300 hover:text-earth-300 underline"
                      >
                        Read Verified Dossier
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
