"use client";

import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { parseBuyerConciergePrefill } from "@/lib/agent-handoff";
import { BUSINESS } from "@/lib/business";
import {
  BUYING_TIMELINE_LABELS,
  BUYING_TIMELINE_SHORT_LABELS,
  CONCIERGE_INTENT_LABELS,
  formatBuyerDossierMessage,
  isPhoneEligibleForConcierge,
  PURCHASE_PATH_LABELS,
  PURCHASE_PATH_SHORT_LABELS,
  scoreBuyerReadinessTier,
  type BuyingTimeline,
  type ConciergeIntent,
  type PurchasePath,
} from "@/lib/buyer-dossier";
import {
  hasActiveBuyerProfile,
  summarizeSavedProfileChips,
} from "@/lib/buyer-garage";
import {
  validateInquiry,
  type ReferralChannel,
} from "@/lib/inquiry-validation";
import { useBuyerGarage } from "@/lib/use-buyer-garage";
import {
  getWeb3FormsKey,
  isValidEmail,
  submitWeb3Forms,
} from "@/lib/web3forms";
import { registerWebMcpTools, useUrlSearch } from "@/components/WebMcpBridge";

function subscribeLocationHash(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

function useUrlHash(): string {
  return useSyncExternalStore(
    subscribeLocationHash,
    () => (typeof window !== "undefined" ? window.location.hash : ""),
    () => ""
  );
}

const TIMELINE_OPTIONS: BuyingTimeline[] = [
  "0-90-days",
  "3-6-months",
  "6-12-plus-months",
];

const PATH_OPTIONS: PurchasePath[] = [
  "new-in-stock",
  "custom-build-slot",
  "vetted-pre-owned",
  "have-quote-to-audit",
];

export interface BuyerConciergeCardProps {
  modelSlug?: string;
  modelDisplayName?: string;
  comparedModels?: string[];
  streetBandLabel?: string;
  selectedAddOnLabels?: string[];
  sourceRoute: string;
  defaultExpanded?: boolean;
  defaultIntent?: ConciergeIntent;
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
}

export default function BuyerConciergeCard({
  modelSlug,
  modelDisplayName,
  comparedModels,
  streetBandLabel,
  selectedAddOnLabels = [],
  sourceRoute,
  defaultExpanded = true,
  defaultIntent = "vetted-fulfillment-match",
  eyebrow = "100% Free Buyer's-Side Concierge · Zero Dealer CRM Call Centers",
  headline = "Your Logical Next Step — Don't Start Over on a Dealer Sales Floor.",
  subheadline = "Sit on the buyer's side of the table. Founder Mark Abplanalp (13-year Sprinter 3500 EXT Sportsmobile owner in Post Falls, ID) reviews your specs personally—whether you want a 5-point street-price & payload sanity check on a dealer quote or a warm intro to vetted no-games inventory and open build slots.",
}: BuyerConciergeCardProps) {
  const urlSearch = useUrlSearch();
  const urlHash = useUrlHash();
  const urlPrefill = useMemo(
    () => parseBuyerConciergePrefill(urlSearch),
    [urlSearch]
  );

  const { profile: garageProfile, isSampleDemo } = useBuyerGarage();
  const garageProfileChips = useMemo(() => {
    if (isSampleDemo || !hasActiveBuyerProfile(garageProfile) || !garageProfile) {
      return [];
    }
    return summarizeSavedProfileChips(garageProfile);
  }, [garageProfile, isSampleDemo]);

  const targetModels = useMemo(() => {
    if (modelDisplayName) return [modelDisplayName];
    if (comparedModels && comparedModels.length > 0) return comparedModels;
    return ["Verified Class B / 4x4 Class C Shortlist"];
  }, [modelDisplayName, comparedModels]);

  const [manualExpanded, setManualExpanded] = useState<boolean | null>(null);
  const [intentEdit, setIntentEdit] = useState<ConciergeIntent | null>(null);
  const [timelineEdit, setTimelineEdit] = useState<BuyingTimeline | null>(null);
  const [pathEdit, setPathEdit] = useState<PurchasePath | null>(null);
  const [nameEdit, setNameEdit] = useState<string | null>(null);
  const [emailEdit, setEmailEdit] = useState<string | null>(null);
  const [stateZipEdit, setStateZipEdit] = useState<string | null>(null);
  const [phoneEdit, setPhoneEdit] = useState<string | null>(null);
  const [notesEdit, setNotesEdit] = useState<string | null>(null);
  const [webMcpActive, setWebMcpActive] = useState(false);

  const autoOpenFromUrl =
    urlPrefill.conciergeRequested ||
    urlHash.toLowerCase() === "#buyer-concierge";

  const isExpanded =
    manualExpanded ?? (defaultExpanded || autoOpenFromUrl || webMcpActive);

  const intent: ConciergeIntent =
    intentEdit ?? urlPrefill.intent ?? defaultIntent;
  const timeline: BuyingTimeline =
    timelineEdit ?? urlPrefill.timeline ?? "0-90-days";
  const path: PurchasePath =
    pathEdit ??
    urlPrefill.path ??
    (intent === "quote-sanity-check" ? "have-quote-to-audit" : "new-in-stock");
  const name = nameEdit ?? urlPrefill.name;
  const email = emailEdit ?? urlPrefill.email;
  const stateOrZip = stateZipEdit ?? urlPrefill.stateOrZip;
  const phone = phoneEdit ?? urlPrefill.phone;
  const notes = notesEdit ?? urlPrefill.notes;

  const viaChannel: ReferralChannel = webMcpActive ? "webmcp" : urlPrefill.via;
  const hasPrefillDraft = webMcpActive || urlPrefill.prefilledFields.length > 0;
  const readinessTier = scoreBuyerReadinessTier(timeline, path);
  const showOptionalPhone = isPhoneEligibleForConcierge(timeline, path);

  const [botcheck, setBotcheck] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedDossier, setSubmittedDossier] = useState("");
  const [receiptCopied, setReceiptCopied] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return registerWebMcpTools([
      {
        name: "starryvan_fill_buyer_concierge_draft",
        description: `Populate the visible StarryVan Buyer's-Side Concierge Dossier (${targetModels.join(" vs. ")}) as a human-reviewable draft without submitting. 100% free to the buyer; never auto-routes to dealer CRMs.`,
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: "object",
          properties: {
            intent: {
              type: "string",
              enum: ["vetted-fulfillment-match", "quote-sanity-check"],
              description:
                "Whether the buyer wants vetted stock / open build slots or a 5-point dealer quote / used rig sanity check.",
            },
            timeline: {
              type: "string",
              enum: ["0-90-days", "3-6-months", "6-12-plus-months"],
              description: "Target buying window.",
            },
            path: {
              type: "string",
              enum: [
                "new-in-stock",
                "custom-build-slot",
                "vetted-pre-owned",
                "have-quote-to-audit",
              ],
              description: "Preferred purchase path.",
            },
            state: {
              type: "string",
              description: "Buyer home state or ZIP code (max 30 chars).",
            },
            name: {
              type: "string",
              description: "Buyer name (max 100 chars).",
            },
            email: {
              type: "string",
              description: "Buyer reply email.",
            },
            phone: {
              type: "string",
              description:
                "Optional phone number (only used when buying window is 0-90-days or have-quote-to-audit and buyer wants a text/call).",
            },
            notes: {
              type: "string",
              description:
                "Dealer quote numbers, listing URL/VIN, garage door height, or payload/pet questions.",
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const params = new URLSearchParams();
          for (const key of [
            "intent",
            "timeline",
            "path",
            "state",
            "name",
            "email",
            "phone",
            "notes",
          ] as const) {
            const val = args[key];
            if (typeof val === "string" && val.trim()) {
              params.set(key, val);
            }
          }
          const parsed = parseBuyerConciergePrefill(params);
          if (parsed.intent) setIntentEdit(parsed.intent);
          if (parsed.timeline) setTimelineEdit(parsed.timeline);
          if (parsed.path) setPathEdit(parsed.path);
          if (parsed.stateOrZip) setStateZipEdit(parsed.stateOrZip);
          if (parsed.name) setNameEdit(parsed.name);
          if (parsed.email) setEmailEdit(parsed.email);
          if (parsed.phone) setPhoneEdit(parsed.phone);
          if (parsed.notes) setNotesEdit(parsed.notes);

          setManualExpanded(true);
          setWebMcpActive(true);
          setErrorMsg("");

          containerRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });

          const nextTimeline = parsed.timeline ?? timeline;
          const nextPath = parsed.path ?? path;
          const nextTier = scoreBuyerReadinessTier(nextTimeline, nextPath);

          const missingRequiredFields: string[] = [];
          if (!parsed.name && !name) missingRequiredFields.push("name");
          if (!parsed.email && !email) missingRequiredFields.push("email");
          if (!parsed.stateOrZip && !stateOrZip) {
            missingRequiredFields.push("stateOrZip");
          }

          const payload = {
            status: "draft_ready_for_human_submit",
            readinessTier: nextTier,
            targetModels,
            ...(modelSlug ? { modelSlug } : {}),
            populatedFields: parsed.prefilledFields,
            missingRequiredFields,
            requiresHumanSubmit: true,
            message:
              "Buyer Concierge Dossier draft is now populated on screen. Ask the buyer to review their details and click the submit button to send directly to Mark Abplanalp.",
          };
          return {
            content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
            structuredContent: payload,
          };
        },
      },
    ]);
  }, [modelSlug, targetModels, timeline, path, name, email, stateOrZip]);

  function handleSelectIntent(nextIntent: ConciergeIntent) {
    setIntentEdit(nextIntent);
    if (nextIntent === "quote-sanity-check") {
      setPathEdit("have-quote-to-audit");
    } else if (path === "have-quote-to-audit") {
      setPathEdit("new-in-stock");
    }
  }

  async function handleCopyReceipt() {
    if (!submittedDossier) return;
    try {
      await navigator.clipboard.writeText(submittedDossier);
      setReceiptCopied(true);
      setTimeout(() => setReceiptCopied(false), 2600);
    } catch {
      // Ignore clipboard permission blocks
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (botcheck.trim() !== "") return;
    if (!name.trim()) {
      setErrorMsg("Please enter your name so Mark knows who he is advising.");
      setStatus("error");
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMsg("Please enter a valid reply email address.");
      setStatus("error");
      return;
    }
    if (!stateOrZip.trim()) {
      setErrorMsg(
        "Please enter your home State or ZIP so Mark can check regional builders, taxes, and elevation/winter fit."
      );
      setStatus("error");
      return;
    }

    const dossierText = formatBuyerDossierMessage({
      intent,
      timeline,
      path,
      targetModels,
      configuredStreetBand: streetBandLabel,
      selectedAddOns: selectedAddOnLabels,
      garageProfileChips,
      buyerName: name.trim(),
      buyerEmail: email.trim(),
      stateOrZip: stateOrZip.trim(),
      phone: showOptionalPhone ? phone.trim() : "",
      notes: notes.trim(),
      sourceRoute,
      via: viaChannel,
    });

    const checked = validateInquiry({
      name: name.trim(),
      email: email.trim(),
      topic: "buyer-concierge",
      message: dossierText,
      website: botcheck,
      via: viaChannel,
    });

    if (!checked.ok) {
      setErrorMsg(checked.error);
      setStatus("error");
      return;
    }

    setStatus("sending");
    const web3Key = getWeb3FormsKey();

    try {
      if (web3Key) {
        const result = await submitWeb3Forms({
          accessKey: web3Key,
          subject: `StarryVan Buyer Concierge [${readinessTier}]: ${targetModels[0]}`,
          name: checked.data.name,
          email: checked.data.email,
          botcheck,
          fields: {
            inquiry_type: "StarryVan Buyer's-Side Concierge Dossier",
            readiness_tier: readinessTier,
            concierge_intent: CONCIERGE_INTENT_LABELS[intent],
            buying_window: BUYING_TIMELINE_LABELS[timeline],
            purchase_path: PURCHASE_PATH_LABELS[path],
            buyer_state_zip: stateOrZip.trim(),
            optional_phone:
              showOptionalPhone && phone.trim()
                ? phone.trim()
                : "Email-only (no phone requested)",
            target_models: targetModels.join(" | "),
            configured_street_band:
              streetBandLabel || "Published baseline",
            selected_addons:
              selectedAddOnLabels.length > 0
                ? selectedAddOnLabels.join("; ")
                : "None toggled",
            garage_profile_chips:
              garageProfileChips.length > 0
                ? garageProfileChips.join(" · ")
                : "None saved",
            source_page: sourceRoute,
            referral_channel: viaChannel,
            message: dossierText,
          },
        });

        if (result.ok) {
          setSubmittedDossier(dossierText);
          setStatus("sent");
          return;
        }
        setErrorMsg(`${result.error} Or email ${BUSINESS.email} directly.`);
        setStatus("error");
        return;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: checked.data.name,
          email: checked.data.email,
          topic: "buyer-concierge",
          message: dossierText,
          website: botcheck,
          via: viaChannel,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSubmittedDossier(dossierText);
        setStatus("sent");
      } else {
        setErrorMsg(
          typeof data.error === "string"
            ? data.error
            : `Online delivery is temporarily unavailable. Please email ${BUSINESS.email} directly.`
        );
        setStatus("error");
      }
    } catch {
      setErrorMsg(
        `Network error while sending dossier. Please try again or email ${BUSINESS.email}.`
      );
      setStatus("error");
    }
  }

  const fieldCls =
    "w-full bg-basalt-deep border border-white/20 rounded-sm px-3.5 py-2.5 text-sm text-chalk placeholder:text-chalk/40 focus:border-signal focus:outline-none";

  if (!isExpanded) {
    return (
      <div
        id="buyer-concierge"
        ref={containerRef}
        className="scroll-mt-24 pt-5 mt-6 border-t border-white/14 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div>
          <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-alpine-bright mb-1">
            100% Free Buyer&apos;s-Side Guidance · Zero Dealer CRM Spam
          </p>
          <p className="text-xs sm:text-sm text-chalk/85 leading-relaxed">
            <strong className="text-champagne font-display uppercase tracking-wide mr-1.5">
              Ready for Your Next Step on {targetModels[0]}?
            </strong>
            Get a free 5-point dealer quote &amp; OCCC payload sanity check from
            Mark—or check vetted no-games regional stock &amp; build slots.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              handleSelectIntent("vetted-fulfillment-match");
              setManualExpanded(true);
            }}
            className="px-4 py-3 text-xs font-display font-bold tracking-[0.14em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-champagne/45 text-champagne rounded-sm transition-colors cursor-pointer"
          >
            Check Vetted Stock / Slots
          </button>
          <button
            type="button"
            onClick={() => {
              handleSelectIntent("quote-sanity-check");
              setManualExpanded(true);
            }}
            className="px-5 py-3 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
          >
            Free Quote Sanity Check &rarr;
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="buyer-concierge"
      ref={containerRef}
      className="scroll-mt-24 bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-xl"
    >
      <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
      <div className="p-6 sm:p-8">
        {/* Header & Collapse Option (when embedded in Cockpit) */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div className="max-w-3xl">
            <p className="font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-alpine-bright mb-1.5">
              {eyebrow}
            </p>
            <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk leading-tight mb-2">
              {headline}
            </h3>
            <p className="text-xs sm:text-sm text-chalk/80 leading-relaxed">
              {subheadline}
            </p>
          </div>
          {!defaultExpanded && status !== "sent" && (
            <button
              type="button"
              onClick={() => setManualExpanded(false)}
              className="font-mono text-[11px] uppercase tracking-wider text-chalk/60 hover:text-champagne cursor-pointer"
            >
              Minimize &times;
            </button>
          )}
        </div>

        {/* Pre-Attached Context Chips */}
        <div className="bg-basalt-deep border border-white/12 rounded-xs p-3.5 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-champagne mr-1">
              Attached to Your Dossier:
            </span>
            {targetModels.map((m) => (
              <span
                key={m}
                className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-xs bg-basalt border border-champagne/40 text-chalk"
              >
                {m}
              </span>
            ))}
            {streetBandLabel && (
              <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-xs bg-alpine/25 border border-alpine-bright/50 text-alpine-bright">
                Est. Band: {streetBandLabel}
              </span>
            )}
            {selectedAddOnLabels.map((addon) => (
              <span
                key={addon}
                className="font-mono text-[11px] px-2.5 py-0.5 rounded-xs bg-signal/20 border border-signal/55 text-chalk"
              >
                + {addon}
              </span>
            ))}
            {garageProfileChips.map((chip) => (
              <span
                key={chip}
                className="font-mono text-[11px] px-2.5 py-0.5 rounded-xs bg-basalt border border-white/20 text-chalk/85"
              >
                Garage: {chip}
              </span>
            ))}
          </div>
        </div>

        {status === "sent" ? (
          <div className="bg-basalt-deep border border-alpine-bright/50 rounded-sm p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono font-bold text-xs tracking-[0.2em] uppercase text-alpine-bright mb-1">
                  Buyer Dossier Logged · {readinessTier} ✓
                </p>
                <h4 className="font-display font-extrabold uppercase text-2xl text-chalk">
                  Sent Directly to Mark Abplanalp&apos;s Inbox.
                </h4>
              </div>
              <button
                type="button"
                onClick={handleCopyReceipt}
                className="px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider bg-alpine hover:bg-alpine/85 border border-alpine-bright text-chalk rounded-xs transition-colors cursor-pointer"
              >
                {receiptCopied
                  ? "Dossier Receipt Copied ✓"
                  : "Copy My Buyer Dossier Receipt"}
              </button>
            </div>
            <p className="text-sm text-chalk/85 leading-relaxed">
              Zero auto-routing into dealership CRM call centers. Mark reviews
              every buyer dossier personally in Post Falls, Idaho and will reply
              to <strong className="text-champagne">{email.trim()}</strong>{" "}
              within 1–2 business days with independent street-price, payload, or
              vetted allocation feedback.
            </p>
            <details className="bg-basalt border border-white/12 rounded-xs p-3.5">
              <summary className="cursor-pointer font-mono text-xs font-semibold uppercase tracking-wider text-champagne">
                View 1-Page Buyer Dossier Receipt
              </summary>
              <pre className="mt-3 font-mono text-[11px] text-chalk/80 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {submittedDossier}
              </pre>
            </details>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {hasPrefillDraft && (
              <p
                role="status"
                className="font-mono text-xs text-champagne border-l-2 border-signal pl-3 py-0.5 leading-relaxed"
              >
                Buyer Dossier draft pre-filled — confirm your timeline, state,
                and reply email below before sending to Mark.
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

            {/* Two Tactile Intent Tabs */}
            <div>
              <span className="block font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-champagne mb-2">
                01 // How Can Mark Help On Your Side of the Table?
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectIntent("vetted-fulfillment-match")}
                  aria-pressed={intent === "vetted-fulfillment-match"}
                  className={`text-left p-4 rounded-sm border transition-all cursor-pointer ${
                    intent === "vetted-fulfillment-match"
                      ? "bg-signal/20 border-signal text-chalk shadow-md"
                      : "bg-basalt-deep border-white/16 text-chalk/80 hover:border-champagne/60"
                  }`}
                >
                  <span className="block font-display font-extrabold uppercase text-base sm:text-lg text-chalk mb-0.5">
                    Check Vetted Stock / Open Build Slots
                  </span>
                  <span className="block text-xs text-chalk/75 leading-snug">
                    Find real regional allocation or custom PNW/Western build
                    slots without cold-calling 10 sales desks.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectIntent("quote-sanity-check")}
                  aria-pressed={intent === "quote-sanity-check"}
                  className={`text-left p-4 rounded-sm border transition-all cursor-pointer ${
                    intent === "quote-sanity-check"
                      ? "bg-signal/20 border-signal text-chalk shadow-md"
                      : "bg-basalt-deep border-white/16 text-chalk/80 hover:border-champagne/60"
                  }`}
                >
                  <span className="block font-display font-extrabold uppercase text-base sm:text-lg text-chalk mb-0.5">
                    Sanity-Check a Quote or Used Rig
                  </span>
                  <span className="block text-xs text-chalk/75 leading-snug">
                    5-point audit of dealer out-the-door pricing, lithium kWh,
                    OCCC payload margin, and lot red flags.
                  </span>
                </button>
              </div>
            </div>

            {/* Buying Window + Purchase Path Pills */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5">
                <span className="block font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-champagne mb-2">
                  02 // Target Buying Window *
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {TIMELINE_OPTIONS.map((opt) => {
                    const active = timeline === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTimelineEdit(opt)}
                        aria-pressed={active}
                        className={`px-2.5 py-2.5 rounded-xs font-mono text-xs font-bold uppercase border transition-colors cursor-pointer ${
                          active
                            ? "bg-champagne text-basalt-deep border-champagne"
                            : "bg-basalt-deep border-white/18 text-chalk/80 hover:border-champagne/60"
                        }`}
                      >
                        {BUYING_TIMELINE_SHORT_LABELS[opt]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="block font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-champagne mb-2">
                  03 // Preferred Purchase Path *
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PATH_OPTIONS.map((opt) => {
                    const active = path === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setPathEdit(opt);
                          if (opt === "have-quote-to-audit") {
                            setIntentEdit("quote-sanity-check");
                          }
                        }}
                        aria-pressed={active}
                        className={`px-2.5 py-2.5 rounded-xs font-mono text-[11px] font-bold uppercase border transition-colors cursor-pointer leading-tight ${
                          active
                            ? "bg-alpine text-chalk border-alpine-bright"
                            : "bg-basalt-deep border-white/18 text-chalk/80 hover:border-champagne/60"
                        }`}
                      >
                        {PURCHASE_PATH_SHORT_LABELS[opt]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Name, Email, State/ZIP */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <label className="block sm:col-span-4">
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

              <label className="block sm:col-span-5">
                <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1.5">
                  Reply Email (Email-First, Zero Spam) *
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

              <label className="block sm:col-span-3">
                <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1.5">
                  Home State or ZIP *
                </span>
                <input
                  type="text"
                  required
                  maxLength={30}
                  value={stateOrZip}
                  onChange={(e) => setStateZipEdit(e.target.value)}
                  placeholder="ID / 83854"
                  className={fieldCls}
                />
              </label>
            </div>

            {/* Strictly Optional Phone — ONLY for 0-90 Days or Quote Sanity Check */}
            {showOptionalPhone && (
              <label className="block">
                <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-alpine-bright mb-1.5">
                  Phone Number (Optional &middot; Only if you want Mark to
                  text/call)
                </span>
                <input
                  type="tel"
                  maxLength={30}
                  value={phone}
                  onChange={(e) => setPhoneEdit(e.target.value)}
                  placeholder="Optional — leave blank for email-only reply"
                  className={fieldCls}
                />
              </label>
            )}

            {/* Notes / Quote or Listing Details */}
            <label className="block">
              <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1.5">
                {intent === "quote-sanity-check"
                  ? "Dealer Quote Numbers, Listing URL / VIN, or Spec Questions (Optional)"
                  : "Must-Have Specs, Garage Door Height, Pet A/C, or Trade-In Notes (Optional)"}
              </span>
              <textarea
                rows={3}
                maxLength={1400}
                value={notes}
                onChange={(e) => setNotesEdit(e.target.value)}
                placeholder={
                  intent === "quote-sanity-check"
                    ? "e.g. Quoted $198k out-the-door on a 2026 unit—want to check fair street band, yellow OCCC sticker weight with 2 dogs, and doc/prep add-ons..."
                    : "e.g. Need true 4-season heated plumbing, 10+ kWh for summer pet A/C, and a 12-ft shop door fit..."
                }
                className={fieldCls}
              />
            </label>

            {status === "error" && errorMsg && (
              <p className="text-xs text-red-200 bg-red-950/60 border border-red-700 rounded-sm px-3.5 py-2.5">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-white/12">
              <div className="space-y-1">
                <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-xs bg-alpine/30 border border-alpine-bright/50 text-alpine-bright">
                  Readiness Profile: {readinessTier} &middot; 100% Free to Buyer
                </span>
                <p className="font-mono text-[11px] text-chalk/65">
                  Routes directly to Mark Abplanalp &mdash; never auto-routed to
                  dealership sales call centers.{" "}
                  <Link
                    href="/privacy"
                    className="underline hover:text-champagne"
                  >
                    Privacy Promise
                  </Link>
                </p>
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="px-6 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover disabled:opacity-60 text-chalk rounded-sm transition-colors shrink-0 cursor-pointer"
              >
                {status === "sending"
                  ? "Sending Buyer Dossier…"
                  : intent === "quote-sanity-check"
                    ? "Send Quote / Rig for Free Sanity Check →"
                    : "Send My Buyer Dossier to Mark →"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
