import { NextResponse } from "next/server";
import { BUSINESS } from "@/lib/business";
import { validateInquiry } from "@/lib/inquiry-validation";

export const runtime = "nodejs";
const MAX_BYTES = 16_384;

function failure(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return failure("JSON request body is required.", 415);
  }
  if (Number(req.headers.get("content-length")) > MAX_BYTES) {
    return failure("Request payload is too large.", 413);
  }

  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return failure("Invalid request body.", 400);
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BYTES) {
    return failure("Request payload is too large.", 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return failure("Malformed JSON payload.", 400);
  }

  const checked = validateInquiry(parsed);
  if (!checked.ok) {
    return failure(checked.error, checked.status);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return failure(
      `Online message delivery is temporarily unavailable. Please email ${BUSINESS.email} directly.`,
      503
    );
  }

  const { name, email, topic, message } = checked.data;
  const from = process.env.RESEND_FROM_EMAIL || BUSINESS.resendFromDefault;
  const to = process.env.RESEND_TO_EMAIL || BUSINESS.email;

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
          "",
          "Message:",
          message,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      return failure(
        `Unable to send message right now. Please email ${BUSINESS.email} directly.`,
        502
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return failure(
      `Unable to send message right now. Please email ${BUSINESS.email} directly.`,
      502
    );
  }
}
