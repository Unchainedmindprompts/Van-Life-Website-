"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { replaceUrlSearch, useUrlSearch } from "@/lib/url-search";

export interface BlogCardItem {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  featured?: boolean;
  image: {
    src: string;
    alt: string;
  };
}

const lightCategoryColors: Record<string, string> = {
  "Buying Guide": "text-signal-ink bg-signal/12 border-signal/30",
  "Van Comparison": "text-alpine bg-alpine/12 border-alpine/30",
  "Off-Road": "text-ink bg-sand-warm border-ink/20",
  "Van Review": "text-champagne bg-basalt border-basalt",
  "Tech Deep Dive": "text-signal-ink bg-sand-warm/80 border-signal/25",
  "Systems & Gear": "text-alpine bg-alpine/12 border-alpine/30",
};

const DATA_CHART_IMAGES = new Set([
  "/images/chassis-comparison.png",
  "/images/power-comparison.png",
  "/images/remote-vans-lineup.png",
  "/images/covid-era-shipments.png",
  "/images/blog-covers/diesel-vs-gas-dpf-altitude-chart.png",
  "/images/blog-covers/best-compact-4x4-class-c-chart.png",
  "/images/blog-covers/best-ram-promaster-vans-chart.png",
  "/images/blog-covers/best-sprinter-awd-vans-chart.png",
  "/images/blog-covers/best-under-175k-chart.png",
  "/images/blog-covers/class-b-ownership-costs-chart.png",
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
  initialCategory,
}: {
  posts: BlogCardItem[];
  categories: string[];
  initialCategory?: string;
}) {
  const urlSearch = useUrlSearch();

  const resolvedUrlCategory = useMemo(() => {
    const raw =
      new URLSearchParams(urlSearch).get("category")?.trim() ||
      initialCategory?.trim();
    if (!raw) return "All";
    const match = categories.find(
      (c) => c.toLowerCase() === raw.toLowerCase()
    );
    return match ?? "All";
  }, [urlSearch, initialCategory, categories]);

  const [activeCategory, setActiveCategory] = useState<string>(
    resolvedUrlCategory
  );

  useEffect(() => {
    setActiveCategory(resolvedUrlCategory);
  }, [resolvedUrlCategory]);

  function selectCategory(cat: string) {
    setActiveCategory(cat);
    const params = new URLSearchParams(urlSearch);
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    const pathname =
      typeof window !== "undefined" ? window.location.pathname : "/blog";
    replaceUrlSearch(qs ? `${pathname}?${qs}` : pathname);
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
      {/* Basalt Category Command Bar */}
      <div className="relative bg-basalt border-b border-white/14 py-5 px-6">
        <div className="absolute top-0 inset-x-0 h-[3px] bg-signal" />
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
              className={`px-3.5 py-2 text-xs font-mono font-semibold tracking-wider uppercase rounded-lg transition-colors cursor-pointer ${
                activeCategory === "All"
                  ? "text-white bg-signal shadow-sm"
                  : "text-chalk/80 bg-basalt-deep hover:bg-basalt-mid border border-white/15 hover:border-signal/70"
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
                  className={`px-3.5 py-2 text-xs font-mono font-semibold tracking-wider uppercase rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? "text-white bg-signal shadow-sm"
                      : "text-chalk/80 bg-basalt-deep hover:bg-basalt-mid border border-white/15 hover:border-signal/70"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
          <p className="font-mono text-xs text-chalk/70 shrink-0">
            SHOWING{" "}
            <strong className="text-champagne">{filteredPosts.length}</strong>{" "}
            {filteredPosts.length === 1 ? "GUIDE" : "GUIDES"}
            {activeCategory !== "All" ? ` · ${activeCategory.toUpperCase()}` : ""}
          </p>
        </div>
      </div>

      {/* Daylight Desert Chalk Editorial Grid */}
      <section className="py-16 sm:py-20 px-6 bg-chalk text-ink">
        <div className="max-w-7xl mx-auto">
          {/* 2-Column Magazine Cover Story Card */}
          {heroPost && (
            <div className="mb-14">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block h-[3px] w-10 bg-signal" />
                <p className="font-mono font-semibold text-xs tracking-[0.24em] uppercase text-signal-ink">
                  {activeCategory === "All"
                    ? "Featured Cover Dossier"
                    : `${activeCategory} — Lead Dossier`}
                </p>
              </div>
              <article className="group relative bg-stone-card border border-ink/14 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-signal transition-all grid grid-cols-1 lg:grid-cols-12">
                <div className="absolute top-0 left-0 z-20 h-[3px] w-20 bg-signal group-hover:w-full transition-all duration-300" />
                <Link
                  href={`/blog/${heroPost.slug}`}
                  className="lg:col-span-7 relative aspect-[16/10] bg-basalt-deep overflow-hidden block"
                >
                  <Image
                    src={heroPost.image.src}
                    alt={heroPost.image.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={
                      DATA_CHART_IMAGES.has(heroPost.image.src)
                        ? "object-contain p-3 bg-basalt transition-transform duration-500 group-hover:scale-[1.02]"
                        : "object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    }
                  />
                </Link>

                <div className="lg:col-span-5 p-6 md:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
                      <span
                        className={`font-mono text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded border ${
                          lightCategoryColors[heroPost.category] ??
                          "text-ink bg-sand-warm border-ink/15"
                        }`}
                      >
                        {heroPost.category}
                      </span>
                      <span className="font-mono text-xs text-ink-muted">
                        {heroPost.readTime} read
                      </span>
                    </div>

                    <h2 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tight text-ink leading-none mb-3.5 group-hover:text-signal-ink transition-colors">
                      <Link href={`/blog/${heroPost.slug}`}>
                        {heroPost.title}
                      </Link>
                    </h2>

                    <p className="text-ink-muted text-sm md:text-base leading-relaxed line-clamp-3 mb-5">
                      {heroPost.excerpt}
                    </p>

                    {isGarageHero && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        <span className="px-2.5 py-1 rounded bg-chalk border border-ink/15 font-mono text-xs font-semibold text-ink">
                          12-Ft Door Verified
                        </span>
                        <span className="px-2.5 py-1 rounded bg-chalk border border-ink/15 font-mono text-xs font-semibold text-ink">
                          35&apos;0&quot; vs. 26&apos;5&quot; Bays
                        </span>
                        <span className="px-2.5 py-1 rounded bg-chalk border border-ink/15 font-mono text-xs font-semibold text-ink">
                          24&apos; 2&quot; Sprinter 170 EXT
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-ink/12">
                    <time
                      dateTime={heroPost.date}
                      className="font-mono text-xs text-ink-muted"
                    >
                      {formatDate(heroPost.date)}
                    </time>
                    <Link
                      href={`/blog/${heroPost.slug}`}
                      className="text-xs font-display font-bold tracking-wider uppercase text-signal-ink group-hover:text-signal transition-colors"
                    >
                      Read Full Dossier &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* 3-Column Alpine Stone Editorial Cards */}
          {gridPosts.length > 0 && (
            <>
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-block h-[3px] w-10 bg-signal" />
                <h2 className="font-mono font-semibold text-xs tracking-[0.24em] uppercase text-signal-ink">
                  {activeCategory === "All"
                    ? `More Field Guides & Comparisons (${gridPosts.length} of ${filteredPosts.length})`
                    : `More in ${activeCategory} (${gridPosts.length})`}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {gridPosts.map((post) => {
                  const isChart = DATA_CHART_IMAGES.has(post.image.src);
                  return (
                    <article
                      key={post.slug}
                      className="group relative bg-stone-card border border-ink/14 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-signal transition-all flex flex-col"
                    >
                      <div className="absolute top-0 left-0 z-20 h-[3px] w-14 bg-signal group-hover:w-full transition-all duration-300" />
                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative aspect-[16/9] bg-basalt-deep overflow-hidden block border-b border-ink/10"
                      >
                        <Image
                          src={post.image.src}
                          alt={post.image.alt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 410px"
                          className={
                            isChart
                              ? "object-contain p-2 bg-basalt transition-transform duration-500 group-hover:scale-[1.02]"
                              : "object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                          }
                        />
                      </Link>

                      <div className="p-5 sm:p-6 flex flex-col flex-1">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`font-mono text-[10px] font-semibold tracking-widest uppercase px-2 py-0.5 rounded border ${
                              lightCategoryColors[post.category] ??
                              "text-ink bg-sand-warm border-ink/15"
                            }`}
                          >
                            {post.category}
                          </span>
                          <span className="font-mono text-[11px] text-ink-muted">
                            {post.readTime} read
                          </span>
                        </div>

                        <h3 className="font-display font-black text-2xl uppercase tracking-tight text-ink leading-tight mb-2.5 group-hover:text-signal-ink transition-colors">
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h3>

                        <p className="text-ink-muted text-sm leading-relaxed line-clamp-2 mb-5">
                          {post.excerpt}
                        </p>

                        <div className="mt-auto pt-3.5 border-t border-ink/10 flex items-center justify-between text-xs">
                          <span className="font-mono text-ink-muted">
                            <time dateTime={post.date}>
                              {formatDate(post.date)}
                            </time>
                          </span>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="font-display font-bold tracking-wider uppercase text-signal-ink group-hover:text-signal transition-colors"
                          >
                            Read Guide &rarr;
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
