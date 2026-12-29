import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUILDERS, getBuilderBySlug } from "@/lib/builders";
import { vans } from "@/lib/vans";
import { getModelPage } from "@/lib/model-pages";
import { activeListings } from "@/lib/listings";
import { ORIGIN } from "@/lib/business";
import { ENTITIES, entityId, resolveEntity } from "@/lib/entities";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import VanVisualHeader from "@/components/VanVisualHeader";
import { SpecMeterBar, getVerifiedTelemetry } from "@/components/SpecTelemetry";
import BuilderInquiryForm from "@/components/BuilderInquiryForm";
import ShowroomRigCard from "@/components/ShowroomRigCard";
import OwnershipProtectionCard from "@/components/OwnershipProtectionCard";
import ClippedScrollWindow from "@/components/kinetic/ClippedScrollWindow";
import SideGlideShowcase from "@/components/kinetic/SideGlideShowcase";
import {
  buildTrackedBuilderUrl,
  getDeclinedBuilderRedirect,
} from "@/lib/partner-recommendations";

export function generateStaticParams() {
  return BUILDERS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const builder = getBuilderBySlug(slug);
  if (!builder) return {};

  return buildPageMetadata({
    title: `${builder.name} (${builder.cityDisplay}): Pricing & Specs | Starry Van`,
    description: `${builder.name} (${builder.cityDisplay}): ${builder.startingPriceHeadline}, ${builder.powerBadgeShort} power, chassis platforms, lead times & factory Class B comparisons.`,
    path: `/builders/${builder.slug}`,
    image: "/images/heroes/pnw-builders-workshop-hero-og-1200x630.jpg",
    imageAlt: `${builder.name} (${builder.cityDisplay}) custom camper van builder & outfitter profile on Starry Van`,
  });
}

export default async function BuilderDossierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const builder = getBuilderBySlug(slug);
  if (!builder) notFound();

  const pageUrl = `${ORIGIN}/builders/${builder.slug}`;
  const businessId = `${pageUrl}#automotive-business`;
  const trackedWebsiteUrl = buildTrackedBuilderUrl(
    builder.websiteUrl,
    `builder-${builder.slug}`
  );
  const redirectPartner = getDeclinedBuilderRedirect(builder.slug);

  const linkedVans = builder.linkedVerifiedModelIds
    .map((id) => {
      const van = vans.find((v) => v.id === id);
      const mp = getModelPage(id);
      if (!van || !mp) return null;
      return { van, mp, tel: getVerifiedTelemetry(id) };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const matchingListings = activeListings.filter(
    (item) =>
      item.status !== "reference-preview" &&
      (item.seller.name.toLowerCase().includes(builder.name.toLowerCase()) ||
        (item.linkedModelId &&
          builder.linkedVerifiedModelIds.includes(item.linkedModelId)))
  );

  // Strict schema invariant: use AutomotiveBusiness (never Organization) so #organization stays unique
  const jsonLd = buildPageGraph([
    {
      "@type": "ProfilePage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${builder.name} (${builder.cityDisplay}) — Custom Van Builder & Outfitter Profile`,
      description: builder.overview,
      isPartOf: websiteRef,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${ORIGIN}/images/heroes/pnw-builders-workshop-hero-og-1200x630.jpg`,
      },
      mainEntity: { "@id": businessId },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "AutomotiveBusiness",
      "@id": businessId,
      name: builder.name,
      description: builder.overview,
      url: builder.websiteUrl,
      ...(builder.telephone ? { telephone: builder.telephone } : {}),
      priceRange: builder.priceRangeSchema,
      address: {
        "@type": "PostalAddress",
        ...(builder.address.streetAddress
          ? { streetAddress: builder.address.streetAddress }
          : {}),
        addressLocality: builder.address.addressLocality,
        addressRegion: builder.address.addressRegion,
        ...(builder.address.postalCode
          ? { postalCode: builder.address.postalCode }
          : {}),
        addressCountry: builder.address.addressCountry,
      },
      areaServed: builder.statesServed.map((st) => ({
        "@type": "AdministrativeArea",
        name: st,
      })),
      ...(`org:${builder.slug}` in ENTITIES
        ? { brand: { "@id": entityId(`org:${builder.slug}`) } }
        : {}),
    },
    ...(`org:${builder.slug}` in ENTITIES
      ? [resolveEntity(`org:${builder.slug}`)]
      : []),
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
        {
          "@type": "ListItem",
          position: 2,
          name: "PNW Builders & Outfitters",
          item: `${ORIGIN}/builders`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: builder.name,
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

      {/* ─── Band 1: Sculpted Basalt-Obsidian Atelier Crown ─── */}
      <header className="relative z-10 bg-basalt-deep text-chalk border-b border-white/14 pt-28 pb-14 md:pt-34 md:pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-chalk/70 mb-6"
          >
            <Link href="/" className="hover:text-champagne transition-colors">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <Link
              href="/builders"
              className="hover:text-champagne transition-colors"
            >
              PNW Builders &amp; Outfitters
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-champagne font-semibold">{builder.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-[52px] h-[3px] bg-signal" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
                  {builder.cityDisplay} · {builder.role}
                </p>
              </div>

              <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl text-chalk leading-[0.94] tracking-tight mb-4">
                {builder.name}
              </h1>

              <p className="text-chalk/90 text-base md:text-lg leading-relaxed mb-6 border-l-[3px] border-signal pl-5">
                {builder.overview}
              </p>

              <div className="bg-basalt border border-white/15 rounded-sm overflow-hidden mb-7">
                <div className="h-[3px] w-14 bg-champagne" aria-hidden="true" />
                <div className="p-5 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-chalk/65">
                      Published Pricing Scope
                    </span>
                    <span className="font-display font-extrabold text-2xl text-champagne">
                      {builder.startingPriceHeadline}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-chalk/80 leading-relaxed">
                    {builder.pricingContext}
                  </p>
                  <SpecMeterBar
                    label="Normalized House Power"
                    icon="power"
                    valueText={builder.powerBadgeShort}
                    numericValue={builder.powerNumericKwh}
                    maxValue={17}
                    tone="forest"
                    surface="dark"
                    sublabel={builder.specs.powerNormalizationNote}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#builder-inquiry"
                  className="px-6 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-lg shadow-black/40"
                >
                  Request Build Slot / Local Intro &darr;
                </a>
                <a
                  href={trackedWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-basalt hover:bg-basalt-mid border border-white/20 hover:border-champagne text-chalk rounded-sm transition-colors"
                >
                  Official {builder.name} Site ↗
                </a>
                {builder.telephone && (
                  <a
                    href={`tel:${builder.telephone.replace(/[^0-9+]/g, "")}`}
                    className="font-mono text-xs font-semibold text-champagne hover:text-chalk px-2"
                  >
                    {builder.telephone}
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 bg-basalt border border-white/15 rounded-sm overflow-hidden shadow-2xl">
              <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
              <div className="p-4 sm:p-5">
                <VanVisualHeader
                  modelId={builder.visualModelId}
                  fallbackChassis={builder.fallbackChassis}
                  aspect="16/10"
                  showCaption
                  className="rounded-xs overflow-hidden border border-white/12"
                />

                <div className="mt-4 pt-4 border-t border-white/12 text-xs space-y-2">
                  <p className="font-mono font-semibold uppercase tracking-[0.18em] text-champagne text-[10px]">
                    Shop Location &amp; Service Area
                  </p>
                  <p className="text-chalk font-semibold text-sm">
                    {builder.address.streetAddress
                      ? `${builder.address.streetAddress}, ${builder.cityDisplay} ${builder.address.postalCode ?? ""}`
                      : builder.cityDisplay}
                  </p>
                  <p className="font-mono text-chalk/70 text-[11px]">
                    STATES SERVED: {builder.statesServed.join(", ")} ·{" "}
                    {builder.serviceModels.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Band 2: Daylight Desert Chalk Build Tiers & Specification Transparency Ledger ─── */}
      <section className="relative z-10 py-16 md:py-22 px-6 bg-chalk text-ink border-b border-ink/14">
        <div className="max-w-6xl mx-auto space-y-14">
          {redirectPartner && (
            <div className="bg-basalt text-chalk border border-signal rounded-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne">
                  Open Build Slots &amp; Verified Alternative
                </p>
                <p className="text-sm sm:text-base text-chalk/90 leading-relaxed">
                  Cross-shopping {builder.name}? Compare{" "}
                  <strong className="text-chalk">{redirectPartner.name}</strong>{" "}
                  ({redirectPartner.locationBadge} · {redirectPartner.priceBand} ·{" "}
                  {redirectPartner.rviaBadge}).
                </p>
              </div>
              <Link
                href={redirectPartner.internalHref}
                className="px-5 py-3 font-display font-bold text-xs tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-xs transition-colors shrink-0"
              >
                {redirectPartner.internalCtaLabel} &rarr;
              </Link>
            </div>
          )}
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                01 // Verified Build Tiers &amp; Platforms (Checked{" "}
                {builder.verifiedDate})
              </span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-ink leading-[0.96] mb-5">
              What {builder.name} Builds &amp; What Is Included.
            </h2>

            <div className="flex flex-wrap gap-2 mb-7">
              {builder.chassisPlatforms.map((plat) => (
                <span
                  key={plat}
                  className="px-3.5 py-2 rounded-sm bg-stone-card border border-ink/16 font-mono text-xs font-semibold text-ink shadow-2xs"
                >
                  {plat}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {builder.tiers.map((tier) => (
                <div
                  key={tier.name}
                  className="group bg-stone-card border border-ink/15 hover:border-ink/40 rounded-sm overflow-hidden shadow-xs flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="w-full bg-sand-warm h-[3px]">
                      <div
                        aria-hidden="true"
                        className="h-[3px] w-[56px] group-hover:w-full bg-signal transition-all duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase px-2.5 py-0.5 bg-basalt text-champagne">
                          {tier.includesChassis}
                        </span>
                        <span className="font-mono font-bold text-base text-signal-ink">
                          {tier.pricing}
                        </span>
                      </div>
                      <h3 className="font-display font-extrabold uppercase text-2xl text-ink mb-2">
                        {tier.name}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {tier.summary}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Standardized Specification Transparency Table + Shortlist Reasons */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <h2 className="font-display font-extrabold uppercase text-3xl text-ink mb-3">
                Normalized Electrical, Water &amp; Winter Ledger
              </h2>
              <p className="text-sm text-ink-muted mb-5">
                Every figure below comes strictly from {builder.name}&apos;s
                published disclosures—flagging amp-hour voltage conversions and
                omitted exterior roof heights openly.
              </p>

              <div className="overflow-x-auto bg-stone-card border border-ink/16 rounded-sm shadow-xs">
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-ink/12">
                    <tr>
                      <th className="p-4 w-52 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink bg-chalk/70 align-top">
                        House Lithium &amp; Power
                      </th>
                      <td className="p-4 text-sm text-ink leading-relaxed">
                        <p className="font-semibold">
                          {builder.specs.housePower}
                        </p>
                        <p className="text-xs text-ink-muted mt-1">
                          {builder.specs.powerNormalizationNote}
                        </p>
                      </td>
                    </tr>
                    <tr>
                      <th className="p-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink bg-chalk/70 align-top">
                        Fresh / Gray Water &amp; Bath
                      </th>
                      <td className="p-4 text-sm text-ink leading-relaxed">
                        {builder.specs.waterAndBath}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink bg-chalk/70 align-top">
                        4-Season Heating &amp; Insulation
                      </th>
                      <td className="p-4 text-sm text-ink leading-relaxed">
                        {builder.specs.heatingAndInsulation}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink bg-chalk/70 align-top">
                        Exterior Roof Height
                      </th>
                      <td className="p-4 text-sm text-ink-muted italic leading-relaxed">
                        {builder.specs.exteriorRoofHeight}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink bg-chalk/70 align-top">
                        Certification &amp; Financing
                      </th>
                      <td className="p-4 text-sm text-ink leading-relaxed">
                        <p>{builder.rviaNote}</p>
                        <p className="text-xs text-ink-muted mt-1.5">
                          <Link
                            href="/blog/rvia-vs-noah-custom-camper-van-insurance-financing-resale"
                            className="text-signal-ink font-semibold underline hover:text-ink"
                          >
                            RVIA vs. NOAH Agreed-Value Insurance, Cargo-VIN Trap &amp; 20-Yr Loan Guide &rarr;
                          </Link>
                        </p>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-4 bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden shadow-xl">
              <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
              <div className="p-6">
                <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-2">
                  Regional Reputation
                </p>
                <h3 className="font-display font-extrabold uppercase text-2xl text-chalk mb-4">
                  Why Buyers Shortlist {builder.name}
                </h3>
                <ul className="space-y-3">
                  {builder.whyBuyersCrossShop.map((pt) => (
                    <li
                      key={pt}
                      className="flex gap-2.5 text-sm text-chalk/85 leading-relaxed"
                    >
                      <span className="font-mono text-alpine-bright font-bold shrink-0">
                        +
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <OwnershipProtectionCard
            variant="builder"
            builderName={builder.name}
            builderSlug={builder.slug}
          />
        </div>
      </section>

      {/* ─── Band 3: Mid-Page Clipped Scroll Window ─── */}
      <ClippedScrollWindow
        imageSrc="/images/heroes/pnw-builders-workshop-hero.webp"
        imageAlt="Custom camper van workshop opening onto Pacific Northwest mountains"
        objectPosition="center center"
        minHeightClassName="min-h-[380px] md:min-h-[440px]"
      >
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
              02 // Apples-to-Apples Factory Benchmark
            </span>
          </div>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-chalk leading-[0.95] mb-4 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">
            Stack {builder.name} Against{" "}
            <span className="text-champagne">Turnkey Factory Baselines.</span>
          </h2>
          <div className="flex flex-wrap gap-3 mt-6">
            {builder.compareMatchups.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="px-5 py-3 rounded-sm bg-signal hover:bg-signal-hover text-chalk font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase transition-colors shadow-lg shadow-black/40"
              >
                {m.title} &rarr;
              </Link>
            ))}
          </div>
        </div>
      </ClippedScrollWindow>

      {/* ─── Band 4: Daylight Chalk Factory Benchmarks + Basalt Referral Consultation Studio ─── */}
      <section className="relative z-10 py-16 md:py-22 px-6 bg-chalk text-ink overflow-x-clip">
        <div className="max-w-7xl mx-auto space-y-16">
          {matchingListings.length > 0 && (
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink mb-2">
                Live Verified Inventory
              </p>
              <h2 className="font-display font-extrabold uppercase text-3xl text-ink mb-4">
                Active Units &amp; Build Slots Linked to {builder.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchingListings.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/for-sale/${item.slug}`}
                    className="bg-stone-card border border-ink/16 hover:border-signal rounded-sm p-5 transition-colors flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-display font-bold uppercase text-xl text-ink">
                        {item.title}
                      </p>
                      <p className="font-mono text-xs text-ink-muted mt-0.5">
                        {item.location.regionLabel} · {item.batterySystemLabel}
                      </p>
                    </div>
                    <span className="font-mono font-bold text-sm text-signal-ink shrink-0">
                      {item.priceLabel} &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Linked Showroom Rig Cards */}
          <div>
            <div className="mb-8">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink mb-2">
                03 // Factory Showroom Comparison
              </p>
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-ink">
                {builder.slug === "yozzy-overland"
                  ? "Explore All 4 Verified Remote Vans Models"
                  : `Factory Rigs Cross-Shopped Against ${builder.name}`}
              </h2>
            </div>

            <div
              className={`grid grid-cols-1 gap-6 ${
                linkedVans.length === 4
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 xl:grid-cols-3"
              }`}
            >
              {linkedVans.map(({ van, mp, tel }, idx) => (
                <SideGlideShowcase
                  key={van.id}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  distancePx={44}
                  className="h-full"
                >
                  <ShowroomRigCard
                    van={van}
                    modelYear={mp.ledger.modelYear}
                    tagline={mp.tagline}
                    telemetry={tel}
                    surface="light"
                  />
                </SideGlideShowcase>
              ))}
            </div>
          </div>

          {/* High-Converting Basalt + Signal Orange Referral Consultation Card */}
          <div
            id="builder-inquiry"
            className="bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-2xl scroll-mt-24"
          >
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
                  04 // Personal Buyer Assistance
                </p>
                <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-chalk leading-[0.96]">
                  Request A {builder.name} Build-Slot Check Or Spec Audit.
                </h2>
                <p className="text-sm sm:text-base text-chalk/80 leading-relaxed">
                  Comparing {builder.name} against a factory AWD Sprinter or
                  wondering how build-only quotes, 20-year RV financing, or
                  12-foot garage clearance shake out? Send a quick note—Mark
                  replies personally from Post Falls, Idaho and can connect you
                  with the right shop lead or benchmark your build sheet.
                </p>

                <div className="bg-basalt-deep border border-white/14 rounded-sm p-4">
                  <p className="text-xs text-chalk/75 leading-relaxed mb-2">
                    Manage inventory or build slots at{" "}
                    <strong className="text-chalk">{builder.name}</strong>?
                  </p>
                  <Link
                    href="/sell"
                    className="inline-block font-mono font-semibold text-xs tracking-wider uppercase text-champagne hover:text-chalk underline"
                  >
                    Claim Free Founding Partner Lead Routing &amp; Add Live
                    Units &rarr;
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <BuilderInquiryForm
                  builderName={builder.name}
                  builderSlug={builder.slug}
                  cityDisplay={builder.cityDisplay}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
