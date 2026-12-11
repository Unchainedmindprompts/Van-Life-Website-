import { NextResponse } from "next/server";
import { findModel } from "@/lib/market";
import { BUSINESS } from "@/lib/business";
import { toStarryProblemJson } from "@/lib/inquiry-validation";

const EMAIL_RE = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;

function failure(req: Request, error: string, status: number, field?: string) {
  const payload = toStarryProblemJson(
    status,
    error,
    field,
    "/api/compare-request"
  );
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
  let body: { email?: unknown; vanA?: unknown; vanB?: unknown };
  try {
    body = await req.json();
  } catch {
    return failure(req, "Invalid JSON request.", 400, "payload");
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return failure(req, "Please enter a valid email address.", 400, "email");
  }

  const vanA = typeof body.vanA === "string" ? body.vanA.trim() : "";
  const vanB = typeof body.vanB === "string" ? body.vanB.trim() : "";
  const a = vanA ? findModel(vanA) : undefined;
  const b = vanB ? findModel(vanB) : undefined;

  if (!a || !b) {
    return failure(
      req,
      "Please choose two recognized Class B models.",
      400,
      !a ? "vanA" : "vanB"
    );
  }
  if (a.id === b.id) {
    return failure(
      req,
      "Please select two different Class B models.",
      400,
      "vanB"
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return failure(
      req,
      `Comparison request delivery is temporarily unavailable. Please email ${BUSINESS.email} with the two models you want fact-checked.`,
      503
    );
  }

  const audienceId = process.env.RESEND_AUDIENCE_ID;
  const from = process.env.RESEND_FROM_EMAIL || BUSINESS.resendFromDefault;
  const to = process.env.RESEND_TO_EMAIL || BUSINESS.email;

  if (audienceId) {
    await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        unsubscribed: false,
        data: {
          source: "compare-request",
          van_a: `${a.brand} ${a.name}`,
          van_b: `${b.brand} ${b.name}`,
        },
      }),
    }).catch(() => null);
  }

  const emailRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Comparison Queue Request: ${a.brand} ${a.name} vs. ${b.brand} ${b.name}`,
      text: [
        "STARRY VAN FACT-LEDGER COMPARISON REQUEST",
        "──────────────────────────────────────────",
        `Requester Email: ${email}`,
        `First Model: ${a.brand} ${a.name} (${a.id})`,
        `Second Model: ${b.brand} ${b.name} (${b.id})`,
      ].join("\n"),
    }),
  });

  if (!emailRes.ok) {
    return failure(
      req,
      `Could not complete request delivery right now. Please email ${BUSINESS.email} directly.`,
      502
    );
  }

  return NextResponse.json({ ok: true });
}
