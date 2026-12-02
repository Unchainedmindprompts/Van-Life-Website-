"use client";

import { useState } from "react";
import { BUSINESS } from "@/lib/business";
import { validateInquiry } from "@/lib/inquiry-validation";
import { getWeb3FormsKey, submitWeb3Forms } from "@/lib/web3forms";

export function CopyMarketplaceTextButton({
  copyText,
  label = "Copy Ready-to-Paste Facebook Marketplace Description",
}: {
  copyText: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore clipboard failures silently
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="w-full sm:w-auto px-5 py-3 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-950 hover:bg-charcoal-800 border border-charcoal-600 text-sand-100 rounded-lg transition-colors"
    >
      {copied ? "Facebook Post Text Copied ✓" : label}
    </button>
  );
}

export function ListingInquiryForm({
  listingTitle,
  listingSlug,
  priceLabel,
}: {
  listingTitle: string;
  listingSlug: string;
  priceLabel: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [requestType, setRequestType] = useState(
    "Request Live Walkaround Video & Build Sheet"
  );
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [errorText, setErrorText] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorText("");

    const fullMsg = [
      `Listing Inquiry: ${listingTitle} (${priceLabel})`,
      `Slug: /for-sale/${listingSlug}`,
      `Request Type: ${requestType}`,
      `Message: ${message.trim()}`,
    ].join("\n");

    const checked = validateInquiry({
      name,
      email,
      topic: "general",
      message: fullMsg,
      website: botcheck,
    });

    if (!checked.ok) {
      setStatus("error");
      setErrorText(checked.error);
      return;
    }

    setStatus("sending");
    const web3Key =
      (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim() || getWeb3FormsKey();

    try {
      if (web3Key) {
        const res = await submitWeb3Forms({
          accessKey: web3Key,
          subject: `Starry Van Listing Inquiry: ${listingTitle}`,
          name: checked.data.name,
          email: checked.data.email,
          botcheck,
          fields: {
            listing_title: listingTitle,
            listing_slug: listingSlug,
            listing_price: priceLabel,
            request_type: requestType,
            buyer_message: message.trim(),
          },
        });
        if (res.ok) {
          setStatus("done");
        } else {
          setStatus("error");
          setErrorText(
            `${res.error} Please email ${BUSINESS.email} directly.`
          );
        }
        return;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: checked.data.name,
          email: checked.data.email,
          topic: "general",
          message: fullMsg,
          website: botcheck,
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
            : `Inquiry delivery is temporarily unavailable. Please email ${BUSINESS.email} directly.`
        );
      }
    } catch {
      setStatus("error");
      setErrorText(
        `Could not reach the inquiry service. Please email ${BUSINESS.email} directly.`
      );
    }
  }

  if (status === "done") {
    return (
      <div className="bg-charcoal-800 border border-earth-600 rounded-xl p-6 text-center">
        <p className="font-display font-black text-xl text-sand-100 mb-2">
          Inquiry Received
        </p>
        <p className="text-sand-300 text-sm leading-relaxed">
          Thanks, {name.trim()}. We have routed your inquiry on{" "}
          <strong className="text-sand-100">{listingTitle}</strong> and will
          follow up at <strong className="text-sand-100">{email.trim()}</strong>
          .
        </p>
      </div>
    );
  }

  const inputCls =
    "w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-3.5 py-2.5 text-sand-100 text-sm placeholder:text-sand-500 focus:border-earth-500 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-charcoal-800 border border-charcoal-600 rounded-xl p-6 space-y-4"
    >
      <div aria-hidden="true" className="hidden">
        <label>
          Botcheck
          <input
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            value={botcheck}
            onChange={(e) => setBotcheck(e.target.value)}
          />
        </label>
      </div>

      <h3 className="font-display font-black text-xl text-sand-100">
        Inquire or Request Walkaround Video
      </h3>
      <p className="text-xs text-sand-400 leading-relaxed">
        Direct human follow-up—never routed into automated call-center spam.
      </p>

      <label className="block">
        <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
          What Would You Like?
        </span>
        <select
          value={requestType}
          onChange={(e) => setRequestType(e.target.value)}
          className={inputCls}
        >
          <option>Request Live Walkaround Video &amp; Build Sheet</option>
          <option>Schedule In-Person / Pre-Purchase Inspection</option>
          <option>Ask About Build-Slot Lead Time &amp; Options</option>
          <option>Submit Purchase Offer / Availability Check</option>
        </select>
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
            Your Name *
          </span>
          <input
            type="text"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jordan Taylor"
            className={inputCls}
          />
        </label>

        <label className="block">
          <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
            Reply Email *
          </span>
          <input
            type="email"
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
        <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
          Questions for Seller *
        </span>
        <textarea
          required
          minLength={10}
          maxLength={3000}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about cold-weather storage history, battery BMS runtime, roof clearance, or delivery timing…"
          className={inputCls}
        />
      </label>

      {status === "error" && errorText && (
        <p className="text-xs text-red-300 bg-red-950/40 border border-red-800/60 rounded px-3.5 py-2.5">
          {errorText}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full px-5 py-3 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 disabled:opacity-60 text-sand-100 rounded-lg transition-colors"
      >
        {status === "sending" ? "Sending Inquiry…" : "Send Direct Inquiry →"}
      </button>
    </form>
  );
}
