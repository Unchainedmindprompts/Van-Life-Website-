import type { Metadata } from "next";
import { BUSINESS, ORIGIN } from "./business";

export type JsonLdNode = {
  "@type": string | string[];
  "@id"?: string;
  [key: string]: unknown;
};

export type JsonLdGraph = {
  "@context": "https://schema.org";
  "@graph": JsonLdNode[];
};

export const ORGANIZATION_ID = `${ORIGIN}/#organization`;
export const BUSINESS_ID = ORGANIZATION_ID;
export const LOGO_ID = `${ORIGIN}/#logo`;
export const WEBSITE_ID = `${ORIGIN}/#website`;
export const FOUNDER_ID = `${ORIGIN}/#founder`;

export const organizationRef = { "@id": ORGANIZATION_ID } as const;
export const websiteRef = { "@id": WEBSITE_ID } as const;
export const founderRef = { "@id": FOUNDER_ID } as const;
export const logoRef = { "@id": LOGO_ID } as const;

export const logoEntity: JsonLdNode = {
  "@type": "ImageObject",
  "@id": LOGO_ID,
  url: `${ORIGIN}/logo.png`,
  contentUrl: `${ORIGIN}/logo.png`,
  width: 512,
  height: 512,
  caption: BUSINESS.name,
};

export const organizationEntity: JsonLdNode = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: BUSINESS.name,
  legalName: BUSINESS.legalName,
  alternateName: BUSINESS.alternateName,
  url: ORIGIN,
  logo: {
    "@type": "ImageObject",
    "@id": LOGO_ID,
    url: `${ORIGIN}/logo.png`,
    width: 512,
    height: 512,
  },
  image: `${ORIGIN}/images/heroes/starryvan-home-og-1200x630.jpg`,
  description: BUSINESS.description,
  slogan: BUSINESS.slogan,
  email: BUSINESS.email,
  foundingDate: BUSINESS.foundingYear,
  publicAccess: BUSINESS.publicAccess,
  founder: founderRef,
  address: {
    "@type": "PostalAddress",
    addressLocality: BUSINESS.address.addressLocality,
    addressRegion: BUSINESS.address.addressRegion,
    postalCode: BUSINESS.address.postalCode,
    addressCountry: BUSINESS.address.addressCountry,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "editorial and buyer guide inquiries",
      email: BUSINESS.email,
      url: `${ORIGIN}/contact`,
      areaServed: ["US", "CA"],
      availableLanguage: ["English"],
    },
  ],
  knowsAbout: [
    "Class B camper vans",
    "Mercedes-Benz Sprinter AWD camper vans",
    "Ram ProMaster Class B motorhomes",
    "Ford Transit adventure vans",
    "Sportsmobile custom van conversions",
    "RV lithium battery and off-grid power systems",
    "Four-season Class B insulation and heated plumbing",
  ],
};

export const websiteEntity: JsonLdNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: BUSINESS.name,
  url: ORIGIN,
  inLanguage: "en-US",
  description: BUSINESS.slogan,
  publisher: organizationRef,
};

export const founderEntity: JsonLdNode = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: BUSINESS.founder.name,
  url: `${ORIGIN}/about`,
  jobTitle: BUSINESS.founder.jobTitle,
  description: BUSINESS.founder.bio,
  image: `${ORIGIN}/images/heroes/starryvan-home-og-1200x630.jpg`,
  worksFor: organizationRef,
  homeLocation: {
    "@type": "Place",
    name: BUSINESS.address.display,
  },
  knowsAbout: [
    "Class B camper van systems and comparisons",
    "4x4 overland crossovers and custom builders",
    "Manufacturer specification verification",
    "Off-grid 48V lithium and van suspension upgrades",
  ],
};

/**
 * Standardizes bare `YYYY-MM-DD` strings to consistent UTC ISO 8601
 * (`YYYY-MM-DDT12:00:00Z`) so `datePublished` and `dateModified` never mix formats.
 */
export function toUtcIso8601(raw: string): string {
  if (!raw) return raw;
  const trimmed = raw.trim();
  const m = /^(\d{4}-\d{2}-\d{2})$/.exec(trimmed);
  if (m) return `${m[1]}T12:00:00Z`;
  return trimmed;
}

function shouldDrop(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string" && value === "") return true;
  if (Array.isArray(value) && value.length === 0) return true;
  return false;
}

export function sanitizeJsonLd<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .map((v) => sanitizeJsonLd(v))
      .filter((v) => !shouldDrop(v)) as unknown as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as object)) {
      const cleaned = sanitizeJsonLd(v);
      if (!shouldDrop(cleaned)) out[k] = cleaned;
    }
    return out as unknown as T;
  }
  return value;
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(sanitizeJsonLd(value)).replace(/</g, "\\u003c");
}

/**
 * Builds a single unified `@graph` per rendered route bundling `#logo`,
 * `#organization`, `#website`, and `#founder` alongside route-specific nodes,
 * deduplicating any repeated `@id` declarations.
 */
export function buildPageGraph(routeNodes: JsonLdNode[]): JsonLdGraph {
  const baseNodes: JsonLdNode[] = [
    logoEntity,
    organizationEntity,
    websiteEntity,
    founderEntity,
    ...routeNodes,
  ];

  const byId = new Map<string, JsonLdNode>();
  const anonymous: JsonLdNode[] = [];

  for (const node of baseNodes) {
    const id = typeof node["@id"] === "string" ? node["@id"] : undefined;
    if (!id) {
      anonymous.push(node);
      continue;
    }
    const normalizedNode =
      id === ORGANIZATION_ID ? { ...node, logo: logoRef } : node;
    const existing = byId.get(id);
    if (existing) {
      byId.set(id, { ...existing, ...normalizedNode });
    } else {
      byId.set(id, normalizedNode);
    }
  }

  return {
    "@context": "https://schema.org",
    "@graph": [...byId.values(), ...anonymous],
  };
}

export function canonicalUrlFor(path: string): string {
  if (!path || path === "/") return ORIGIN;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${ORIGIN}${clean.replace(/\/+$/, "")}`;
}

export function absoluteImageUrl(src: string): string {
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  return `${ORIGIN}${src.startsWith("/") ? src : `/${src}`}`;
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
}

export function buildPageMetadata(opts: PageMetadataOptions): Metadata {
  const canonical = canonicalUrlFor(opts.path);
  const imgUrl = absoluteImageUrl(
    opts.image ?? "/images/heroes/starryvan-home-og-1200x630.jpg"
  );
  const imgAlt =
    opts.imageAlt ??
    "Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van at a coastal campsite";

  return {
    title: opts.title,
    description: opts.description,
    ...(opts.keywords ? { keywords: opts.keywords } : {}),
    alternates: {
      canonical,
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonical,
      siteName: BUSINESS.name,
      locale: "en_US",
      type: opts.type ?? "website",
      ...(opts.type === "article" && opts.publishedTime
        ? {
            publishedTime: toUtcIso8601(opts.publishedTime),
            modifiedTime: toUtcIso8601(opts.modifiedTime ?? opts.publishedTime),
            authors: [BUSINESS.founder.name],
          }
        : {}),
      images: [
        {
          url: imgUrl,
          alt: imgAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [imgUrl],
    },
  };
}
