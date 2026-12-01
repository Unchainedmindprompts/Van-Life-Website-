import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { posts } from "@/lib/posts";
import BlogBrowser from "@/components/BlogBrowser";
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
  image: "/IMG_1329.jpeg",
  imageAlt:
    "Mark Abplanalp's 2013 Sportsmobile Sprinter Class B camper van parked at a coastal campsite",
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
      url: `${ORIGIN}/IMG_1329.jpeg`,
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
        {/* Page Header */}
        <section className="relative py-24 px-6 border-b border-charcoal-700 overflow-hidden bg-charcoal-950">
          <Image
            src="/IMG_1329.jpeg"
            alt="Sportsmobile Sprinter Class B camper van at a coastal overlook"
            fill
            sizes="100vw"
            className="object-cover object-[center_50%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/75 via-charcoal-950/65 to-charcoal-950/88" />
          <div className="relative z-10 max-w-7xl mx-auto">
            <nav className="flex items-center gap-2 text-xs text-sand-400 mb-6">
              <Link href="/" className="hover:text-earth-300 transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-sand-200">Articles</span>
            </nav>
            <p className="font-display text-earth-300 text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Starry Van Field Guides
            </p>
            <h1 className="font-display font-black text-4xl md:text-5xl text-sand-100 leading-tight mb-4">
              Guides, Reviews &amp; Buying Advice
            </h1>
            <p className="text-sand-200 text-lg max-w-2xl leading-relaxed">
              Manufacturer-verified spec comparisons, honest payload and
              four-season realities, and used Class B inspection checklists—zero
              sponsored vanfluencer fluff.
            </p>
          </div>
        </section>

        {/* Interactive Category Filter + 23-Post Grid */}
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
