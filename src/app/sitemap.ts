import type { MetadataRoute } from "next";
import { ORIGIN } from "@/lib/business";
import { posts } from "@/lib/posts";
import { modelPages } from "@/lib/model-pages";
import { activeListings } from "@/lib/listings";
import { BUILDERS } from "@/lib/builders";
import { BRAND_HUBS } from "@/lib/brands";
import { COMPARE_MATCHUP_SLUGS } from "@/lib/compare-matchups";

/**
 * Canonical sitemap across all 103+ indexable routes (`17` core/showroom/garage/marketplace/builders/systems/trust pages,
 * `17` `/compare/*` static head-to-head dossiers, `33` `/models/*` dossiers [19 Class B vans + 14 4x4 crossovers & expedition trucks],
 * `8` `/builders/*` dossiers, `28` `/blog/*` guides, plus any active `/for-sale/*` listings).
 * Root URL uses bare `ORIGIN` (`https://starryvan.com` with no trailing slash)
 * for 100% parity with `<link rel="canonical">` and JSON-LD `@id`s.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseline = new Date("2026-12-08T12:00:00Z");

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: ORIGIN,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${ORIGIN}/garage`,
      lastModified: new Date("2026-12-11T12:00:00Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/for-sale`,
      lastModified: baseline,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/sell`,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${ORIGIN}/compare`,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/4x4-class-c-rvs`,
      lastModified: new Date("2026-12-12T12:00:00Z"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${ORIGIN}/systems`,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/systems/off-grid-power-kits`,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/systems/van-suspension`,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/systems/payload-calculator`,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/builders`,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/market`,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/find-my-van`,
      lastModified: baseline,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/blog`,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${ORIGIN}/about`,
      lastModified: baseline,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${ORIGIN}/contact`,
      lastModified: baseline,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${ORIGIN}/privacy`,
      lastModified: baseline,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const modelPagesList: MetadataRoute.Sitemap = modelPages.map((m) => ({
    url: `${ORIGIN}/models/${m.slug}`,
    lastModified: new Date(`${m.verifiedDate}T12:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const postPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${ORIGIN}/blog/${p.slug}`,
    lastModified: new Date(`${p.updated ?? p.date}T12:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const listingPages: MetadataRoute.Sitemap = activeListings
    .filter((item) => item.status !== "reference-preview")
    .map((item) => ({
      url: `${ORIGIN}/for-sale/${item.slug}`,
      lastModified: new Date(`${item.publishedDate}T12:00:00Z`),
      changeFrequency: "daily",
      priority: 0.85,
    }));

  const builderPagesList: MetadataRoute.Sitemap = BUILDERS.map((b) => ({
    url: `${ORIGIN}/builders/${b.slug}`,
    lastModified: new Date(`${b.verifiedDate}T12:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const compareMatchupPages: MetadataRoute.Sitemap = COMPARE_MATCHUP_SLUGS.map(
    (slug) => ({
      url: `${ORIGIN}/compare/${slug}`,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  const brandHubPages: MetadataRoute.Sitemap = BRAND_HUBS.map((b) => ({
    url: `${ORIGIN}/brands/${b.slug}`,
    lastModified: new Date(`${b.verifiedDate}T12:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...compareMatchupPages,
    ...listingPages,
    ...builderPagesList,
    ...brandHubPages,
    ...modelPagesList,
    ...postPages,
  ];
}
