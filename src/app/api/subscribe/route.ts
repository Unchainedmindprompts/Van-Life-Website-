import { NextResponse } from "next/server";
import { BUSINESS } from "@/lib/business";
import { toStarryProblemJson } from "@/lib/inquiry-validation";
import { vans } from "@/lib/vans";

const EMAIL_RE = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;

function failure(req: Request, error: string, status: number, field?: string) {
  const payload = toStarryProblemJson(status, error, field, "/api/subscribe");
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
  let body: {
    email?: unknown;
    alerts?: unknown;
    answers?: unknown;
    matchId?: unknown;
    runnerUpId?: unknown;
    source?: unknown;
    vanA?: unknown;
    vanB?: unknown;
    audienceOnly?: unknown;
  };
  try {
    body = await req.json();
  } catch {
    return failure(req, "Invalid JSON request.", 400, "payload");
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return failure(req, "Please enter a valid email address.", 400, "email");
  }

  const matchId = typeof body.matchId === "string" ? body.matchId.trim() : "";
  const runnerUpId =
    typeof body.runnerUpId === "string" ? body.runnerUpId.trim() : "";
  const matchVan = vans.find((v) => v.id === matchId);
  const runnerUpVan = vans.find((v) => v.id === runnerUpId);
  const wantsAlerts = Boolean(body.alerts);

  const answersObj =
    body.answers && typeof body.answers === "object" && !Array.isArray(body.answers)
      ? (body.answers as Record<string, unknown>)
      : {};

  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  const audienceOnly = body.audienceOnly === true;

  if (audienceOnly && (!apiKey || !audienceId)) {
    return NextResponse.json({ ok: true, audienceSynced: false });
  }

  if (!apiKey) {
    return failure(
      req,
      `Email delivery is temporarily unavailable. You can bookmark your side-by-side comparison link above or email ${BUSINESS.email} directly.`,
      503
    );
  }

  const from = process.env.RESEND_FROM_EMAIL || BUSINESS.resendFromDefault;
  const to = process.env.RESEND_TO_EMAIL || BUSINESS.email;
  const sourceLabel =
    typeof body.source === "string" && body.source.trim()
      ? body.source.trim().slice(0, 64)
      : "find-my-van-quiz";

  // 1. Optional Resend Audience storage when configured
  if (audienceId) {
    const contactData: Record<string, string> =
      sourceLabel === "compare-request"
        ? {
            source: "compare-request",
            van_a:
              typeof body.vanA === "string" ? body.vanA.trim().slice(0, 120) : "",
            van_b:
              typeof body.vanB === "string" ? body.vanB.trim().slice(0, 120) : "",
          }
        : {
            source: sourceLabel,
            match: matchId,
            runner_up: runnerUpId,
            used_van_alerts: wantsAlerts ? "yes" : "no",
          };
    for (const [k, v] of Object.entries(answersObj)) {
      if (typeof v === "string") contactData[`q_${k}`] = v.slice(0, 64);
    }
    await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, unsubscribed: false, data: contactData }),
    }).catch(() => null);
  }

  if (audienceOnly) {
    return NextResponse.json({ ok: true, audienceSynced: Boolean(audienceId) });
  }

  // 2. Transactional notification to Starry Van inbox
  const matchLabel = matchVan
    ? `${matchVan.maker} ${matchVan.name}`
    : matchId || "Unlisted";
  const runnerLabel = runnerUpVan
    ? `${runnerUpVan.maker} ${runnerUpVan.name}`
    : runnerUpId || "Unlisted";

  const answerLines = Object.entries(answersObj)
    .filter(([, v]) => typeof v === "string")
    .map(([k, v]) => `- ${k}: ${String(v)}`)
    .join("\n");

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
      subject: `Starry Van Quiz Match${wantsAlerts ? " + Used Van Alert" : ""}: ${matchLabel}`,
      text: [
        "STARRY VAN QUIZ MATCH & ALERT CAPTURE",
        "──────────────────────────────────────",
        `Buyer Email: ${email}`,
        `Top Match: ${matchLabel}`,
        `Runner-Up: ${runnerLabel}`,
        `Used Class B Van Alert Opt-In: ${wantsAlerts ? "Yes" : "No"}`,
        `Compare URL: ${BUSINESS.origin}/compare?vans=${matchId},${runnerUpId}`,
        "",
        "Questionnaire Answers:",
        answerLines || "(none recorded)",
      ].join("\n"),
    }),
  });

  if (!emailRes.ok) {
    return failure(
      req,
      `Could not complete email delivery right now. Please email ${BUSINESS.email} directly.`,
      502
    );
  }

  return NextResponse.json({ ok: true });
}
