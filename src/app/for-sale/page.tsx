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
import OwnershipProtectionCard from "@/components/OwnershipProtectionCard";
import PageHeroBanner from "@/components/PageHeroBanner";
import VanVisualHeader from "@/components/VanVisualHeader";

const HERO_ALT =
  "Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van with two mountain bikes mounted on the rear hitch under a clear desert sky";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Before You Buy a Camper Van: Spec Lookup, RV Insurance & Test Rentals | Starry Van",
  description: `Independent pre-purchase checks across ${vans.length} Class B and 4x4 camper vans: verify real factory MSRP and specs, check free 2-minute Agreed-Value RV insurance, and weekend-test a layout before wiring money.`,
  path: "/for-sale",
  image: "/images/heroes/sprinter-desert-mtb-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
  keywords: [
    "Class B camper vans for sale",
    "camper van price and spec lookup",
    "used camper van pre-purchase checklist",
    "Agreed-Value camper van insurance quote",
    "4x4 AWD Class B vans for sale",
    "rent camper van before buying",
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
    title: "Remote Vans Friday ($194,900 Direct) vs. Winnebago Revel ($261,808 MSRP)",
    modelId: "remote-vans-friday",
    priceLabel: "$194,900 Direct",
    compareHref: "/compare?vans=remote-vans-friday,winnebago-revel",
    compareLabel: "Compare Friday vs. Revel",
    body: "Packs a standard 16.8 kWh 51V Lithionics battery, 48V 100A second alternator, 30 gal fresh water, and factory Starlink Mini at $66,908 below the Revel's published $261,808 base MSRP.",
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
    badge: "Sub-$175k AWD Sprinter vs. ProMaster Value",
    title:
      "Remote Vans T-45 ($174,900 AWD) vs. Solis 59P ($156,254) & Tellaro ($140,560)",
    modelId: "remote-vans-t45",
    priceLabel: "$174,900 Direct",
    compareHref: "/compare?vans=remote-vans-t45,winnebago-solis,thor-tellaro",
    compareLabel: "Compare Sub-$175k Vans",
    body: "Four verified Class B vans start under $175,000 on manufacturer prices: Tellaro ($140,560) and Solis 59P ($156,254 pop-top) lead on enclosed wet baths, while the T-45 ($174,900) is the sole AWD Sprinter with 8.4 kWh 51V lithium.",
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
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${ORIGIN}/images/heroes/sprinter-desert-mtb-hero-og-1200x630.jpg`,
      },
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

      <PageHeroBanner
        breadcrumbLabel="Before You Buy"
        eyebrow={
          publicListings.length > 0
            ? "Verified Inventory & Pre-Purchase Checks"
            : "Independent Pre-Purchase Buyer Hub"
        }
        title={
          publicListings.length > 0
            ? "Verified Camper Vans For Sale & Pre-Purchase Checks."
            : "Before You Buy a Camper Van Anywhere."
        }
        subtitle={
          publicListings.length > 0 ? (
            <p>
              Compare every listing against real factory MSRP, check Agreed-Value
              RV insurance in 2 minutes, and verify battery, water, and garage
              clearance before wiring funds.
            </p>
          ) : (
            <p>
              StarryVan doesn&apos;t sell vans or take dealer kickbacks. Use
              these 3 free checks to verify factory specs, lock real RV
              insurance, and weekend-test a layout before wiring money to any
              dealer or private seller.
            </p>
          )
        }
        imageSrc="/images/heroes/sprinter-desert-mtb-hero.webp"
        imageAlt={HERO_ALT}
        objectPosition="center 52%"
        textSide="left"
      >
        <div className="space-y-3">
          <div className="flex flex-wrap gap-3">
            <a
              href="#spec-checker"
              className="px-6 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-lg shadow-black/40"
            >
              Step 1: Check Specs &amp; Price &darr;
            </a>
            <a
              href="#buyer-protection"
              className="px-5 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.14em] uppercase bg-basalt-deep/85 hover:bg-basalt border border-chalk/35 hover:border-champagne text-chalk hover:text-champagne rounded-sm transition-colors backdrop-blur-xs"
            >
              Step 2: Free RV Insurance Quote &darr;
            </a>
          </div>
          <p className="text-xs sm:text-sm text-chalk/80">
            Hunting for a specific model or open build slot?{" "}
            <a
              href="#buyer-alert"
              className="text-champagne hover:text-chalk underline underline-offset-4 font-medium"
            >
              Leave an optional van request below &darr;
            </a>
          </p>
        </div>
      </PageHeroBanner>

      {/* Calm 3-Step Pre-Purchase Overview Bar */}
      <section
        aria-label="Three Pre-Purchase Steps"
        className="relative z-10 bg-stone-card text-ink border-b border-ink/12 py-6 px-6"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="#spec-checker"
            className="flex items-start gap-3 p-3.5 rounded-sm bg-chalk border border-ink/12 hover:border-signal transition-colors"
          >
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-basalt text-champagne rounded-xs shrink-0">
              01
            </span>
            <div>
              <span className="block font-display font-bold uppercase text-base text-ink leading-tight">
                Verify Specs &amp; Street Price
              </span>
              <span className="block text-xs text-ink-muted mt-0.5">
                Compare asking price to real MSRP
              </span>
            </div>
          </a>

          <a
            href="#buyer-protection"
            className="flex items-start gap-3 p-3.5 rounded-sm bg-chalk border border-ink/12 hover:border-alpine transition-colors"
          >
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-alpine text-chalk rounded-xs shrink-0">
              02
            </span>
            <div>
              <span className="block font-display font-bold uppercase text-base text-ink leading-tight">
                Check RV Insurance &amp; VSC
              </span>
              <span className="block text-xs text-ink-muted mt-0.5">
                Free 2-minute Agreed-Value quote
              </span>
            </div>
          </a>

          <a
            href="#buyer-protection"
            className="flex items-start gap-3 p-3.5 rounded-sm bg-chalk border border-ink/12 hover:border-signal transition-colors"
          >
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-signal text-chalk rounded-xs shrink-0">
              03
            </span>
            <div>
              <span className="block font-display font-bold uppercase text-base text-ink leading-tight">
                Weekend-Test Before Buying
              </span>
              <span className="block text-xs text-ink-muted mt-0.5">
                Rent a matching layout near you
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* Step 1: Streamlined Factory Spec & Street Price Lookup */}
      <MarketplaceSpecChecker />

      {/* Steps 2 & 3: Free 2-Min RV Insurance / Extended Warranty + Weekend Rental Test */}
      <OwnershipProtectionCard variant="for-sale" />

      {/* Active Partner Inventory (when listings > 0) + Optional Specific-Van Helper */}
      <ForSaleDirectory listings={publicListings} />

      {/* Popular Rig Benchmarks on Daylight Chalk */}
      <section className="relative z-10 py-16 md:py-20 px-6 bg-chalk text-ink">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-signal-ink">
                  Popular Comparisons ({vans.length} Verified Models)
                </p>
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink leading-[0.98]">
                Compare Top Rigs Side by Side.
              </h2>
            </div>
            <Link
              href="/compare"
              className="px-5 py-3 text-xs sm:text-sm font-display font-bold tracking-[0.14em] uppercase bg-basalt hover:bg-signal text-chalk rounded-sm transition-colors w-fit"
            >
              Compare All {vans.length} Rigs &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CHALLENGER_HIGHLIGHTS.map((card) => (
              <article
                key={card.modelId}
                className="group bg-stone-card border border-ink/14 hover:border-ink/35 rounded-sm overflow-hidden flex flex-col justify-between shadow-2xs transition-colors"
              >
                <div>
                  <div className="bg-basalt text-chalk px-5 py-2.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-champagne truncate">
                      {card.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-champagne shrink-0">
                      {card.priceLabel}
                    </span>
                  </div>

                  <VanVisualHeader
                    modelId={card.modelId}
                    aspect="16/9"
                    className="border-b border-ink/10"
                  />

                  <div className="p-5 sm:p-6">
                    <h3 className="font-display font-extrabold uppercase text-xl sm:text-2xl text-ink leading-tight mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-4 bg-chalk/70 border-t border-ink/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={card.compareHref}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                  >
                    {card.compareLabel} &rarr;
                  </Link>
                  <Link
                    href={`/models/${card.modelId}`}
                    className="font-display font-bold text-xs tracking-[0.14em] uppercase text-signal-ink hover:text-ink underline underline-offset-4"
                  >
                    View Full Specs
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Subtle Dealer / Builder Note */}
          <div className="mt-12 bg-stone-card border border-ink/14 rounded-sm px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              <strong className="text-ink">Dealers &amp; Builders:</strong> Have
              a real in-stock van or open custom build slot you want verified
              and listed?
            </p>
            <Link
              href="/sell"
              className="font-display font-bold text-xs tracking-[0.14em] uppercase text-signal-ink hover:text-ink underline underline-offset-4 shrink-0"
            >
              Submit a Verified Listing &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
