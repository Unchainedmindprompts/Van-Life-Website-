import type { MetadataRoute } from "next";
import { ORIGIN } from "@/lib/business";

const PUBLIC_ALLOW = ["/", "/api/og/", "/api/spec-card/", "/api/window-sticker/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: PUBLIC_ALLOW,
        disallow: ["/api/"],
      },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Google-Extended",
          "Applebot",
          "Applebot-Extended",
          "Bingbot",
          "DuckAssistBot",
          "DuckDuckBot",
          "Amazonbot",
          "Meta-ExternalAgent",
        ],
        allow: PUBLIC_ALLOW,
        disallow: ["/api/"],
      },
    ],
    sitemap: `${ORIGIN}/sitemap.xml`,
  };
}
