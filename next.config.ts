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
    formats: ["image/webp"],
    minimumCacheTTL: 86400,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3840, 4608],
    qualities: [75, 80, 85, 90, 95],
    localPatterns: [{ pathname: "/**" }],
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
          "/((?!api|_next/static|_next/image|images|favicon\\.ico|icon\\.png|apple-icon\\.png|logo\\.png|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt|agent\\.json|agents\\.json|.*\\.(?:jpg|jpeg|png|webp|svg)).*)",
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
