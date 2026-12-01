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
  | "builder-press";

export interface ValidatedInquiry {
  name: string;
  email: string;
  topic: InquiryTopic;
  message: string;
  website: string;
}

export type InquiryValidationResult =
  | { ok: true; data: ValidatedInquiry }
  | { ok: false; status: 400; error: string };

const EMAIL_RE = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
const UNSAFE_URL_SCHEME_RE = /\b(?:javascript|data|vbscript|file):/i;
const ALLOWED_TOPICS = new Set<InquiryTopic>([
  "general",
  "comparison-request",
  "spec-correction",
  "used-van-alert",
  "builder-press",
]);

export function validateInquiry(input: unknown): InquiryValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, status: 400, error: "Invalid request payload." };
  }

  const record = input as Record<string, unknown>;

  // Reject non-string or oversized fields up front
  const rawName = record.name ?? "";
  const rawEmail = record.email ?? "";
  const rawTopic = record.topic ?? "general";
  const rawMessage = record.message ?? "";
  const rawWebsite = record.website ?? "";

  if (
    typeof rawName !== "string" ||
    typeof rawEmail !== "string" ||
    typeof rawTopic !== "string" ||
    typeof rawMessage !== "string" ||
    typeof rawWebsite !== "string"
  ) {
    return { ok: false, status: 400, error: "All inquiry fields must be text." };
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
    };
  }

  // Honeypot check — reject automated spam or unsafe URL schemes
  const website = rawWebsite.trim();
  if (website.length > 0) {
    return {
      ok: false,
      status: 400,
      error: `Unable to submit this form. Please email ${BUSINESS.email} directly.`,
    };
  }

  const name = rawName.trim();
  const email = rawEmail.trim();
  const topicCandidate = rawTopic.trim() || "general";
  const message = rawMessage.trim();

  // Header injection protection
  if (/[\r\n]/.test(name + email + topicCandidate)) {
    return {
      ok: false,
      status: 400,
      error: "Single-line values are required for name and email.",
    };
  }

  if (!name) {
    return { ok: false, status: 400, error: "Please enter your name." };
  }

  if (!email || !EMAIL_RE.test(email)) {
    return { ok: false, status: 400, error: "Please enter a valid email address." };
  }

  if (!ALLOWED_TOPICS.has(topicCandidate as InquiryTopic)) {
    return { ok: false, status: 400, error: "Please choose a valid inquiry topic." };
  }

  if (!message || message.length < 10) {
    return {
      ok: false,
      status: 400,
      error: "Please include a short note (at least 10 characters) so Mark knows how to help.",
    };
  }

  if (UNSAFE_URL_SCHEME_RE.test(message)) {
    return {
      ok: false,
      status: 400,
      error: "Unsafe link schemes are not permitted in inquiry messages.",
    };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      topic: topicCandidate as InquiryTopic,
      message,
      website: "",
    },
  };
}
