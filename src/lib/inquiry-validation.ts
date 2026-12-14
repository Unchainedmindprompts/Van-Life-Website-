import { BUSINESS } from "./business";

export const INQUIRY_LIMITS = {
  name: 120,
  email: 254,
  topic: 80,
  message: 4000,
  website: 200, // honeypot field — must remain empty for real visitors
} as const;

export type InquiryTopic =
  | "general"
  | "comparison-request"
  | "spec-correction"
  | "used-van-alert"
  | "builder-press"
  | "builder-intro"
  | "buyer-concierge"
  | "listing-submission"
  | "listing-inquiry";

export type ReferralChannel = "direct" | "agent" | "webmcp";

export type InquiryErrorField =
  | "payload"
  | "name"
  | "email"
  | "topic"
  | "message"
  | "honeypot";

export interface ValidatedInquiry {
  name: string;
  email: string;
  topic: InquiryTopic;
  message: string;
  website: string;
  via: ReferralChannel;
}

export type InquiryValidationResult =
  | { ok: true; data: ValidatedInquiry }
  | { ok: false; status: 400; error: string; field: InquiryErrorField };

export interface StarryProblemDetails {
  ok: false;
  type: string;
  title: string;
  status: number;
  detail: string;
  error: string;
  field?: string;
  instance?: string;
}

export function toStarryProblemJson(
  status: number,
  error: string,
  field?: string,
  instance?: string
): StarryProblemDetails {
  const title =
    status === 400
      ? "Invalid request input"
      : status === 413
        ? "Request payload too large"
        : status === 415
          ? "Unsupported media type"
          : status === 503
            ? "Delivery temporarily unavailable"
            : "Delivery failed";
  const slug =
    status === 400
      ? "invalid-input"
      : status === 413
        ? "payload-too-large"
        : status === 415
          ? "unsupported-media-type"
          : status === 503
            ? "delivery-unavailable"
            : "delivery-failed";

  return {
    ok: false,
    type: `https://starryvan.com/problems/${slug}`,
    title,
    status,
    detail: error,
    error,
    ...(field ? { field } : {}),
    ...(instance ? { instance } : {}),
  };
}

export function extractProblemError(
  payload: unknown,
  fallbackMessage: string
): string {
  if (payload && typeof payload === "object") {
    const rec = payload as Record<string, unknown>;
    if (typeof rec.error === "string" && rec.error.trim()) {
      return rec.error.trim();
    }
    if (typeof rec.detail === "string" && rec.detail.trim()) {
      return rec.detail.trim();
    }
  }
  return fallbackMessage;
}

const EMAIL_RE = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
const UNSAFE_URL_SCHEME_RE = /\b(?:javascript|data|vbscript|file):/i;
const ALLOWED_TOPICS = new Set<InquiryTopic>([
  "general",
  "comparison-request",
  "spec-correction",
  "used-van-alert",
  "builder-press",
  "builder-intro",
  "buyer-concierge",
  "listing-submission",
  "listing-inquiry",
]);

export function validateInquiry(input: unknown): InquiryValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {
      ok: false,
      status: 400,
      error: "Invalid request payload.",
      field: "payload",
    };
  }

  const record = input as Record<string, unknown>;

  // Reject non-string or oversized fields up front
  const rawName = record.name ?? "";
  const rawEmail = record.email ?? "";
  const rawTopic = record.topic ?? "general";
  const rawMessage = record.message ?? "";
  const rawWebsite = record.website ?? "";
  const rawVia = record.via;

  if (
    typeof rawName !== "string" ||
    typeof rawEmail !== "string" ||
    typeof rawTopic !== "string" ||
    typeof rawMessage !== "string" ||
    typeof rawWebsite !== "string"
  ) {
    return {
      ok: false,
      status: 400,
      error: "All inquiry fields must be text.",
      field: "payload",
    };
  }

  if (
    rawName.length > INQUIRY_LIMITS.name ||
    rawEmail.length > INQUIRY_LIMITS.email ||
    rawTopic.length > INQUIRY_LIMITS.topic ||
    rawMessage.length > INQUIRY_LIMITS.message ||
    rawWebsite.length > INQUIRY_LIMITS.website
  ) {
    return {
      ok: false,
      status: 400,
      error: `Please keep your message under ${INQUIRY_LIMITS.message.toLocaleString()} characters.`,
      field: "message",
    };
  }

  // Honeypot check — reject automated spam
  const website = rawWebsite.trim();
  if (website.length > 0) {
    return {
      ok: false,
      status: 400,
      error: `Unable to submit this form. Please email ${BUSINESS.email} directly.`,
      field: "honeypot",
    };
  }

  const name = rawName.trim();
  const email = rawEmail.trim();
  const normalizedTopic = /^builder intro:/i.test(rawTopic.trim())
    ? "builder-intro"
    : rawTopic.trim() || "general";
  const message = rawMessage.trim();
  const via: ReferralChannel =
    rawVia === "agent" || rawVia === "webmcp" ? rawVia : "direct";

  // Header injection protection
  if (/[\r\n]/.test(name + email + normalizedTopic)) {
    return {
      ok: false,
      status: 400,
      error: "Single-line values are required for name and email.",
      field: "name",
    };
  }

  if (!name) {
    return {
      ok: false,
      status: 400,
      error: "Please enter your name.",
      field: "name",
    };
  }

  if (!email || !EMAIL_RE.test(email)) {
    return {
      ok: false,
      status: 400,
      error: "Please enter a valid email address.",
      field: "email",
    };
  }

  if (!ALLOWED_TOPICS.has(normalizedTopic as InquiryTopic)) {
    return {
      ok: false,
      status: 400,
      error: "Please choose a valid inquiry topic.",
      field: "topic",
    };
  }

  if (!message || message.length < 10) {
    return {
      ok: false,
      status: 400,
      error:
        "Please include a short note (at least 10 characters) so we know how to help.",
      field: "message",
    };
  }

  if (UNSAFE_URL_SCHEME_RE.test(message)) {
    return {
      ok: false,
      status: 400,
      error: "Unsafe link schemes are not permitted in inquiry messages.",
      field: "message",
    };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      topic: normalizedTopic as InquiryTopic,
      message,
      website: "",
      via,
    },
  };
}
