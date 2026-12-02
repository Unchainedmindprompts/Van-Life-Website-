import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUILDERS, getBuilderBySlug } from "@/lib/builders";
import { vans } from "@/lib/vans";
import { getModelPage } from "@/lib/model-pages";
import { activeListings } from "@/lib/listings";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import VanVisualHeader from "@/components/VanVisualHeader";
import {
  SpecMeterBar,
  getVerifiedTelemetry,
} from "@/components/SpecTelemetry";
import BuilderInquiryForm from "@/components/BuilderInquiryForm";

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
    title: `${builder.name} (${builder.cityDisplay}): Pricing, Lithium Specs & Class B Alternatives | Starry Van`,
    description: `${builder.name} (${builder.cityDisplay}) verified dossier: ${builder.startingPriceHeadline}, normalized lithium kWh (${builder.powerBadgeShort}), water/winter specs, and side-by-side factory Class B comparisons.`,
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
      name: `${builder.name} (${builder.cityDisplay}) — Custom Van Builder & Outfitter Dossier`,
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
    },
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

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        {/* ─── Band 1: Dark Technical Header + Scale Blueprint ─── */}
        <header className="border-b border-charcoal-700 py-12 md:py-16 px-6 bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-earth-900/20">
          <div className="max-w-6xl mx-auto">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-sand-400 mb-6"
            >
              <Link href="/" className="hover:text-earth-300 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/builders"
                className="hover:text-earth-300 transition-colors"
              >
                PNW Builders &amp; Outfitters
              </Link>
              <span>/</span>
              <span className="text-sand-100 font-medium">{builder.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7">
                <p className="font-display text-xs font-bold tracking-[0.26em] uppercase text-earth-400 mb-2">
                  {builder.cityDisplay} · {builder.role}
                </p>
                <h1 className="font-display font-black text-3xl md:text-5xl text-sand-100 leading-tight mb-4">
                  {builder.name}
                </h1>
                <p className="text-sand-200 text-base md:text-lg leading-relaxed mb-6">
                  {builder.overview}
                </p>

                <div className="bg-charcoal-800/90 border border-charcoal-700 rounded-xl p-5 mb-6 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-[11px] font-bold tracking-widest uppercase text-earth-400">
                      Published Pricing Scope
                    </span>
                    <span className="font-display font-black text-lg md:text-xl text-sand-100">
                      {builder.startingPriceHeadline}
                    </span>
                  </div>
                  <p className="text-xs text-sand-300 leading-relaxed">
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

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#builder-inquiry"
                    className="px-5 py-3 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors"
                  >
                    Request Build Slot / Local Intro &darr;
                  </a>
                  <a
                    href={builder.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 font-display font-bold text-xs tracking-wider uppercase bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600 text-sand-100 rounded-lg transition-colors"
                  >
                    Official {builder.name} Website ↗
                  </a>
                  {builder.telephone && (
                    <a
                      href={`tel:${builder.telephone.replace(/[^0-9+]/g, "")}`}
                      className="text-xs font-semibold text-sand-300 hover:text-earth-300 px-2"
                    >
                      {builder.telephone}
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5">
                <VanVisualHeader
                  modelId={builder.visualModelId}
                  fallbackChassis={builder.fallbackChassis}
                  aspect="16/10"
                  showCaption
                  className="rounded-2xl overflow-hidden border border-charcoal-700 shadow-lg"
                />

                <div className="mt-4 bg-charcoal-950/90 border border-charcoal-700 rounded-xl p-4 text-xs text-sand-300 space-y-2">
                  <p className="font-display font-bold uppercase tracking-widest text-earth-400 text-[10px]">
                    Shop Location &amp; Service Footprint
                  </p>
                  <p className="text-sand-100 font-semibold">
                    {builder.address.streetAddress
                      ? `${builder.address.streetAddress}, ${builder.cityDisplay} ${builder.address.postalCode ?? ""}`
                      : builder.cityDisplay}
                  </p>
                  <p className="text-sand-400">
                    States Served: {builder.statesServed.join(", ")} ·{" "}
                    {builder.serviceModels.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ─── Band 2: Warm Sunlit Sand Verified Build Tiers & Spec Audit Table ─── */}
        <section className="py-14 px-6 bg-sand-100 text-charcoal-950 border-b border-sand-300">
          <div className="max-w-6xl mx-auto space-y-12">
            {/* Build Tiers & Chassis Platforms */}
            <div>
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-800 mb-2">
                Verified Build Tiers &amp; Platforms (Checked {builder.verifiedDate})
              </p>
              <h2 className="font-display font-black text-2xl md:text-3xl text-charcoal-950 mb-6">
                What {builder.name} Builds &amp; What Is Included
              </h2>

              <div className="flex flex-wrap gap-2 mb-6">
                {builder.chassisPlatforms.map((plat) => (
                  <span
                    key={plat}
                    className="px-3 py-1.5 rounded-lg bg-white border border-sand-300 text-xs font-semibold text-charcoal-900 shadow-2xs"
                  >
                    {plat}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {builder.tiers.map((tier) => (
                  <div
                    key={tier.name}
                    className="bg-white border border-sand-300 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded bg-earth-100 border border-earth-200 text-earth-900">
                          {tier.includesChassis}
                        </span>
                        <span className="font-display font-black text-base text-earth-800">
                          {tier.pricing}
                        </span>
                      </div>
                      <h3 className="font-display font-black text-lg text-charcoal-950 mb-2">
                        {tier.name}
                      </h3>
                      <p className="text-sm text-charcoal-700 leading-relaxed">
                        {tier.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Standardized 6-Row Specification Transparency Table */}
            <div>
              <h2 className="font-display font-black text-2xl md:text-3xl text-charcoal-950 mb-3">
                Normalized Electrical, Water, Winter &amp; Clearance Ledger
              </h2>
              <p className="text-sm text-charcoal-700 mb-5 max-w-3xl">
                Every figure below comes strictly from {builder.name}&apos;s
                publicly published disclosures. Where a custom shop publishes
                amp-hours (Ah) without pack voltage or omits exterior roof
                height, we note that explicitly so you know exactly what to ask
                before ordering.
              </p>

              <div className="overflow-x-auto bg-white border border-sand-300 rounded-2xl shadow-xs">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-sand-200">
                      <th className="p-4 w-56 font-display text-xs font-bold uppercase tracking-wider text-charcoal-700 bg-sand-100/70 align-top">
                        House Lithium &amp; Power
                      </th>
                      <td className="p-4 text-sm text-charcoal-900 leading-relaxed">
                        <p className="font-semibold">{builder.specs.housePower}</p>
                        <p className="text-xs text-charcoal-600 mt-1">
                          {builder.specs.powerNormalizationNote}
                        </p>
                      </td>
                    </tr>
                    <tr className="border-b border-sand-200">
                      <th className="p-4 font-display text-xs font-bold uppercase tracking-wider text-charcoal-700 bg-sand-100/70 align-top">
                        Fresh / Gray Water &amp; Bath
                      </th>
                      <td className="p-4 text-sm text-charcoal-900 leading-relaxed">
                        {builder.specs.waterAndBath}
                      </td>
                    </tr>
                    <tr className="border-b border-sand-200">
                      <th className="p-4 font-display text-xs font-bold uppercase tracking-wider text-charcoal-700 bg-sand-100/70 align-top">
                        4-Season Heating &amp; Insulation
                      </th>
                      <td className="p-4 text-sm text-charcoal-900 leading-relaxed">
                        {builder.specs.heatingAndInsulation}
                      </td>
                    </tr>
                    <tr className="border-b border-sand-200">
                      <th className="p-4 font-display text-xs font-bold uppercase tracking-wider text-charcoal-700 bg-sand-100/70 align-top">
                        Exterior Roof Height
                      </th>
                      <td className="p-4 text-sm text-charcoal-800 italic leading-relaxed">
                        {builder.specs.exteriorRoofHeight}
                      </td>
                    </tr>
                    <tr>
                      <th className="p-4 font-display text-xs font-bold uppercase tracking-wider text-charcoal-700 bg-sand-100/70 align-top">
                        Certification &amp; Financing Note
                      </th>
                      <td className="p-4 text-sm text-charcoal-900 leading-relaxed">
                        {builder.rviaNote}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Why Buyers Cross-Shop */}
            <div className="bg-white border border-sand-300 rounded-2xl p-6 shadow-xs">
              <h3 className="font-display font-black text-xl text-charcoal-950 mb-3">
                Why Pacific Northwest Buyers Shortlist {builder.name}
              </h3>
              <ul className="space-y-2.5">
                {builder.whyBuyersCrossShop.map((pt) => (
                  <li
                    key={pt}
                    className="flex gap-2.5 text-sm text-charcoal-800 leading-relaxed"
                  >
                    <span className="text-earth-700 font-bold shrink-0">+</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─── Band 3: Compare Against Verified Factory Class B Vans + Inquiry Form ─── */}
        <section className="py-16 px-6 bg-charcoal-900">
          <div className="max-w-6xl mx-auto space-y-14">
            {/* Active Marketplace Units (Zero Fake Inventory) */}
            {matchingListings.length > 0 && (
              <div>
                <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
                  Live Verified Inventory
                </p>
                <h2 className="font-display font-black text-2xl text-sand-100 mb-4">
                  Active Units &amp; Build Slots Linked to {builder.name}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchingListings.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/for-sale/${item.slug}`}
                      className="bg-charcoal-800 border border-charcoal-700 hover:border-earth-500 rounded-xl p-5 transition-colors flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-display font-bold text-base text-sand-100">
                          {item.title}
                        </p>
                        <p className="text-xs text-sand-400 mt-0.5">
                          {item.location.regionLabel} · {item.batterySystemLabel}
                        </p>
                      </div>
                      <span className="font-display font-bold text-sm text-earth-300 shrink-0">
                        {item.priceLabel} &rarr;
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Compare Against Verified Factory Class B Vans */}
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400 mb-2">
                    Apples-to-Apples Benchmark
                  </p>
                  <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100">
                    {builder.slug === "yozzy-overland"
                      ? "Explore All 4 Verified Remote Vans Dossiers & Rival Matchups"
                      : "Compare Against Verified Factory Class B Vans"}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {builder.compareMatchups.map((m) => (
                    <Link
                      key={m.href}
                      href={m.href}
                      className="px-4 py-2.5 rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display font-bold text-xs tracking-wider uppercase transition-colors"
                    >
                      {m.title} &rarr;
                    </Link>
                  ))}
                </div>
              </div>

              <div
                className={`grid grid-cols-1 gap-5 ${
                  linkedVans.length === 4
                    ? "md:grid-cols-2 xl:grid-cols-4"
                    : "md:grid-cols-3"
                }`}
              >
                {linkedVans.map(({ van, mp, tel }) => (
                  <Link
                    key={van.id}
                    href={`/models/${van.id}`}
                    className="group bg-charcoal-800 border border-charcoal-700 hover:border-earth-500 rounded-xl p-5 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
                        {van.maker} · {mp.ledger.modelYear}
                      </p>
                      <h3 className="font-display font-black text-xl text-sand-100 group-hover:text-earth-300 mb-1">
                        {van.name}
                      </h3>
                      <p className="text-xs text-sand-400 mb-4">{van.msrp}</p>

                      <div className="space-y-2.5 mb-4">
                        <SpecMeterBar
                          label="Lithium"
                          valueText={tel.batteryShort}
                          numericValue={tel.batteryKwh}
                          maxValue={17}
                          tone="forest"
                          surface="dark"
                        />
                        <SpecMeterBar
                          label="Fresh Water"
                          valueText={tel.freshShort}
                          numericValue={tel.freshGal}
                          maxValue={40}
                          tone="forest"
                          surface="dark"
                        />
                      </div>
                    </div>

                    <span className="font-display font-bold text-xs tracking-wider uppercase text-earth-400 group-hover:text-earth-300 pt-3 border-t border-charcoal-700">
                      Read Verified Dossier &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Request Build Slot / Local Inventory Intro Form + Founding Partner Claim */}
            <div
              id="builder-inquiry"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24 pt-6 border-t border-charcoal-700"
            >
              <div className="lg:col-span-5 space-y-4">
                <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400">
                  Personal Buyer Assistance
                </p>
                <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 leading-tight">
                  Request a {builder.name} Build-Slot Check or Spec Audit
                </h2>
                <p className="text-sm text-sand-300 leading-relaxed">
                  Comparing {builder.name} against a factory AWD Sprinter or
                  wondering how build-only quotes, 20-year RV financing, or
                  12-foot garage clearance shake out? Send a quick note—Mark
                  replies personally from Post Falls, Idaho and can connect you
                  with the right person or benchmark your build sheet.
                </p>

                <div className="bg-charcoal-950 border border-charcoal-700 rounded-xl p-4">
                  <p className="text-xs text-sand-300 leading-relaxed mb-2">
                    Manage inventory or build slots at{" "}
                    <strong className="text-sand-100">{builder.name}</strong>?
                  </p>
                  <Link
                    href="/sell"
                    className="inline-block font-display font-bold text-xs tracking-wider uppercase text-earth-400 hover:text-earth-300 underline"
                  >
                    Work Here? Claim Free Founding Partner Lead Routing &amp; Add
                    Live Units &rarr;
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
        </section>
      </div>
    </>
  );
}
