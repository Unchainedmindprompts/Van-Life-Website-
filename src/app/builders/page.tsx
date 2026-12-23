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
import ClippedScrollWindow from "@/components/kinetic/ClippedScrollWindow";

const PAGE_TITLE =
  "Pacific Northwest Custom Camper Van Builders & Outfitters (ID, WA, OR) | Starry Van";
const PAGE_DESCRIPTION =
  "Compare 10 verified Pacific Northwest and Inland West custom Sprinter, Transit, ProMaster, and RVIA 4x4 flatbed builders and specialty outfitters across Idaho, Washington, and Oregon—with normalized kWh lithium math, build-only vs. turnkey pricing, and factory benchmarks.";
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

      <PageHeroBanner
        breadcrumbLabel="PNW Builders & Outfitters"
        eyebrow="01 // Idaho · Washington · Oregon Builder Directory"
        title="Custom Van & Overland Builders—Audited Side By Side."
        subtitle={
          <p>
            Custom shops quote conversions without the van, mix{" "}
            <strong className="text-chalk">
              amp-hours with kilowatt-hours
            </strong>
            , and rarely publish roof clearance. We audited{" "}
            <strong className="text-chalk">
              {BUILDERS.length} verified builders and specialty outfitters
            </strong>{" "}
            across North Idaho, Boise, Seattle, Bellingham, Portland, and Bend
            against our {vans.length} factory Class B and 4x4 baselines.
          </p>
        }
        imageSrc="/images/heroes/pnw-builders-workshop-hero.webp"
        imageAlt={HERO_ALT}
        objectPosition="center center"
        textSide="left"
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/compare"
            className="px-5 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.16em] uppercase bg-basalt-deep/80 hover:bg-basalt border border-chalk/35 hover:border-champagne text-chalk hover:text-champagne rounded-sm transition-colors backdrop-blur-xs"
          >
            Compare {vans.length} Factory Rigs &rarr;
          </Link>
          <Link
            href="/sell"
            className="px-6 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-lg shadow-black/40"
          >
            Builder? List Open Slots Free &rarr;
          </Link>
        </div>
      </PageHeroBanner>

      {/* ─── Band 2: Daylight Desert Chalk Atelier Showroom + Basalt Command Bar ─── */}
      <BuildersDirectory builders={BUILDERS} />

      {/* ─── Band 3: Mid-Page Clipped Panoramic Scroll Window ─── */}
      <ClippedScrollWindow
        imageSrc="/images/heroes/sportsmobile-canyon-hero-4k.webp"
        imageAlt="Custom 4x4 overland Sprinter camper van parked below towering desert canyon cliffs"
        objectPosition="center 52%"
        minHeightClassName="min-h-[420px] md:min-h-[500px]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
                02 // Custom Build Slot &amp; Spec Audit Consultation
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-chalk leading-[0.95] mb-4 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">
              Weighing A Custom Build Against A{" "}
              <span className="text-champagne">Turnkey AWD Rig?</span>
            </h2>
            <p className="text-chalk/90 text-base sm:text-lg leading-relaxed max-w-2xl mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              Based in Post Falls, Idaho, StarryVan helps buyers compare
              conversion-only shop quotes, PEX-A plumbing, 48V/51V lithium math,
              Agreed-Value cargo-VIN insurance rules, and 20-year RVIA financing
              before wiring a build-slot deposit.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-6 py-3.5 font-display font-bold text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-xl shadow-black/40"
              >
                Request Custom Build Consultation &rarr;
              </Link>
              <Link
                href="/blog/premier-camper-van-system-builders-vs-mass-market-rv-quality"
                className="px-6 py-3.5 font-display font-bold text-sm tracking-[0.16em] uppercase bg-basalt-deep/85 hover:bg-basalt border border-chalk/35 hover:border-champagne text-chalk hover:text-champagne rounded-sm backdrop-blur-xs transition-colors"
              >
                System Builders vs. Factory Quality &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-basalt/92 backdrop-blur-md border border-white/18 rounded-sm overflow-hidden shadow-2xl">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-6 sm:p-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne mb-2">
                Pacific Northwest Shop Onboarding
              </p>
              <h3 className="font-display font-extrabold uppercase text-2xl text-chalk mb-2">
                Run a PNW van shop or have an open 2026–2027 build slot?
              </h3>
              <p className="text-chalk/80 text-sm leading-relaxed mb-5">
                Stage 1 Founding Partner onboarding is free—publish verified
                spec sheets, open build slots, or turnkey demo units and
                generate instant 1200×1200 Facebook Marketplace Spec Cards.
              </p>
              <Link
                href="/sell"
                className="inline-block px-5 py-3 font-display font-bold text-xs tracking-[0.18em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
              >
                Claim Founding Partner Listing Slot &rarr;
              </Link>
            </div>
          </div>
        </div>
      </ClippedScrollWindow>

      {/* ─── Band 4: Daylight Chalk — 4 Apples-to-Apples Checks Before Wiring A Deposit ─── */}
      <section className="relative z-10 py-16 md:py-22 px-6 bg-chalk text-ink">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                03 // Owner&apos;s Custom-Shop Audit Framework
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-ink leading-[0.96] mb-3">
              How To Compare A Custom Quote Against A Factory Class B.
            </h2>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed">
              Run these four apples-to-apples physics and financing checks
              before committing to a custom build slot.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden shadow-xs">
              <div className="h-[3px] w-14 bg-signal" aria-hidden="true" />
              <div className="p-6 sm:p-7">
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-2">
                  01 // Build-Only vs. Turnkey Chassis Math
                </p>
                <h3 className="font-display font-extrabold uppercase text-2xl text-ink mb-2.5">
                  Always add $60,000–$85,000+ when a quote excludes the van.
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  A $90,000 conversion quote on a client-supplied AWD Sprinter
                  lands around $165,000–$180,000+ once you add a new high-roof
                  AWD diesel cargo van—putting it directly head-to-head with the{" "}
                  <Link
                    href="/models/remote-vans-t45"
                    className="text-signal-ink font-semibold underline hover:text-ink"
                  >
                    $174,900 Remote Vans T-45
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/models/storyteller-overland-mode"
                    className="text-signal-ink font-semibold underline hover:text-ink"
                  >
                    $192,206 Storyteller MODE
                  </Link>
                  . Also ask every shop for its{" "}
                  <Link
                    href="/blog/camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale"
                    className="text-signal-ink font-semibold underline hover:text-ink"
                  >
                    cabinet weight budget, left/right tank-to-battery balance
                    &amp; CAT scale ticket
                  </Link>{" "}
                  so a 9,050-lb 2500 never rolls out overloaded.
                </p>
              </div>
            </div>

            <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden shadow-xs">
              <div className="h-[3px] w-14 bg-signal" aria-hidden="true" />
              <div className="p-6 sm:p-7">
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-2">
                  02 // Amp-Hours (Ah) Must Be Multiplied by Voltage
                </p>
                <h3 className="font-display font-extrabold uppercase text-2xl text-ink mb-2.5">
                  400Ah at 12.8V is 5.1 kWh—not 330Ah at 51.2V (16.8 kWh).
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Several shops still publish house battery banks in amp-hours
                  alone. Always ask for nominal pack voltage so you know how
                  many hours of unplugged summer air conditioning you are
                  actually buying. See our{" "}
                  <Link
                    href="/systems/off-grid-power-kits"
                    className="text-signal-ink font-semibold underline hover:text-ink"
                  >
                    48V &amp; 12V Power Kits Ledger &amp; A/C Sizer
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/blog/off-grid-power-systems-class-b"
                    className="text-signal-ink font-semibold underline hover:text-ink"
                  >
                    Class B lithium power guide
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden shadow-xs">
              <div className="h-[3px] w-14 bg-signal" aria-hidden="true" />
              <div className="p-6 sm:p-7">
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-2">
                  03 // RVIA Certification, 20-Year Loans &amp; Insurance
                </p>
                <h3 className="font-display font-extrabold uppercase text-2xl text-ink mb-2.5">
                  Non-RVIA custom vans often require cash or shorter auto loans.
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  RVIA-certified builders (like Cascade Van, Outside Van, Remote
                  Vans, and Storyteller) qualify for 15-to-20-year RV loans and
                  Agreed-Value RV policies—while cash buyers on two-step custom
                  builds must avoid the 17-digit cargo-VIN auto insurance trap.
                  Read our{" "}
                  <Link
                    href="/blog/rvia-vs-noah-custom-camper-van-insurance-financing-resale"
                    className="text-signal-ink font-semibold underline hover:text-ink"
                  >
                    RVIA vs. NOAH Insurance, Loans &amp; Resale Guide
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden shadow-xs">
              <div className="h-[3px] w-14 bg-signal" aria-hidden="true" />
              <div className="p-6 sm:p-7">
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-2">
                  04 // Unlisted Roof Heights &amp; 12-Foot Shop Doors
                </p>
                <h3 className="font-display font-extrabold uppercase text-2xl text-ink mb-2.5">
                  Zero custom builders here publish exact peak roof height online.
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Once lifted tires, roof racks, Starlink dishes, and 48V A/C
                  shrouds are bolted on, high-roof AWD Sprinters and Transits
                  frequently exceed 10-foot doors. Read our{" "}
                  <Link
                    href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
                    className="text-signal-ink font-semibold underline hover:text-ink"
                  >
                    12-ft RV garage &amp; shop fit-test guide
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
