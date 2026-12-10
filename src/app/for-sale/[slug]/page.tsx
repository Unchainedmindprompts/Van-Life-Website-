import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  buildFacebookMarketplaceCopy,
  buildListingSchemaNodes,
  estimateOffGridAcHours,
  getListingBySlug,
  resolveListingLedger,
} from "@/lib/listings";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/schema";
import {
  CopyMarketplaceTextButton,
  ListingInquiryForm,
} from "@/components/ListingToolkitAndInquiry";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) return {};

  return buildPageMetadata({
    title: `${listing.title} (${listing.priceLabel}) | Starry Van`,
    description: listing.summary,
    path: `/for-sale/${listing.slug}`,
    image: listing.heroImage.src,
    imageAlt: listing.heroImage.alt,
  });
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);

  if (!listing || listing.status === "reference-preview") {
    notFound();
  }

  const ledgerRef = resolveListingLedger(listing);
  const fbCopy = buildFacebookMarketplaceCopy(listing);
  const jsonLd = buildPageGraph(buildListingSchemaNodes(listing));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* ─── Band 1: Sculpted Basalt Showroom Crown ─── */}
      <header className="relative z-10 bg-basalt-deep text-chalk border-b border-white/14 pt-28 pb-12 md:pt-34 md:pb-14 px-6">
        <div className="max-w-6xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-chalk/70 mb-5"
          >
            <Link href="/" className="hover:text-champagne transition-colors">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <Link
              href="/for-sale"
              className="hover:text-champagne transition-colors"
            >
              Vans For Sale
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-champagne font-semibold truncate max-w-[260px]">
              {listing.title}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-0.5 bg-alpine/30 border border-alpine-bright/45 text-alpine-bright">
                  {listing.verifiedByStarryVan
                    ? "Verified Spec Sheet"
                    : listing.condition}
                </span>
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase px-2.5 py-0.5 bg-basalt border border-white/16 text-champagne">
                  {listing.listingMode === "build-slot"
                    ? `Open Build Slot${
                        listing.buildSlotWindow
                          ? ` · ${listing.buildSlotWindow}`
                          : ""
                      }`
                    : `${listing.condition} · ${listing.seller.type}`}
                </span>
                <span className="font-mono text-xs text-chalk/65">
                  {listing.location.regionLabel}
                </span>
              </div>

              <h1 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-chalk leading-[0.95] mb-2">
                {listing.title}
              </h1>
              <p className="text-chalk/85 text-sm md:text-base max-w-3xl leading-relaxed">
                {listing.summary}
              </p>
            </div>

            <div className="bg-basalt border border-white/16 rounded-sm overflow-hidden shrink-0">
              <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
              <div className="px-6 py-4">
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-chalk/60 mb-1">
                  {listing.listingMode === "build-slot"
                    ? "Base Build Pricing"
                    : "Asking Price"}
                </p>
                <p className="font-mono font-bold text-2xl md:text-3xl text-champagne">
                  {listing.priceLabel}
                </p>
                {typeof listing.mileage === "number" && (
                  <p className="font-mono text-xs text-chalk/65 mt-1">
                    {listing.mileage.toLocaleString("en-US")} miles
                    {listing.vin ? ` · VIN: ${listing.vin}` : ""}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Band 2: Daylight Chalk Showroom Body + Sticky Basalt Inquiry Studio ─── */}
      <div className="relative z-10 bg-chalk text-ink py-14 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={listing.heroImage.src}
                alt={listing.heroImage.alt}
                width={listing.heroImage.width}
                height={listing.heroImage.height}
                loading="eager"
                decoding="async"
                className="w-full h-auto rounded-sm border border-ink/16 mb-4 shadow-md"
              />
              {listing.gallery.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {listing.gallery.map((img) => (
                    <figure
                      key={img.src}
                      className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden shadow-2xs"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-48 object-cover"
                      />
                      <figcaption className="p-3 text-xs text-ink-muted leading-relaxed">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>

            {/* 6-Pillar Standardized Spec Matrix */}
            <section>
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-signal-ink">
                  Standardized Telemetry
                </span>
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl text-ink mb-5">
                6-Pillar Camper-Van Spec Sheet
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden">
                  <div className="h-[3px] w-12 bg-signal" aria-hidden="true" />
                  <div className="p-5">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-1">
                      01 // Normalized House Power
                    </p>
                    <p className="font-display font-extrabold uppercase text-2xl text-ink">
                      {listing.batterySystemLabel}
                    </p>
                    <p className="text-xs text-ink-muted mt-1">
                      {estimateOffGridAcHours(listing.lithiumKwh)}
                      {listing.solarWatts
                        ? ` · ${listing.solarWatts}W solar`
                        : ""}
                      {listing.alternatorCharging
                        ? ` · ${listing.alternatorCharging}`
                        : ""}
                    </p>
                  </div>
                </div>

                <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden">
                  <div className="h-[3px] w-12 bg-signal" aria-hidden="true" />
                  <div className="p-5">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-1">
                      02 // Roof &amp; Garage-Door Fit
                    </p>
                    <p className="font-display font-extrabold uppercase text-2xl text-ink">
                      {listing.garageDoorFit}
                    </p>
                    <p className="text-xs text-ink-muted mt-1">
                      Length: {listing.exteriorLengthDisplay} · Roof Height:{" "}
                      {listing.exteriorHeightDisplay}
                    </p>
                  </div>
                </div>

                <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden">
                  <div className="h-[3px] w-12 bg-signal" aria-hidden="true" />
                  <div className="p-5">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-1">
                      03 // Interior Standing &amp; Berth
                    </p>
                    <p className="font-display font-extrabold uppercase text-2xl text-ink">
                      {listing.interiorStandingHeightDisplay}
                    </p>
                    <p className="text-xs text-ink-muted mt-1">
                      Sleeps {listing.sleeps}
                      {listing.gearGarageClearanceInches
                        ? ` · ${listing.gearGarageClearanceInches}" under-bed gear clearance`
                        : ""}
                    </p>
                  </div>
                </div>

                <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden">
                  <div className="h-[3px] w-12 bg-signal" aria-hidden="true" />
                  <div className="p-5">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-1">
                      04 // Water &amp; Toilet Architecture
                    </p>
                    <p className="font-display font-extrabold uppercase text-2xl text-ink">
                      {listing.freshWaterGal !== null
                        ? `${listing.freshWaterGal} gal Fresh`
                        : "Custom Water"}
                      {listing.grayWaterGal !== null
                        ? ` · ${listing.grayWaterGal} gal Gray`
                        : ""}
                    </p>
                    <p className="text-xs text-ink-muted mt-1">
                      Toilet: {listing.toiletType}
                      {listing.blackOrCassetteGal
                        ? ` (${listing.blackOrCassetteGal} gal)`
                        : ""}
                    </p>
                  </div>
                </div>

                <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden">
                  <div className="h-[3px] w-12 bg-signal" aria-hidden="true" />
                  <div className="p-5">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-1">
                      05 // 4-Season Winter Readiness
                    </p>
                    <p className="font-display font-extrabold uppercase text-2xl text-ink">
                      {listing.winterTier}
                    </p>
                    <p className="text-xs text-ink-muted mt-1">
                      {listing.heatingSystem}
                    </p>
                  </div>
                </div>

                <div className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden">
                  <div className="h-[3px] w-12 bg-signal" aria-hidden="true" />
                  <div className="p-5">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-1">
                      06 // Chassis &amp; Drivetrain
                    </p>
                    <p className="font-display font-extrabold uppercase text-2xl text-ink">
                      {listing.chassisPlatform} · {listing.drivetrain}
                    </p>
                    <p className="text-xs text-ink-muted mt-1">
                      {listing.wheelbaseInches
                        ? `${listing.wheelbaseInches}" Wheelbase · `
                        : ""}
                      Seller: {listing.seller.name} ({listing.seller.type})
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Highlights & Upgrades */}
            <section className="bg-stone-card border border-ink/15 rounded-sm p-6 shadow-2xs">
              <h2 className="font-display font-extrabold uppercase text-2xl text-ink mb-4">
                Key Build Highlights
              </h2>
              <ul className="space-y-2.5 text-sm text-ink">
                {listing.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="font-mono text-alpine font-bold shrink-0">
                      +
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              {listing.upgradesOverStock &&
                listing.upgradesOverStock.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-ink/12">
                    <h3 className="font-mono font-semibold text-xs uppercase tracking-[0.18em] text-signal-ink mb-3">
                      Documented Upgrades Over Factory Baseline
                    </h3>
                    <ul className="space-y-2 text-sm text-ink">
                      {listing.upgradesOverStock.map((u) => (
                        <li key={u} className="flex gap-3">
                          <span className="font-mono text-alpine font-bold shrink-0">
                            ✓
                          </span>
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </section>

            {/* Auto-Attached Manufacturer Baseline Ledger */}
            {ledgerRef && (
              <section className="bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden shadow-xl">
                <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
                <div className="p-6">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1">
                    Auto-Attached Manufacturer Fact Ledger
                  </p>
                  <h2 className="font-display font-extrabold uppercase text-2xl text-chalk mb-2">
                    Compare Against New {ledgerRef.van.maker}{" "}
                    {ledgerRef.van.name} Baseline ({ledgerRef.van.msrp})
                  </h2>
                  <p className="text-sm text-chalk/80 leading-relaxed mb-5">
                    {ledgerRef.van.priceNote}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={ledgerRef.compareUrl}
                      className="px-5 py-2.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                    >
                      Compare Side-by-Side Against Rivals &rarr;
                    </Link>
                    <Link
                      href={ledgerRef.modelUrl}
                      className="px-5 py-2.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/20 text-chalk rounded-sm transition-colors"
                    >
                      Read Full {ledgerRef.van.name} Dossier
                    </Link>
                  </div>
                </div>
              </section>
            )}

            {/* Salesperson / Seller Toolkit */}
            <section className="bg-stone-card border border-ink/15 rounded-sm p-6 shadow-2xs">
              <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-signal-ink mb-1">
                Salesperson &amp; Seller Toolkit
              </p>
              <h2 className="font-display font-extrabold uppercase text-2xl text-ink mb-2">
                Download 1200×1200 Facebook Marketplace Photo #2 Spec Card
              </h2>
              <p className="text-xs text-ink-muted leading-relaxed mb-4">
                Save the PNG below and upload it as Photo #2 on Facebook
                Marketplace so mobile swipers see exact lithium kWh, garage-door
                fit, and short link{" "}
                <strong className="font-mono text-ink">
                  StarryVan.com/v/{listing.shortCode}
                </strong>
                .
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`/api/spec-card/${listing.slug}?download=1`}
                  download={`starryvan-spec-card-${listing.slug}.png`}
                  className="px-5 py-3 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                >
                  Download 1200×1200 Spec Card (PNG) &darr;
                </a>
                <CopyMarketplaceTextButton copyText={fbCopy} />
              </div>
            </section>
          </div>

          {/* Right Sticky Column: Direct Inquiry */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-6">
              <ListingInquiryForm
                listingTitle={listing.title}
                listingSlug={listing.slug}
                priceLabel={listing.priceLabel}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
