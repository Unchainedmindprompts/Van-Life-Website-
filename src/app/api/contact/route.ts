import { NextResponse } from "next/server";
import { BUSINESS } from "@/lib/business";
import {
  toStarryProblemJson,
  validateInquiry,
} from "@/lib/inquiry-validation";

export const runtime = "nodejs";
const MAX_BYTES = 16_384;

function failure(req: Request, error: string, status: number, field?: string) {
  const payload = toStarryProblemJson(status, error, field, "/api/contact");
  const wantsProblem = (req.headers.get("accept") ?? "").includes(
    "application/problem+json"
  );
  return NextResponse.json(payload, {
    status,
    headers: wantsProblem
      ? { "Content-Type": "application/problem+json; charset=utf-8" }
      : undefined,
  });
}

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return failure(req, "JSON request body is required.", 415, "payload");
  }
  if (Number(req.headers.get("content-length")) > MAX_BYTES) {
    return failure(req, "Request payload is too large.", 413, "payload");
  }

  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return failure(req, "Invalid request body.", 400, "payload");
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BYTES) {
    return failure(req, "Request payload is too large.", 413, "payload");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return failure(req, "Malformed JSON payload.", 400, "payload");
  }

  const checked = validateInquiry(parsed);
  if (!checked.ok) {
    return failure(req, checked.error, checked.status, checked.field);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return failure(
      req,
      `Online message delivery is temporarily unavailable. Please email ${BUSINESS.email} directly.`,
      503
    );
  }

  const { name, email, topic, message, via } = checked.data;
  const from = process.env.RESEND_FROM_EMAIL || BUSINESS.resendFromDefault;
  const to = process.env.RESEND_TO_EMAIL || BUSINESS.email;
  const sourceLine =
    via === "webmcp"
      ? "Referral Source: WebMCP browser draft (human-confirmed)"
      : via === "agent"
        ? "Referral Source: Agent-prefilled handoff URL (human-confirmed)"
        : null;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Starry Van Inquiry (${topic}): ${name}`,
        text: [
          "STARRY VAN WEBSITE INQUIRY",
          "──────────────────────────",
          `Name: ${name}`,
          `Reply Email: ${email}`,
          `Topic: ${topic}`,
          ...(sourceLine ? [sourceLine] : []),
          "",
          "Message:",
          message,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      return failure(
        req,
        `Unable to send message right now. Please email ${BUSINESS.email} directly.`,
        502
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return failure(
      req,
      `Unable to send message right now. Please email ${BUSINESS.email} directly.`,
      502
    );
  }
}
