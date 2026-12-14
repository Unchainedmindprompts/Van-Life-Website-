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
  const slimPosts = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    readTime: p.readTime,
    date: p.date,
    featured: p.featured,
    image: { src: p.image.src, alt: p.image.alt },
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="bg-basalt-deep min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Articles"
          eyebrow="Starry Van Field Guides"
          title="Guides, Reviews & Buying Advice"
          subtitle="Manufacturer-verified spec comparisons, honest payload and four-season realities, and used Class B inspection checklists—zero sponsored vanfluencer fluff."
          imageSrc="/images/blog-covers/editorial-mountain-pass-camp-banner.jpg"
          imageAlt="Two modern high-roof Class B camper vans with warm cabin lighting parked at a Pacific Northwest mountain overlook at dusk"
          objectPosition="center center"
          textSide="left"
        >
          <div className="flex flex-wrap gap-3">
            <Link
              href="/find-my-van"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-signal hover:bg-signal-hover text-white rounded-lg transition-colors shadow-lg shadow-black/35"
            >
              Find Your Rig in 60 Seconds &rarr;
            </Link>
            <Link
              href="/compare"
              className="px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-basalt/90 hover:bg-basalt-mid border border-white/25 text-chalk rounded-lg transition-colors backdrop-blur-xs"
            >
              Open Side-by-Side Spec Matrix &rarr;
            </Link>
          </div>
        </PageHeroBanner>

        {/* Interactive Category Filter + Daylight Magazine Grid (100% SSR Rendered) */}
        <BlogBrowser posts={slimPosts} categories={categories} />

        {/* Basalt Showroom Finale Strip */}
        <section className="py-20 px-6 bg-basalt-deep text-chalk border-t border-white/12">
          <div className="max-w-4xl mx-auto relative overflow-hidden rounded-2xl bg-basalt border border-white/15 p-8 sm:p-12 text-center shadow-2xl">
            <div className="absolute top-0 inset-x-0 h-[3px] bg-signal" />
            <p className="font-mono text-champagne text-xs font-semibold tracking-[0.26em] uppercase mb-3">
              Ready to Compare Numbers?
            </p>
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-chalk leading-none mb-4">
              Put Your Top Class B &amp; 4x4 Contenders Side by Side.
            </h2>
            <p className="text-chalk/75 max-w-2xl mx-auto mb-8 text-sm sm:text-base leading-relaxed">
              Compare 2 or 3 rigs across verified starting prices, fresh and
              gray water tanks, toilet setups, lithium battery kWh, and winter
              equipment.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/compare"
                className="inline-block px-7 py-4 font-display font-bold text-xs tracking-widest uppercase bg-signal hover:bg-signal-hover text-white rounded-lg transition-colors"
              >
                Open Side-by-Side Spec Engine &rarr;
              </Link>
              <Link
                href="/builders"
                className="inline-block px-7 py-4 font-display font-bold text-xs tracking-widest uppercase border border-white/25 hover:border-signal text-chalk rounded-lg transition-colors"
              >
                Explore Custom Builders
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
