import {
  resolveBuyingTimeline,
  resolveConciergeIntent,
  resolvePurchasePath,
  scoreBuyerReadinessTier,
  type BuyingTimeline,
  type ConciergeIntent,
  type PurchasePath,
} from "./buyer-dossier";
import { BUILDERS, getBuilderBySlug } from "./builders";
import { ORIGIN } from "./business";
import type { InquiryTopic, ReferralChannel } from "./inquiry-validation";
import {
  calculatePayloadPlan,
  getPayloadProfile,
  PAYLOAD_PROFILES,
} from "./payload-calculator";
import {
  buildChassisAssessment,
  buildPetAssessment,
  buildPowertrainAssessment,
  buildReasons,
  rankVans,
  type VehicleScope,
} from "./quiz";
import { formatVanName, vans } from "./vans";

export type BuilderInterestOption =
  | "Turnkey / In-Stock Availability"
  | "2026–2027 Custom Build Slot"
  | "Bring-Your-Own-Van Upfit / Electrical"
  | "Spec Sheet & Financing Comparison Question";

export type BuilderPlatformOption =
  | "Sprinter 144 AWD"
  | "Sprinter 170 / 170 EXT AWD"
  | "Ford Transit 148 AWD"
  | "4x4 Truck / Cutaway / Undecided";

export type BuilderInterestSlug =
  | "turnkey"
  | "custom-slot"
  | "byov-upfit"
  | "spec-comparison";

export type BuilderPlatformSlug =
  | "sprinter-144-awd"
  | "sprinter-170-awd"
  | "transit-148-awd"
  | "truck-or-undecided";

const INTEREST_BY_SLUG: Record<BuilderInterestSlug, BuilderInterestOption> = {
  turnkey: "Turnkey / In-Stock Availability",
  "custom-slot": "2026–2027 Custom Build Slot",
  "byov-upfit": "Bring-Your-Own-Van Upfit / Electrical",
  "spec-comparison": "Spec Sheet & Financing Comparison Question",
};

const PLATFORM_BY_SLUG: Record<BuilderPlatformSlug, BuilderPlatformOption> = {
  "sprinter-144-awd": "Sprinter 144 AWD",
  "sprinter-170-awd": "Sprinter 170 / 170 EXT AWD",
  "transit-148-awd": "Ford Transit 148 AWD",
  "truck-or-undecided": "4x4 Truck / Cutaway / Undecided",
};

const ALLOWED_CONTACT_TOPICS = new Set<InquiryTopic>([
  "general",
  "comparison-request",
  "spec-correction",
  "used-van-alert",
  "builder-press",
  "builder-intro",
  "buyer-concierge",
]);

function sanitizeSingleLine(raw: string | null | undefined, maxLen: number): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function sanitizeMultiLine(raw: string | null | undefined, maxLen: number): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g, "")
    .replace(/\b(?:javascript|data|vbscript|file):/gi, "")
    .trim()
    .slice(0, maxLen);
}

function firstParam(params: URLSearchParams, keys: readonly string[]): string | null {
  for (const key of keys) {
    const val = params.get(key);
    if (val && val.trim() !== "") return val;
  }
  return null;
}

export function resolveBuilderInterest(
  raw: string | null | undefined
): BuilderInterestOption | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const lower = trimmed.toLowerCase();
  if (lower in INTEREST_BY_SLUG) {
    return INTEREST_BY_SLUG[lower as BuilderInterestSlug];
  }
  for (const val of Object.values(INTEREST_BY_SLUG)) {
    if (val.toLowerCase() === lower) return val;
  }
  if (lower.includes("slot") || lower.includes("custom")) {
    return "2026–2027 Custom Build Slot";
  }
  if (lower.includes("upfit") || lower.includes("byov") || lower.includes("bring")) {
    return "Bring-Your-Own-Van Upfit / Electrical";
  }
  if (lower.includes("spec") || lower.includes("financ") || lower.includes("compar")) {
    return "Spec Sheet & Financing Comparison Question";
  }
  if (lower.includes("turnkey") || lower.includes("stock")) {
    return "Turnkey / In-Stock Availability";
  }
  return null;
}

export function resolveBuilderPlatform(
  raw: string | null | undefined
): BuilderPlatformOption | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const lower = trimmed.toLowerCase();
  if (lower in PLATFORM_BY_SLUG) {
    return PLATFORM_BY_SLUG[lower as BuilderPlatformSlug];
  }
  for (const val of Object.values(PLATFORM_BY_SLUG)) {
    if (val.toLowerCase() === lower) return val;
  }
  if (lower.includes("170")) return "Sprinter 170 / 170 EXT AWD";
  if (lower.includes("144") || lower === "sprinter") return "Sprinter 144 AWD";
  if (lower.includes("transit") || lower === "ford") return "Ford Transit 148 AWD";
  if (
    lower.includes("truck") ||
    lower.includes("promaster") ||
    lower.includes("undecided")
  ) {
    return "4x4 Truck / Cutaway / Undecided";
  }
  return null;
}

export interface ParsedBuilderPrefill {
  name: string;
  email: string;
  interestType: BuilderInterestOption | null;
  chassisPref: BuilderPlatformOption | null;
  notes: string;
  prefilledFields: string[];
  via: ReferralChannel;
}

export function parseBuilderPrefill(
  search: string | URLSearchParams
): ParsedBuilderPrefill {
  const params =
    typeof search === "string"
      ? new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
      : search;

  const name = sanitizeSingleLine(firstParam(params, ["name"]), 100);
  const email = sanitizeSingleLine(firstParam(params, ["email"]), 254);
  const interestType = resolveBuilderInterest(
    firstParam(params, ["interest", "interestType", "type"])
  );
  const chassisPref = resolveBuilderPlatform(
    firstParam(params, ["platform", "chassis", "chassisPref"])
  );
  const notes = sanitizeMultiLine(
    firstParam(params, ["notes", "message", "summary", "goals"]),
    2000
  );

  const prefilledFields: string[] = [];
  if (name) prefilledFields.push("name");
  if (email) prefilledFields.push("email");
  if (interestType) prefilledFields.push("interestType");
  if (chassisPref) prefilledFields.push("chassisPref");
  if (notes) prefilledFields.push("notes");

  const viaRaw = (params.get("via") || params.get("handoff") || "")
    .trim()
    .toLowerCase();
  const via: ReferralChannel =
    viaRaw === "webmcp"
      ? "webmcp"
      : viaRaw === "agent" || viaRaw === "assistant"
        ? "agent"
        : "direct";

  return {
    name,
    email,
    interestType,
    chassisPref,
    notes,
    prefilledFields,
    via,
  };
}

export interface ParsedContactPrefill {
  name: string;
  email: string;
  topic: InquiryTopic | null;
  message: string;
  prefilledFields: string[];
  via: ReferralChannel;
}

export function parseContactPrefill(
  search: string | URLSearchParams
): ParsedContactPrefill {
  const params =
    typeof search === "string"
      ? new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
      : search;

  const name = sanitizeSingleLine(firstParam(params, ["name"]), 120);
  const email = sanitizeSingleLine(firstParam(params, ["email"]), 254);
  const topicRaw = sanitizeSingleLine(firstParam(params, ["topic"]), 80) as InquiryTopic;
  const topic = ALLOWED_CONTACT_TOPICS.has(topicRaw) ? topicRaw : null;
  const message = sanitizeMultiLine(
    firstParam(params, ["message", "notes", "summary"]),
    4000
  );

  const prefilledFields: string[] = [];
  if (name) prefilledFields.push("name");
  if (email) prefilledFields.push("email");
  if (topic) prefilledFields.push("topic");
  if (message) prefilledFields.push("message");

  const viaRaw = (params.get("via") || params.get("handoff") || "")
    .trim()
    .toLowerCase();
  const via: ReferralChannel =
    viaRaw === "webmcp"
      ? "webmcp"
      : viaRaw === "agent" || viaRaw === "assistant"
        ? "agent"
        : "direct";

  return {
    name,
    email,
    topic,
    message,
    prefilledFields,
    via,
  };
}

export interface ParsedBuyerConciergePrefill {
  conciergeRequested: boolean;
  modelSlug: string;
  intent: ConciergeIntent | null;
  timeline: BuyingTimeline | null;
  path: PurchasePath | null;
  stateOrZip: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  prefilledFields: string[];
  via: ReferralChannel;
}

export function parseBuyerConciergePrefill(
  search: string | URLSearchParams
): ParsedBuyerConciergePrefill {
  const params =
    typeof search === "string"
      ? new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
      : search;

  const conciergeFlag = (params.get("concierge") || "").trim().toLowerCase();
  const rawModel = sanitizeSingleLine(
    firstParam(params, ["model", "modelSlug"]),
    80
  ).toLowerCase();
  const intent = resolveConciergeIntent(
    firstParam(params, ["intent", "conciergeIntent"])
  );
  const timeline = resolveBuyingTimeline(
    firstParam(params, ["timeline", "window", "buyingWindow"])
  );
  const path = resolvePurchasePath(
    firstParam(params, ["path", "purchasePath"])
  );
  const stateOrZip = sanitizeSingleLine(
    firstParam(params, ["state", "zip", "stateZip", "region"]),
    30
  );
  const name = sanitizeSingleLine(firstParam(params, ["name"]), 100);
  const email = sanitizeSingleLine(firstParam(params, ["email"]), 254);
  const phone = sanitizeSingleLine(firstParam(params, ["phone"]), 30);
  const notes = sanitizeMultiLine(
    firstParam(params, ["notes", "message", "quote", "summary"]),
    2000
  );

  const prefilledFields: string[] = [];
  if (rawModel) prefilledFields.push("modelSlug");
  if (intent) prefilledFields.push("intent");
  if (timeline) prefilledFields.push("timeline");
  if (path) prefilledFields.push("path");
  if (stateOrZip) prefilledFields.push("stateOrZip");
  if (name) prefilledFields.push("name");
  if (email) prefilledFields.push("email");
  if (phone) prefilledFields.push("phone");
  if (notes) prefilledFields.push("notes");

  const viaRaw = (params.get("via") || params.get("handoff") || "")
    .trim()
    .toLowerCase();
  const via: ReferralChannel =
    viaRaw === "webmcp"
      ? "webmcp"
      : viaRaw === "agent" || viaRaw === "assistant"
        ? "agent"
        : "direct";

  const conciergeRequested =
    conciergeFlag === "1" ||
    conciergeFlag === "true" ||
    via !== "direct" ||
    prefilledFields.length > 0;

  return {
    conciergeRequested,
    modelSlug: rawModel,
    intent,
    timeline,
    path,
    stateOrZip,
    name,
    email,
    phone,
    notes,
    prefilledFields,
    via,
  };
}

export interface StarryHandoffInput {
  target: "buyer-concierge" | "builder-intro" | "used-van-alert" | "contact";
  modelSlug?: string;
  intent?: ConciergeIntent | string;
  timeline?: BuyingTimeline | string;
  path?: PurchasePath | string;
  state?: string;
  builderSlug?: string;
  interest?: BuilderInterestSlug | string;
  platform?: BuilderPlatformSlug | string;
  topic?: InquiryTopic;
  name?: string;
  email?: string;
  notes?: string;
}

export function buildStarryHandoffUrl(
  input: StarryHandoffInput,
  origin: string = ORIGIN
) {
  const cleanOrigin = origin.replace(/\/+$/, "");

  if (input.target === "buyer-concierge") {
    const cleanModelSlug = sanitizeSingleLine(input.modelSlug, 80).toLowerCase();
    const matchedVan = cleanModelSlug
      ? vans.find((v) => v.id === cleanModelSlug)
      : undefined;

    const params = new URLSearchParams();
    const prefilledFields: string[] = [];

    if (matchedVan) {
      params.set("concierge", "1");
      prefilledFields.push("modelSlug");
    } else if (cleanModelSlug) {
      params.set("model", cleanModelSlug);
    }

    const resolvedIntent = resolveConciergeIntent(input.intent);
    const resolvedTimeline = resolveBuyingTimeline(input.timeline);
    const resolvedPath = resolvePurchasePath(input.path);
    const cleanState = sanitizeSingleLine(input.state, 30);
    const cleanName = sanitizeSingleLine(input.name, 100);
    const cleanEmail = sanitizeSingleLine(input.email, 254);
    const cleanNotes = sanitizeMultiLine(input.notes, 2000);

    if (resolvedIntent) {
      params.set("intent", resolvedIntent);
      prefilledFields.push("intent");
    }
    if (resolvedTimeline) {
      params.set("timeline", resolvedTimeline);
      prefilledFields.push("timeline");
    }
    if (resolvedPath) {
      params.set("path", resolvedPath);
      prefilledFields.push("path");
    }
    if (cleanState) {
      params.set("state", cleanState);
      prefilledFields.push("stateOrZip");
    }
    if (cleanName) {
      params.set("name", cleanName);
      prefilledFields.push("name");
    }
    if (cleanEmail) {
      params.set("email", cleanEmail);
      prefilledFields.push("email");
    }
    if (cleanNotes) {
      params.set("notes", cleanNotes);
      prefilledFields.push("notes");
    }
    params.set("via", "agent");

    const effectiveTimeline: BuyingTimeline = resolvedTimeline ?? "0-90-days";
    const effectivePath: PurchasePath =
      resolvedPath ??
      (resolvedIntent === "quote-sanity-check"
        ? "have-quote-to-audit"
        : "new-in-stock");
    const readinessTier = scoreBuyerReadinessTier(
      effectiveTimeline,
      effectivePath
    );

    const missingRequiredFields: string[] = [];
    if (!cleanName) missingRequiredFields.push("name");
    if (!cleanEmail) missingRequiredFields.push("email");
    if (!cleanState) missingRequiredFields.push("stateOrZip");
    if (!resolvedTimeline) missingRequiredFields.push("timeline");

    return {
      target: "buyer-concierge" as const,
      ...(matchedVan
        ? {
            modelSlug: matchedVan.id,
            modelName: formatVanName(matchedVan.maker, matchedVan.name),
          }
        : {}),
      readinessTier,
      url: matchedVan
        ? `${cleanOrigin}/models/${matchedVan.id}?${params.toString()}#buyer-concierge`
        : `${cleanOrigin}/for-sale?${params.toString()}#buyer-alert`,
      prefilledFields,
      missingRequiredFields,
      requiresHumanSubmit: true as const,
      expectation: matchedVan
        ? `Opening this URL pre-fills the free, buyer's-side StarryVan Concierge Dossier on ${formatVanName(matchedVan.maker, matchedVan.name)} for human confirmation. Submitting sends your dossier directly to founder Mark Abplanalp within 1–2 business days (zero auto-routing into dealer CRM call centers).`
        : "Opening this URL pre-fills the free, buyer's-side StarryVan Priority Sourcing & Buyer Alert Dossier on /for-sale for human confirmation. Submitting sends your criteria directly to founder Mark Abplanalp within 1–2 business days (zero dealer CRM call-center spam).",
    };
  }

  if (input.target === "builder-intro") {
    const builder =
      (input.builderSlug ? getBuilderBySlug(input.builderSlug) : undefined) ??
      BUILDERS[0];
    const params = new URLSearchParams();
    const prefilledFields: string[] = [];

    const cleanName = sanitizeSingleLine(input.name, 100);
    const cleanEmail = sanitizeSingleLine(input.email, 254);
    const resolvedInterest = resolveBuilderInterest(input.interest);
    const resolvedPlatform = resolveBuilderPlatform(input.platform);
    const cleanNotes = sanitizeMultiLine(input.notes, 2000);

    if (resolvedInterest) {
      const slugEntry = (
        Object.entries(INTEREST_BY_SLUG) as [
          BuilderInterestSlug,
          BuilderInterestOption,
        ][]
      ).find(([, label]) => label === resolvedInterest);
      params.set("interest", slugEntry ? slugEntry[0] : resolvedInterest);
      prefilledFields.push("interestType");
    }
    if (resolvedPlatform) {
      const slugEntry = (
        Object.entries(PLATFORM_BY_SLUG) as [
          BuilderPlatformSlug,
          BuilderPlatformOption,
        ][]
      ).find(([, label]) => label === resolvedPlatform);
      params.set("platform", slugEntry ? slugEntry[0] : resolvedPlatform);
      prefilledFields.push("chassisPref");
    }
    if (cleanName) {
      params.set("name", cleanName);
      prefilledFields.push("name");
    }
    if (cleanEmail) {
      params.set("email", cleanEmail);
      prefilledFields.push("email");
    }
    if (cleanNotes) {
      params.set("notes", cleanNotes);
      prefilledFields.push("notes");
    }
    params.set("via", "agent");

    const missingRequiredFields: string[] = [];
    if (!cleanName) missingRequiredFields.push("name");
    if (!cleanEmail) missingRequiredFields.push("email");

    return {
      target: "builder-intro" as const,
      builderName: builder.name,
      builderSlug: builder.slug,
      builderLocation: builder.cityDisplay,
      url: `${cleanOrigin}/builders/${builder.slug}?${params.toString()}#builder-intro`,
      prefilledFields,
      missingRequiredFields,
      requiresHumanSubmit: true as const,
      expectation: `Opening this URL pre-fills the ${builder.name} (${builder.cityDisplay}) introduction request on Starry Van for human confirmation. Submitting initiates personal review by founder Mark Abplanalp within 1–2 business days (zero automated dealer lead spam).`,
    };
  }

  const params = new URLSearchParams();
  const prefilledFields: string[] = [];
  const topic: InquiryTopic =
    input.target === "used-van-alert"
      ? "used-van-alert"
      : input.topic && ALLOWED_CONTACT_TOPICS.has(input.topic)
        ? input.topic
        : "general";

  params.set("topic", topic);
  prefilledFields.push("topic");

  const cleanName = sanitizeSingleLine(input.name, 120);
  const cleanEmail = sanitizeSingleLine(input.email, 254);
  const cleanMessage = sanitizeMultiLine(input.notes, 4000);

  if (cleanName) {
    params.set("name", cleanName);
    prefilledFields.push("name");
  }
  if (cleanEmail) {
    params.set("email", cleanEmail);
    prefilledFields.push("email");
  }
  if (cleanMessage) {
    params.set("message", cleanMessage);
    prefilledFields.push("message");
  }
  params.set("via", "agent");

  const missingRequiredFields: string[] = [];
  if (!cleanName) missingRequiredFields.push("name");
  if (!cleanEmail) missingRequiredFields.push("email");
  if (cleanMessage.length < 10) missingRequiredFields.push("message");

  return {
    target: input.target,
    topic,
    url: `${cleanOrigin}/contact?${params.toString()}`,
    prefilledFields,
    missingRequiredFields,
    requiresHumanSubmit: true as const,
    expectation:
      "Opening this URL pre-fills the Starry Van contact / buyer-alert form for human review. Submitting requests personal email follow-up from Mark Abplanalp within 1–2 business days.",
  };
}

export interface StarryMatchInput {
  vehicleScope?: VehicleScope;
  usage?: "weekend" | "multiweek" | "fulltime";
  terrain?: "pavement" | "gravel" | "offroad";
  chassis?:
    | "any"
    | "sprinter-only"
    | "no-sprinter"
    | "ford-only"
    | "promaster-only";
  fuel?:
    | "auto-duty"
    | "short-trips-lean-gas"
    | "highway-passes-lean-diesel"
    | "gas-only"
    | "diesel-only";
  party?: "solo" | "couple" | "group";
  pets?:
    | "no-pets"
    | "small-pet-with-us"
    | "unplugged-ac-safety"
    | "large-or-multi-dogs";
  winter?: "rarely" | "occasional" | "serious";
  bathroom?: "full" | "flexible" | "minimal";
  budget?: "under150" | "150to200" | "200to275" | "275plus";
  priority?: "offroad" | "reliability" | "value" | "comfort";
}

export function matchStarryVans(
  input: StarryMatchInput = {},
  origin: string = ORIGIN
) {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const answers: Record<string, string> = {};
  for (const key of [
    "usage",
    "terrain",
    "chassis",
    "fuel",
    "party",
    "pets",
    "winter",
    "bathroom",
    "budget",
    "priority",
  ] as const) {
    if (typeof input[key] === "string" && input[key]) {
      answers[key] = input[key] as string;
    }
  }

  const scope: VehicleScope =
    input.vehicleScope === "class-b-van" ||
    input.vehicleScope === "crossover-truck"
      ? input.vehicleScope
      : "all";

  const ranked = rankVans(answers, scope).slice(0, 3);
  const compareIds = ranked.map((r) => r.van.id).join(",");

  return {
    evaluatedPoolCount: vans.length,
    vehicleScope: scope,
    topMatches: ranked.map((item, index) => {
      const chassisCheck = buildChassisAssessment(item.van, answers);
      const powertrainCheck = buildPowertrainAssessment(item.van, answers);
      const petCheck = buildPetAssessment(item.van, answers);
      return {
        rank: index + 1,
        id: item.van.id,
        name: formatVanName(item.van.maker, item.van.name),
        vehicleType: item.van.vehicleType,
        priceRange: item.van.priceRange,
        chassis: item.van.chassis,
        drive: item.van.drive,
        sleeps: item.van.sleepsDisplay,
        bathroom: item.van.bathroom,
        winterRating: item.van.winterRating,
        budgetTier:
          item.tier === 0
            ? "inside-budget"
            : item.tier === 1
              ? "within-10pct-stretch"
              : "above-budget",
        reasons: buildReasons(item.van, item.byStep, answers),
        ...(chassisCheck
          ? {
              chassisBadge: chassisCheck.badge,
              ...(chassisCheck.conflictNote
                ? { chassisCaution: chassisCheck.conflictNote }
                : {}),
            }
          : {}),
        ...(powertrainCheck
          ? {
              powertrainBadge: powertrainCheck.badge,
              ...(powertrainCheck.conflictNote
                ? { powertrainCaution: powertrainCheck.conflictNote }
                : {}),
            }
          : {}),
        ...(petCheck
          ? {
              petSafety: {
                status: petCheck.status,
                badge: petCheck.badge,
                climateNote: petCheck.climateNote,
              },
            }
          : {}),
        dossierUrl: `${cleanOrigin}/models/${item.van.id}`,
      };
    }),
    compareUrl: `${cleanOrigin}/compare?vans=${compareIds}`,
    pnwBuildersDirectoryUrl: `${cleanOrigin}/builders`,
    verifiedBuilders: BUILDERS.map((b) => ({
      slug: b.slug,
      name: b.name,
      location: b.cityDisplay,
      startingPrice: b.startingPriceHeadline,
      url: `${cleanOrigin}/builders/${b.slug}`,
    })),
  };
}

export interface StarryPayloadCheckInput {
  modelId: string;
  doorStickerOcccLbs?: number;
  adultsCount?: number;
  avgAdultWeightLbs?: number;
  kidsAndPetsLbs?: number;
  waterFillPct?: number;
  gearFoodToolsLbs?: number;
  bikesRackTongueLbs?: number;
  aftermarketUpfitsLbs?: number;
}

export function evaluateStarryPayload(
  input: StarryPayloadCheckInput,
  origin: string = ORIGIN
) {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const matched = getPayloadProfile(input.modelId);
  if (!matched) {
    return {
      ok: false as const,
      error: `Unknown modelId "${input.modelId}". Pass one of Starry Van's ${vans.length} verified model slugs.`,
      availableModelIds: PAYLOAD_PROFILES.map((p) => p.id),
    };
  }

  const plan = calculatePayloadPlan({
    modelId: matched.id,
    doorStickerOcccLbs: input.doorStickerOcccLbs,
    adultsCount: input.adultsCount ?? 2,
    avgAdultWeightLbs: input.avgAdultWeightLbs ?? 180,
    kidsAndPetsLbs: input.kidsAndPetsLbs ?? 0,
    waterFillPct: input.waterFillPct ?? 100,
    gearFoodToolsLbs: input.gearFoodToolsLbs ?? 200,
    bikesRackTongueLbs: input.bikesRackTongueLbs ?? 0,
    aftermarketUpfitsLbs: input.aftermarketUpfitsLbs ?? 0,
  });

  return {
    ok: true as const,
    modelId: plan.profile.id,
    modelName: plan.profile.displayName,
    gvwrDisplay: plan.profile.gvwrDisplay,
    effectiveOcccLbs: plan.effectiveOcccLbs,
    isPublishedOccc: plan.isPublishedOccc,
    occupantsTotalLbs: plan.occupantsTotalLbs,
    waterGallonsLoaded: plan.waterGallonsLoaded,
    freshWaterWeightLbs: plan.freshWaterWeightLbs,
    cargoAndUpfitsLbs: plan.cargoAndUpfitsLbs,
    totalPayloadUsedLbs: plan.totalPayloadUsedLbs,
    remainingMarginLbs: plan.remainingMarginLbs,
    utilizationPct: plan.utilizationPct,
    status: plan.status,
    headlineVerdict: plan.headlineVerdict,
    engineeringNotes: plan.engineeringNotes,
    calculatorUrl: `${cleanOrigin}/systems/payload-calculator`,
    dossierUrl: `${cleanOrigin}/models/${plan.profile.id}`,
  };
}
