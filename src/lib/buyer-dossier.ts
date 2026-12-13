import { INQUIRY_LIMITS, type ReferralChannel } from "./inquiry-validation";

export type BuyingTimeline =
  | "0-90-days"
  | "3-6-months"
  | "6-12-plus-months";

export type PurchasePath =
  | "new-in-stock"
  | "custom-build-slot"
  | "vetted-pre-owned"
  | "have-quote-to-audit";

export type ConciergeIntent =
  | "vetted-fulfillment-match"
  | "quote-sanity-check";

export type BuyerReadinessTier =
  | "Tier A (Ready 0–90d)"
  | "Tier B (3–6m)"
  | "Tier C (6–12m+ Radar)";

export const BUYING_TIMELINE_LABELS: Record<BuyingTimeline, string> = {
  "0-90-days": "0–90 Days (Ready Buying Window)",
  "3-6-months": "3–6 Months (Narrowing & Build-Slot Window)",
  "6-12-plus-months": "6–12+ Months (Early Research & Alert Radar)",
};

export const BUYING_TIMELINE_SHORT_LABELS: Record<BuyingTimeline, string> = {
  "0-90-days": "0–90 Days",
  "3-6-months": "3–6 Months",
  "6-12-plus-months": "6–12+ Months",
};

export const PURCHASE_PATH_LABELS: Record<PurchasePath, string> = {
  "new-in-stock": "New Turnkey / In-Stock",
  "custom-build-slot": "2026–2027 Custom Build Slot",
  "vetted-pre-owned": "Vetted Pre-Owned Rig",
  "have-quote-to-audit":
    "Have a Dealer Quote / Specific Rig to Sanity-Check",
};

export const PURCHASE_PATH_SHORT_LABELS: Record<PurchasePath, string> = {
  "new-in-stock": "New Stock",
  "custom-build-slot": "Custom Build Slot",
  "vetted-pre-owned": "Vetted Pre-Owned",
  "have-quote-to-audit": "I Have a Quote / Listing URL",
};

export const CONCIERGE_INTENT_LABELS: Record<ConciergeIntent, string> = {
  "vetted-fulfillment-match":
    "Match With Vetted No-Games Dealer / Open Build Slot",
  "quote-sanity-check": "5-Point Quote, Street-Price & Payload Sanity Check",
};

export function resolveBuyingTimeline(
  raw: string | null | undefined
): BuyingTimeline | null {
  if (!raw) return null;
  const lower = raw.trim().toLowerCase();
  if (
    lower === "0-90-days" ||
    lower === "0-90" ||
    lower === "ready" ||
    lower === "now" ||
    lower.includes("90") ||
    lower.includes("30") ||
    lower.includes("60")
  ) {
    return "0-90-days";
  }
  if (
    lower === "3-6-months" ||
    lower === "3-6" ||
    lower.includes("3-6") ||
    lower.includes("3–6")
  ) {
    return "3-6-months";
  }
  if (
    lower === "6-12-plus-months" ||
    lower === "6-12" ||
    lower === "6+" ||
    lower === "12+" ||
    lower.includes("6-12") ||
    lower.includes("6–12") ||
    lower.includes("radar") ||
    lower.includes("research")
  ) {
    return "6-12-plus-months";
  }
  return null;
}

export function resolvePurchasePath(
  raw: string | null | undefined
): PurchasePath | null {
  if (!raw) return null;
  const lower = raw.trim().toLowerCase();
  if (
    lower === "have-quote-to-audit" ||
    lower === "quote" ||
    lower === "sanity-check" ||
    lower.includes("quote") ||
    lower.includes("audit") ||
    lower.includes("listing")
  ) {
    return "have-quote-to-audit";
  }
  if (
    lower === "custom-build-slot" ||
    lower === "build-slot" ||
    lower === "slot" ||
    lower === "custom" ||
    lower.includes("slot") ||
    lower.includes("custom")
  ) {
    return "custom-build-slot";
  }
  if (
    lower === "vetted-pre-owned" ||
    lower === "pre-owned" ||
    lower === "used" ||
    lower === "turnkey-used" ||
    lower.includes("used") ||
    lower.includes("pre-owned")
  ) {
    return "vetted-pre-owned";
  }
  if (
    lower === "new-in-stock" ||
    lower === "new" ||
    lower === "in-stock" ||
    lower === "stock" ||
    lower.includes("new") ||
    lower.includes("stock")
  ) {
    return "new-in-stock";
  }
  return null;
}

export function resolveConciergeIntent(
  raw: string | null | undefined
): ConciergeIntent | null {
  if (!raw) return null;
  const lower = raw.trim().toLowerCase();
  if (
    lower === "quote-sanity-check" ||
    lower === "quote" ||
    lower === "sanity-check" ||
    lower.includes("quote") ||
    lower.includes("sanity") ||
    lower.includes("audit")
  ) {
    return "quote-sanity-check";
  }
  if (
    lower === "vetted-fulfillment-match" ||
    lower === "fulfillment" ||
    lower === "stock" ||
    lower === "match" ||
    lower.includes("vetted") ||
    lower.includes("slot") ||
    lower.includes("stock")
  ) {
    return "vetted-fulfillment-match";
  }
  return null;
}

export function scoreBuyerReadinessTier(
  timeline: BuyingTimeline,
  path: PurchasePath
): BuyerReadinessTier {
  if (path === "have-quote-to-audit" || timeline === "0-90-days") {
    return "Tier A (Ready 0–90d)";
  }
  if (timeline === "3-6-months") {
    return "Tier B (3–6m)";
  }
  return "Tier C (6–12m+ Radar)";
}

export function isPhoneEligibleForConcierge(
  timeline: BuyingTimeline,
  path: PurchasePath
): boolean {
  return timeline === "0-90-days" || path === "have-quote-to-audit";
}

function cleanLine(raw: string | null | undefined, maxLen: number): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\b(?:javascript|data|vbscript|file):/gi, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function cleanNotes(raw: string | null | undefined, maxLen: number): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g, "")
    .replace(/\b(?:javascript|data|vbscript|file):/gi, "")
    .trim()
    .slice(0, maxLen);
}

export interface BuyerDossierInput {
  intent?: ConciergeIntent;
  timeline: BuyingTimeline;
  path: PurchasePath;
  targetModels: string[];
  configuredStreetBand?: string;
  selectedAddOns?: string[];
  quizEngineeringProfile?: string[];
  garageProfileChips?: string[];
  budgetBand?: string;
  buyerName?: string;
  buyerEmail?: string;
  stateOrZip?: string;
  phone?: string;
  notes?: string;
  sourceRoute: string;
  via?: ReferralChannel;
  timestampIso?: string;
}

export function formatBuyerDossierMessage(input: BuyerDossierInput): string {
  const tier = scoreBuyerReadinessTier(input.timeline, input.path);
  const resolvedIntent: ConciergeIntent =
    input.intent ??
    (input.path === "have-quote-to-audit"
      ? "quote-sanity-check"
      : "vetted-fulfillment-match");
  const via: ReferralChannel =
    input.via === "agent" || input.via === "webmcp" ? input.via : "direct";
  const timestamp = cleanLine(input.timestampIso, 40) || new Date().toISOString();

  const models = input.targetModels
    .map((m) => cleanLine(m, 120))
    .filter(Boolean);
  const addOns = (input.selectedAddOns ?? [])
    .map((a) => cleanLine(a, 140))
    .filter(Boolean);
  const quizLines = (input.quizEngineeringProfile ?? [])
    .map((q) => cleanLine(q, 200))
    .filter(Boolean);
  const garageChips = (input.garageProfileChips ?? [])
    .map((c) => cleanLine(c, 100))
    .filter(Boolean);

  const cleanStreetBand = cleanLine(input.configuredStreetBand, 140);
  const cleanBudget = cleanLine(input.budgetBand, 120);
  const cleanName = cleanLine(input.buyerName, 120);
  const cleanEmail = cleanLine(input.buyerEmail, 254);
  const cleanStateZip = cleanLine(input.stateOrZip, 40);
  const cleanPhone = isPhoneEligibleForConcierge(input.timeline, input.path)
    ? cleanLine(input.phone, 32)
    : "";
  const cleanSource = cleanLine(input.sourceRoute, 140) || "/";
  const cleanedNotes = cleanNotes(input.notes, 1400);

  const lines: string[] = [
    "STARRYVAN 1-PAGE BUYER DOSSIER (100% FREE · BUYER-SIDE · ZERO DEALER CRM SPAM)",
    "──────────────────────────────────────────────────────────────────────────────",
    `Readiness Tier: ${tier}`,
    `Concierge Intent: ${CONCIERGE_INTENT_LABELS[resolvedIntent]}`,
    `Target Models: ${models.length > 0 ? models.join(" | ") : "Open / Comparing Verified Pool"}`,
    `Purchase Path: ${PURCHASE_PATH_LABELS[input.path]}`,
    `Buying Window: ${BUYING_TIMELINE_LABELS[input.timeline]}`,
  ];

  if (cleanBudget) {
    lines.push(`Budget Band: ${cleanBudget}`);
  }
  if (cleanStreetBand) {
    lines.push(`Configured Street-Price Band: ${cleanStreetBand}`);
  }
  if (addOns.length > 0) {
    lines.push(`Selected Trail-Ready Add-Ons: ${addOns.join("; ")}`);
  }
  if (quizLines.length > 0) {
    lines.push("11-Step Engineering & Spec Profile:");
    for (const item of quizLines) {
      lines.push(`  - ${item}`);
    }
  }
  if (garageChips.length > 0) {
    lines.push(`Saved My Van Garage Profile: ${garageChips.join(" · ")}`);
  }

  lines.push("──────────────────────────────────────────────────────────────────────────────");
  if (cleanName) {
    lines.push(`Buyer Name: ${cleanName}`);
  }
  if (cleanEmail) {
    lines.push(`Reply Email: ${cleanEmail}`);
  }
  lines.push(`State / ZIP: ${cleanStateZip || "Not provided"}`);
  lines.push(
    `Optional Phone: ${cleanPhone ? `${cleanPhone} (0–90d / Quote Audit opt-in)` : "Email-only (no phone calls)"}`
  );
  lines.push(
    `Buyer Notes / Quote Link: ${cleanedNotes || "No additional quote link or notes provided."}`
  );
  lines.push(`Source Route: ${cleanSource}`);
  lines.push(`Referral Channel: ${via}`);
  lines.push(`Timestamp (UTC): ${timestamp}`);

  const joined = lines.join("\n");
  if (joined.length <= INQUIRY_LIMITS.message) {
    return joined;
  }
  return joined.slice(0, INQUIRY_LIMITS.message - 3) + "...";
}
