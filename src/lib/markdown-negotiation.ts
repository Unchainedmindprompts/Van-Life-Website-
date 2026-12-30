import { ORIGIN } from "./business";

export const DISCOVERY_LINK_HEADER = `<${ORIGIN}/llms.txt>; rel="llms-txt", <${ORIGIN}/.well-known/agent.json>; rel="service-desc"`;

export const HTML_VARY_HEADER =
  "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept";

const NON_NEGOTIATED_EXT =
  /\.(?:png|jpe?g|webp|avif|svg|gif|mp4|webm|pdf|xml|json|txt|css|js|mjs|ico|woff2?|map|webmanifest)$/i;

export function isNegotiablePath(pathname: string): boolean {
  if (
    pathname.startsWith("/api/") ||
    pathname === "/api" ||
    pathname === "/go" ||
    pathname.startsWith("/go/") ||
    pathname === "/v" ||
    pathname.startsWith("/v/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/.well-known/") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  ) {
    return false;
  }
  if (pathname.endsWith(".md")) return true;
  return !NON_NEGOTIATED_EXT.test(pathname);
}

/**
 * RFC 9110 `Accept` header quality-weight parser for `text/markdown`.
 */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  let mdQ = -1;
  let mdPos = Infinity;
  let htmlQ = -1;
  let htmlPos = Infinity;

  const ranges = acceptHeader.split(",");
  for (let i = 0; i < ranges.length; i++) {
    const parts = ranges[i]
      .trim()
      .split(";")
      .map((s) => s.trim());
    const mediaType = parts[0]?.toLowerCase();
    if (!mediaType) continue;
    let q = 1;
    for (let j = 1; j < parts.length; j++) {
      const [k, v] = parts[j].split("=").map((s) => s.trim());
      if (k?.toLowerCase() === "q" && v !== undefined) {
        const parsed = Number.parseFloat(v);
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (mediaType === "text/markdown" || mediaType === "text/x-markdown") {
      if (q > mdQ) {
        mdQ = q;
        mdPos = i;
      }
    } else if (
      mediaType === "text/html" ||
      mediaType === "application/xhtml+xml"
    ) {
      if (q > htmlQ) {
        htmlQ = q;
        htmlPos = i;
      }
    }
  }

  if (mdQ <= 0) return false;
  if (htmlQ < 0) return true;
  if (mdQ > htmlQ) return true;
  if (mdQ === htmlQ) return mdPos < htmlPos;
  return false;
}
