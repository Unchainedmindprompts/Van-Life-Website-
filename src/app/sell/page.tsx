import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  FOUNDER_REFERENCE_SHOWCASE,
  buildFacebookMarketplaceCopy,
} from "@/lib/listings";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import { CopyMarketplaceTextButton } from "@/components/ListingToolkitAndInquiry";
import SellVanForm from "@/components/SellVanForm";

export const metadata: Metadata = buildPageMetadata({
  title:
    "List a Class B Van or Custom Builder Slot (Free 1200×1200 FB Spec Card) | Starry Van",
  description:
    "Founding partner onboarding for RV dealers, floor salespeople, custom van builders, and private Class B owners. Every verified StarryVan listing includes an auto-generated 1200×1200 Facebook Marketplace Photo #2 Spec Sheet PNG.",
  path: "/sell",
  image:
    "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test-og-1200x630.jpg",
  imageAlt:
    "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile reference showcase inside a 12-foot RV garage bay",
  keywords: [
    "sell Class B camper van",
    "list custom camper van build slot",
    "Facebook Marketplace camper van spec sheet",
    "RV dealer Facebook Marketplace spec card",
    "sell Sportsmobile Sprinter",
    "list Remote Vans Storyteller Revel",
  ],
});

const PARTNER_TRACKS = [
  {
    eyebrow: "Track A · RV Dealers & Floor Salespeople",
    title: "Turn Facebook Marketplace Swipes Into Qualified Buyer Calls",
    points: [
      "Meta strips clickable links and forces $200k Class B coaches into passenger-car dropdowns—hiding lithium kWh, roof height, and winter plumbing.",
      "Every StarryVan listing generates a 1200×1200 Photo #2 Spec Card PNG stamped with StarryVan.com/v/code so serious buyers pull the full 4K gallery and rival comparison.",
      "Highlight challenger advantages (like 16.8 kWh 51V lithium or heated tanks) side-by-side against mainstream nameplates.",
    ],
  },
  {
    eyebrow: "Track B · Custom Van Builders & Upfitters",
    title: "List Turnkey Spec Vans & Open 2026/2027 Production Slots",
    points: [
      "Publish open Sprinter, Transit, and ProMaster build slots alongside completed shop demo vans—with clear conversion-only vs. turnkey pricing.",
      "Translate raw electrical engineering (Ah × Voltage) into normalized kWh and off-grid A/C runtime hours buyers understand immediately.",
      "Reach buyers actively filtering by 4-season plumbing, 12-ft RV shop door clearance, and custom layouts.",
    ],
  },
  {
    eyebrow: "Track C · Private Class B & Sportsmobile Owners",
    title: "Document Real Upgrades & Winter Storage History Properly",
    points: [
      "Show prospective buyers what generic classifieds bury: Agile/Van Compass suspension stages, LiFePO4 BMS health, and indoor heated winter storage.",
      "Auto-attach our verified manufacturer baseline ledger so buyers see exactly what your factory options and aftermarket upgrades cost new.",
      "Zero consignment lock-ins and zero automated lead-broker spam.",
    ],
  },
] as const;

export default function SellPage() {
  const pageUrl = `${ORIGIN}/sell`;
  const demo = FOUNDER_REFERENCE_SHOWCASE;
  const demoFbCopy = buildFacebookMarketplaceCopy(demo);

  // Strict schema rule: WebPage + BreadcrumbList ONLY (zero Offer/Vehicle schema for Not-For-Sale reference van)
  const jsonLd = buildPageGraph([
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "List a Class B Camper Van or Custom Builder Slot | Starry Van",
      description:
        "Founding partner onboarding for RV dealers, custom van builders, and private Class B owners, featuring a live 1200×1200 Facebook Marketplace Spec-Card preview.",
      isPartOf: websiteRef,
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
        {
          "@type": "ListItem",
          position: 2,
          name: "Vans For Sale",
          item: `${ORIGIN}/for-sale`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "List a Van or Build Slot",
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
          <div className="max-w-6xl mx-auto">
            <nav className="flex items-center gap-2 text-xs text-sand-500 mb-5">
              <Link href="/" className="hover:text-earth-400 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/for-sale"
                className="hover:text-earth-400 transition-colors"
              >
                Vans For Sale
              </Link>
              <span>/</span>
              <span className="text-sand-300">List a Van or Build Slot</span>
            </nav>

            <div className="max-w-3xl">
              <p className="font-display text-xs font-bold tracking-[0.28em] uppercase text-earth-400 mb-3">
                Free Stage 1 Founding Partner Onboarding ·{" "}
                {BUSINESS.address.display}
              </p>
              <h1 className="font-display font-black text-3xl md:text-5xl text-sand-100 leading-tight mb-4">
                Give Every Camper Van Listing the Spec Sheet Serious Buyers
                Actually Need.
              </h1>
              <p className="text-sand-300 text-base md:text-lg leading-relaxed mb-6">
                We are onboarding founding Pacific Northwest &amp; Western RV
                dealers, custom van builders, and private owners—pairing a
                verified <Link href="/for-sale" className="text-earth-400 underline hover:text-earth-300">/for-sale</Link>{" "}
                dossier with an instant{" "}
                <strong className="text-sand-100">
                  1200×1200 Facebook Marketplace Photo #2 Spec Card
                </strong>
                .
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#submit-listing"
                  className="px-6 py-3.5 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors"
                >
                  Submit a Van or Build Slot &darr;
                </a>
                <a
                  href="#live-listing-preview"
                  className="px-6 py-3.5 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 text-sand-200 rounded-lg transition-colors"
                >
                  Inspect Live Photo #2 Spec-Card Preview
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Three Partner Tracks */}
        <section className="py-14 px-6 bg-charcoal-900 border-b border-charcoal-700">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PARTNER_TRACKS.map((track) => (
              <div
                key={track.eyebrow}
                className="bg-charcoal-800 border border-charcoal-700 rounded-2xl p-6"
              >
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-2">
                  {track.eyebrow}
                </p>
                <h2 className="font-display font-bold text-xl text-sand-100 leading-snug mb-4">
                  {track.title}
                </h2>
                <ul className="space-y-3 text-sm text-sand-300 leading-relaxed">
                  {track.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="text-earth-400 font-bold shrink-0">
                        +
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Live Reference Showcase (#live-listing-preview) */}
        <section
          id="live-listing-preview"
          className="py-16 px-6 bg-charcoal-950 border-b border-charcoal-700 scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-earth-900/50 border border-earth-600 text-earth-300 font-display text-xs font-bold tracking-widest uppercase">
                Founder&apos;s Reference Build — Live Format &amp; Spec-Card
                Preview (Not For Sale)
              </span>
              <span className="text-xs text-sand-400">
                Short Link Demo:{" "}
                <strong className="text-sand-200">
                  StarryVan.com/v/{demo.shortCode}
                </strong>
              </span>
            </div>

            <h2 className="font-display font-black text-2xl md:text-4xl text-sand-100 leading-tight mb-3">
              See What Your Listing &amp; Facebook Photo #2 Spec Card Look Like
            </h2>
            <p className="text-sand-300 text-sm md:text-base max-w-3xl leading-relaxed mb-8">
              Shown below using founder {BUSINESS.founder.name}&apos;s real{" "}
              <strong className="text-sand-100">{demo.title}</strong> (
              <Link
                href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
                className="text-earth-400 underline hover:text-earth-300"
              >
                tape-measured Dec 1, 2026 inside 12-ft RV shop bays
              </Link>
              ). Every real turnkey van or builder slot receives this exact dual
              package.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Real 4K Photo + Standardized 6-Spec Summary */}
              <div className="lg:col-span-7 bg-charcoal-900 border border-charcoal-700 rounded-2xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={demo.heroImage.src}
                  alt={demo.heroImage.alt}
                  width={demo.heroImage.width}
                  height={demo.heroImage.height}
                  loading="eager"
                  decoding="async"
                  className="w-full h-auto border-b border-charcoal-700"
                />
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-display font-bold uppercase tracking-wider text-earth-400">
                      {demo.year} · {demo.maker} · {demo.location.city},{" "}
                      {demo.location.state}
                    </span>
                    <span className="text-xs font-display font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-charcoal-800 border border-charcoal-600 text-sand-200">
                      {demo.priceLabel}
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-sand-100 mb-2">
                    {demo.title}
                  </h3>
                  <p className="text-sm text-sand-300 leading-relaxed mb-5">
                    {demo.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-charcoal-950 border border-charcoal-800 rounded-lg p-3.5">
                      <span className="block font-display text-[10px] font-bold uppercase tracking-widest text-earth-400 mb-1">
                        Length &amp; Verified Shop Fit
                      </span>
                      <span className="text-sand-100 font-semibold">
                        {demo.exteriorLengthDisplay} · {demo.garageDoorFit}
                      </span>
                    </div>
                    <div className="bg-charcoal-950 border border-charcoal-800 rounded-lg p-3.5">
                      <span className="block font-display text-[10px] font-bold uppercase tracking-widest text-earth-400 mb-1">
                        Chassis &amp; Drivetrain
                      </span>
                      <span className="text-sand-100 font-semibold">
                        {demo.chassisPlatform} {demo.wheelbaseInches}&quot; EXT ·{" "}
                        {demo.drivetrain}
                      </span>
                    </div>
                    <div className="bg-charcoal-950 border border-charcoal-800 rounded-lg p-3.5">
                      <span className="block font-display text-[10px] font-bold uppercase tracking-widest text-earth-400 mb-1">
                        Interior &amp; Sleeping
                      </span>
                      <span className="text-sand-100 font-semibold">
                        {demo.interiorStandingHeightDisplay} · Sleeps{" "}
                        {demo.sleeps}
                      </span>
                    </div>
                    <div className="bg-charcoal-950 border border-charcoal-800 rounded-lg p-3.5">
                      <span className="block font-display text-[10px] font-bold uppercase tracking-widest text-earth-400 mb-1">
                        Cold-Weather Envelope
                      </span>
                      <span className="text-sand-100 font-semibold">
                        {demo.heatingSystem}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Live Generated /api/spec-card/demo 1200x1200 PNG */}
              <div className="lg:col-span-5 bg-charcoal-900 border border-earth-700/70 rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="font-display text-xs font-bold tracking-widest uppercase text-earth-400">
                    Auto-Generated 1200×1200 PNG (Photo #2)
                  </p>
                  <span className="text-[11px] text-sand-400">
                    Live PNG Preview
                  </span>
                </div>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/api/spec-card/demo"
                  alt="Auto-generated 1200x1200 StarryVan Facebook Marketplace Spec Sheet Card preview for Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile"
                  width={1200}
                  height={1200}
                  loading="eager"
                  decoding="async"
                  className="w-full aspect-square rounded-xl border border-charcoal-700 mb-4"
                />

                <div className="space-y-3">
                  <a
                    href="/api/spec-card/demo?download=1"
                    download="starryvan-spec-card-demo.png"
                    className="block w-full text-center px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors"
                  >
                    Download 1200×1200 Facebook Spec Card (PNG) &darr;
                  </a>
                  <div className="flex justify-center">
                    <CopyMarketplaceTextButton copyText={demoFbCopy} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Submission Form (#submit-listing) */}
        <section id="submit-listing" className="py-16 px-6 bg-charcoal-900 scroll-mt-20">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
                Founding Listing Intake
              </p>
              <h2 className="font-display font-black text-2xl md:text-4xl text-sand-100 leading-tight mb-3">
                Submit a Turnkey Class B Van or Custom Builder Slot
              </h2>
              <p className="text-sand-300 text-sm md:text-base leading-relaxed">
                Complete what you have on hand—Mark verifies factory baselines
                from our primary ledger, builds your{" "}
                <strong className="text-sand-100">1200×1200 Spec Card</strong>,
                and emails a proof link before publishing.
              </p>
            </div>

            <SellVanForm />
          </div>
        </section>
      </div>
    </>
  );
}
