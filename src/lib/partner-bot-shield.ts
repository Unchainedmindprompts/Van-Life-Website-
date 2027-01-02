import { ORIGIN } from "./business";
import {
  ROAMLY_LANDING_URL_IDS,
  buildOutdoorsyCleanUrl,
  buildOutdoorsyTuneDirectUrl,
  buildRoamlyCleanUrl,
  buildRoamlyTuneDirectUrl,
  sanitizePartnerSubId,
  type RoamlyProductTarget,
} from "./ownership-partners";
import {
  PARTNER_CLICK_QUERY_PARAM,
  hasValidPartnerClickProof,
} from "./partner-click-proof";

const KNOWN_BOT_UA_RE =
  /(?:bot\b|crawler|spider|slurp|archiver|indexer|headlesschrome|phantomjs|playwright|puppeteer|selenium|webdriver|prefetch-proxy|chrome-privacy-preserving|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|statuscake|datadog|newrelic|ahrefs|semrush|mj12|dotbot|rogerbot|screaming\s*frog|sitebulb|deepcrawl|lumar|bytespider|petalbot|yandex|baiduspider|sogou|duckduck|duckassist|gptbot|oai-searchbot|chatgpt-user|claudebot|claude-web|claude-user|claude-searchbot|anthropic-ai|perplexity|cohere-ai|amazonbot|applebot|googleother|google-extended|google-inspectiontool|storebot-google|adsbot-google|mediapartners-google|apis-google|feedfetcher-google|google-read-aloud|google-safety|facebookexternalhit|facebot|meta-externalagent|meta-webindexer|twitterbot|linkedinbot|slackbot|discordbot|telegrambot|whatsapp|pinterest|embedly|quora\s*link\s*preview|vkshare|w3c_validator|ccbot|diffbot|omgili|youbot|exasearch|exauser|shapbot|brightbot|python-requests|python-httpx|aiohttp|go-http-client|axios|undici|node-fetch|okhttp|scrapy|colly|curl-impersonate|\bcompatible;|\+https?:\/\/)/i;

const BROWSER_ENGINE_RE = /(?:AppleWebKit|Gecko|Firefox)\//i;
const ALLOWED_TUNE_COUNTRIES = new Set(["US", "CA"]);
const DESKTOP_OR_ANDROID_CHROME_RE = /\bChrome\/(\d+)\./;

function isAllowedPartnerReferer(rawReferer: string | null): boolean {
  if (!rawReferer || rawReferer.trim().length === 0) {
    // Expected for normal clicks because all /go/* links carry rel="sponsored noopener noreferrer".
    return true;
  }
  try {
    const host = new URL(rawReferer).hostname.toLowerCase();
    return (
      host === "starryvan.com" ||
      host === "www.starryvan.com" ||
      host.endsWith(".vercel.app") ||
      host === "localhost" ||
      host === "127.0.0.1"
    );
  } catch {
    return false;
  }
}

export interface PartnerClickClassification {
  isBot: boolean;
  reason:
    | "human_browser"
    | "non_get_method"
    | "prefetch_or_preview_header"
    | "platform_bot_header"
    | "non_target_country"
    | "external_referer"
    | "forged_sec_fetch_referer"
    | "invalid_sec_fetch"
    | "non_html_accept"
    | "missing_or_non_mozilla_ua"
    | "known_bot_ua"
    | "missing_browser_engine"
    | "spoofed_ua_missing_sec_fetch"
    | "missing_human_click_proof";
}

export interface PartnerClickProofCheckOptions {
  subId?: string;
  proofParam?: string | null;
  nowSec?: number;
}

export interface RequestLike {
  method: string;
  headers: {
    get(name: string): string | null;
  };
}

/**
 * Classifies an inbound `/go/[partner]` click so crawlers, AI indexers, social link
 * previewers, `HEAD` verifiers, prefetch proxies, non-North-American proxy scrapers,
 * and spoofed-UA HTTP clients never hit Tune (`go2cloud.org`).
 */
export function classifyPartnerClickRequest(
  req: RequestLike,
  proofOptions?: PartnerClickProofCheckOptions
): PartnerClickClassification {
  if (req.method.toUpperCase() !== "GET") {
    return { isBot: true, reason: "non_get_method" };
  }

  const purposeHeaders = [
    req.headers.get("sec-purpose"),
    req.headers.get("purpose"),
    req.headers.get("x-purpose"),
    req.headers.get("x-moz"),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (
    purposeHeaders.includes("prefetch") ||
    purposeHeaders.includes("preview") ||
    req.headers.get("next-router-prefetch") !== null ||
    req.headers.get("x-middleware-prefetch") !== null
  ) {
    return { isBot: true, reason: "prefetch_or_preview_header" };
  }

  const vercelBot =
    req.headers.get("x-vercel-bot-name") || req.headers.get("x-known-bot");
  if (vercelBot && vercelBot.trim().length > 0) {
    return { isBot: true, reason: "platform_bot_header" };
  }

  const country = (req.headers.get("x-vercel-ip-country") ?? "")
    .trim()
    .toUpperCase();
  if (country.length > 0 && !ALLOWED_TUNE_COUNTRIES.has(country)) {
    return { isBot: true, reason: "non_target_country" };
  }

  const rawReferer = req.headers.get("referer");
  if (!isAllowedPartnerReferer(rawReferer)) {
    return { isBot: true, reason: "external_referer" };
  }

  const secFetchMode = req.headers.get("sec-fetch-mode")?.trim().toLowerCase();
  if (secFetchMode && secFetchMode !== "navigate") {
    return { isBot: true, reason: "invalid_sec_fetch" };
  }

  const secFetchSite = req.headers.get("sec-fetch-site")?.trim().toLowerCase();
  if (secFetchSite === "cross-site") {
    return { isBot: true, reason: "invalid_sec_fetch" };
  }

  // Real browsers never send Sec-Fetch-Site: none alongside a non-empty Referer;
  // residential proxy scrapers forging Referer: https://starryvan.com/ routinely do.
  if (secFetchSite === "none" && rawReferer && rawReferer.trim().length > 0) {
    return { isBot: true, reason: "forged_sec_fetch_referer" };
  }

  const secFetchDest = req.headers.get("sec-fetch-dest")?.trim().toLowerCase();
  if (
    secFetchDest &&
    secFetchDest !== "document" &&
    secFetchDest !== "empty"
  ) {
    return { isBot: true, reason: "invalid_sec_fetch" };
  }

  const accept = req.headers.get("accept")?.toLowerCase();
  if (
    accept &&
    !accept.includes("text/html") &&
    !accept.includes("application/xhtml+xml")
  ) {
    return { isBot: true, reason: "non_html_accept" };
  }

  const ua = (req.headers.get("user-agent") ?? "").trim();
  if (ua.length < 20 || !ua.startsWith("Mozilla/5.0")) {
    return { isBot: true, reason: "missing_or_non_mozilla_ua" };
  }

  if (KNOWN_BOT_UA_RE.test(ua)) {
    return { isBot: true, reason: "known_bot_ua" };
  }

  if (!BROWSER_ENGINE_RE.test(ua)) {
    return { isBot: true, reason: "missing_browser_engine" };
  }

  // Real desktop/Android Chromium >= 80 always sends Sec-Fetch-Mode on top-level
  // navigations; HTTP scrapers spoofing a modern Chrome UA omit it.
  const chromeMatch = DESKTOP_OR_ANDROID_CHROME_RE.exec(ua);
  if (
    chromeMatch &&
    Number(chromeMatch[1]) >= 80 &&
    !/\bCriOS\//i.test(ua) &&
    !/;\s*wv\)/i.test(ua) &&
    !secFetchMode
  ) {
    return { isBot: true, reason: "spoofed_ua_missing_sec_fetch" };
  }

  if (
    !hasValidPartnerClickProof({
      subId: proofOptions?.subId ?? "starryvan",
      proofParam: proofOptions?.proofParam ?? null,
      cookieHeader: req.headers.get("cookie"),
      nowSec: proofOptions?.nowSec,
    })
  ) {
    return { isBot: true, reason: "missing_human_click_proof" };
  }

  return { isBot: false, reason: "human_browser" };
}

function isRoamlyProductTarget(val: string): val is RoamlyProductTarget {
  return Object.prototype.hasOwnProperty.call(ROAMLY_LANDING_URL_IDS, val);
}

function sanitizeKeywords(raw: string | null): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw.replace(/[^\w\s.'"-]/g, " ").replace(/\s+/g, " ").trim();
  return cleaned ? cleaned.slice(0, 80) : undefined;
}

export interface PartnerRedirectResolution {
  partner: "roamly" | "outdoorsy" | "unknown";
  targetLabel: string;
  subId: string;
  isBot: boolean;
  reason: PartnerClickClassification["reason"];
  destinationUrl: string;
}

/**
 * Resolves `/go/[partner]` strictly against allowlisted partner targets (zero open-redirect
 * surface). Verified human clicks forward to Tune (`go2cloud.org`); automated probes
 * forward to clean canonical partner pages (`roamly.com` / `outdoorsy.com`).
 */
export function resolvePartnerRedirect(
  partnerParam: string,
  searchParams: URLSearchParams,
  req: RequestLike
): PartnerRedirectResolution {
  const partnerNormalized = partnerParam.trim().toLowerCase();
  const subId = sanitizePartnerSubId(searchParams.get("sub") ?? "starryvan");
  const classification = classifyPartnerClickRequest(req, {
    subId,
    proofParam: searchParams.get(PARTNER_CLICK_QUERY_PARAM),
  });

  if (partnerNormalized === "roamly") {
    const rawProduct = (searchParams.get("p") ?? "rv-insurance").trim().toLowerCase();
    const product: RoamlyProductTarget = isRoamlyProductTarget(rawProduct)
      ? rawProduct
      : "rv-insurance";

    const destinationUrl = classification.isBot
      ? buildRoamlyCleanUrl(product)
      : buildRoamlyTuneDirectUrl(product, subId);

    return {
      partner: "roamly",
      targetLabel: product,
      subId,
      isBot: classification.isBot,
      reason: classification.reason,
      destinationUrl,
    };
  }

  if (partnerNormalized === "outdoorsy") {
    const rawMode = (searchParams.get("m") ?? "search").trim().toLowerCase();
    const mode: "search" | "list-your-rv" =
      rawMode === "list-your-rv" ? "list-your-rv" : "search";
    const keywords = mode === "search" ? sanitizeKeywords(searchParams.get("kw")) : undefined;

    const destinationUrl = classification.isBot
      ? buildOutdoorsyCleanUrl({ mode, keywords })
      : buildOutdoorsyTuneDirectUrl({ mode, keywords, subId });

    return {
      partner: "outdoorsy",
      targetLabel: keywords ? `${mode}:${keywords}` : mode,
      subId,
      isBot: classification.isBot,
      reason: classification.reason,
      destinationUrl,
    };
  }

  return {
    partner: "unknown",
    targetLabel: "fallback",
    subId,
    isBot: classification.isBot,
    reason: classification.reason,
    destinationUrl: `${ORIGIN}/for-sale`,
  };
}
