import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, ORIGIN } from "@/lib/business";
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
  "4K Nikon Z8 photograph of Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile parked inside an LED-lit 35-foot heated RV bay";

export const metadata: Metadata = buildPageMetadata({
  title:
    "List a Class B Camper Van, 4x4 Rig or Custom Build Slot | Starry Van",
  description:
    "Founding partner onboarding for RV dealers, custom van builders, and private Class B & 4x4 owners. Reach high-intent shoppers with independent factory-benchmarked spec dossiers and direct buyer inquiry routing.",
  path: "/sell",
  image:
    "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test-og-1200x630.jpg",
  imageAlt:
    "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile reference showcase inside a 12-foot RV garage bay",
  keywords: [
    "sell Class B camper van",
    "list custom camper van build slot",
    "camper van Monroney window sticker",
    "Class B camper van 30-point build sheet",
    "sell Sportsmobile Sprinter",
    "list Remote Vans Storyteller Revel",
  ],
});

const PARTNER_TRACKS = [
  {
    index: "01",
    eyebrow: "Track A · RV Dealers & Sales Teams",
    title: "Reach Qualified Six-Figure Buyers Already Comparing Your Lineup",
    points: [
      `Put in-stock Sprinter, Transit, ProMaster, and 4x4 units directly in front of nationwide shoppers using our ${vans.length}-model spec comparison engine and ${steps.length}-question rig matcher.`,
      "Highlight real engineering advantages—like 16.8 kWh 51V lithium, 48V second alternators, and heated tanks—side-by-side against rival nameplates.",
      "Receive structured buyer inquiries (budget, timeline, financing/cash status) directly to your sales desk with zero lead-broker resale.",
    ],
  },
  {
    index: "02",
    eyebrow: "Track B · Custom Van & 4x4 Builders",
    title: "List Turnkey Spec Rigs & Open 2026/2027 Production Slots",
    points: [
      "Publish open Sprinter, Transit, ProMaster, and 4x4 truck build slots alongside completed shop demo vans—with clear conversion-only vs. turnkey pricing.",
      "Translate raw electrical engineering (Ah × Voltage) into normalized kWh and off-grid A/C runtime hours buyers understand immediately.",
      "Reach buyers actively filtering by 4-season plumbing, 12-ft RV shop door clearance, and custom layouts.",
    ],
  },
  {
    index: "03",
    eyebrow: "Track C · Private Class B & Overland Owners",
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
        parentCrumb={{ label: "Vans For Sale", href: "/for-sale" }}
        breadcrumbLabel="List a Van or Build Slot"
        eyebrow={`01 // Founding Partner Onboarding · ${BUSINESS.address.display}`}
        title="Put Your Rigs & Build Slots In Front Of Serious Overland Buyers."
        subtitle={
          <p>
            We are onboarding founding Pacific Northwest &amp; Western RV
            dealers, custom van builders, and private owners—pairing qualified{" "}
            <Link
              href="/for-sale"
              className="text-champagne underline hover:text-chalk font-semibold"
            >
              /for-sale
            </Link>{" "}
            placement with{" "}
            <strong className="text-chalk">
              independent factory-benchmarked spec verification
            </strong>{" "}
            and direct buyer inquiry routing.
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
            Submit A Van Or Build Slot &darr;
          </a>
          <a
            href="#live-listing-preview"
            className="px-6 py-3.5 text-xs sm:text-sm font-display font-bold tracking-[0.16em] uppercase bg-basalt-deep/80 hover:bg-basalt border border-chalk/35 hover:border-champagne text-chalk hover:text-champagne rounded-sm transition-colors backdrop-blur-xs"
          >
            Inspect Sample Verified Dossier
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
                Founder&apos;s Reference Build — Live Format Preview (Not For
                Sale)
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
            See Our 30-Point Build Dossier &amp; 8.5&times;11&quot; Monroney Window Sticker.
          </h2>
          <p className="text-chalk/80 text-sm md:text-base max-w-3xl leading-relaxed mb-10">
            Shown below using founder {BUSINESS.founder.name}&apos;s real{" "}
            <strong className="text-chalk">{demo.title}</strong> (
            <Link
              href="/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
              className="text-champagne underline hover:text-chalk"
            >
              measured firsthand Dec 1, 2026 inside 12-ft RV shop bays
            </Link>
            ). Real custom vans and 4x4 rigs have dozens of critical system
            details—so every approved listing gets a structured{" "}
            <strong className="text-chalk">
              6-category, 30-point online build dossier
            </strong>{" "}
            plus a{" "}
            <strong className="text-chalk">
              1-page printable 8.5&times;11&quot; Monroney window sticker with QR
              code
            </strong>{" "}
            for dealer lots, Overland Expo booths, and buyer packets.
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
                    {demo.year} · {demo.maker} · {demo.location.city},{" "}
                    {demo.location.state}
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
                    Structured 6-Category · 30-Point Build Dossier
                  </span>
                  <span className="font-mono text-[11px] text-chalk/60">
                    Answers 90% of repetitive buyer DMs upfront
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
                  alt="StarryVan 8.5x11 Monroney Lot & Overland-Show Window Sticker preview for Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile"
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
                Founding Listing Intake Studio
              </p>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-ink leading-[0.96] mb-3">
              Submit A Turnkey Rig Or Custom Builder Slot.
            </h2>
            <p className="text-ink-muted text-sm md:text-base leading-relaxed">
              Complete what you have on hand—Mark verifies factory baselines
              from our primary ledger, prepares your{" "}
              <strong className="text-ink">Verified Listing Dossier</strong>,
              and emails a proof link before anything goes live.
            </p>
          </div>

          <SellVanForm />
        </div>
      </section>
    </>
  );
}
