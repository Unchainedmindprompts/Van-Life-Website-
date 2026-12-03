import type { Metadata } from "next";
import Link from "next/link";
import { BUILDERS } from "@/lib/builders";
import { ORIGIN } from "@/lib/business";
import { vans } from "@/lib/vans";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import PageHeroBanner from "@/components/PageHeroBanner";
import BuildersDirectory from "@/components/BuildersDirectory";

const PAGE_TITLE =
  "Pacific Northwest Custom Camper Van Builders & Outfitters (ID, WA, OR) | Starry Van";
const PAGE_DESCRIPTION =
  "Compare 8 verified Pacific Northwest and Inland West custom Sprinter, Transit, and ProMaster van builders and specialty outfitters across Idaho, Washington, and Oregon—with normalized kWh lithium math, build-only vs. turnkey pricing, and factory Class B benchmarks.";
const HERO_ALT =
  "Modern Pacific Northwest timber-and-concrete custom camper van upfitting workshop bay opening onto misty evergreen mountains with an AWD high-roof adventure van inside";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/builders",
  image: "/images/heroes/pnw-builders-workshop-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
  keywords: [
    "Pacific Northwest custom van builders",
    "Idaho camper van builders",
    "Washington Sprinter van builders",
    "Oregon custom Sprinter builders",
    "Post Falls overland upfitter",
    "custom vs factory Class B camper van",
  ],
});

const jsonLd = buildPageGraph([
  {
    "@type": "CollectionPage",
    "@id": `${ORIGIN}/builders#webpage`,
    url: `${ORIGIN}/builders`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}/images/heroes/pnw-builders-workshop-hero-og-1200x630.jpg`,
    },
    breadcrumb: { "@id": `${ORIGIN}/builders#breadcrumb` },
    mainEntity: { "@id": `${ORIGIN}/builders#list` },
  },
  {
    "@type": "ItemList",
    "@id": `${ORIGIN}/builders#list`,
    name: "Verified Pacific Northwest Custom Van Builders & Specialty Outfitters",
    numberOfItems: BUILDERS.length,
    itemListElement: BUILDERS.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${b.name} (${b.cityDisplay})`,
      url: `${ORIGIN}/builders/${b.slug}`,
    })),
  },
  {
    "@type": "BreadcrumbList",
    "@id": `${ORIGIN}/builders#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "PNW Builders & Outfitters",
        item: `${ORIGIN}/builders`,
      },
    ],
  },
]);

export default function BuildersHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="PNW Builders & Outfitters"
          eyebrow="Idaho · Washington · Oregon Custom Directory"
          title="Pacific Northwest Custom Van Builders & Outfitters—Audited Side by Side."
          subtitle={
            <p>
              Custom shops quote conversions without the van, mix{" "}
              <strong className="text-sand-100">amp-hours with kilowatt-hours</strong>,
              and rarely publish roof clearance. We audited{" "}
              <strong className="text-sand-100">
                {BUILDERS.length} verified builders and specialty outfitters
              </strong>{" "}
              across North Idaho, Boise, Seattle, Bellingham, Portland, and Bend
              so you can compare regional craftsmanship directly against our{" "}
              {vans.length} factory Class B baselines.
            </p>
          }
          imageSrc="/images/heroes/pnw-builders-workshop-hero.webp"
          imageAlt={HERO_ALT}
          objectPosition="center center"
          textSide="left"
          unoptimized
        >
          <div className="flex flex-wrap gap-3">
            <Link
              href="/compare"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-950/80 hover:bg-charcoal-800 border border-sand-200/45 text-sand-100 rounded-lg transition-colors backdrop-blur-xs"
            >
              Compare {vans.length} Factory Vans &rarr;
            </Link>
            <Link
              href="/sell"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors shadow-lg shadow-black/35"
            >
              Builder? List Open Slots Free &rarr;
            </Link>
          </div>
        </PageHeroBanner>

        {/* Warm Sunlit Sand Filterable Directory */}
        <BuildersDirectory builders={BUILDERS} />

        {/* Dark Technical Band: 4 Questions Every Custom-Van Buyer Must Ask */}
        <section className="py-16 px-6 bg-charcoal-950 border-b border-charcoal-700">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-10">
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
                Owner&apos;s Custom-Shop Audit Framework
              </p>
              <h2 className="font-display font-black text-2xl md:text-4xl text-sand-100 leading-tight mb-3">
                How to Compare a Custom Shop Quote Against a Factory Class B
              </h2>
              <p className="text-sand-300 text-sm md:text-base leading-relaxed">
                As an owner of a custom-built Sprinter 170 EXT Sportsmobile in
                Post Falls, Idaho, here are the four apples-to-apples checks to
                run before wiring a build-slot deposit.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-charcoal-900 border border-charcoal-700 rounded-xl p-6">
                <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-2">
                  1. Build-Only vs. Turnkey Chassis Math
                </p>
                <h3 className="font-display font-bold text-lg text-sand-100 mb-2">
                  Always add $60,000–$85,000+ when a quote excludes the van.
                </h3>
                <p className="text-sm text-sand-300 leading-relaxed">
                  A $90,000 conversion quote on a client-supplied AWD Sprinter
                  lands around $165,000–$180,000+ once you add a new high-roof
                  AWD diesel cargo van—putting it directly head-to-head with the{" "}
                  <Link
                    href="/models/remote-vans-t45"
                    className="text-earth-400 underline hover:text-earth-300"
                  >
                    $174,900 Remote Vans T-45
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/models/storyteller-overland-mode"
                    className="text-earth-400 underline hover:text-earth-300"
                  >
                    $192,206 Storyteller MODE
                  </Link>
                  .
                </p>
              </div>

              <div className="bg-charcoal-900 border border-charcoal-700 rounded-xl p-6">
                <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-2">
                  2. Amp-Hours (Ah) Must Be Multiplied by Voltage
                </p>
                <h3 className="font-display font-bold text-lg text-sand-100 mb-2">
                  400Ah at 12.8V is 5.1 kWh—not the same as 330Ah at 51.2V (16.8 kWh).
                </h3>
                <p className="text-sm text-sand-300 leading-relaxed">
                  Several shops still publish house battery banks in amp-hours
                  alone. Always ask for nominal pack voltage so you know how
                  many hours of unplugged summer air conditioning you are
                  actually buying. See our{" "}
                  <Link
                    href="/systems/off-grid-power-kits"
                    className="text-earth-400 underline hover:text-earth-300"
                  >
                    48V &amp; 12V Power Kits Ledger &amp; A/C Sizer
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/blog/off-grid-power-systems-class-b"
                    className="text-earth-400 underline hover:text-earth-300"
                  >
                    Class B lithium power guide
                  </Link>
                  .
                </p>
              </div>

              <div className="bg-charcoal-900 border border-charcoal-700 rounded-xl p-6">
                <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-2">
                  3. RVIA Certification, 20-Year Loans &amp; Insurance
                </p>
                <h3 className="font-display font-bold text-lg text-sand-100 mb-2">
                  Non-RVIA custom vans often require cash or shorter auto loans.
                </h3>
                <p className="text-sm text-sand-300 leading-relaxed">
                  RVIA-certified builders (like Cascade Van or factory builders
                  like Remote Vans and Storyteller) typically qualify for 15-to-20-year
                  RV financing and agreed-value RV policies. Verify lender and
                  insurer underwriting before committing to a non-RVIA build.
                </p>
              </div>

              <div className="bg-charcoal-900 border border-charcoal-700 rounded-xl p-6">
                <p className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400 mb-2">
                  4. Unlisted Roof Heights &amp; 12-Foot Shop Doors
                </p>
                <h3 className="font-display font-bold text-lg text-sand-100 mb-2">
                  Zero custom builders in this group publish exact peak roof height online.
                </h3>
                <p className="text-sm text-sand-300 leading-relaxed">
                  Once lifted tires, roof racks, Starlink dishes, and 48V A/C
                  shrouds are bolted on, high-roof AWD Sprinters and Transits
                  frequently exceed 10-foot doors. Read our{" "}
                  <Link
                    href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
                    className="text-earth-400 underline hover:text-earth-300"
                  >
                    12-ft RV garage &amp; shop fit-test guide
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Founding Partner Callout */}
        <section className="py-14 px-6 bg-charcoal-900 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="font-display text-xs font-bold tracking-[0.28em] uppercase text-earth-400 mb-3">
              Pacific Northwest Builder &amp; Outfitter Onboarding
            </p>
            <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-3">
              Run a PNW van shop or have an open 2026–2027 build slot?
            </h2>
            <p className="text-sand-300 text-sm md:text-base leading-relaxed mb-6">
              Stage 1 Founding Partner onboarding is free—publish verified spec
              sheets, open build slots, or turnkey demo units and generate
              instant 1200×1200 Facebook Marketplace Spec Cards.
            </p>
            <Link
              href="/sell"
              className="inline-block px-6 py-3.5 font-display font-bold text-xs tracking-widest uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors"
            >
              Claim Founding Partner Listing Slot &rarr;
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
