import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";
import BlogBrowser from "@/components/BlogBrowser";
import PageHeroBanner from "@/components/PageHeroBanner";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";

const PAGE_TITLE =
  "Starry Van Articles | Class B Camper Van Guides, Reviews & Buying Advice";
const PAGE_DESCRIPTION =
  "Manufacturer-sourced Class B camper van guides, head-to-head comparisons, four-season plumbing & lithium power breakdowns, and used-van inspection checklists—written by an owner with zero sponsored fluff.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/blog",
  image: "/images/blog-covers/editorial-mountain-pass-camp-banner.jpg",
  imageAlt:
    "Two modern high-roof Class B camper vans parked at a Pacific Northwest mountain pass overlook at dusk",
});

const jsonLd = buildPageGraph([
  {
    "@type": "CollectionPage",
    "@id": `${ORIGIN}/blog#webpage`,
    url: `${ORIGIN}/blog`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}/images/blog-covers/editorial-mountain-pass-camp-banner.jpg`,
    },
    breadcrumb: { "@id": `${ORIGIN}/blog#breadcrumb` },
    mainEntity: { "@id": `${ORIGIN}/blog#list` },
  },
  {
    "@type": "ItemList",
    "@id": `${ORIGIN}/blog#list`,
    name: "Starry Van Class B Guides, Reviews & Comparisons",
    numberOfItems: posts.length,
    itemListElement: posts.map((post, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: post.title,
      url: `${ORIGIN}/blog/${post.slug}`,
    })),
  },
  {
    "@type": "BreadcrumbList",
    "@id": `${ORIGIN}/blog#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "Articles",
        item: `${ORIGIN}/blog`,
      },
    ],
  },
]);

export default function BlogPage() {
  const categories = Array.from(new Set(posts.map((p) => p.category)));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Articles"
          eyebrow="Starry Van Field Guides"
          title="Guides, Reviews & Buying Advice"
          subtitle="Manufacturer-verified spec comparisons, honest payload and four-season realities, and used Class B inspection checklists—zero sponsored vanfluencer fluff."
          imageSrc="/images/blog-covers/editorial-mountain-pass-camp-banner.jpg"
          imageAlt="Two modern high-roof Class B camper vans with warm cabin lighting parked at a Pacific Northwest mountain overlook at dusk"
          objectPosition="center center"
          textSide="left"
        />

        {/* Interactive Category Filter + 24-Post Grid */}
        <Suspense
          fallback={
            <div className="py-12 px-6 max-w-7xl mx-auto text-sand-300 text-sm">
              Loading articles…
            </div>
          }
        >
          <BlogBrowser posts={posts} categories={categories} />
        </Suspense>

        {/* Compare CTA Strip */}
        <section className="py-16 px-6 bg-charcoal-950 border-t border-charcoal-700">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-display text-earth-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Ready to Compare Numbers?
            </p>
            <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-4">
              Put your top Class B contenders side by side.
            </h2>
            <p className="text-sand-300 mb-8">
              Compare 2 or 3 vans across verified starting prices, fresh and
              gray water tanks, toilet setups, lithium battery kWh, and winter
              equipment.
            </p>
            <Link
              href="/compare"
              className="inline-block px-8 py-4 font-display font-bold text-sm tracking-widest uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
            >
              Open Side-by-Side Spec Engine
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
