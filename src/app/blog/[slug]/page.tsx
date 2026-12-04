import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/posts";
import { postContent, type ContentBlock } from "@/lib/post-content";
import { resolveReference } from "@/lib/entities";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  absoluteImageUrl,
  buildPageGraph,
  buildPageMetadata,
  founderRef,
  organizationRef,
  serializeJsonLd,
  toUtcIso8601,
  websiteRef,
} from "@/lib/schema";
import RichText from "@/components/RichText";
import PowerSystemSizer from "@/components/PowerSystemSizer";
import SuspensionMatcher from "@/components/SuspensionMatcher";
import { FOUNDER_SUSPENSION_CASE_STUDY } from "@/lib/suspension-kits";
import { stripInlineMarkdown } from "@/lib/text-utils";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return buildPageMetadata({
    title: `${post.title} | Starry Van`,
    description: post.schema.description,
    path: `/blog/${post.slug}`,
    image: post.image.ogSrc ?? post.image.src,
    imageAlt: post.image.alt,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
    keywords: post.schema.keywords,
  });
}

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function RenderBlock({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <div className="mt-10 mb-4">
          <h2 className="font-display font-black text-2xl text-sand-100">
            <RichText text={block.heading} />
          </h2>
          {block.text && (
            <p className="text-sand-300 leading-relaxed mt-3">
              <RichText text={block.text} />
            </p>
          )}
        </div>
      );

    case "h3":
      return (
        <div className="mt-7 mb-3">
          <h3 className="font-display font-bold text-lg text-sand-200">
            <RichText text={block.heading} />
          </h3>
          {block.text && (
            <p className="text-sand-300 leading-relaxed mt-2">
              <RichText text={block.text} />
            </p>
          )}
        </div>
      );

    case "p":
      return (
        <p className="text-sand-300 leading-relaxed my-4">
          <RichText text={block.text} />
        </p>
      );

    case "ul":
      return (
        <div className="my-4">
          {block.heading && (
            <p className="font-display font-bold text-sm tracking-wider text-earth-400 uppercase mb-2">
              <RichText text={block.heading} />
            </p>
          )}
          <ul className="space-y-2">
            {block.items?.map((item, i) => (
              <li
                key={i}
                className="flex gap-3 text-sand-300 text-sm leading-relaxed"
              >
                <span className="text-earth-500 mt-1 shrink-0">+</span>
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "ol":
      return (
        <div className="my-4">
          {block.heading && (
            <p className="font-display font-bold text-sm tracking-wider text-earth-400 uppercase mb-2">
              <RichText text={block.heading} />
            </p>
          )}
          <ol className="space-y-2 list-none">
            {block.items?.map((item, i) => (
              <li
                key={i}
                className="flex gap-3 text-sand-300 text-sm leading-relaxed"
              >
                <span className="font-display font-bold text-earth-500 shrink-0 w-5">
                  {i + 1}.
                </span>
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      );

    case "callout":
      return (
        <div className="my-6 border-l-4 border-earth-600 bg-earth-900/20 rounded-r-lg px-5 py-4">
          <p className="text-sand-200 text-sm leading-relaxed italic">
            <RichText text={block.text} />
          </p>
        </div>
      );

    case "faq-group":
      return (
        <div className="mt-10">
          <h2 className="font-display font-black text-xl text-sand-100 mb-5">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {block.faqs?.map((faq, i) => (
              <div
                key={i}
                className="bg-charcoal-800 border border-charcoal-700 rounded-lg p-5"
              >
                <h3 className="font-display font-bold text-base text-sand-100 mb-2">
                  <RichText text={faq.question} />
                </h3>
                <p className="text-sand-300 text-sm leading-relaxed">
                  <RichText text={faq.answer} />
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "table":
      return (
        <div className="my-7 overflow-x-auto rounded-xl border border-charcoal-700 bg-charcoal-900/70">
          <table className="w-full min-w-[580px] text-left text-sm border-collapse">
            {block.caption && (
              <caption className="px-4 py-3 text-left text-xs uppercase tracking-wider font-display font-bold text-earth-400 border-b border-charcoal-700">
                <RichText text={block.caption} />
              </caption>
            )}
            <thead className="bg-charcoal-800 text-sand-100">
              <tr>
                {block.headers?.map((header, i) => (
                  <th
                    key={i}
                    scope="col"
                    className="px-4 py-3 font-display font-bold text-xs uppercase tracking-wider border-b border-charcoal-700"
                  >
                    <RichText text={header} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-800 text-sand-300">
              {block.rows?.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-charcoal-800/40 transition-colors align-top"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 leading-relaxed ${
                        cIdx === 0 ? "font-medium text-sand-100" : ""
                      }`}
                    >
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "image":
      return (
        <figure className="my-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.src}
            alt={block.alt ?? ""}
            width={block.width}
            height={block.height}
            decoding="async"
            loading="lazy"
            className="w-full h-auto rounded-lg border border-charcoal-700"
          />
          {block.caption && (
            <figcaption className="text-sand-400 text-xs mt-2.5 leading-relaxed text-center">
              <RichText text={block.caption} />
            </figcaption>
          )}
        </figure>
      );

    default:
      return null;
  }
}

const categoryColors: Record<string, string> = {
  "Buying Guide": "text-earth-400 bg-earth-900/50",
  "Van Comparison": "text-forest-400 bg-forest-900/40",
  "Off-Road": "text-yellow-400 bg-yellow-950/40",
  "Van Review": "text-sand-300 bg-charcoal-700",
  "Tech Deep Dive": "text-blue-400 bg-blue-950/40",
  "Systems & Gear": "text-sand-400 bg-charcoal-700",
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  const content = postContent[slug];

  if (!post || !content) notFound();

  const related = content.relatedSlugs
    .map((s) => posts.find((p) => p.slug === s))
    .filter(Boolean);

  const pageUrl = `${ORIGIN}/blog/${post.slug}`;
  const fullImageUrl = absoluteImageUrl(post.image.ogSrc ?? post.image.src);
  const publishedIso = toUtcIso8601(post.date);
  const modifiedIso = toUtcIso8601(post.updated ?? post.date);
  const faqs = content.blocks.find((b) => b.type === "faq-group")?.faqs ?? [];

  const jsonLd = buildPageGraph([
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: post.title,
      description: post.schema.description,
      isPartOf: websiteRef,
      primaryImageOfPage: { "@id": `${pageUrl}#image` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#article` },
    },
    {
      "@type": "BlogPosting",
      "@id": `${pageUrl}#article`,
      headline: post.schema.headline,
      description: stripInlineMarkdown(post.schema.description),
      image: { "@id": `${pageUrl}#image` },
      datePublished: publishedIso,
      dateModified: modifiedIso,
      author: founderRef,
      publisher: organizationRef,
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      keywords: post.schema.keywords.join(", "),
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".article-intro"],
      },
      about: post.about.map(resolveReference),
      ...(post.mentions.length > 0
        ? { mentions: post.mentions.map(resolveReference) }
        : {}),
      ...(post.citations.length > 0
        ? {
            citation: post.citations.map((c) => ({
              "@type": "WebPage",
              name: c.name,
              url: c.url,
            })),
          }
        : {}),
    },
    {
      "@type": "ImageObject",
      "@id": `${pageUrl}#image`,
      url: fullImageUrl,
      caption: post.image.caption,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
        {
          "@type": "ListItem",
          position: 2,
          name: "Articles",
          item: `${ORIGIN}/blog`,
        },
        { "@type": "ListItem", position: 3, name: post.title, item: pageUrl },
      ],
    },
    ...(faqs.length > 0
      ? [
          {
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: stripInlineMarkdown(f.question),
              acceptedAnswer: {
                "@type": "Answer",
                text: stripInlineMarkdown(f.answer),
              },
            })),
          },
        ]
      : []),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <header className="relative border-b border-charcoal-700 py-16 px-6 bg-gradient-to-b from-charcoal-950 to-charcoal-900">
          <div className="relative z-10 max-w-3xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-sand-500 mb-6">
              <Link href="/" className="hover:text-earth-400 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/blog"
                className="hover:text-earth-400 transition-colors"
              >
                Articles
              </Link>
              <span>/</span>
              <span className="text-sand-400 truncate max-w-[220px]">
                {post.title}
              </span>
            </nav>

            <div className="flex items-center gap-3 mb-4">
              <Link
                href={`/blog?category=${encodeURIComponent(post.category)}`}
                className={`font-display text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded ${
                  categoryColors[post.category] ??
                  "text-sand-400 bg-charcoal-700"
                }`}
              >
                {post.category}
              </Link>
              <span className="text-xs text-sand-500">
                {post.readTime} read
              </span>
            </div>

            <h1 className="font-display font-black text-3xl md:text-4xl text-sand-100 leading-tight mb-4">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-sand-400">
              <span>
                By{" "}
                <Link
                  href="/about"
                  className="text-sand-200 underline decoration-charcoal-600 underline-offset-4 hover:text-earth-300"
                >
                  {BUSINESS.founder.name}
                </Link>
              </span>
              <span>·</span>
              <time dateTime={publishedIso}>{formatDate(post.date)}</time>
              {post.updated && post.updated !== post.date && (
                <>
                  <span>·</span>
                  <span>
                    Updated{" "}
                    <time dateTime={modifiedIso}>
                      {formatDate(post.updated)}
                    </time>
                  </span>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Hero figure */}
        {post.fullWidthHero ? (
          <figure className="w-full bg-charcoal-950 border-b border-charcoal-700">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full max-h-[78vh] object-cover object-center block"
            />
            {post.image.caption && (
              <figcaption className="max-w-5xl mx-auto px-6 py-3 text-xs text-sand-400 leading-relaxed">
                <RichText text={post.image.caption} />
              </figcaption>
            )}
          </figure>
        ) : (
          <figure className="max-w-5xl mx-auto px-6 pt-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              loading="eager"
              decoding="async"
              className="w-full h-auto rounded-lg border border-charcoal-700"
            />
            {post.image.caption && (
              <figcaption className="text-xs text-sand-400 mt-2.5 leading-relaxed">
                <RichText text={post.image.caption} />
              </figcaption>
            )}
          </figure>
        )}

        {/* Article body */}
        <div className="max-w-3xl mx-auto px-6 py-12">
          <p className="article-intro text-sand-200 text-lg leading-relaxed border-l-4 border-earth-700 pl-5 mb-8">
            <RichText text={content.intro} />
          </p>

          <article className="prose-custom">
            {content.blocks.map((block, i) => (
              <div key={i}>
                <RenderBlock block={block} />
                {post.slug === "off-grid-power-systems-class-b" && i === 0 && (
                  <PowerSystemSizer compact />
                )}
                {post.slug === "storyteller-overland-mode-suspension" &&
                  i === 0 && (
                    <div className="my-10 space-y-6">
                      <section
                        aria-label="Founder Sprinter 3500 Before and After Suspension Comparison"
                        className="rounded-xl border border-charcoal-700 bg-charcoal-800/80 p-5"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
                          <div>
                            <p className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-earth-400">
                              First-Party Owner Proof · 2013 Sprinter 3500 EXT
                            </p>
                            <h2 className="font-display font-black text-lg sm:text-xl text-sand-100 mt-0.5">
                              Before vs. After: Agile Bilstein Front Coilovers,
                              Fox 2.5 Rear Shocks &amp; Method 901 Wheels
                            </h2>
                          </div>
                          <Link
                            href="/systems/van-suspension#founder-case-study"
                            className="text-xs font-display font-bold uppercase tracking-wider text-earth-400 underline hover:text-earth-300 shrink-0"
                          >
                            4-Photo Install Case Study &rarr;
                          </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {FOUNDER_SUSPENSION_CASE_STUDY.gallery
                            .slice(0, 2)
                            .map((photo) => (
                              <figure
                                key={photo.id}
                                className="rounded-lg overflow-hidden border border-charcoal-700 bg-charcoal-900"
                              >
                                <div className="relative aspect-video">
                                  <Image
                                    src={photo.src}
                                    alt={photo.alt}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                  />
                                  <span
                                    className={`absolute top-2.5 left-2.5 rounded px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider ${
                                      photo.id === "after"
                                        ? "bg-forest-900 text-sand-100"
                                        : "bg-charcoal-950/90 text-sand-200"
                                    }`}
                                  >
                                    {photo.id === "before"
                                      ? "Before · Stock"
                                      : "After · +1.5\"–2\" Front"}
                                  </span>
                                </div>
                                <figcaption className="p-3 text-xs text-sand-300 leading-relaxed">
                                  <strong className="text-sand-100 block mb-0.5">
                                    {photo.title}
                                  </strong>
                                  {photo.caption}
                                </figcaption>
                              </figure>
                            ))}
                        </div>
                      </section>

                      <SuspensionMatcher compact />
                    </div>
                  )}
              </div>
            ))}
          </article>

          {/* Primary Sources & Spec Sheets */}
          {post.citations.length > 0 && (
            <section
              aria-labelledby="primary-sources-heading"
              className="mt-10 bg-charcoal-800/70 border border-charcoal-700 rounded-lg p-6"
            >
              <h2
                id="primary-sources-heading"
                className="font-display font-bold text-xs tracking-[0.25em] uppercase text-earth-400 mb-3"
              >
                Primary Sources &amp; Spec Sheets
              </h2>
              <p className="text-xs text-sand-400 mb-4 leading-relaxed">
                Every manufacturer specification, recall reference, and platform
                figure in this guide is cross-checked against primary OEM and
                regulatory documentation:
              </p>
              <ul className="space-y-2">
                {post.citations.map((c) => (
                  <li key={c.url} className="text-sm text-sand-300 flex gap-2.5">
                    <span className="text-earth-500 shrink-0">&rarr;</span>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sand-200 underline decoration-charcoal-600 underline-offset-4 hover:text-earth-300 hover:decoration-earth-500 transition-colors"
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <hr className="border-charcoal-700 my-12" />

          {/* Compare CTA */}
          <div className="bg-charcoal-800 border border-charcoal-600 rounded-lg p-6 mb-12">
            <p className="font-display font-bold text-xs tracking-[0.2em] uppercase text-earth-400 mb-2">
              Side-by-Side Spec Engine
            </p>
            <h3 className="font-display font-black text-xl text-sand-100 mb-2">
              Compare verified Class B models head to head.
            </h3>
            <p className="text-sand-300 text-sm mb-4">
              Starting prices, AWD/4x4 drivetrains, water tanks, toilet setups,
              lithium batteries, and four-season hardware—side by side.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/compare"
                className="inline-block px-6 py-3 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
              >
                Compare Vans &rarr;
              </Link>
              <Link
                href="/find-my-van"
                className="inline-block px-6 py-3 font-display font-bold text-xs tracking-wider uppercase border border-charcoal-600 hover:border-earth-500 text-sand-200 hover:text-earth-300 rounded transition-colors"
              >
                Take the 8-Question Match Quiz
              </Link>
            </div>
          </div>

          {/* Related posts */}
          {related.length > 0 && (
            <div>
              <h2 className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-6">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {related.map((rel) =>
                  rel ? (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="group bg-charcoal-800 border border-charcoal-600 hover:border-earth-700 rounded-lg p-5 flex flex-col transition-colors"
                    >
                      <span
                        className={`font-display text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded w-fit mb-3 ${
                          categoryColors[rel.category] ??
                          "text-sand-400 bg-charcoal-700"
                        }`}
                      >
                        {rel.category}
                      </span>
                      <span className="font-display font-bold text-sm text-sand-100 group-hover:text-earth-300 transition-colors leading-snug">
                        {rel.title}
                      </span>
                    </Link>
                  ) : null
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
