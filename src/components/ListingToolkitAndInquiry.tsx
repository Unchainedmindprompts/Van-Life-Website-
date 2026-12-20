"use client";

import { useState } from "react";
import { useStarryInquirySubmit } from "@/lib/use-starry-inquiry";

export function CopyMarketplaceTextButton({
  copyText,
  label = "Copy Plain-Text 30-Point Build Summary",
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
      className="w-full sm:w-auto px-5 py-3 text-xs font-display font-bold tracking-[0.16em] uppercase bg-basalt hover:bg-basalt-mid border border-white/20 text-chalk rounded-sm transition-colors cursor-pointer"
    >
      {copied ? "30-Point Build Summary Copied ✓" : label}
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
  const { status, errorMessage, fail, submit } = useStarryInquirySubmit();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (message.trim().length < 10) {
      fail("Please include a short question or note (at least 10 characters).");
      return;
    }

    const fullMsg = [
      `Listing Inquiry: ${listingTitle} (${priceLabel})`,
      `Slug: /for-sale/${listingSlug}`,
      `Request Type: ${requestType}`,
      `Message: ${message.trim()}`,
    ].join("\n");

    await submit({
      inquiry: {
        name,
        email,
        topic: "listing-inquiry",
        message: fullMsg,
        website: botcheck,
      },
      web3Subject: `Starry Van Listing Inquiry: ${listingTitle}`,
      web3Fields: {
        topic: "listing-inquiry",
        listing_title: listingTitle,
        listing_slug: listingSlug,
        listing_price: priceLabel,
        request_type: requestType,
        buyer_message: message.trim(),
      },
    });
  }

  if (status === "sent") {
    return (
      <div className="bg-basalt text-chalk border border-alpine-bright/45 rounded-sm overflow-hidden shadow-xl">
        <div className="h-[3px] w-full bg-alpine-bright" aria-hidden="true" />
        <div className="p-6 text-center">
          <p className="font-display font-extrabold uppercase text-2xl text-chalk mb-2">
            Inquiry Received ✓
          </p>
          <p className="text-chalk/80 text-sm leading-relaxed">
            Thanks, {name.trim()}. We have routed your inquiry on{" "}
            <strong className="text-chalk">{listingTitle}</strong> and will
            follow up at{" "}
            <strong className="text-champagne">{email.trim()}</strong>.
          </p>
        </div>
      </div>
    );
  }

  const inputCls =
    "w-full bg-basalt-deep border border-white/20 rounded-sm px-3.5 py-2.5 text-chalk text-sm placeholder:text-chalk/40 focus:border-signal focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden shadow-2xl"
    >
      <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
      <div className="p-6 space-y-4">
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

        <h3 className="font-display font-extrabold uppercase text-2xl text-chalk">
          Inquire Or Request Walkaround Video
        </h3>
        <p className="text-xs text-chalk/65 leading-relaxed">
          Direct email follow-up on availability, build sheet, or walkaround video.
        </p>

        <label className="block">
          <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1.5">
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
            <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1.5">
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
            <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1.5">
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
          <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1.5">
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

        {status === "error" && errorMessage && (
          <p className="text-xs text-red-200 bg-red-950/50 border border-red-700 rounded-sm px-3.5 py-2.5">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full px-5 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover disabled:opacity-60 text-chalk rounded-sm transition-colors cursor-pointer"
        >
          {status === "sending" ? "Sending Inquiry…" : "Send Direct Inquiry →"}
        </button>
      </div>
    </form>
  );
}
