import type { NextConfig } from "next";

const ORIGIN = "https://starryvan.com";
const DISCOVERY_LINK_HEADER = `<${ORIGIN}/llms.txt>; rel="llms-txt", <${ORIGIN}/.well-known/agent.json>; rel="service-desc"`;
const HTML_VARY_HEADER =
  "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept";

const nextConfig: NextConfig = {
  experimental: {
    turbopackUseSystemTlsCerts: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    qualities: [75, 80, 85, 90, 95],
  },
  async redirects() {
    return [
      {
        source: "/blog/sprinter-vs-transit-vs-promaster",
        destination: "/blog/promaster-vs-sprinter-vs-transit-class-b",
        permanent: true,
      },
      {
        source: "/blog/sprinter-vs-transit-vs-promaster.md",
        destination: "/blog/promaster-vs-sprinter-vs-transit-class-b.md",
        permanent: true,
      },
      // Sitemap probe aliases used by Bingbot & secondary search engines
      {
        source: "/sitemap_index.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/sitemaps.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/sitemap.xml.gz",
        destination: "/sitemap.xml",
        permanent: true,
      },
      // Legacy prior-domain Shopify paths cached in Bing
      {
        source: "/collections/:slug*",
        destination: "/",
        permanent: true,
      },
      // Builder-backed org slugs consolidate directly onto their canonical /builders/[slug] page
      {
        source: "/brands/:slug(outside-van|cascade-van|rugged-mountain-rv|zephyr-van|yozzy-overland)",
        destination: "/builders/:slug",
        permanent: true,
      },
      {
        source: "/brands/:slug(outside-van|cascade-van|rugged-mountain-rv|zephyr-van|yozzy-overland).md",
        destination: "/builders/:slug.md",
        permanent: true,
      },
      {
        source: "/brands/roamly",
        destination: "/blog/rvia-vs-noah-custom-camper-van-insurance-financing-resale",
        permanent: true,
      },
      // Legacy /organizations/* entity paths cached in Google
      {
        source: "/organizations/:slug(outside-van|cascade-van|rugged-mountain-rv|zephyr-van|yozzy-overland)",
        destination: "/builders/:slug",
        permanent: true,
      },
      {
        source: "/organizations/:slug",
        destination: "/brands/:slug",
        permanent: true,
      },
      // Article-mentioned or discontinued /models/* entity paths
      {
        source: "/models/:slug(sportsmobile-penthouse|sportsmobile-classic)",
        destination: "/brands/sportsmobile",
        permanent: true,
      },
      {
        source: "/models/:slug(field-van-shyft|field-van-classic-4x4)",
        destination: "/brands/field-van",
        permanent: true,
      },
      {
        source: "/models/winnebago-boldt",
        destination: "/blog/winnebago-boldt-review",
        permanent: true,
      },
      {
        source: "/models/thor-talavera",
        destination: "/brands/thor-motor-coach",
        permanent: true,
      },
      {
        source: "/models/:slug(forest-river-lucent|vandoit-moov|modvans-cv1)",
        destination: "/market",
        permanent: true,
      },
      // /chassis/* JSON-LD entity paths crawled by Perplexity, Google & Amazon
      {
        source: "/chassis/sprinter",
        destination: "/blog/best-sprinter-awd-camper-vans",
        permanent: true,
      },
      {
        source: "/chassis/transit",
        destination: "/blog/best-transit-based-class-b-vans",
        permanent: true,
      },
      {
        source: "/chassis/promaster",
        destination: "/blog/best-ram-promaster-class-b-vans",
        permanent: true,
      },
      {
        source: "/chassis/ford-super-duty",
        destination: "/4x4-class-c-rvs",
        permanent: true,
      },
      {
        source: "/chassis/ram-5500",
        destination: "/blog/rugged-mountain-denali-3s-vs-4x4-super-c-flatbed-truck-camper",
        permanent: true,
      },
      {
        source: "/chassis/:slug",
        destination: "/blog/promaster-vs-sprinter-vs-transit-class-b",
        permanent: true,
      },
      // /topics/* JSON-LD entity paths crawled by Perplexity
      {
        source: "/topics/class-b",
        destination: "/blog/class-b-van-buying-guide",
        permanent: true,
      },
      {
        source: "/topics/:slug(class-c-4x4|super-c-4x4)",
        destination: "/4x4-class-c-rvs",
        permanent: true,
      },
      {
        source: "/topics/lifepo4",
        destination: "/systems/off-grid-power-kits",
        permanent: true,
      },
      {
        source: "/topics/:slug(rvia-certification|noah-certification|rv-insurance)",
        destination: "/blog/rvia-vs-noah-custom-camper-van-insurance-financing-resale",
        permanent: true,
      },
      {
        source: "/topics/pex-plumbing",
        destination: "/blog/premier-camper-van-system-builders-vs-mass-market-rv-quality",
        permanent: true,
      },
      {
        source: "/topics/gvwr-payload",
        destination: "/systems/payload-calculator",
        permanent: true,
      },
      {
        source: "/topics/flatbed-truck-camper",
        destination: "/blog/rugged-mountain-denali-3s-vs-4x4-super-c-flatbed-truck-camper",
        permanent: true,
      },
      {
        source: "/topics/:slug",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/.well-known/agent.json",
        destination: "/agent.json",
      },
      {
        source: "/agents.json",
        destination: "/agent.json",
      },
      {
        source: "/favicon.ico",
        destination: "/icon.png",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source:
          "/((?!api|go/|go$|_vercel|_next/static|_next/image|images|favicon\\.ico|icon\\.png|apple-icon\\.png|logo\\.png|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt|agent\\.json|agents\\.json|.*\\.(?:jpg|jpeg|png|webp|avif|svg|js)).*)",
        headers: [
          {
            key: "Vary",
            value: HTML_VARY_HEADER,
          },
          {
            key: "Link",
            value: DISCOVERY_LINK_HEADER,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
