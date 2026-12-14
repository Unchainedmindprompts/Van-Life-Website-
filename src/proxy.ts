import { NextResponse, type NextRequest } from "next/server";
import { ORIGIN } from "./lib/business";
import { getListingByShortCode } from "./lib/listings";
import {
  DISCOVERY_LINK_HEADER,
  HTML_VARY_HEADER,
  isNegotiablePath,
  prefersMarkdown,
} from "./lib/markdown-negotiation";

export { DISCOVERY_LINK_HEADER, HTML_VARY_HEADER };

const REDIRECT_HOSTS = new Set(["www.starryvan.com"]);

export async function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase();
  if (host && REDIRECT_HOSTS.has(host)) {
    const url = new URL(
      request.nextUrl.pathname + request.nextUrl.search,
      ORIGIN
    );
    return NextResponse.redirect(url, 308);
  }

  const { pathname } = request.nextUrl;

  if (pathname === "/blog/sprinter-vs-transit-vs-promaster") {
    return NextResponse.redirect(
      new URL(
        `/blog/promaster-vs-sprinter-vs-transit-class-b${request.nextUrl.search}`,
        ORIGIN
      ),
      308
    );
  }
  if (pathname === "/blog/sprinter-vs-transit-vs-promaster.md") {
    return NextResponse.redirect(
      new URL(
        `/blog/promaster-vs-sprinter-vs-transit-class-b.md${request.nextUrl.search}`,
        ORIGIN
      ),
      308
    );
  }

  // Short-link redirects for Facebook Marketplace Photo #2 Spec Cards (`/v/[code]`)
  if (pathname === "/v" || pathname.startsWith("/v/")) {
    const code = pathname.slice("/v/".length).replace(/\/+$/, "").trim();
    if (code.toLowerCase() === "demo") {
      return NextResponse.redirect(`${ORIGIN}/sell#live-listing-preview`, 308);
    }
    if (code) {
      const matched = getListingByShortCode(code);
      if (matched) {
        return NextResponse.redirect(
          `${ORIGIN}/for-sale/${matched.slug}`,
          308
        );
      }
    }
    return NextResponse.redirect(`${ORIGIN}/for-sale`, 307);
  }

  const method = request.method;
  const negotiate = isNegotiablePath(pathname);

  if ((method === "GET" || method === "HEAD") && negotiate) {
    const wantsMd =
      pathname.endsWith(".md") ||
      prefersMarkdown(request.headers.get("accept"));
    if (wantsMd) {
      const { renderMarkdownForPath } = await import("./lib/markdown");
      const result = renderMarkdownForPath(
        pathname,
        request.nextUrl.searchParams
      );
      const headers = new Headers({
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
        Link: DISCOVERY_LINK_HEADER,
      });
      if (result.robots) {
        headers.set("X-Robots-Tag", result.robots);
      }
      return new NextResponse(method === "HEAD" ? null : result.body, {
        status: result.status,
        headers,
      });
    }
  }

  const response = NextResponse.next();
  if (negotiate) {
    response.headers.set("Vary", HTML_VARY_HEADER);
    response.headers.set("Link", DISCOVERY_LINK_HEADER);
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|images|favicon\\.ico|icon\\.png|apple-icon\\.png|logo\\.png|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt|agent\\.json|agents\\.json).*)",
  ],
};
