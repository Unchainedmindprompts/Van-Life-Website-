"use client";

import { useState } from "react";
import { BUSINESS } from "@/lib/business";
import { validateInquiry, type InquiryTopic } from "@/lib/inquiry-validation";
import { getWeb3FormsKey, submitWeb3Forms } from "@/lib/web3forms";

const TOPICS: { value: InquiryTopic; label: string }[] = [
  { value: "general", label: "Class B Buying Question" },
  { value: "comparison-request", label: "Request a New Model Comparison" },
  {
    value: "spec-correction",
    label: "Report a Manufacturer Spec / Price Update",
  },
  { value: "used-van-alert", label: "Used Class B Van Alert Inquiry" },
  { value: "builder-press", label: "Manufacturer, Upfitter, or Press Inquiry" },
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<InquiryTopic>("general");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot / botcheck
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [errorText, setErrorText] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorText("");

    const checked = validateInquiry({ name, email, topic, message, website });
    if (!checked.ok) {
      setStatus("error");
      setErrorText(checked.error);
      return;
    }

    setStatus("sending");
    const web3Key = (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim() || getWeb3FormsKey();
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

      // Fallback when NEXT_PUBLIC_WEB3FORMS_KEY is unset
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message, website }),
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
      <div className="bg-charcoal-800 border border-earth-600 rounded-xl p-8 text-center">
        <p className="font-display font-black text-2xl text-sand-100 mb-2">
          Message sent.
        </p>
        <p className="text-sand-300 text-sm leading-relaxed max-w-md mx-auto">
          Thanks, {name.trim()}. Mark reads every message personally from{" "}
          {BUSINESS.address.display} and will follow up at{" "}
          <strong className="text-sand-100">{email.trim()}</strong>.
        </p>
      </div>
    );
  }

  const inputCls =
    "w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-4 py-3 text-sand-100 text-sm placeholder:text-sand-500 focus:border-earth-500 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-charcoal-800 border border-charcoal-600 rounded-xl p-6 md:p-8 space-y-5"
    >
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
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Your Name *
          </span>
          <input
            type="text"
            name="name"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
            className={inputCls}
          />
        </label>

        <label className="block">
          <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
            Reply Email *
          </span>
          <input
            type="email"
            name="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputCls}
          />
        </label>
      </div>

      <label className="block">
        <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
          Topic
        </span>
        <select
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value as InquiryTopic)}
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
        <span className="block font-display text-xs font-bold tracking-widest uppercase text-sand-300 mb-2">
          How Can We Help? *
        </span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell Mark which Class B vans you are cross-shopping, share a manufacturer spec link we should verify, or ask a question…"
          className={inputCls}
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full sm:w-auto px-8 py-3.5 font-display font-bold text-xs tracking-widest uppercase bg-earth-600 hover:bg-earth-500 disabled:opacity-50 text-sand-100 rounded transition-colors"
      >
        {status === "sending" ? "Sending Message…" : "Send Message"}
      </button>

      {status === "error" && (
        <div className="bg-charcoal-900 border border-earth-700/70 rounded-lg p-4 text-sm text-earth-300 leading-relaxed">
          {errorText}{" "}
          <a
            href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent(
              `Starry Van Contact (${topic})`
            )}`}
            className="underline text-earth-400 hover:text-earth-300 font-medium"
          >
            Email {BUSINESS.email}
          </a>
        </div>
      )}

      <p className="text-xs text-sand-500 leading-relaxed">
        Submitting this form initiates personal email follow-up—never a dealer
        spam list. Read our{" "}
        <a href="/privacy" className="underline hover:text-sand-300">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
