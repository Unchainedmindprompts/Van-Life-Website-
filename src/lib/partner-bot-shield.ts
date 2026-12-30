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

const KNOWN_BOT_UA_RE =
  /(?:bot\b|crawler|spider|slurp|archiver|indexer|headlesschrome|phantomjs|playwright|puppeteer|selenium|webdriver|prefetch-proxy|chrome-privacy-preserving|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|statuscake|datadog|newrelic|ahrefs|semrush|mj12|dotbot|rogerbot|screaming\s*frog|sitebulb|deepcrawl|lumar|bytespider|petalbot|yandex|baiduspider|sogou|duckduck|duckassist|gptbot|oai-searchbot|chatgpt-user|claudebot|claude-web|claude-user|claude-searchbot|anthropic-ai|perplexity|cohere-ai|amazonbot|applebot|googleother|google-extended|google-inspectiontool|storebot-google|adsbot-google|mediapartners-google|apis-google|feedfetcher-google|google-read-aloud|google-safety|facebookexternalhit|facebot|meta-externalagent|meta-webindexer|twitterbot|linkedinbot|slackbot|discordbot|telegrambot|whatsapp|pinterest|embedly|quora\s*link\s*preview|vkshare|w3c_validator|ccbot|diffbot|omgili|youbot|exasearch|exauser|shapbot|brightbot|\bcompatible;|\+https?:\/\/)/i;

const BROWSER_ENGINE_RE = /(?:AppleWebKit|Gecko|Firefox)\//i;

export interface PartnerClickClassification {
  isBot: boolean;
  reason:
    | "human_browser"
    | "non_get_method"
    | "prefetch_or_preview_header"
    | "platform_bot_header"
    | "missing_or_non_mozilla_ua"
    | "known_bot_ua"
    | "missing_browser_engine";
}

export interface RequestLike {
  method: string;
  headers: {
    get(name: string): string | null;
  };
}

/**
 * Classifies an inbound `/go/[partner]` click so crawlers, AI indexers, social link
 * previewers, `HEAD` verifiers, and prefetch proxies never hit Tune (`go2cloud.org`).
 */
export function classifyPartnerClickRequest(
  req: RequestLike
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
  const classification = classifyPartnerClickRequest(req);
  const subId = sanitizePartnerSubId(searchParams.get("sub") ?? "starryvan");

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
