"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { BlogPost } from "@/lib/posts";

const categoryColors: Record<string, string> = {
  "Buying Guide": "text-earth-400 bg-earth-900/50",
  "Van Comparison": "text-forest-400 bg-forest-900/40",
  "Off-Road": "text-yellow-400 bg-yellow-950/40",
  "Van Review": "text-sand-300 bg-charcoal-700",
  "Tech Deep Dive": "text-blue-400 bg-blue-950/40",
  "Systems & Gear": "text-sand-400 bg-charcoal-700",
};

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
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

  const featured = filteredPosts.filter((p) => p.featured);
  const rest = filteredPosts.filter((p) => !p.featured);

  return (
    <>
      {/* Category Filter Bar */}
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
            Showing <strong className="text-sand-200">{filteredPosts.length}</strong>{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
            {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
          </p>
        </div>
      </div>

      {/* Article Cards */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {featured.length > 0 && (
            <>
              <h2 className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-8">
                {activeCategory === "All"
                  ? "Featured Guides & Comparisons"
                  : `${activeCategory} — Featured`}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                {featured.map((post) => (
                  <article
                    key={post.slug}
                    className="group bg-charcoal-800 border border-charcoal-600 rounded-lg overflow-hidden hover:border-earth-700 transition-colors flex flex-col"
                  >
                    <div className="p-8 flex flex-col flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className={`font-display text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded ${
                            categoryColors[post.category] ??
                            "text-sand-400 bg-charcoal-700"
                          }`}
                        >
                          {post.category}
                        </span>
                        <span className="text-xs text-sand-500">
                          {post.readTime} read
                        </span>
                      </div>

                      <h3 className="font-display font-black text-xl md:text-2xl text-sand-100 leading-snug mb-3 group-hover:text-earth-300 transition-colors">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="text-sand-400 text-sm leading-relaxed flex-1 mb-6">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <time
                          dateTime={post.date}
                          className="text-xs text-sand-500"
                        >
                          {formatDate(post.date)}
                        </time>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="text-sm font-display font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300 transition-colors"
                        >
                          Read Guide &rarr;
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {rest.length > 0 && (
            <>
              <h2 className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-8">
                {featured.length > 0 ? "More Articles" : `${activeCategory} Articles`}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {rest.map((post) => (
                  <article
                    key={post.slug}
                    className="group bg-charcoal-800 border border-charcoal-600 rounded-lg overflow-hidden hover:border-earth-700 transition-colors flex flex-col"
                  >
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className={`font-display text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded ${
                            categoryColors[post.category] ??
                            "text-sand-400 bg-charcoal-700"
                          }`}
                        >
                          {post.category}
                        </span>
                        <span className="text-xs text-sand-500">
                          {post.readTime} read
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-sand-100 leading-snug mb-3 group-hover:text-earth-300 transition-colors">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="text-sand-400 text-sm leading-relaxed flex-1 mb-5">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <time
                          dateTime={post.date}
                          className="text-xs text-sand-500"
                        >
                          {formatDate(post.date)}
                        </time>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="text-sm font-display font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300 transition-colors"
                        >
                          Read Guide &rarr;
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
