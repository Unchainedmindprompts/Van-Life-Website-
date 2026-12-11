"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { parseBuilderPrefill } from "@/lib/agent-handoff";
import type { ReferralChannel } from "@/lib/inquiry-validation";
import {
  getWeb3FormsKey,
  isValidEmail,
  submitWeb3Forms,
} from "@/lib/web3forms";
import { registerWebMcpTools, useUrlSearch } from "@/components/WebMcpBridge";

export default function BuilderInquiryForm({
  builderName,
  builderSlug,
  cityDisplay,
}: {
  builderName: string;
  builderSlug: string;
  cityDisplay: string;
}) {
  const urlSearch = useUrlSearch();
  const urlPrefill = useMemo(() => parseBuilderPrefill(urlSearch), [urlSearch]);

  const [nameEdit, setNameEdit] = useState<string | null>(null);
  const [emailEdit, setEmailEdit] = useState<string | null>(null);
  const [interestEdit, setInterestEdit] = useState<string | null>(null);
  const [chassisEdit, setChassisEdit] = useState<string | null>(null);
  const [notesEdit, setNotesEdit] = useState<string | null>(null);
  const [webMcpActive, setWebMcpActive] = useState(false);

  const name = nameEdit ?? urlPrefill.name;
  const email = emailEdit ?? urlPrefill.email;
  const interestType =
    interestEdit ?? urlPrefill.interestType ?? "Turnkey / In-Stock Availability";
  const chassisPref = chassisEdit ?? urlPrefill.chassisPref ?? "Sprinter 144 AWD";
  const notes = notesEdit ?? urlPrefill.notes;
  const viaChannel: ReferralChannel = webMcpActive ? "webmcp" : urlPrefill.via;
  const hasPrefillDraft = webMcpActive || urlPrefill.prefilledFields.length > 0;

  const [botcheck, setBotcheck] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    return registerWebMcpTools([
      {
        name: "starryvan_fill_builder_intro_draft",
        description: `Populate the visible ${builderName} (${cityDisplay}) introduction / build-slot request form as a human-reviewable draft without submitting. The buyer reviews and clicks submit.`,
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: "object",
          properties: {
            name: { type: "string", description: "Buyer name (max 100 chars)." },
            email: { type: "string", description: "Buyer reply email." },
            interest: {
              type: "string",
              enum: ["turnkey", "custom-slot", "byov-upfit", "spec-comparison"],
              description: "Type of inquiry or build slot.",
            },
            platform: {
              type: "string",
              enum: [
                "sprinter-144-awd",
                "sprinter-170-awd",
                "transit-148-awd",
                "truck-or-undecided",
              ],
              description: "Preferred van or truck chassis platform.",
            },
            notes: {
              type: "string",
              description:
                "Timeline, garage door height, lithium kWh needs, or build goals.",
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const params = new URLSearchParams();
          for (const key of [
            "name",
            "email",
            "interest",
            "platform",
            "notes",
          ] as const) {
            const val = args[key];
            if (typeof val === "string" && val.trim()) {
              params.set(key, val);
            }
          }
          const parsed = parseBuilderPrefill(params);
          if (parsed.name) setNameEdit(parsed.name);
          if (parsed.email) setEmailEdit(parsed.email);
          if (parsed.interestType) setInterestEdit(parsed.interestType);
          if (parsed.chassisPref) setChassisEdit(parsed.chassisPref);
          if (parsed.notes) setNotesEdit(parsed.notes);
          setWebMcpActive(true);
          setErrorMsg("");

          formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

          const missingRequiredFields: string[] = [];
          if (!parsed.name && !name) missingRequiredFields.push("name");
          if (!parsed.email && !email) missingRequiredFields.push("email");

          const payload = {
            status: "draft_ready_for_human_submit",
            builderName,
            builderSlug,
            populatedFields: parsed.prefilledFields,
            missingRequiredFields,
            requiresHumanSubmit: true,
            message: `Draft fields are now populated on the ${builderName} introduction form. Ask the user to review and click "Request Build Slot / Local Intro".`,
          };
          return {
            content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
            structuredContent: payload,
          };
        },
      },
    ]);
  }, [builderName, builderSlug, cityDisplay, name, email]);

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
            referral_channel: viaChannel,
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
          topic: "builder-intro",
          message: `Builder: ${builderName} (${cityDisplay})\nInterest: ${interestType}\nPlatform: ${chassisPref}\nNotes: ${notes.trim() || "None"}`,
          website: botcheck,
          via: viaChannel,
        }),
      });

      if (res.ok) {
        setStatus("sent");
      } else {
        setErrorMsg(
          "Unable to send request right now. Please try again or email mark@kodecite.ai."
        );
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error while sending request. Please try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="bg-basalt-deep border border-alpine-bright/45 rounded-sm p-6 text-chalk">
        <p className="font-mono font-bold text-xs tracking-[0.2em] uppercase text-alpine-bright mb-2">
          Request Logged ✓
        </p>
        <h4 className="font-display font-extrabold uppercase text-2xl mb-2">
          We&apos;ve received your {builderName} inquiry.
        </h4>
        <p className="text-sm text-chalk/80 leading-relaxed">
          Mark reviews every regional builder and inventory request personally
          in Post Falls, Idaho—expect a direct human reply with spec guidance or
          a warm shop introduction within 1–2 business days.
        </p>
      </div>
    );
  }

  const fieldCls =
    "w-full bg-basalt border border-white/20 rounded-sm px-3.5 py-3 text-sm text-chalk placeholder:text-chalk/40 focus:border-signal focus:outline-none";

  return (
    <form
      id="builder-intro"
      ref={formRef}
      onSubmit={handleSubmit}
      className="bg-basalt-deep border border-white/15 rounded-sm p-6 space-y-4"
    >
      {hasPrefillDraft && (
        <p
          role="status"
          className="font-mono text-xs text-champagne border-l-2 border-signal pl-3 py-0.5 leading-relaxed"
        >
          Draft specs pre-filled — review or edit your details below before
          requesting an introduction.
        </p>
      )}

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
          <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1.5">
            Your Name *
          </span>
          <input
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setNameEdit(e.target.value)}
            placeholder="Alex Morgan"
            className={fieldCls}
          />
        </label>

        <label className="block">
          <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1.5">
            Reply Email *
          </span>
          <input
            type="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmailEdit(e.target.value)}
            placeholder="you@example.com"
            className={fieldCls}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1.5">
            What Are You Exploring?
          </span>
          <select
            value={interestType}
            onChange={(e) => setInterestEdit(e.target.value)}
            className={fieldCls}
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
          <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1.5">
            Preferred Platform
          </span>
          <select
            value={chassisPref}
            onChange={(e) => setChassisEdit(e.target.value)}
            className={fieldCls}
          >
            <option value="Sprinter 144 AWD">
              Mercedes Sprinter 144&quot; AWD
            </option>
            <option value="Sprinter 170 / 170 EXT AWD">
              Mercedes Sprinter 170&quot; / 170&quot; EXT AWD
            </option>
            <option value="Ford Transit 148 AWD">
              Ford Transit 148&quot; AWD
            </option>
            <option value="4x4 Truck / Cutaway / Undecided">
              4x4 Truck / ProMaster / Still Comparing
            </option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1.5">
          Timeline, Garage Door Height, or Build Goals (Optional)
        </span>
        <textarea
          rows={3}
          maxLength={2000}
          value={notes}
          onChange={(e) => setNotesEdit(e.target.value)}
          placeholder={`e.g. Comparing ${builderName} against a factory AWD Sprinter—need 10+ kWh for summer A/C and have a 12-ft shop door...`}
          className={fieldCls}
        />
      </label>

      {status === "error" && errorMsg && (
        <p className="text-xs text-red-200 bg-red-950/60 border border-red-700 rounded-sm px-3 py-2">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <p className="font-mono text-[11px] text-chalk/55">
          Zero automated dealer spam. Reviewed personally by Mark Abplanalp.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="px-6 py-3 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover disabled:opacity-60 text-chalk rounded-sm transition-colors shrink-0 cursor-pointer"
        >
          {status === "sending"
            ? "Sending Request…"
            : "Request Build Slot / Local Intro →"}
        </button>
      </div>
    </form>
  );
}
