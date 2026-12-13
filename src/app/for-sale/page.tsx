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
import PageHeroBanner from "@/components/PageHeroBanner";
import VanVisualHeader from "@/components/VanVisualHeader";
import { SpecMeterBar, getVerifiedTelemetry } from "@/components/SpecTelemetry";
import { SideGlideShowcase } from "@/components/kinetic";

const HERO_ALT =
  "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van with two Specialized mountain bikes mounted on the rear hitch under a clear desert sky";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Verified Class B Camper Vans For Sale & Builder Slots | Starry Van",
  description:
    "Browse specification-verified Class B camper vans, custom Sprinter & Transit builder slots, and our interactive Facebook Marketplace Van Spec Checker—audited across lithium kWh, garage clearance, water capacity, and four-season plumbing.",
  path: "/for-sale",
  image: "/images/heroes/sprinter-desert-mtb-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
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
        breadcrumbLabel="For Sale & Buyer Sourcing"
        eyebrow="01 // 100% Free Buyer's-Side Sourcing & Quote Sanity Check"
        title="Source A Vetted Rig Or Sanity-Check Any Listing—By Real Specs."
        subtitle={
          <p>
            Sit on the buyer&apos;s side of the table. Have founder Mark
            Abplanalp help you source a verified Class B, AWD Class C, or open
            custom-builder slot—or benchmark any RVTrader / Facebook Marketplace
            listing across{" "}
            <strong className="text-chalk">
              normalized lithium kWh, OCCC payload, garage-door clearance,
              fresh/gray/toilet split, 4-season plumbing, and real street price
            </strong>
            .
          </p>
        }
        imageSrc="/images/heroes/sprinter-desert-mtb-hero.webp"
        imageAlt={HERO_ALT}
        objectPosition="center 52%"
        textSide="left"
        unoptimized
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#buyer-alert"
            className="px-6 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-lg shadow-black/40"
          >
            Have Mark Source or Sanity-Check a Rig &darr;
          </a>
          <a
            href="#spec-checker"
            className="px-5 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.16em] uppercase bg-basalt-deep/80 hover:bg-basalt border border-chalk/35 hover:border-champagne text-chalk hover:text-champagne rounded-sm transition-colors backdrop-blur-xs"
          >
            Benchmark a FB / RVTrader Van &darr;
          </a>
        </div>
      </PageHeroBanner>

      {/* Directory + Auto-Hidden Command Bar + 2-Tab Buyer Concierge */}
      <ForSaleDirectory listings={publicListings} />

      {/* Tactical Basalt + Chalk Facebook Marketplace & Used Van Spec Checker */}
      <MarketplaceSpecChecker />

      {/* Challenger Brand & Factory Baseline Cards on Daylight Chalk */}
      <section className="relative z-10 py-18 md:py-22 px-6 bg-chalk text-ink overflow-x-clip">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                  Manufacturer-Verified Baselines ({vans.length} Full Dossiers)
                </p>
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-ink leading-[0.96]">
                Benchmark Asking Prices Against Factory Ledgers.
              </h2>
            </div>
            <Link
              href="/compare"
              className="px-5 py-3 text-xs sm:text-sm font-display font-bold tracking-[0.16em] uppercase bg-basalt hover:bg-signal text-chalk rounded-sm transition-colors w-fit"
            >
              Open Full {vans.length}-Rig Spec Engine &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CHALLENGER_HIGHLIGHTS.map((card, idx) => {
              const tel = getVerifiedTelemetry(card.modelId);
              return (
                <SideGlideShowcase
                  key={card.modelId}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  distancePx={44}
                  className="h-full"
                >
                  <article className="group bg-stone-card border border-ink/15 hover:border-ink/40 rounded-sm overflow-hidden flex flex-col justify-between h-full shadow-xs hover:shadow-xl transition-all">
                    <div>
                      <div className="bg-basalt text-chalk">
                        <div
                          aria-hidden="true"
                          className="h-[3px] w-14 group-hover:w-full bg-signal transition-all duration-500"
                        />
                        <div className="px-5 py-3 flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne">
                            {card.badge}
                          </span>
                          <span className="font-mono text-xs font-bold text-champagne shrink-0">
                            {card.priceLabel}
                          </span>
                        </div>
                      </div>

                      <VanVisualHeader
                        modelId={card.modelId}
                        aspect="16/9"
                        className="border-b border-ink/12"
                      />

                      <div className="p-6">
                        <h3 className="font-display font-extrabold uppercase text-2xl text-ink leading-tight mb-2.5">
                          {card.title}
                        </h3>
                        <p className="text-sm text-ink-muted leading-relaxed mb-5">
                          {card.body}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-ink/12">
                          <SpecMeterBar
                            label="House Lithium"
                            icon="power"
                            valueText={tel.batteryShort}
                            numericValue={tel.batteryKwh}
                            maxValue={17}
                            tone="forest"
                            surface="light"
                          />
                          <SpecMeterBar
                            label="Base Price"
                            icon="price"
                            valueText={card.priceLabel}
                            numericValue={tel.priceUsd}
                            maxValue={315000}
                            tone="earth"
                            surface="light"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-chalk/70 border-t border-ink/12 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={card.compareHref}
                        className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                      >
                        {card.compareLabel} &rarr;
                      </Link>
                      <Link
                        href={`/models/${card.modelId}`}
                        className="font-display font-bold text-xs tracking-[0.16em] uppercase text-signal-ink hover:text-ink underline underline-offset-4"
                      >
                        Read Verified Dossier
                      </Link>
                    </div>
                  </article>
                </SideGlideShowcase>
              );
            })}
          </div>

          {/* Single Compact Seller / Builder Footer Strip */}
          <div className="mt-14 bg-basalt text-chalk border border-white/15 rounded-sm px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-chalk/85 leading-relaxed">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-champagne mr-2">
                Sellers &amp; Builders:
              </span>
              Selling a verified Class B rig, dealer unit, or open 2026&ndash;2027
              build slot?
            </p>
            <Link
              href="/sell"
              className="font-display font-bold text-xs tracking-[0.16em] uppercase text-champagne hover:text-chalk underline underline-offset-4 shrink-0"
            >
              Claim a Founding Partner 30-Point Dossier on /sell &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
