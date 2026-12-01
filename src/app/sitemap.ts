import type { MetadataRoute } from "next";
import { ORIGIN } from "@/lib/business";
import { posts } from "@/lib/posts";
import { modelPages } from "@/lib/model-pages";

/**
 * Canonical sitemap across all 43 indexable routes (`8` core/trust pages,
 * `12` `/models/*` dossiers, `23` `/blog/*` guides).
 * Root URL uses bare `ORIGIN` (`https://starryvan.com` with no trailing slash)
 * for 100% parity with `<link rel="canonical">` and JSON-LD `@id`s.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseline = new Date("2026-12-01T12:00:00Z");

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: ORIGIN,
      lastModified: baseline,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${ORIGIN}/compare`,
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

  return [...staticPages, ...modelPagesList, ...postPages];
}
