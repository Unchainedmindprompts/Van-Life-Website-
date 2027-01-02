import { NextResponse, type NextRequest } from "next/server";
import { resolvePartnerRedirect } from "@/lib/partner-bot-shield";

export const dynamic = "force-dynamic";

function handleRedirect(
  request: NextRequest,
  partner: string,
  includeBody: boolean
): NextResponse {
  const resolution = resolvePartnerRedirect(
    partner,
    request.nextUrl.searchParams,
    request
  );

  console.info(
    JSON.stringify({
      event: "starryvan_partner_click",
      outcome: resolution.isBot ? "bot_shielded" : "human_tune_redirect",
      reason: resolution.reason,
      partner: resolution.partner,
      target: resolution.targetLabel,
      subId: resolution.subId,
      country: request.headers.get("x-vercel-ip-country") ?? "",
      secFetchSite: request.headers.get("sec-fetch-site") ?? "",
      referer: request.headers.get("referer") ?? "",
      hasProof: Boolean(
        request.nextUrl.searchParams.get("v") ||
          request.headers.get("cookie")?.includes("sv_pclk=")
      ),
    })
  );

  const headers = new Headers({
    Location: resolution.destinationUrl,
    "Cache-Control": "private, no-store, no-cache, must-revalidate",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "Referrer-Policy": "no-referrer-when-downgrade",
  });

  return new NextResponse(includeBody ? null : null, {
    status: 307,
    headers,
  });
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ partner: string }> }
) {
  const { partner } = await context.params;
  return handleRedirect(request, partner, true);
}

export async function HEAD(
  request: NextRequest,
  context: { params: Promise<{ partner: string }> }
) {
  const { partner } = await context.params;
  return handleRedirect(request, partner, false);
}
