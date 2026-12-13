"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { parseContactPrefill } from "@/lib/agent-handoff";
import { BUSINESS } from "@/lib/business";
import {
  validateInquiry,
  type InquiryTopic,
  type ReferralChannel,
} from "@/lib/inquiry-validation";
import { getWeb3FormsKey, submitWeb3Forms } from "@/lib/web3forms";
import { registerWebMcpTools, useUrlSearch } from "@/components/WebMcpBridge";

const TOPICS: { value: InquiryTopic; label: string }[] = [
  {
    value: "buyer-concierge",
    label: "Free Buyer's-Side Concierge / Quote Sanity Check",
  },
  { value: "general", label: "Class B / 4x4 Buying Question" },
  { value: "comparison-request", label: "Request a New Model Comparison" },
  {
    value: "spec-correction",
    label: "Report a Manufacturer Spec / Price Update",
  },
  { value: "used-van-alert", label: "Used Class B Van Alert Inquiry" },
  { value: "builder-intro", label: "PNW Custom Builder Introduction" },
  { value: "builder-press", label: "Manufacturer, Upfitter, or Press Inquiry" },
];

export default function ContactForm() {
  const urlSearch = useUrlSearch();
  const urlPrefill = useMemo(() => parseContactPrefill(urlSearch), [urlSearch]);

  const [nameEdit, setNameEdit] = useState<string | null>(null);
  const [emailEdit, setEmailEdit] = useState<string | null>(null);
  const [topicEdit, setTopicEdit] = useState<InquiryTopic | null>(null);
  const [messageEdit, setMessageEdit] = useState<string | null>(null);
  const [webMcpActive, setWebMcpActive] = useState(false);

  const name = nameEdit ?? urlPrefill.name;
  const email = emailEdit ?? urlPrefill.email;
  const topic: InquiryTopic = topicEdit ?? urlPrefill.topic ?? "general";
  const message = messageEdit ?? urlPrefill.message;
  const viaChannel: ReferralChannel = webMcpActive ? "webmcp" : urlPrefill.via;
  const hasPrefillDraft = webMcpActive || urlPrefill.prefilledFields.length > 0;

  const [website, setWebsite] = useState(""); // honeypot / botcheck
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [errorText, setErrorText] = useState("");
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    return registerWebMcpTools([
      {
        name: "starryvan_fill_contact_draft",
        description:
          "Populate the visible Starry Van Contact / Used Van Alert form on /contact as a human-reviewable draft without submitting. The buyer reviews and clicks Send Message.",
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: "object",
          properties: {
            name: { type: "string", description: "Buyer name (max 120 chars)." },
            email: { type: "string", description: "Buyer reply email." },
            topic: {
              type: "string",
              enum: [
                "buyer-concierge",
                "general",
                "comparison-request",
                "spec-correction",
                "used-van-alert",
                "builder-intro",
                "builder-press",
              ],
            },
            message: {
              type: "string",
              description:
                "Buying question, used-van alert criteria, or comparison request (10–4000 chars).",
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const params = new URLSearchParams();
          for (const key of ["name", "email", "topic", "message"] as const) {
            const val = args[key];
            if (typeof val === "string" && val.trim()) {
              params.set(key, val);
            }
          }
          const parsed = parseContactPrefill(params);
          if (parsed.name) setNameEdit(parsed.name);
          if (parsed.email) setEmailEdit(parsed.email);
          if (parsed.topic) setTopicEdit(parsed.topic);
          if (parsed.message) setMessageEdit(parsed.message);
          setWebMcpActive(true);
          setErrorText("");

          formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

          const missingRequiredFields: string[] = [];
          if (!parsed.name && !name) missingRequiredFields.push("name");
          if (!parsed.email && !email) missingRequiredFields.push("email");
          if ((parsed.message || message).trim().length < 10) {
            missingRequiredFields.push("message");
          }

          const payload = {
            status: "draft_ready_for_human_submit",
            populatedFields: parsed.prefilledFields,
            missingRequiredFields,
            requiresHumanSubmit: true,
            message:
              "Draft fields are now visible on screen. Ask the user to review the form and click Send Message.",
          };
          return {
            content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
            structuredContent: payload,
          };
        },
      },
    ]);
  }, [name, email, message]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorText("");

    const checked = validateInquiry({
      name,
      email,
      topic,
      message,
      website,
      via: viaChannel,
    });
    if (!checked.ok) {
      setStatus("error");
      setErrorText(checked.error);
      return;
    }

    setStatus("sending");
    const web3Key =
      (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim() || getWeb3FormsKey();
    const topicLabel =
      TOPICS.find((t) => t.value === checked.data.topic)?.label ??
      checked.data.topic;

    try {
      if (web3Key) {
        const result = await submitWeb3Forms({
          accessKey: web3Key,
          subject: `Starry Van Contact (${topicLabel}): ${checked.data.name}`,
          name: checked.data.name,
          email: checked.data.email,
          botcheck: website,
          fields: {
            topic: topicLabel,
            message: checked.data.message,
            referral_channel: checked.data.via,
          },
        });

        if (result.ok) {
          setStatus("done");
        } else {
          setStatus("error");
          setErrorText(
            `${result.error} Please email ${BUSINESS.email} directly.`
          );
        }
        return;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          website,
          via: viaChannel,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("done");
      } else {
        setStatus("error");
        setErrorText(
          typeof data.error === "string"
            ? data.error
            : `Online message delivery is temporarily unavailable. Please email ${BUSINESS.email} directly.`
        );
      }
    } catch {
      setStatus("error");
      setErrorText(
        `Could not reach the delivery service. Please email ${BUSINESS.email} directly.`
      );
    }
  }

  if (status === "done") {
    return (
      <div className="relative overflow-hidden bg-basalt text-chalk border border-alpine-bright/50 rounded-2xl p-8 text-center shadow-xl">
        <div className="absolute top-0 inset-x-0 h-[3px] bg-alpine-bright" />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-alpine-bright mb-2">
          Direct Dispatch Confirmed
        </p>
        <p className="font-display font-black text-3xl uppercase tracking-tight text-chalk mb-2">
          Message Sent.
        </p>
        <p className="text-chalk/80 text-sm leading-relaxed max-w-md mx-auto">
          Thanks, {name.trim()}. Mark reads every message personally from{" "}
          {BUSINESS.address.display} and will follow up at{" "}
          <strong className="text-champagne">{email.trim()}</strong>.
        </p>
      </div>
    );
  }

  const inputCls =
    "w-full bg-basalt-deep border border-white/18 rounded-xl px-4 py-3 text-chalk text-sm placeholder:text-chalk/40 focus:border-signal focus:outline-none transition-colors";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="relative overflow-hidden bg-basalt text-chalk border border-white/15 rounded-2xl p-6 md:p-9 space-y-5 shadow-2xl"
    >
      <div className="absolute top-0 inset-x-0 h-[3px] bg-signal" />

      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne mb-1">
          Direct Studio Dispatch
        </p>
        <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-chalk">
          Send Mark a Note
        </h2>
        {hasPrefillDraft && (
          <p
            role="status"
            className="mt-3 font-mono text-xs text-champagne border-l-2 border-signal pl-3 py-0.5 leading-relaxed"
          >
            Draft details pre-filled — review or edit below before sending to
            Mark.
          </p>
        )}
      </div>

      {/* Hidden honeypot for automated bots */}
      <div aria-hidden="true" className="hidden">
        <label>
          Botcheck
          <input
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="block">
          <span className="block font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-chalk/80 mb-2">
            Your Name *
          </span>
          <input
            type="text"
            name="name"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setNameEdit(e.target.value)}
            placeholder="Jane Doe"
            className={inputCls}
          />
        </label>

        <label className="block">
          <span className="block font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-chalk/80 mb-2">
            Reply Email *
          </span>
          <input
            type="email"
            name="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmailEdit(e.target.value)}
            placeholder="you@example.com"
            className={inputCls}
          />
        </label>
      </div>

      <label className="block">
        <span className="block font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-chalk/80 mb-2">
          Topic
        </span>
        <select
          name="topic"
          value={topic}
          onChange={(e) => setTopicEdit(e.target.value as InquiryTopic)}
          className={inputCls}
        >
          {TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="block font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-chalk/80 mb-2">
          How Can We Help? *
        </span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={5}
          value={message}
          onChange={(e) => setMessageEdit(e.target.value)}
          placeholder="Tell Mark which Class B vans or 4x4 rigs you are cross-shopping, share a manufacturer spec link we should verify, or ask a question…"
          className={inputCls}
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full sm:w-auto px-8 py-3.5 font-display font-bold text-xs tracking-widest uppercase bg-signal hover:bg-signal-hover disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer"
      >
        {status === "sending" ? "Sending Message…" : "Send Message →"}
      </button>

      {status === "error" && (
        <div className="bg-basalt-deep border border-signal/70 rounded-xl p-4 text-sm text-champagne leading-relaxed">
          {errorText}{" "}
          <a
            href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent(
              `Starry Van Contact (${topic})`
            )}`}
            className="underline text-chalk hover:text-signal font-medium"
          >
            Email {BUSINESS.email}
          </a>
        </div>
      )}

      <p className="text-xs text-chalk/60 leading-relaxed">
        Submitting this form initiates personal email follow-up—never a dealer
        spam list. Read our{" "}
        <a href="/privacy" className="underline hover:text-champagne">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
