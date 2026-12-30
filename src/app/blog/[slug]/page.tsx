import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FreeAppInviteCard from "@/components/garage/FreeAppInviteCard";
import BuyerConciergeCard from "@/components/BuyerConciergeCard";
import FeelFeltFoundPivotCard from "@/components/FeelFeltFoundPivotCard";
import OwnershipProtectionCard from "@/components/OwnershipProtectionCard";
import { getArticleOwnershipMode } from "@/lib/ownership-partners";
import { getFeelFeltFoundPivotForArticle } from "@/lib/partner-recommendations";
import { notFound } from "next/navigation";
import { posts } from "@/lib/posts";
import { postContent, type ContentBlock } from "@/lib/post-content";
import { resolveReference } from "@/lib/entities";
import { formatVanName, vans } from "@/lib/vans";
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
    title: `${post.seoTitle ?? post.title} | Starry Van`,
    description: post.seoDescription ?? post.schema.description,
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
        <div id={block.id} className="mt-12 mb-4 scroll-mt-28">
          <div className="w-10 h-[3px] bg-signal mb-3" />
          <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-ink leading-none">
            <RichText text={block.heading} surface="light" />
          </h2>
          {block.text && (
            <p className="text-ink/90 text-base sm:text-[17px] leading-[1.78] mt-3.5">
              <RichText text={block.text} surface="light" />
            </p>
          )}
        </div>
      );

    case "h3":
      return (
        <div id={block.id} className="mt-8 mb-3 scroll-mt-28">
          <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-ink leading-snug">
            <RichText text={block.heading} surface="light" />
          </h3>
          {block.text && (
            <p className="text-ink/90 text-base sm:text-[17px] leading-[1.78] mt-2.5">
              <RichText text={block.text} surface="light" />
            </p>
          )}
        </div>
      );

    case "p":
      return (
        <p className="text-ink/90 text-base sm:text-[17px] leading-[1.78] my-4">
          <RichText text={block.text} surface="light" />
        </p>
      );

    case "ul":
      return (
        <div className="my-5 rounded-xl bg-chalk/70 border border-ink/10 p-5">
          {block.heading && (
            <p className="font-mono font-semibold text-xs tracking-[0.18em] text-signal-ink uppercase mb-3">
              <RichText text={block.heading} surface="light" />
            </p>
          )}
          <ul className="space-y-2.5">
            {block.items?.map((item, i) => (
              <li
                key={i}
                className="flex gap-3 text-ink/90 text-[15px] leading-relaxed"
              >
                <span className="font-mono font-bold text-signal mt-0.5 shrink-0">
                  +
                </span>
                <span>
                  <RichText text={item} surface="light" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "ol":
      return (
        <div className="my-5 rounded-xl bg-chalk/70 border border-ink/10 p-5">
          {block.heading && (
            <p className="font-mono font-semibold text-xs tracking-[0.18em] text-signal-ink uppercase mb-3">
              <RichText text={block.heading} surface="light" />
            </p>
          )}
          <ol className="space-y-2.5 list-none">
            {block.items?.map((item, i) => (
              <li
                key={i}
                className="flex gap-3 text-ink/90 text-[15px] leading-relaxed"
              >
                <span className="font-mono font-bold text-signal-ink shrink-0 w-5">
                  {i + 1}.
                </span>
                <span>
                  <RichText text={item} surface="light" />
                </span>
              </li>
            ))}
          </ol>
        </div>
      );

    case "callout":
      return (
        <aside className="my-8 relative overflow-hidden rounded-2xl bg-basalt text-chalk border border-white/14 px-6 py-5 shadow-lg">
          <div className="absolute top-0 left-0 h-[3px] w-16 bg-signal" />
          <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-champagne mb-2">
            Owner &amp; Ledger Note
          </p>
          <p className="text-chalk/90 text-sm sm:text-[15px] leading-relaxed">
            <RichText text={block.text} surface="dark" />
          </p>
        </aside>
      );

    case "faq-group":
      return (
        <div className="mt-14 pt-8 border-t border-ink/12">
          <div className="w-10 h-[3px] bg-signal mb-3" />
          <h2 className="font-display font-black text-3xl uppercase tracking-tight text-ink mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {block.faqs?.map((faq, i) => (
              <div
                key={i}
                className="relative overflow-hidden bg-chalk border border-ink/14 rounded-xl p-5 sm:p-6 shadow-xs"
              >
                <div className="absolute top-0 left-0 h-[3px] w-12 bg-signal" />
                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-ink mb-2">
                  <RichText text={faq.question} surface="light" />
                </h3>
                <p className="text-ink/85 text-sm sm:text-[15px] leading-relaxed">
                  <RichText text={faq.answer} surface="light" />
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "table":
      return (
        <div className="my-8 overflow-x-auto rounded-2xl border border-ink/15 bg-chalk shadow-md">
          <table className="w-full min-w-[580px] text-left text-sm border-collapse">
            {block.caption && (
              <caption className="px-4 py-3 text-left text-xs uppercase tracking-wider font-mono font-semibold text-champagne bg-basalt-deep border-b border-white/12">
                <RichText text={block.caption} surface="dark" />
              </caption>
            )}
            <thead className="bg-basalt text-chalk">
              <tr>
                {block.headers?.map((header, i) => (
                  <th
                    key={i}
                    scope="col"
                    className="px-4 py-3.5 font-mono font-semibold text-[11px] uppercase tracking-wider text-champagne border-b border-white/12"
                  >
                    <RichText text={header} surface="dark" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10 text-ink/90">
              {block.rows?.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={`align-top transition-colors ${
                    rIdx % 2 === 0 ? "bg-stone-card" : "bg-chalk"
                  } hover:bg-sand-warm/50`}
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3.5 leading-relaxed ${
                        cIdx === 0 ? "font-semibold text-ink" : ""
                      }`}
                    >
                      <RichText text={cell} surface="light" />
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
        <figure className="my-9 rounded-2xl overflow-hidden border border-ink/14 bg-chalk shadow-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.src}
            alt={block.alt ?? ""}
            width={block.width}
            height={block.height}
            decoding="async"
            loading="lazy"
            className="w-full h-auto block"
          />
          {block.caption && (
            <figcaption className="text-ink-muted text-xs px-5 py-3 border-t border-ink/10 leading-relaxed">
              <RichText text={block.caption} surface="light" />
            </figcaption>
          )}
        </figure>
      );

    default:
      return null;
  }
}

const categoryColors: Record<string, string> = {
  "Buying Guide": "text-champagne bg-signal/25 border-signal/50",
  "Van Comparison": "text-alpine-bright bg-alpine/30 border-alpine-bright/50",
  "Off-Road": "text-champagne bg-basalt-mid border-champagne/40",
  "Van Review": "text-chalk bg-basalt-mid border-white/20",
  "Tech Deep Dive": "text-champagne bg-signal/20 border-signal/40",
  "Systems & Gear": "text-alpine-bright bg-alpine/25 border-alpine-bright/40",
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

  const articleTargetModels = [...new Set([...post.about, ...post.mentions])]
    .filter((key) => key.startsWith("model:"))
    .map((key) => {
      const id = key.slice("model:".length);
      const found = vans.find((v) => v.id === id);
      return found ? formatVanName(found.maker, found.name) : null;
    })
    .filter((label): label is string => label !== null)
    .slice(0, 4);

  const pageUrl = `${ORIGIN}/blog/${post.slug}`;
  const fullImageUrl = absoluteImageUrl(post.image.ogSrc ?? post.image.src);
  const publishedIso = toUtcIso8601(post.date);
  const modifiedIso = toUtcIso8601(post.updated ?? post.date);
  const faqs = content.blocks.find((b) => b.type === "faq-group")?.faqs ?? [];
  const ownershipMode = getArticleOwnershipMode(post.slug);

  // Pick one natural mid-article insertion point on long guides (never right after a heading)
  const nonFaqEndIdx = content.blocks.findIndex((b) => b.type === "faq-group");
  const bodyLength = nonFaqEndIdx === -1 ? content.blocks.length : nonFaqEndIdx;
  let midArticleBlockIndex = -1;
  if (bodyLength >= 6) {
    const targetIdx = Math.max(2, Math.floor(bodyLength * 0.4));
    const safeTypes = new Set(["p", "ul", "ol", "table", "callout"]);
    for (let offset = 0; offset < bodyLength; offset++) {
      const forward = targetIdx + offset;
      if (
        forward < bodyLength - 1 &&
        safeTypes.has(content.blocks[forward].type)
      ) {
        midArticleBlockIndex = forward;
        break;
      }
      const backward = targetIdx - offset;
      if (backward >= 2 && safeTypes.has(content.blocks[backward].type)) {
        midArticleBlockIndex = backward;
        break;
      }
    }
  }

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
      ...(content.relatedSlugs.length > 0
        ? {
            significantLink: `${ORIGIN}/blog/${content.relatedSlugs[0]}`,
            relatedLink: content.relatedSlugs.map((s) => `${ORIGIN}/blog/${s}`),
          }
        : {}),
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

      <div className="bg-stone-card text-ink min-h-screen">
        {/* Full-Bleed Basalt Editorial Crown */}
        <header className="relative bg-basalt-deep text-chalk border-b border-white/14 pt-28 md:pt-36 pb-12 px-6">
          <div className="relative z-10 max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-chalk/60 mb-6">
              <Link href="/" className="hover:text-champagne transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/blog"
                className="hover:text-champagne transition-colors"
              >
                Articles
              </Link>
              <span>/</span>
              <span className="text-chalk/85 truncate max-w-[240px]">
                {post.title}
              </span>
            </nav>

            <div className="w-13 h-[3px] bg-signal mb-5" />

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Link
                href={`/blog?category=${encodeURIComponent(post.category)}`}
                className={`font-mono text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded border ${
                  categoryColors[post.category] ??
                  "text-chalk bg-basalt border-white/20"
                }`}
              >
                {post.category}
              </Link>
              <span className="font-mono text-xs text-champagne">
                {post.readTime} read
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-5xl md:text-[54px] uppercase tracking-tight text-chalk leading-[0.98] mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-chalk/70">
              <span>
                BY{" "}
                <Link
                  href="/about"
                  className="text-champagne underline decoration-signal underline-offset-4 hover:text-signal"
                >
                  {BUSINESS.founder.name.toUpperCase()}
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

        {/* Hero Figure Stage */}
        {post.fullWidthHero ? (
          <figure className="w-full bg-basalt-deep border-b border-ink/14">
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
              <figcaption className="max-w-5xl mx-auto px-6 py-3.5 text-xs text-chalk/80 leading-relaxed">
                <RichText text={post.image.caption} surface="dark" />
              </figcaption>
            )}
          </figure>
        ) : (
          <div className="bg-chalk border-b border-ink/12 py-8 px-6">
            <figure className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-ink/15 bg-stone-card shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image.src}
                alt={post.image.alt}
                width={post.image.width}
                height={post.image.height}
                loading="eager"
                decoding="async"
                className="w-full h-auto block"
              />
              {post.image.caption && (
                <figcaption className="text-xs text-ink-muted px-5 py-3.5 border-t border-ink/10 leading-relaxed">
                  <RichText text={post.image.caption} surface="light" />
                </figcaption>
              )}
            </figure>
          </div>
        )}

        {/* Magazine-Grade Daylight Reading Body */}
        <div className="max-w-3xl mx-auto px-6 py-14 sm:py-16">
          <p className="article-intro text-ink text-lg sm:text-xl leading-[1.72] border-l-4 border-signal pl-5 mb-10 font-medium">
            <RichText text={content.intro} surface="light" />
          </p>

          <article className="prose-custom">
            {content.blocks.map((block, i) => (
              <div key={i}>
                <RenderBlock block={block} />
                {post.slug === "off-grid-power-systems-class-b" && i === 0 && (
                  <PowerSystemSizer compact />
                )}
                {/* Real-World Install Case Study */}
          {post.slug === "storyteller-overland-mode-suspension" &&
                  i === 0 && (
                    <div className="my-10 space-y-6">
                      <section
                        aria-label="Founder Sprinter 3500 Before and After Suspension Comparison"
                        className="relative overflow-hidden rounded-2xl border border-ink/15 bg-chalk p-6 shadow-md"
                      >
                        <div className="absolute top-0 left-0 h-[3px] w-20 bg-signal" />
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                          <div>
                            <p className="font-mono text-[10px] font-semibold tracking-[0.22em] uppercase text-signal-ink">
                              Real-World Install · Sprinter 3500 EXT Dually
                            </p>
                            <h2 className="font-display font-black text-2xl uppercase tracking-tight text-ink mt-1 leading-tight">
                              Before vs. After: Agile Bilstein Front Coilovers,
                              Fox 2.5 Rear Shocks &amp; Method 901 Wheels
                            </h2>
                          </div>
                          <Link
                            href="/systems/van-suspension#founder-case-study"
                            className="text-xs font-display font-bold uppercase tracking-wider text-signal-ink underline decoration-signal underline-offset-3 hover:text-signal shrink-0"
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
                                className="rounded-xl overflow-hidden border border-ink/14 bg-stone-card"
                              >
                                <div className="relative aspect-video bg-basalt-deep">
                                  <Image
                                    src={photo.src}
                                    alt={photo.alt}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                  />
                                  <span
                                    className={`absolute top-2.5 left-2.5 rounded px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                                      photo.id === "after"
                                        ? "bg-alpine text-white"
                                        : "bg-basalt-deep/90 text-chalk"
                                    }`}
                                  >
                                    {photo.id === "before"
                                      ? "Before · Stock"
                                      : 'After · +1.5"–2" Front'}
                                  </span>
                                </div>
                                <figcaption className="p-3.5 text-xs text-ink-muted leading-relaxed">
                                  <strong className="font-display uppercase tracking-wide text-sm text-ink block mb-0.5">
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
                {i === midArticleBlockIndex && (
                  <OwnershipProtectionCard
                    variant="article-inline"
                    mode={ownershipMode}
                    subId={`blog-${post.slug}-mid`}
                  />
                )}
              </div>
            ))}
          </article>

          {/* Primary Sources & Spec Sheets (Daylight Archival Box — Zero nofollow) */}
          {post.citations.length > 0 && (
            <section
              aria-labelledby="primary-sources-heading"
              className="mt-14 relative overflow-hidden bg-chalk border border-ink/15 rounded-2xl p-6 sm:p-8"
            >
              <div className="absolute top-0 left-0 h-[3px] w-16 bg-signal" />
              <h2
                id="primary-sources-heading"
                className="font-mono font-semibold text-xs tracking-[0.22em] uppercase text-signal-ink mb-3"
              >
                Primary Sources &amp; Spec Sheets
              </h2>
              <p className="text-xs text-ink-muted mb-4 leading-relaxed">
                Every manufacturer specification, recall reference, and platform
                figure in this guide is cross-checked against primary OEM and
                regulatory documentation:
              </p>
              <ul className="space-y-2.5">
                {post.citations.map((c) => (
                  <li key={c.url} className="text-sm text-ink flex gap-2.5">
                    <span className="text-signal font-bold shrink-0">
                      &rarr;
                    </span>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink font-medium underline decoration-signal/60 underline-offset-4 hover:text-signal-ink hover:decoration-signal transition-colors"
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Direct & System Builder Feel-Felt-Found Alternatives on Mass-Market Guides */}
          {(() => {
            const articlePivot = getFeelFeltFoundPivotForArticle(post.slug);
            return articlePivot ? (
              <FeelFeltFoundPivotCard
                plan={articlePivot}
                campaign={`blog-${post.slug}`}
              />
            ) : null;
          })()}

          {/* Context-Matched Ownership Insurance, Extended Warranty & Rental Conversion Card */}
          <OwnershipProtectionCard
            variant="article"
            mode={ownershipMode}
            subId={`blog-${post.slug}`}
          />

          {/* First-Person Buyer Questions & Builder Intros Strip */}
          <div className="my-12">
            <BuyerConciergeCard
              comparedModels={
                articleTargetModels.length > 0 ? articleTargetModels : undefined
              }
              sourceRoute={`/blog/${post.slug}`}
              defaultExpanded={false}
            />
          </div>

          {/* Free StarryVan Garage App Invite */}
          <div className="my-10">
            <FreeAppInviteCard />
          </div>

          {/* Sculpted Basalt Referral & Spec Engine Monolith CTA */}
          <div className="my-14 relative overflow-hidden bg-basalt text-chalk border border-white/15 rounded-2xl p-7 sm:p-9 shadow-xl">
            <div className="absolute top-0 inset-x-0 h-[3px] bg-signal" />
            <p className="font-mono font-semibold text-xs tracking-[0.22em] uppercase text-champagne mb-2">
              Side-by-Side Spec Engine &amp; Custom Builders
            </p>
            <h3 className="font-display font-black text-3xl uppercase tracking-tight text-chalk leading-none mb-3">
              Compare Verified Class B &amp; 4x4 Models Head to Head.
            </h3>
            <p className="text-chalk/80 text-sm leading-relaxed mb-6">
              Starting prices, AWD/4x4 drivetrains, water tanks, toilet setups,
              lithium batteries, and four-season hardware—or connect directly
              with verified custom builders.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/compare"
                className="inline-block px-6 py-3 font-display font-bold text-xs tracking-wider uppercase bg-signal hover:bg-signal-hover text-white rounded-lg transition-colors"
              >
                Compare Rigs &rarr;
              </Link>
              <Link
                href="/find-my-van"
                className="inline-block px-6 py-3 font-display font-bold text-xs tracking-wider uppercase border border-white/25 hover:border-signal text-chalk rounded-lg transition-colors"
              >
                Take the 11-Question Match Quiz
              </Link>
              <Link
                href="/builders"
                className="inline-block px-6 py-3 font-display font-bold text-xs tracking-wider uppercase border border-white/25 hover:border-signal text-champagne rounded-lg transition-colors"
              >
                Verified Builders
              </Link>
            </div>
          </div>

          {/* Related Field Guides */}
          {related.length > 0 && (
            <div className="pt-4 border-t border-ink/12">
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-block h-[3px] w-10 bg-signal" />
                <h2 className="font-mono font-semibold text-xs tracking-[0.24em] uppercase text-signal-ink">
                  Related Field Guides
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {related.map((rel) =>
                  rel ? (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="group relative overflow-hidden bg-chalk border border-ink/14 hover:border-signal rounded-xl p-5 flex flex-col transition-all shadow-xs hover:shadow-md"
                    >
                      <div className="absolute top-0 left-0 h-[3px] w-12 bg-signal group-hover:w-full transition-all duration-300" />
                      <span className="font-mono text-[10px] font-semibold tracking-widest uppercase text-signal-ink mb-2">
                        {rel.category} · {rel.readTime}
                      </span>
                      <span className="font-display font-bold text-xl uppercase tracking-tight text-ink group-hover:text-signal-ink transition-colors leading-snug">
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
