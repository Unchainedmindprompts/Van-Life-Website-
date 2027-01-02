/**
 * Lightweight, dependency-free first-party human-click proof for `/go/[partner]`.
 *
 * Static SSR HTML and `.md` mirrors render clean `/go/roamly` and `/go/outdoorsy`
 * URLs without any `v=` token or `sv_pclk` cookie. When a real human interacts with
 * a partner button in the browser (trusted pointer, touch, keyboard, or assistive
 * click event), `<PartnerClickVerifier />` stamps both a short-lived first-party
 * cookie (`sv_pclk`, scoped to `/go`) and a time-bounded `v=` signature parameter.
 *
 * Automated HTML/Markdown link scrapers—even those routing through U.S. or Canadian
 * residential proxy IPs with spoofed Chrome headers—lack both signals and are
 * cleanly deflected to canonical `roamly.com` / `outdoorsy.com` pages without
 * polluting Tune (`go2cloud.org`) click analytics.
 */

export const PARTNER_CLICK_COOKIE_NAME = "sv_pclk";
export const PARTNER_CLICK_QUERY_PARAM = "v";
export const PARTNER_CLICK_COOKIE_SCOPE = "cookie";
export const PARTNER_CLICK_MAX_AGE_SEC = 600;
const PARTNER_CLICK_MAX_FUTURE_SKEW_SEC = 120;
const PROOF_SALT = "sv-pclk-v3-3143";

export function normalizeClickSubId(raw: string | null | undefined): string {
  if (!raw) return "starryvan";
  return (
    raw
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 64) || "starryvan"
  );
}

function computeProofHash32(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  // Murmur3 avalanche finalizer
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

export function createPartnerClickProof(
  scope: string,
  nowSec = Math.floor(Date.now() / 1000)
): string {
  const cleanScope =
    scope === PARTNER_CLICK_COOKIE_SCOPE
      ? PARTNER_CLICK_COOKIE_SCOPE
      : normalizeClickSubId(scope);
  const ts = Math.floor(nowSec);
  const sig = computeProofHash32(`${PROOF_SALT}|${cleanScope}|${ts}`);
  return `${ts.toString(36)}.${sig.toString(36)}`;
}

export function verifyPartnerClickProofToken(
  token: string | null | undefined,
  expectedScope: string,
  nowSec = Math.floor(Date.now() / 1000)
): boolean {
  if (!token) return false;
  const trimmed = token.trim();
  const dotIdx = trimmed.indexOf(".");
  if (dotIdx <= 0 || dotIdx === trimmed.length - 1) return false;

  const tsPart = trimmed.slice(0, dotIdx);
  if (!/^[0-9a-z]+$/.test(tsPart)) return false;

  const ts = Number.parseInt(tsPart, 36);
  if (!Number.isFinite(ts) || ts <= 0) return false;

  const ageSec = Math.floor(nowSec) - ts;
  if (
    ageSec < -PARTNER_CLICK_MAX_FUTURE_SKEW_SEC ||
    ageSec > PARTNER_CLICK_MAX_AGE_SEC
  ) {
    return false;
  }

  return createPartnerClickProof(expectedScope, ts) === trimmed;
}

export function extractCookieValue(
  cookieHeader: string | null | undefined,
  cookieName: string
): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const eqIdx = part.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = part.slice(0, eqIdx).trim();
    if (key === cookieName) {
      return part.slice(eqIdx + 1).trim();
    }
  }
  return null;
}

export function hasValidPartnerClickProof(options: {
  subId: string;
  proofParam?: string | null;
  cookieHeader?: string | null;
  nowSec?: number;
}): boolean {
  const nowSec = options.nowSec ?? Math.floor(Date.now() / 1000);
  const cleanSubId = normalizeClickSubId(options.subId);

  if (verifyPartnerClickProofToken(options.proofParam, cleanSubId, nowSec)) {
    return true;
  }

  const cookieToken = extractCookieValue(
    options.cookieHeader,
    PARTNER_CLICK_COOKIE_NAME
  );
  if (!cookieToken) return false;

  return (
    verifyPartnerClickProofToken(
      cookieToken,
      PARTNER_CLICK_COOKIE_SCOPE,
      nowSec
    ) || verifyPartnerClickProofToken(cookieToken, cleanSubId, nowSec)
  );
}
