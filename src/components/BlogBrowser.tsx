"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { BlogPost } from "@/lib/posts";

const lightCategoryColors: Record<string, string> = {
  "Buying Guide": "text-earth-900 bg-earth-100 border-earth-300",
  "Van Comparison": "text-forest-900 bg-forest-900/10 border-forest-700/30",
  "Off-Road": "text-earth-900 bg-sand-200 border-sand-400",
  "Van Review": "text-charcoal-900 bg-sand-200 border-sand-300",
  "Tech Deep Dive": "text-charcoal-900 bg-earth-100/80 border-earth-300",
  "Systems & Gear": "text-forest-900 bg-forest-900/10 border-forest-700/30",
};

const DATA_CHART_IMAGES = new Set([
  "/images/chassis-comparison.png",
  "/images/power-comparison.png",
  "/images/remote-vans-lineup.png",
  "/images/covid-era-shipments.png",
]);

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogBrowser({
  posts,
  categories,
}: {
  posts: BlogPost[];
  categories: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const resolvedUrlCategory = useMemo(() => {
    const raw = searchParams.get("category")?.trim();
    if (!raw) return "All";
    const match = categories.find(
      (c) => c.toLowerCase() === raw.toLowerCase()
    );
    return match ?? "All";
  }, [searchParams, categories]);

  const [activeCategory, setActiveCategory] = useState<string>(
    resolvedUrlCategory
  );

  useEffect(() => {
    setActiveCategory(resolvedUrlCategory);
  }, [resolvedUrlCategory]);

  function selectCategory(cat: string) {
    setActiveCategory(cat);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const filteredPosts = useMemo(
    () =>
      activeCategory === "All"
        ? posts
        : posts.filter((p) => p.category === activeCategory),
    [posts, activeCategory]
  );

  const heroPost = filteredPosts[0] ?? null;
  const gridPosts = filteredPosts.slice(1);
  const isGarageHero =
    heroPost?.slug ===
    "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth";

  return (
    <>
      {/* Category Filter Bar (Dark Editorial Strip) */}
      <div className="bg-charcoal-950 border-b border-charcoal-700 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter articles by topic"
          >
            <button
              type="button"
              aria-pressed={activeCategory === "All"}
              onClick={() => selectCategory("All")}
              className={`px-3.5 py-1.5 text-xs font-display font-bold tracking-wider uppercase rounded transition-colors ${
                activeCategory === "All"
                  ? "text-sand-100 bg-earth-600"
                  : "text-sand-300 bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600"
              }`}
            >
              All ({posts.length})
            </button>
            {categories.map((cat) => {
              const count = posts.filter((p) => p.category === cat).length;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-display font-bold tracking-wider uppercase rounded transition-colors ${
                    isActive
                      ? "text-sand-100 bg-earth-600"
                      : "text-sand-300 bg-charcoal-800 hover:bg-charcoal-700 border border-charcoal-600"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
          <p className="text-xs text-sand-400 shrink-0">
            Showing{" "}
            <strong className="text-sand-200">{filteredPosts.length}</strong>{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
            {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
          </p>
        </div>
      </div>

      {/* Warm Sunlit Sand Magazine Grid */}
      <section className="py-16 px-6 bg-sand-100 text-charcoal-950">
        <div className="max-w-7xl mx-auto">
          {/* 2-Column Magazine Hero Card */}
          {heroPost && (
            <div className="mb-12">
              <p className="font-display font-bold text-xs tracking-[0.28em] uppercase text-earth-800 mb-4">
                {activeCategory === "All"
                  ? "Featured Cover Story"
                  : `${activeCategory} — Lead Guide`}
              </p>
              <article className="group bg-white border border-sand-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-earth-600 transition-all grid grid-cols-1 lg:grid-cols-12">
                <Link
                  href={`/blog/${heroPost.slug}`}
                  className="lg:col-span-7 relative aspect-[16/10] bg-charcoal-900 overflow-hidden block"
                >
                  <Image
                    src={heroPost.image.src}
                    alt={heroPost.image.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={
                      DATA_CHART_IMAGES.has(heroPost.image.src)
                        ? "object-contain p-3 bg-[#211d18] transition-transform duration-500 group-hover:scale-[1.02]"
                        : "object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    }
                  />
                </Link>

                <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span
                        className={`font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded border ${
                          lightCategoryColors[heroPost.category] ??
                          "text-charcoal-800 bg-sand-200 border-sand-300"
                        }`}
                      >
                        {heroPost.category}
                      </span>
                      <span className="text-xs text-charcoal-600 font-medium">
                        {heroPost.readTime} read
                      </span>
                    </div>

                    <h2 className="font-display font-black text-2xl md:text-3xl text-charcoal-950 leading-tight mb-3 group-hover:text-earth-800 transition-colors">
                      <Link href={`/blog/${heroPost.slug}`}>
                        {heroPost.title}
                      </Link>
                    </h2>

                    <p className="text-charcoal-700 text-sm md:text-base leading-relaxed line-clamp-3 mb-5">
                      {heroPost.excerpt}
                    </p>

                    {isGarageHero && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        <span className="px-2.5 py-1 rounded-md bg-sand-100 border border-sand-300 text-xs font-semibold text-charcoal-900">
                          12-Ft Door Verified
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-sand-100 border border-sand-300 text-xs font-semibold text-charcoal-900">
                          35&apos;0&quot; vs. 26&apos;5&quot; Bays
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-sand-100 border border-sand-300 text-xs font-semibold text-charcoal-900">
                          24&apos; 2&quot; Sprinter 170 EXT
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-sand-200">
                    <time
                      dateTime={heroPost.date}
                      className="text-xs text-charcoal-600 font-medium"
                    >
                      {formatDate(heroPost.date)}
                    </time>
                    <Link
                      href={`/blog/${heroPost.slug}`}
                      className="text-xs font-display font-bold tracking-wider uppercase text-earth-800 hover:text-charcoal-950 transition-colors"
                    >
                      Read Full Guide &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* 3-Column Elevated 16:9 Magazine Cards (2-Line Clamped Preview) */}
          {gridPosts.length > 0 && (
            <>
              <h2 className="font-display font-bold text-xs tracking-[0.28em] uppercase text-earth-800 mb-6">
                {activeCategory === "All"
                  ? `All Field Guides & Comparisons (${gridPosts.length})`
                  : `More in ${activeCategory}`}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {gridPosts.map((post) => {
                  const isChart = DATA_CHART_IMAGES.has(post.image.src);
                  return (
                    <article
                      key={post.slug}
                      className="group bg-white border border-sand-300/90 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-earth-600 transition-all flex flex-col"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative aspect-[16/9] bg-[#16171a] overflow-hidden block border-b border-sand-200"
                      >
                        <Image
                          src={post.image.src}
                          alt={post.image.alt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 410px"
                          className={
                            isChart
                              ? "object-contain p-2 bg-[#211d18] transition-transform duration-500 group-hover:scale-[1.02]"
                              : "object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                          }
                        />
                      </Link>

                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span
                            className={`font-display text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border ${
                              lightCategoryColors[post.category] ??
                              "text-charcoal-900 bg-sand-200 border-sand-300"
                            }`}
                          >
                            {post.category}
                          </span>
                          <span className="text-[11px] text-charcoal-600 font-medium">
                            {post.readTime} read
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-lg text-charcoal-950 leading-snug mb-2 group-hover:text-earth-800 transition-colors">
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h3>

                        <p className="text-charcoal-700 text-sm leading-relaxed line-clamp-2 mb-4">
                          {post.excerpt}
                        </p>

                        <div className="mt-auto pt-3 border-t border-sand-200 flex items-center justify-between text-xs">
                          <span className="text-charcoal-600 font-medium">
                            <time dateTime={post.date}>
                              {formatDate(post.date)}
                            </time>{" "}
                            · {post.readTime}
                          </span>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="font-display font-bold tracking-wider uppercase text-earth-800 hover:text-charcoal-950 transition-colors"
                          >
                            Read &rarr;
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
