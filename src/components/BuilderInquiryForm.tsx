"use client";

import { useState, type FormEvent } from "react";
import {
  getWeb3FormsKey,
  isValidEmail,
  submitWeb3Forms,
} from "@/lib/web3forms";

export default function BuilderInquiryForm({
  builderName,
  builderSlug,
  cityDisplay,
}: {
  builderName: string;
  builderSlug: string;
  cityDisplay: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interestType, setInterestType] = useState("Turnkey / In-Stock Availability");
  const [chassisPref, setChassisPref] = useState("Sprinter 144 AWD");
  const [notes, setNotes] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (botcheck.trim() !== "") return;
    if (!name.trim() || !isValidEmail(email)) {
      setErrorMsg("Please enter your name and a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    const web3Key = getWeb3FormsKey();

    try {
      if (web3Key) {
        const result = await submitWeb3Forms({
          accessKey: web3Key,
          subject: `Starry Van Builder Intro: ${builderName}`,
          name: name.trim(),
          email: email.trim(),
          botcheck,
          fields: {
            builder_name: builderName,
            builder_slug: builderSlug,
            builder_location: cityDisplay,
            inquiry_type: interestType,
            preferred_platform: chassisPref,
            buyer_notes: notes.trim() || "No additional notes provided.",
            source_page: `/builders/${builderSlug}`,
          },
        });
        if (result.ok) {
          setStatus("sent");
          return;
        }
        setErrorMsg(result.error);
        setStatus("error");
        return;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic: `Builder Intro: ${builderName}`,
          message: `Builder: ${builderName} (${cityDisplay})\nInterest: ${interestType}\nPlatform: ${chassisPref}\nNotes: ${notes.trim() || "None"}`,
          website: botcheck,
        }),
      });

      if (res.ok) {
        setStatus("sent");
      } else {
        setErrorMsg("Unable to send request right now. Please try again or email mark@kodecite.ai.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error while sending request. Please try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="bg-forest-900/35 border border-forest-700 rounded-xl p-6 text-sand-100">
        <p className="font-display font-bold text-xs tracking-widest uppercase text-forest-400 mb-2">
          Request Logged ✓
        </p>
        <h4 className="font-display font-black text-xl mb-2">
          We&apos;ve received your {builderName} inquiry.
        </h4>
        <p className="text-sm text-sand-300 leading-relaxed">
          Mark reviews every regional builder and inventory request personally in
          Post Falls, Idaho—expect a direct human reply with spec guidance or a
          warm shop introduction within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 space-y-4"
    >
      <input
        type="text"
        name="botcheck"
        value={botcheck}
        onChange={(e) => setBotcheck(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
            Your Name *
          </span>
          <input
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-3.5 py-2.5 text-sm text-sand-100 placeholder:text-sand-500 focus:border-earth-500 focus:outline-none"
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
            className="w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-3.5 py-2.5 text-sm text-sand-100 placeholder:text-sand-500 focus:border-earth-500 focus:outline-none"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
            What Are You Exploring?
          </span>
          <select
            value={interestType}
            onChange={(e) => setInterestType(e.target.value)}
            className="w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-3.5 py-2.5 text-sm text-sand-100 focus:border-earth-500 focus:outline-none"
          >
            <option value="Turnkey / In-Stock Availability">
              Turnkey Van / Local Inventory Intro
            </option>
            <option value="2026–2027 Custom Build Slot">
              2026–2027 Custom Build Slot
            </option>
            <option value="Bring-Your-Own-Van Upfit / Electrical">
              Bring-Your-Own-Van Conversion / Lithium Upfit
            </option>
            <option value="Spec Sheet & Financing Comparison Question">
              Spec Sheet &amp; Factory vs. Custom Question
            </option>
          </select>
        </label>

        <label className="block">
          <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
            Preferred Platform
          </span>
          <select
            value={chassisPref}
            onChange={(e) => setChassisPref(e.target.value)}
            className="w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-3.5 py-2.5 text-sm text-sand-100 focus:border-earth-500 focus:outline-none"
          >
            <option value="Sprinter 144 AWD">Mercedes Sprinter 144&quot; AWD</option>
            <option value="Sprinter 170 / 170 EXT AWD">
              Mercedes Sprinter 170&quot; / 170&quot; EXT AWD
            </option>
            <option value="Ford Transit 148 AWD">Ford Transit 148&quot; AWD</option>
            <option value="Ram ProMaster / Metris / Undecided">
              ProMaster / Metris / Still Comparing
            </option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="block font-display text-[11px] font-bold tracking-widest uppercase text-sand-300 mb-1.5">
          Timeline, Garage Door Height, or Build Goals (Optional)
        </span>
        <textarea
          rows={3}
          maxLength={2000}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={`e.g. Comparing ${builderName} against a factory AWD Sprinter—need 10+ kWh for summer A/C and have a 12-ft shop door...`}
          className="w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-3.5 py-2.5 text-sm text-sand-100 placeholder:text-sand-500 focus:border-earth-500 focus:outline-none"
        />
      </label>

      {status === "error" && errorMsg && (
        <p className="text-xs text-red-300 bg-red-950/50 border border-red-800 rounded px-3 py-2">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-[11px] text-sand-400">
          Zero automated dealer spam. Reviewed personally by Mark Abplanalp.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="px-5 py-2.5 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 disabled:opacity-60 text-sand-100 rounded-lg transition-colors shrink-0"
        >
          {status === "sending"
            ? "Sending Request…"
            : "Request Build Slot / Local Intro →"}
        </button>
      </div>
    </form>
  );
}
