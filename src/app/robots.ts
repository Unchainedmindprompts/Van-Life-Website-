import type { MetadataRoute } from "next";
import { ORIGIN } from "@/lib/business";

const PUBLIC_ALLOW = ["/", "/api/og/", "/api/spec-card/", "/api/window-sticker/"];
const PUBLIC_DISALLOW = ["/api/", "/go/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: PUBLIC_ALLOW,
        disallow: PUBLIC_DISALLOW,
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "Claude-User",
          "Claude-SearchBot",
          "PerplexityBot",
          "Google-Extended",
          "Applebot",
          "Applebot-Extended",
          "Bingbot",
          "DuckAssistBot",
          "DuckDuckBot",
          "Amazonbot",
          "Meta-ExternalAgent",
          "Meta-WebIndexer",
        ],
        allow: PUBLIC_ALLOW,
        disallow: PUBLIC_DISALLOW,
      },
    ],
    sitemap: `${ORIGIN}/sitemap.xml`,
  };
}
