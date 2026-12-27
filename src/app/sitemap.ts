import type { MetadataRoute } from "next";
import { ORIGIN } from "@/lib/business";
import { posts } from "@/lib/posts";
import { modelPages } from "@/lib/model-pages";
import { activeListings } from "@/lib/listings";
import { BUILDERS } from "@/lib/builders";
import { BRAND_HUBS } from "@/lib/brands";
import { COMPARE_MATCHUPS } from "@/lib/compare-matchups";

function maxIsoDate(
  dates: Array<string | undefined>,
  fallback = "2026-12-08"
): Date {
  let latest = fallback;
  for (const raw of dates) {
    if (raw && /^\d{4}-\d{2}-\d{2}$/.test(raw) && raw > latest) {
      latest = raw;
    }
  }
  return new Date(`${latest}T12:00:00Z`);
}

/**
 * Canonical sitemap across all indexable routes (`17` core/showroom/garage/marketplace/builders/systems/trust pages,
 * `/compare/*` static head-to-head comparisons, `/models/*` model pages, `/builders/*` builder pages,
 * `/brands/*` brand hubs, `/blog/*` guides, plus any active `/for-sale/*` listings).
 * Root URL uses bare `ORIGIN` (`https://starryvan.com` with no trailing slash)
 * for 100% parity with `<link rel="canonical">` and JSON-LD `@id`s.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseline = new Date("2026-12-08T12:00:00Z");
  const compareTemplateFloor = "2026-12-26";

  const postDates = posts.map((p) => p.updated ?? p.date);
  const modelDates = modelPages.map((m) => m.verifiedDate);
  const builderDates = BUILDERS.map((b) => b.verifiedDate);
  const brandDates = BRAND_HUBS.map((b) => b.verifiedDate);
  const listingDates = activeListings
    .filter((item) => item.status !== "reference-preview")
    .map((item) => item.publishedDate);

  const latestPostModified = maxIsoDate(postDates);
  const latestModelModified = maxIsoDate(modelDates, compareTemplateFloor);
  const latestBuilderModified = maxIsoDate(builderDates);
  const latestSiteModified = maxIsoDate([
    ...postDates,
    ...modelDates,
    ...builderDates,
    ...brandDates,
    ...listingDates,
  ]);
  const latestForSaleModified = maxIsoDate(listingDates, "2026-12-22");

  const modelDateBySlug = new Map(
    modelPages.map((m) => [m.slug, m.verifiedDate])
  );

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: ORIGIN,
      lastModified: latestSiteModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${ORIGIN}/garage`,
      lastModified: new Date("2026-12-22T12:00:00Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/for-sale`,
      lastModified: latestForSaleModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/sell`,
      lastModified: new Date("2026-12-22T12:00:00Z"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${ORIGIN}/compare`,
      lastModified: latestModelModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/4x4-class-c-rvs`,
      lastModified: latestModelModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${ORIGIN}/systems`,
      lastModified: new Date("2026-12-22T12:00:00Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/systems/off-grid-power-kits`,
      lastModified: new Date("2026-12-22T12:00:00Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/systems/van-suspension`,
      lastModified: new Date("2026-12-22T12:00:00Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/systems/payload-calculator`,
      lastModified: latestModelModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/builders`,
      lastModified: latestBuilderModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/market`,
      lastModified: latestModelModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/find-my-van`,
      lastModified: latestModelModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${ORIGIN}/blog`,
      lastModified: latestPostModified,
      changeFrequency: "daily",
      priority: 0.9,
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
    priority: 0.75,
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

  const compareMatchupPages: MetadataRoute.Sitemap = COMPARE_MATCHUPS.map(
    (m) => ({
      url: `${ORIGIN}/compare/${m.slug}`,
      lastModified: maxIsoDate(
        [modelDateBySlug.get(m.leftId), modelDateBySlug.get(m.rightId)],
        compareTemplateFloor
      ),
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
