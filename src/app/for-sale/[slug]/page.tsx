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

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        {/* Header */}
        <header className="border-b border-charcoal-700 py-12 px-6 bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-earth-900/20">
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
              <span className="text-sand-300 truncate max-w-[260px]">
                {listing.title}
              </span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded bg-forest-900/50 border border-forest-700 text-forest-300">
                    {listing.verifiedByStarryVan
                      ? "Verified Spec Sheet"
                      : listing.condition}
                  </span>
                  <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded bg-charcoal-800 border border-charcoal-600 text-sand-300">
                    {listing.listingMode === "build-slot"
                      ? `Open Build Slot${
                          listing.buildSlotWindow
                            ? ` · ${listing.buildSlotWindow}`
                            : ""
                        }`
                      : `${listing.condition} · ${listing.seller.type}`}
                  </span>
                  <span className="text-xs text-sand-400">
                    {listing.location.regionLabel}
                  </span>
                </div>

                <h1 className="font-display font-black text-3xl md:text-5xl text-sand-100 leading-tight mb-2">
                  {listing.title}
                </h1>
                <p className="text-sand-300 text-sm md:text-base max-w-3xl leading-relaxed">
                  {listing.summary}
                </p>
              </div>

              <div className="bg-charcoal-950 border border-charcoal-700 rounded-xl px-6 py-4 shrink-0">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-400 mb-1">
                  {listing.listingMode === "build-slot"
                    ? "Base Build Pricing"
                    : "Asking Price"}
                </p>
                <p className="font-display font-black text-2xl md:text-3xl text-earth-300">
                  {listing.priceLabel}
                </p>
                {typeof listing.mileage === "number" && (
                  <p className="text-xs text-sand-400 mt-1">
                    {listing.mileage.toLocaleString("en-US")} miles
                    {listing.vin ? ` · VIN: ${listing.vin}` : ""}
                  </p>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Left Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Hero & Gallery */}
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={listing.heroImage.src}
                alt={listing.heroImage.alt}
                width={listing.heroImage.width}
                height={listing.heroImage.height}
                loading="eager"
                decoding="async"
                className="w-full h-auto rounded-xl border border-charcoal-700 mb-4"
              />
              {listing.gallery.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {listing.gallery.map((img) => (
                    <figure
                      key={img.src}
                      className="bg-charcoal-800 border border-charcoal-700 rounded-xl overflow-hidden"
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
                      <figcaption className="p-3 text-xs text-sand-400 leading-relaxed">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>

            {/* 6-Pillar Standardized Spec Matrix */}
            <section>
              <h2 className="font-display font-black text-2xl text-sand-100 mb-4">
                6-Pillar Standardized Camper-Van Spec Sheet
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-5">
                  <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                    01 · Normalized House Power
                  </p>
                  <p className="font-display font-bold text-lg text-sand-100">
                    {listing.batterySystemLabel}
                  </p>
                  <p className="text-xs text-sand-400 mt-1">
                    {estimateOffGridAcHours(listing.lithiumKwh)}
                    {listing.solarWatts ? ` · ${listing.solarWatts}W solar` : ""}
                    {listing.alternatorCharging
                      ? ` · ${listing.alternatorCharging}`
                      : ""}
                  </p>
                </div>

                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-5">
                  <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                    02 · Roof &amp; Garage-Door Fit
                  </p>
                  <p className="font-display font-bold text-lg text-sand-100">
                    {listing.garageDoorFit}
                  </p>
                  <p className="text-xs text-sand-400 mt-1">
                    Length: {listing.exteriorLengthDisplay} · Roof Height:{" "}
                    {listing.exteriorHeightDisplay}
                  </p>
                </div>

                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-5">
                  <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                    03 · Interior Standing &amp; Berth
                  </p>
                  <p className="font-display font-bold text-lg text-sand-100">
                    {listing.interiorStandingHeightDisplay}
                  </p>
                  <p className="text-xs text-sand-400 mt-1">
                    Sleeps {listing.sleeps}
                    {listing.gearGarageClearanceInches
                      ? ` · ${listing.gearGarageClearanceInches}" under-bed gear clearance`
                      : ""}
                  </p>
                </div>

                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-5">
                  <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                    04 · Water &amp; Toilet Architecture
                  </p>
                  <p className="font-display font-bold text-lg text-sand-100">
                    {listing.freshWaterGal !== null
                      ? `${listing.freshWaterGal} gal Fresh`
                      : "Custom Water"}
                    {listing.grayWaterGal !== null
                      ? ` · ${listing.grayWaterGal} gal Gray`
                      : ""}
                  </p>
                  <p className="text-xs text-sand-400 mt-1">
                    Toilet: {listing.toiletType}
                    {listing.blackOrCassetteGal
                      ? ` (${listing.blackOrCassetteGal} gal)`
                      : ""}
                  </p>
                </div>

                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-5">
                  <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                    05 · 4-Season Winter Readiness
                  </p>
                  <p className="font-display font-bold text-lg text-sand-100">
                    {listing.winterTier}
                  </p>
                  <p className="text-xs text-sand-400 mt-1">
                    {listing.heatingSystem}
                  </p>
                </div>

                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-5">
                  <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                    06 · Chassis &amp; Drivetrain
                  </p>
                  <p className="font-display font-bold text-lg text-sand-100">
                    {listing.chassisPlatform} · {listing.drivetrain}
                  </p>
                  <p className="text-xs text-sand-400 mt-1">
                    {listing.wheelbaseInches
                      ? `${listing.wheelbaseInches}" Wheelbase · `
                      : ""}
                    Seller: {listing.seller.name} ({listing.seller.type})
                  </p>
                </div>
              </div>
            </section>

            {/* Highlights & Upgrades */}
            <section className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6">
              <h2 className="font-display font-bold text-lg text-sand-100 mb-4">
                Key Build Highlights
              </h2>
              <ul className="space-y-2.5 text-sm text-sand-300">
                {listing.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="text-earth-400 font-bold shrink-0">+</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              {listing.upgradesOverStock &&
                listing.upgradesOverStock.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-charcoal-700">
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider text-earth-400 mb-3">
                      Documented Upgrades Over Factory Baseline
                    </h3>
                    <ul className="space-y-2 text-sm text-sand-300">
                      {listing.upgradesOverStock.map((u) => (
                        <li key={u} className="flex gap-3">
                          <span className="text-forest-400 font-bold shrink-0">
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
              <section className="bg-charcoal-950 border border-earth-700/60 rounded-xl p-6">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                  Auto-Attached Manufacturer Fact Ledger
                </p>
                <h2 className="font-display font-black text-xl text-sand-100 mb-2">
                  Compare Against New {ledgerRef.van.maker} {ledgerRef.van.name}{" "}
                  Baseline ({ledgerRef.van.msrp})
                </h2>
                <p className="text-sm text-sand-300 leading-relaxed mb-4">
                  {ledgerRef.van.priceNote}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={ledgerRef.compareUrl}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
                  >
                    Compare Side-by-Side Against Rivals &rarr;
                  </Link>
                  <Link
                    href={ledgerRef.modelUrl}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 text-sand-200 rounded transition-colors"
                  >
                    Read Full {ledgerRef.van.name} Dossier
                  </Link>
                </div>
              </section>
            )}

            {/* Salesperson / Seller Toolkit */}
            <section className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6">
              <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                Salesperson &amp; Seller Toolkit
              </p>
              <h2 className="font-display font-black text-xl text-sand-100 mb-2">
                Download 1200×1200 Facebook Marketplace Photo #2 Spec Card
              </h2>
              <p className="text-xs text-sand-400 leading-relaxed mb-4">
                Save the PNG below and upload it as Photo #2 on Facebook
                Marketplace so mobile swipers see exact lithium kWh, garage-door
                fit, and short link{" "}
                <strong className="text-sand-200">
                  StarryVan.com/v/{listing.shortCode}
                </strong>
                .
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`/api/spec-card/${listing.slug}?download=1`}
                  download={`starryvan-spec-card-${listing.slug}.png`}
                  className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors"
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
