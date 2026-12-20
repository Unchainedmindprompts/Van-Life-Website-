import type { Metadata } from "next";
import Link from "next/link";
import { ORIGIN } from "@/lib/business";
import {
  FOUNDER_REFERENCE_SHOWCASE,
  buildFacebookMarketplaceCopy,
  buildListingSpecSections,
} from "@/lib/listings";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import { CopyMarketplaceTextButton } from "@/components/ListingToolkitAndInquiry";
import PageHeroBanner from "@/components/PageHeroBanner";
import SellVanForm from "@/components/SellVanForm";
import SideGlideShowcase from "@/components/kinetic/SideGlideShowcase";
import { steps } from "@/lib/quiz";
import { vans } from "@/lib/vans";

const HERO_ALT =
  "Mercedes-Benz Sprinter 170 EXT Sportsmobile parked inside an LED-lit 35-foot heated RV bay";

export const metadata: Metadata = buildPageMetadata({
  title:
    "List Inventory or Partner With StarryVan | Dealers, Builders & Brands",
  description:
    "Showcase in-stock Class B camper vans, 4x4 crossovers, custom builder openings, or overland gear to high-intent shoppers actively comparing specs on Starry Van.",
  path: "/sell",
  image:
    "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test-og-1200x630.jpg",
  imageAlt:
    "Mercedes-Benz Sprinter 170 EXT Sportsmobile inside a 12-foot RV garage bay",
  keywords: [
    "sell Class B camper van",
    "list custom camper van build slot",
    "camper van dealer inventory partner",
    "Class B camper van advertising",
    "camper van window sticker",
    "list Remote Vans Storyteller Revel",
  ],
});

const PARTNER_TRACKS = [
  {
    index: "01",
    eyebrow: "RV Dealers & Sales Teams",
    title: "Move In-Stock Units Sitting On Your Lot Faster",
    points: [
      `Put real in-stock Sprinter, Transit, ProMaster, and 4x4 units directly in front of buyers already researching your lineup across our ${vans.length}-model comparison engine and ${steps.length}-question matcher.`,
      "Highlight real factory options—like 48V lithium banks, second alternators, AWD packages, and heated tanks—so buyers see the true value on your window sticker.",
      "Receive qualified buyer inquiries straight to your sales team.",
    ],
  },
  {
    index: "02",
    eyebrow: "Custom Van & 4x4 Builders",
    title: "Showcase Demo Builds & Upcoming Production Openings",
    points: [
      "Feature completed spec vans alongside open Sprinter, Transit, ProMaster, and 4x4 truck build spots—with clear conversion-only vs. turnkey pricing.",
      "Translate electrical specs (Ah × Voltage) into straightforward usable kWh and off-grid A/C runtime hours buyers understand immediately.",
      "Connect with shoppers actively filtering by 4-season plumbing, garage-door clearance, and custom floor plans.",
    ],
  },
  {
    index: "03",
    eyebrow: "Overland Gear Brands & Private Sellers",
    title: "Feature Upgrades, Accessories, Or Well-Kept Private Rigs",
    points: [
      "Gear & accessory brands: sponsor relevant model, power, and suspension guides where owners are actively choosing upgrades.",
      "Private sellers: showcase aftermarket suspension, lithium battery health, and indoor storage history clearly alongside factory baseline specs.",
      "Simple flat-rate or partner options—reach out below or on /contact.",
    ],
  },
] as const;

export default function SellPage() {
  const pageUrl = `${ORIGIN}/sell`;
  const demo = FOUNDER_REFERENCE_SHOWCASE;
  const demoFbCopy = buildFacebookMarketplaceCopy(demo);
  const demoSections = buildListingSpecSections(demo);

  // Strict schema rule: WebPage + BreadcrumbList ONLY (zero Offer/Vehicle schema for Not-For-Sale reference van)
  const jsonLd = buildPageGraph([
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "List a Class B Camper Van or Custom Builder Slot | Starry Van",
      description:
        "Founding partner onboarding for RV dealers, custom van builders, and private Class B & 4x4 owners with factory-benchmarked spec dossiers.",
      isPartOf: websiteRef,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${ORIGIN}/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test-og-1200x630.jpg`,
      },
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

      <PageHeroBanner
        parentCrumb={{ label: "Price & Spec Lookup", href: "/for-sale" }}
        breadcrumbLabel="Partner & List With StarryVan"
        eyebrow="For Dealers, Custom Builders, Gear Brands & Sellers"
        title="Put Your Vans, Build Spots, Or Gear In Front Of Ready Buyers."
        subtitle={
          <p>
            Work with StarryVan to feature in-stock dealer units, custom build
            openings, overland hardware, or private rigs right where high-intent
            Class B and 4x4 shoppers are comparing models.
          </p>
        }
        imageSrc="/images/garage-fit-test/sprinter-170-ext-inside-35ft-heated-shop.webp"
        imageAlt={HERO_ALT}
        objectPosition="center 52%"
        textSide="left"
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#submit-listing"
            className="px-6 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-lg shadow-black/40"
          >
            Submit Inventory or Partner Inquiry &darr;
          </a>
          <a
            href="#live-listing-preview"
            className="px-6 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.16em] uppercase bg-basalt-deep/80 hover:bg-basalt border border-chalk/35 hover:border-champagne text-chalk hover:text-champagne rounded-sm transition-colors backdrop-blur-xs"
          >
            See Sample Listing &amp; Window Sticker
          </a>
        </div>
      </PageHeroBanner>

      {/* ─── Band 2: Daylight Chalk — Three Partner Tracks ─── */}
      <section className="relative z-10 py-16 md:py-22 px-6 bg-chalk text-ink border-b border-ink/14 overflow-x-clip">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PARTNER_TRACKS.map((track, idx) => (
            <SideGlideShowcase
              key={track.eyebrow}
              direction={idx % 2 === 0 ? "left" : "right"}
              distancePx={40}
              className="h-full"
            >
              <div className="group bg-stone-card border border-ink/15 hover:border-ink/40 rounded-sm overflow-hidden h-full shadow-xs hover:shadow-xl transition-all">
                <div className="w-full bg-sand-warm h-[3px]">
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-[56px] group-hover:w-full bg-signal transition-all duration-500"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-signal-ink mb-2">
                    {track.index} / {track.eyebrow}
                  </p>
                  <h2 className="font-display font-extrabold uppercase text-2xl text-ink leading-tight mb-4">
                    {track.title}
                  </h2>
                  <ul className="space-y-3 text-sm text-ink-muted leading-relaxed">
                    {track.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <span className="font-mono text-alpine font-bold shrink-0">
                          +
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SideGlideShowcase>
          ))}
        </div>
      </section>

      {/* ─── Band 3: Starry-Night Basalt — Live Reference Showcase (#live-listing-preview) ─── */}
      <section
        id="live-listing-preview"
        className="relative z-10 py-18 md:py-22 px-6 bg-basalt-deep text-chalk border-b border-white/14 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne">
                Sample Spec Sheet &amp; Lot Sticker Preview (Not For Sale)
              </span>
            </div>
            <span className="font-mono text-xs text-chalk/65">
              Short Link Demo:{" "}
              <strong className="text-champagne">
                StarryVan.com/v/{demo.shortCode}
              </strong>
            </span>
          </div>

          <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-chalk leading-[0.95] mb-3">
            Clean Online Spec Sheet + Printable 8.5&times;11&quot; Lot Window Sticker.
          </h2>
          <p className="text-chalk/80 text-sm md:text-base max-w-3xl leading-relaxed mb-10">
            Every listed van gets a clear, easy-to-scan spec sheet covering
            power, water, roof clearance, and winter setup—plus a printable
            8.5&times;11&quot; QR window sticker for showroom floors, overland
            events, and walkaround packets (
            <Link
              href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
              className="text-champagne underline hover:text-chalk"
            >
              see our 12-ft RV garage clearance guide
            </Link>
            ).
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Real 4K Photo + Complete 6-Category, 30-Point Build Sheet Dossier */}
            <div className="lg:col-span-7 bg-basalt border border-white/15 rounded-sm overflow-hidden shadow-2xl">
              <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={demo.heroImage.src}
                alt={demo.heroImage.alt}
                width={demo.heroImage.width}
                height={demo.heroImage.height}
                loading="eager"
                decoding="async"
                className="w-full h-auto border-b border-white/12"
              />
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                    {demo.maker} · {demo.location.city}, {demo.location.state}
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-basalt-deep border border-white/16 text-chalk">
                    {demo.priceLabel}
                  </span>
                </div>
                <h3 className="font-display font-extrabold uppercase text-3xl text-chalk mb-2">
                  {demo.title}
                </h3>
                <p className="text-sm text-chalk/80 leading-relaxed mb-6">
                  {demo.summary}
                </p>

                <div className="flex items-center justify-between gap-2 pb-2.5 mb-4 border-b border-white/14">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne">
                    6-Category Structured Build Spec Sheet
                  </span>
                  <span className="font-mono text-[11px] text-chalk/60">
                    Answers key buyer questions upfront
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {demoSections.map((sec) => (
                    <div
                      key={sec.code}
                      className="bg-basalt-deep border border-white/12 rounded-xs p-3.5"
                    >
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-champagne pb-2 mb-2.5 border-b border-white/10">
                        {sec.code} {"//"} {sec.title}
                      </p>
                      <dl className="space-y-1.5 text-xs">
                        {sec.rows.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-baseline justify-between gap-2.5"
                          >
                            <dt className="text-chalk/65 shrink-0">
                              {row.label}
                            </dt>
                            <dd className="text-chalk font-semibold text-right">
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Live Generated /api/spec-card/demo 8.5x11 Monroney Window Sticker */}
            <div className="lg:col-span-5 bg-basalt border border-white/16 rounded-sm overflow-hidden shadow-2xl lg:sticky lg:top-24">
              <div className="h-[3px] w-full bg-champagne" aria-hidden="true" />
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-champagne">
                    8.5&times;11&quot; Lot &amp; Show Window Sticker
                  </p>
                  <span className="font-mono text-[11px] text-chalk/65">
                    30 Specs + QR Code
                  </span>
                </div>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/api/spec-card/demo?v=monroney2"
                  alt="StarryVan 8.5x11 Lot & Show Window Sticker preview for a Mercedes-Benz Sprinter 170 EXT Sportsmobile"
                  width={1360}
                  height={1760}
                  loading="eager"
                  decoding="async"
                  className="w-full h-auto aspect-[17/22] rounded-xs border border-white/14 mb-4"
                />

                <div className="space-y-2.5">
                  <a
                    href="/api/window-sticker/demo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center px-5 py-3.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                  >
                    Open Printable 8.5&times;11&quot; Window Sticker (PDF) &rarr;
                  </a>
                  <a
                    href="/api/spec-card/demo?download=1"
                    download="starryvan-window-sticker-demo.png"
                    className="block w-full text-center px-5 py-3 text-xs font-display font-bold tracking-[0.16em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/22 text-chalk rounded-sm transition-colors"
                  >
                    Download Window Sticker Image (PNG) &darr;
                  </a>
                  <div className="flex justify-center pt-1">
                    <CopyMarketplaceTextButton copyText={demoFbCopy} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Band 4: Daylight Chalk + Sculpted Seller Intake Studio (#submit-listing) ─── */}
      <section
        id="submit-listing"
        className="relative z-10 py-18 md:py-22 px-6 bg-chalk text-ink scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                Submit Inventory or Partner Inquiry
              </p>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-ink leading-[0.96] mb-3">
              List a Van, Build Spot, or Brand Partnership.
            </h2>
            <p className="text-ink-muted text-sm md:text-base leading-relaxed">
              Share the basics you have on hand below—we&apos;ll match factory
              specs, put together a clean preview, and follow up before anything
              goes live. For gear sponsorships or affiliate inquiries, you can
              also{" "}
              <Link
                href="/contact"
                className="text-signal-ink font-semibold underline hover:text-ink"
              >
                reach out on /contact
              </Link>
              .
            </p>
          </div>

          <SellVanForm />
        </div>
      </section>
    </>
  );
}
