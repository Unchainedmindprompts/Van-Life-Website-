import { NextResponse, type NextRequest } from "next/server";
import { BUILDERS } from "@/lib/builders";
import {
  inferPinCategoryFromText,
  type GaragePinCategory,
} from "@/lib/buyer-garage";
import { formatVanName, vans } from "@/lib/vans";

export interface LinkPreviewResponse {
  ok: true;
  url: string;
  title: string;
  siteName: string;
  imageUrl?: string;
  priceLabel?: string;
  suggestedCategory: GaragePinCategory;
}

const BLOCKED_HOST_PATTERNS = [
  /^localhost$/i,
  /\.local$/i,
  /\.internal$/i,
  /\.localhost$/i,
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^169\.254\./,
  /^0\./,
  /^172\.(?:1[6-9]|2\d|3[0-1])\./,
  /^\[?::1\]?$/,
  /^\[?fc/i,
  /^\[?fd/i,
  /^\[?fe80/i,
];

const DIRECT_IMAGE_RE = /\.(?:jpe?g|png|webp|avif|gif)(?:[?#].*)?$/i;

function isSafePublicUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (!host || !host.includes(".")) return null;
    for (const pat of BLOCKED_HOST_PATTERNS) {
      if (pat.test(host)) return null;
    }
    // Reject bare IPv4 literals so internal ranges cannot be probed
    if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&ndash;/gi, "–")
    .replace(/&mdash;/gi, "—")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) && code > 0 && code < 0x10ffff
        ? String.fromCodePoint(code)
        : "";
    })
    .replace(/\s+/g, " ")
    .trim();
}

function humanizeSlugFromUrl(parsed: URL): string {
  const host = parsed.hostname.replace(/^www\./i, "");
  const segments = parsed.pathname
    .split("/")
    .map((s) => s.trim())
    .filter(Boolean);
  const last = segments[segments.length - 1];
  if (!last || /^\d+$/.test(last)) {
    if (host.includes("facebook.com")) return "Facebook Marketplace Van / Part Pin";
    if (host.includes("instagram.com")) return "Instagram Van Build Inspiration";
    return `${host} — Saved Build Pin`;
  }
  const cleaned = decodeURIComponent(last)
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return `${host} — Saved Build Pin`;
  return cleaned.replace(/\b[a-z]/g, (ch) => ch.toUpperCase()).slice(0, 130);
}

function extractMetaContent(html: string, keys: string[]): string | undefined {
  for (const key of keys) {
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const patterns = [
      new RegExp(
        `<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']+)["']`,
        "i"
      ),
      new RegExp(
        `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${escaped}["']`,
        "i"
      ),
    ];
    for (const re of patterns) {
      const m = html.match(re);
      if (m?.[1]) {
        const decoded = decodeHtmlEntities(m[1]);
        if (decoded) return decoded;
      }
    }
  }
  return undefined;
}

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url") ?? "";
  const parsed = isSafePublicUrl(rawUrl);

  if (!parsed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please paste a valid public https:// web link or image URL.",
      },
      { status: 400 }
    );
  }

  const host = parsed.hostname.replace(/^www\./i, "");
  const normalizedUrl = parsed.toString();

  // 1. Direct image URL shortcut (zero HTML scraping needed)
  if (DIRECT_IMAGE_RE.test(parsed.pathname)) {
    const title = humanizeSlugFromUrl(parsed);
    const body: LinkPreviewResponse = {
      ok: true,
      url: normalizedUrl,
      title,
      siteName: host,
      imageUrl: normalizedUrl.startsWith("https://") ? normalizedUrl : undefined,
      suggestedCategory: inferPinCategoryFromText(`${normalizedUrl} ${title}`),
    };
    return NextResponse.json(body);
  }

  // 2. Local StarryVan URL shortcut (instant zero-network resolution)
  if (host === "starryvan.com") {
    const modelMatch = parsed.pathname.match(/^\/models\/([a-z0-9-]+)/i);
    if (modelMatch) {
      const v = vans.find((item) => item.id === modelMatch[1]);
      if (v) {
        return NextResponse.json({
          ok: true,
          url: normalizedUrl,
          title: `${formatVanName(v.maker, v.name)} (${v.priceRange})`,
          siteName: "starryvan.com",
          priceLabel: v.priceRange,
          suggestedCategory: "van-listing",
        } satisfies LinkPreviewResponse);
      }
    }
    const builderMatch = parsed.pathname.match(/^\/builders\/([a-z0-9-]+)/i);
    if (builderMatch) {
      const b = BUILDERS.find((item) => item.slug === builderMatch[1]);
      if (b) {
        return NextResponse.json({
          ok: true,
          url: normalizedUrl,
          title: `${b.name} (${b.cityDisplay}) — ${b.role}`,
          siteName: "starryvan.com",
          imageUrl: "/images/heroes/pnw-builders-workshop-hero.webp",
          priceLabel: b.startingPriceHeadline,
          suggestedCategory: "builder-idea",
        } satisfies LinkPreviewResponse);
      }
    }
  }

  // 3. Time-boxed OpenGraph metadata unfurl with graceful fallback
  let title = humanizeSlugFromUrl(parsed);
  let siteName = host;
  let imageUrl: string | undefined;
  let priceLabel: string | undefined;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3200);

  try {
    const res = await fetch(normalizedUrl, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
        "User-Agent":
          "StarryVanGarageLinkPreview/1.0 (+https://starryvan.com/garage)",
      },
    });

    const contentType = res.headers.get("content-type")?.toLowerCase() ?? "";
    if (res.ok && contentType.startsWith("image/")) {
      imageUrl = normalizedUrl.startsWith("https://") ? normalizedUrl : undefined;
    } else if (res.ok && contentType.includes("html")) {
      const reader = res.body?.getReader();
      let html = "";
      if (reader) {
        const decoder = new TextDecoder();
        let bytesRead = 0;
        while (bytesRead < 98304) {
          const { done, value } = await reader.read();
          if (done || !value) break;
          bytesRead += value.byteLength;
          html += decoder.decode(value, { stream: true });
          if (/<\/head>/i.test(html)) break;
        }
        try {
          await reader.cancel();
        } catch {
          // ignore stream cancel
        }
      }

      const ogTitle = extractMetaContent(html, ["og:title", "twitter:title"]);
      const htmlTitleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const docTitle = htmlTitleMatch?.[1]
        ? decodeHtmlEntities(htmlTitleMatch[1])
        : undefined;

      const chosenTitle = ogTitle || docTitle;
      if (
        chosenTitle &&
        !/^(?:log in|sign in|just a moment|access denied|facebook)$/i.test(
          chosenTitle.trim()
        )
      ) {
        title = chosenTitle.slice(0, 150);
      }

      const ogSite = extractMetaContent(html, ["og:site_name"]);
      if (ogSite) siteName = ogSite.slice(0, 60);

      const rawImg = extractMetaContent(html, [
        "og:image:secure_url",
        "og:image",
        "twitter:image",
      ]);
      if (rawImg) {
        try {
          const resolvedImg = new URL(rawImg, normalizedUrl);
          if (resolvedImg.protocol === "https:") {
            imageUrl = resolvedImg.toString().slice(0, 600);
          }
        } catch {
          // ignore malformed og:image
        }
      }

      const rawPrice = extractMetaContent(html, [
        "product:price:amount",
        "og:price:amount",
      ]);
      if (rawPrice && /^\$?\d[\d,.]*$/.test(rawPrice.trim())) {
        const num = Number.parseFloat(rawPrice.replace(/[$,]/g, ""));
        if (Number.isFinite(num) && num > 0) {
          priceLabel = `$${num.toLocaleString("en-US")}`;
        }
      }
    }
  } catch {
    // Graceful fallback when sites block automated previews (e.g., FB Marketplace / Cloudflare)
  } finally {
    clearTimeout(timeout);
  }

  const body: LinkPreviewResponse = {
    ok: true,
    url: normalizedUrl,
    title,
    siteName,
    ...(imageUrl ? { imageUrl } : {}),
    ...(priceLabel ? { priceLabel } : {}),
    suggestedCategory: inferPinCategoryFromText(`${normalizedUrl} ${title}`),
  };

  return NextResponse.json(body, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
