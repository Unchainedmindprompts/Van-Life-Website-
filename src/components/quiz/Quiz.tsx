"use client";

import Link from "next/link";
import { useState } from "react";
import {
  steps,
  rankVans,
  buildReasons,
  buildPetAssessment,
  buildChassisAssessment,
  buildPowertrainAssessment,
  type VehicleScope,
} from "@/lib/quiz";
import { formatVanName, vans, VEHICLE_TYPE_LABELS } from "@/lib/vans";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  getWeb3FormsKey,
  isValidEmail,
  submitWeb3Forms,
} from "@/lib/web3forms";
import {
  BUYING_TIMELINE_LABELS,
  BUYING_TIMELINE_SHORT_LABELS,
  formatBuyerDossierMessage,
  isPhoneEligibleForConcierge,
  PURCHASE_PATH_LABELS,
  scoreBuyerReadinessTier,
  type BuyingTimeline,
  type PurchasePath,
} from "@/lib/buyer-dossier";
import { validateInquiry } from "@/lib/inquiry-validation";
import VanVisualHeader from "@/components/VanVisualHeader";
import { getVerifiedTelemetry } from "@/components/SpecTelemetry";
import SaveToGarageButton from "@/components/garage/SaveToGarageButton";
import {
  hasActiveBuyerProfile,
  summarizeSavedProfileChips,
} from "@/lib/buyer-garage";
import { openMyGarageDrawer, useBuyerGarage } from "@/lib/use-buyer-garage";

const CLASS_B_COUNT = vans.filter((v) => v.vehicleType === "class-b-van").length;
const CROSSOVER_COUNT = vans.filter(
  (v) => v.vehicleType === "crossover-truck"
).length;

const SCOPE_OPTIONS: { id: VehicleScope; label: string; sub: string }[] = [
  {
    id: "class-b-van",
    label: `Class B Vans Only (${CLASS_B_COUNT})`,
    sub: "Pure steel-body cargo vans that park in standard spaces",
  },
  {
    id: "all",
    label: `All Verified Rigs (${vans.length})`,
    sub: "Class B vans + 4x4 crossovers & expedition trucks",
  },
  {
    id: "crossover-truck",
    label: `4x4 Crossovers & Trucks (${CROSSOVER_COUNT})`,
    sub: "Wider composite AWD cutaways & 4x4 expedition trucks",
  },
];

export default function Quiz() {
  const [step, setStep] = useState(0); // 0 = intro, 1..11 = questions, 12 = result
  const [vehicleScope, setVehicleScope] = useState<VehicleScope>("all");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [stateOrZip, setStateOrZip] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [timelineOverride, setTimelineOverride] =
    useState<BuyingTimeline | null>(null);
  const [purchasePath, setPurchasePath] =
    useState<PurchasePath>("new-in-stock");
  const [botcheck, setBotcheck] = useState("");
  const [alerts, setAlerts] = useState(true);
  const [subState, setSubState] = useState<
    "idle" | "sending" | "done" | "error"
  >("idle");
  const [subError, setSubError] = useState("");
  const [submittedDossier, setSubmittedDossier] = useState("");
  const [receiptCopied, setReceiptCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const {
    profile: savedProfile,
    totalSavedCount,
    saveQuizProfile,
    getShareUrl,
  } = useBuyerGarage();

  const isIntro = step === 0;
  const isDone = step > steps.length;
  const currentStep = !isIntro && !isDone ? steps[step - 1] : null;

  function handleNext() {
    if (!selected || !currentStep) return;
    const nextAnswers = { ...answers, [currentStep.id]: selected };
    setAnswers(nextAnswers);
    setSelected(null);

    if (step === steps.length) {
      const rankedNext = rankVans(nextAnswers, vehicleScope);
      const topIds = [rankedNext[0]?.van.id, rankedNext[1]?.van.id].filter(
        (id): id is string => Boolean(id)
      );
      saveQuizProfile(nextAnswers, vehicleScope, topIds);
    }
    setStep((s) => s + 1);
  }

  function handleBack() {
    if (step <= 1) {
      setStep(0);
      setSelected(null);
      return;
    }
    const prev = steps[step - 2];
    setSelected(answers[prev.id] ?? null);
    setStep((s) => s - 1);
  }

  function inferQuizTimeline(ans: Record<string, string>): BuyingTimeline {
    if (ans["timeline"] === "now") return "0-90-days";
    if (ans["timeline"] === "researching") return "6-12-plus-months";
    return "3-6-months";
  }

  function handleRestart() {
    setStep(0);
    setAnswers({});
    setSelected(null);
    setEmail("");
    setBuyerName("");
    setStateOrZip("");
    setPhone("");
    setNotes("");
    setTimelineOverride(null);
    setPurchasePath("new-in-stock");
    setBotcheck("");
    setSubState("idle");
    setSubError("");
    setSubmittedDossier("");
    setReceiptCopied(false);
  }

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    const effectiveTimeline = timelineOverride ?? inferQuizTimeline(answers);
    const readinessTier = scoreBuyerReadinessTier(
      effectiveTimeline,
      purchasePath
    );
    const nameRequired = readinessTier !== "Tier C (6–12m+ Radar)";
    const phoneEligible = isPhoneEligibleForConcierge(
      effectiveTimeline,
      purchasePath
    );

    const cleanEmail = email.trim();
    const cleanName = buyerName.trim();
    const cleanStateZip = stateOrZip.trim();

    if (nameRequired && !cleanName) {
      setSubState("error");
      setSubError(
        "Please enter your name so Mark can review your match dossier personally."
      );
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setSubState("error");
      setSubError("Please enter a valid email address.");
      return;
    }
    if (!cleanStateZip) {
      setSubState("error");
      setSubError(
        "Please enter your State or ZIP so we can check regional builders, elevation/winter fit, and local allocation."
      );
      return;
    }
    if (botcheck.trim() !== "") {
      setSubState("error");
      setSubError(
        `Unable to submit. Please email ${BUSINESS.email} directly.`
      );
      return;
    }

    const ranked = rankVans(answers, vehicleScope);
    const winner = ranked[0]?.van;
    const runnerUp = ranked[1]?.van;
    if (!winner || !runnerUp) return;

    const winnerFull = formatVanName(winner.maker, winner.name);
    const runnerUpFull = formatVanName(runnerUp.maker, runnerUp.name);
    const chassisCheck = buildChassisAssessment(winner, answers, vehicleScope);
    const powertrainCheck = buildPowertrainAssessment(winner, answers);
    const petCheck = buildPetAssessment(winner, answers);
    const budgetOpt = steps
      .find((s) => s.id === "budget")
      ?.options.find((o) => o.id === answers["budget"]);

    const engineeringLines: string[] = [
      `Vehicle Scope: ${SCOPE_OPTIONS.find((s) => s.id === vehicleScope)?.label ?? vehicleScope}`,
      ...(chassisCheck ? [`Chassis Rule: ${chassisCheck.badge}`] : []),
      ...(powertrainCheck ? [`Fuel & Duty Cycle: ${powertrainCheck.badge}`] : []),
      ...(petCheck ? [`Pet Unplugged A/C Audit: ${petCheck.badge}`] : []),
      `Compare Link: ${ORIGIN}/compare?vans=${winner.id},${runnerUp.id}`,
      `Used Rig Radar Opt-In: ${alerts ? "Yes" : "No"}`,
      ...steps.map((s) => {
        const ansId = answers[s.id];
        const opt = s.options.find((o) => o.id === ansId);
        return `${s.id.toUpperCase()}: ${opt ? opt.label : "Not answered"}`;
      }),
    ];

    const garageChips =
      hasActiveBuyerProfile(savedProfile) && savedProfile
        ? summarizeSavedProfileChips(savedProfile)
        : [];

    const dossierText = formatBuyerDossierMessage({
      intent:
        purchasePath === "have-quote-to-audit"
          ? "quote-sanity-check"
          : "vetted-fulfillment-match",
      timeline: effectiveTimeline,
      path: purchasePath,
      targetModels: [
        `#1 Match: ${winnerFull} (${winner.priceRange})`,
        `#2 Runner-Up: ${runnerUpFull} (${runnerUp.priceRange})`,
      ],
      quizEngineeringProfile: engineeringLines,
      garageProfileChips: garageChips,
      budgetBand: budgetOpt?.label,
      buyerName: cleanName || "Early-Research Radar Buyer",
      buyerEmail: cleanEmail,
      stateOrZip: cleanStateZip,
      phone: phoneEligible ? phone.trim() : "",
      notes: notes.trim(),
      sourceRoute: "/find-my-van",
      via: "direct",
    });

    const fallbackName = cleanName || "Quiz Match Radar Buyer";
    const checked = validateInquiry({
      name: fallbackName,
      email: cleanEmail,
      topic: "buyer-concierge",
      message: dossierText,
      website: botcheck,
      via: "direct",
    });

    if (!checked.ok) {
      setSubState("error");
      setSubError(checked.error);
      return;
    }

    setSubState("sending");
    setSubError("");

    const web3Key =
      (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim() || getWeb3FormsKey();

    try {
      if (web3Key) {
        const compareUrl = `${ORIGIN}/compare?vans=${winner.id},${runnerUp.id}`;
        const result = await submitWeb3Forms({
          accessKey: web3Key,
          subject: `StarryVan Scorecard [${readinessTier}]: ${winnerFull}`,
          name: fallbackName,
          email: cleanEmail,
          botcheck,
          fields: {
            form_source: `Find My Van ${steps.length}-Question Buying-Journey Scorecard`,
            readiness_tier: readinessTier,
            buying_window: BUYING_TIMELINE_LABELS[effectiveTimeline],
            purchase_path: PURCHASE_PATH_LABELS[purchasePath],
            buyer_state_zip: cleanStateZip,
            optional_phone:
              phoneEligible && phone.trim()
                ? phone.trim()
                : "Email-only (no phone requested)",
            top_match: `${winnerFull} (${winner.priceRange})`,
            runner_up: `${runnerUpFull} (${runnerUp.priceRange})`,
            used_class_b_van_alert: alerts
              ? "Yes — notify me when vetted used matches or open build slots go live"
              : "No — dossier review only",
            comparison_link: compareUrl,
            message: dossierText,
          },
        });

        if (result.ok) {
          setSubmittedDossier(dossierText);
          setSubState("done");
        } else {
          setSubState("error");
          setSubError(
            `${result.error} You can compare your top two matches above or email ${BUSINESS.email} directly.`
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
          topic: "buyer-concierge",
          message: dossierText,
          website: botcheck,
          via: "direct",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSubmittedDossier(dossierText);
        setSubState("done");
      } else {
        setSubState("error");
        setSubError(
          typeof data.error === "string"
            ? data.error
            : `Email delivery is temporarily unavailable. You can compare your top two matches above or email ${BUSINESS.email} directly.`
        );
      }
    } catch {
      setSubState("error");
      setSubError(
        `Something went wrong sending that request. Please email ${BUSINESS.email} directly.`
      );
    }
  }

  /* ── Intro Stage (Daylight Chalk + Basalt Configurator Monolith) ── */
  if (isIntro) {
    return (
      <section className="relative z-10 bg-chalk text-ink px-6 py-16 md:py-22">
        <div className="max-w-3xl mx-auto bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-xl">
          {/* Basalt Crown */}
          <div className="bg-basalt text-chalk">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne">
                00 / Expedition Rig Configurator
              </span>
              <div className="flex flex-wrap gap-2">
                <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-alpine-bright bg-alpine/30 border border-alpine-bright/40 px-2.5 py-0.5">
                  Pet &amp; Budget Constraints
                </span>
                <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-chalk/80 bg-basalt-deep border border-white/15 px-2.5 py-0.5">
                  60 Sec · Ungated
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-ink leading-[0.95] mb-4">
              Dial In Your Chassis, Terrain, Crew, Pets &amp;{" "}
              <span className="text-signal-ink">Real Budget Ceiling.</span>
            </h2>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
              Answer eleven quick questions—covering your roads, Mercedes vs.
              Ford/Ram dealership preference, Gas vs. Diesel driving habits,
              sleeping berths, furry travel companions, winter plans, bathroom
              needs, and budget ceiling—to rank all {vans.length}{" "}
              manufacturer-verified rigs.
            </p>

            {hasActiveBuyerProfile(savedProfile) && (
              <div className="mb-8 bg-basalt text-chalk border-l-[3px] border-alpine-bright rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-alpine-bright mb-1">
                    Active Trip Profile Saved On This Device
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {summarizeSavedProfileChips(savedProfile).map((c) => (
                      <span
                        key={c}
                        className="font-mono text-[10px] px-2 py-0.5 bg-basalt-deep border border-white/14 text-chalk/85 rounded-xs"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={openMyGarageDrawer}
                  className="px-4 py-2 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shrink-0 cursor-pointer"
                >
                  Open My Garage ({totalSavedCount})
                </button>
              </div>
            )}

            {/* Tactile Vehicle Scope Selector */}
            <div className="mb-8">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-signal-ink mb-3">
                Select Platform Scope
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SCOPE_OPTIONS.map((opt) => {
                  const active = vehicleScope === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setVehicleScope(opt.id)}
                      className={`text-left rounded-sm overflow-hidden border transition-all cursor-pointer ${
                        active
                          ? "bg-basalt text-chalk border-basalt shadow-lg"
                          : "bg-chalk/70 text-ink border-ink/16 hover:border-ink/40"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className={`h-[3px] w-full ${
                          active ? "bg-signal" : "bg-transparent"
                        }`}
                      />
                      <div className="p-4">
                        <span className="block font-display font-bold uppercase text-base tracking-wide mb-1">
                          {opt.label}
                        </span>
                        <span
                          className={`block text-xs leading-snug ${
                            active ? "text-chalk/70" : "text-ink-muted"
                          }`}
                        >
                          {opt.sub}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-ink/12">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-8 py-4 font-display font-bold text-sm sm:text-base tracking-[0.18em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-lg cursor-pointer"
              >
                Launch {steps.length}-Step Matcher &rarr;
              </button>
              <p className="font-mono text-xs text-ink-muted">
                Instant ranking · Zero email gate
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ── Result Stage (Showroom Winner Monolith + Pet Safety + Referral & Compare Handoff) ── */
  if (isDone) {
    const ranked = rankVans(answers, vehicleScope);
    const winner = ranked[0].van;
    const runnerUp = ranked[1]?.van ?? ranked[0].van;
    const winnerTel = getVerifiedTelemetry(winner.id);
    const winnerOver = ranked[0].tier > 0 ? ranked[0].overBy : 0;
    const runnerUpOver =
      ranked[1] && ranked[1].tier > 0 ? ranked[1].overBy : 0;
    const reasons = buildReasons(winner, ranked[0].byStep, answers);
    const chassisAssessment = buildChassisAssessment(
      winner,
      answers,
      vehicleScope
    );
    const powertrainAssessment = buildPowertrainAssessment(winner, answers);
    const petAssessment = buildPetAssessment(winner, answers);
    const budgetLabel = steps
      .find((s) => s.id === "budget")
      ?.options.find((o) => o.id === answers["budget"])?.label;
    const timelineLabel = steps
      .find((s) => s.id === "timeline")
      ?.options.find((o) => o.id === answers["timeline"])?.label;

    return (
      <section className="relative z-10 bg-chalk text-ink px-6 py-16 md:py-22">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                12 / Verified Build Recommendation
              </span>
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            </div>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl text-ink leading-[0.95] mb-2">
              Your #1 Engineered Match.
            </h2>
            {(budgetLabel || timelineLabel) && (
              <p className="font-mono text-xs text-ink-muted uppercase tracking-wider">
                Configured for
                {budgetLabel ? ` ${budgetLabel}` : ""}
                {timelineLabel ? ` · ${timelineLabel}` : ""}
              </p>
            )}
          </div>

          {/* Toggleable Vehicle Scope Switcher on Results */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {SCOPE_OPTIONS.map((opt) => {
              const active = vehicleScope === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setVehicleScope(opt.id);
                    saveQuizProfile(answers, opt.id);
                  }}
                  className={`px-3.5 py-2 rounded-sm text-xs font-display font-bold tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                    active
                      ? "bg-basalt text-chalk border-basalt"
                      : "bg-stone-card text-ink border-ink/16 hover:border-signal"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Saved to My Garage + 1-Click Share With Spouse / Friend Banner */}
          <div className="mb-6 bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-lg">
            <div className="h-[3px] w-full bg-alpine-bright" aria-hidden="true" />
            <div className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-alpine-bright">
                  Profile &amp; Top 2 Matches Saved To My Garage
                </p>
                <p className="text-xs text-chalk/80 mt-0.5">
                  Every model and listing now shows your tailored{" "}
                  <strong className="text-chalk">2 Wins + 2 Watch-Outs</strong>.
                  Share this shortlist with your partner or friend in one tap:
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={async () => {
                    const url = getShareUrl([winner.id, runnerUp.id]);
                    try {
                      await navigator.clipboard.writeText(url);
                      setShareCopied(true);
                      setTimeout(() => setShareCopied(false), 2500);
                    } catch {
                      window.prompt("Share this link with your partner:", url);
                    }
                  }}
                  className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
                >
                  {shareCopied ? "Partner Link Copied ✓" : "Share With Partner"}
                </button>
                <button
                  type="button"
                  onClick={openMyGarageDrawer}
                  className="px-3.5 py-2.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/20 text-champagne rounded-sm transition-colors cursor-pointer"
                >
                  My Garage ({totalSavedCount})
                </button>
              </div>
            </div>
          </div>

          {winnerOver > 0 && (
            <div className="mb-6 bg-basalt text-chalk border-l-[3px] border-signal rounded-sm px-6 py-4 shadow-md">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-champagne">
                Honest Budget Note: Starts ${winnerOver.toLocaleString()} Above
                Your Target Ceiling
              </p>
              <p className="text-chalk/80 text-sm mt-1">
                Nothing inside your ceiling met every hard requirement you
                chose—making this the closest new factory match and a prime
                candidate to track on the pre-owned market.
              </p>
            </div>
          )}

          {/* Sculpted Winner Showroom Monolith */}
          <div className="bg-stone-card border border-ink/18 rounded-sm overflow-hidden shadow-2xl">
            <div className="bg-basalt text-chalk">
              <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
              <div className="p-6 sm:p-7 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-0.5 bg-signal text-chalk">
                      #1 Match
                    </span>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase px-2.5 py-0.5 bg-basalt-deep border border-white/16 text-champagne">
                      {VEHICLE_TYPE_LABELS[winner.vehicleType]}
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-chalk leading-none">
                    <Link
                      href={`/models/${winner.id}`}
                      className="hover:text-champagne transition-colors"
                    >
                      {formatVanName(winner.maker, winner.name)}
                    </Link>
                  </h3>
                  <p className="font-mono text-xs text-chalk/70 mt-1.5">
                    {winner.chassis}
                  </p>
                </div>

                <div className="bg-basalt-deep border border-white/15 px-4 py-2.5 rounded-sm text-right">
                  <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-chalk/60">
                    Verified Base
                  </span>
                  <span className="block font-mono font-bold text-xl text-champagne">
                    {winner.priceRange}
                  </span>
                </div>
              </div>
            </div>

            <VanVisualHeader
              modelId={winner.id}
              fallbackChassis={winner.chassis}
              aspect="16/9"
              showCaption
              className="border-b border-ink/14"
            />

            {/* 4-Cell Monumental Cockpit Numerals */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-ink/14 bg-chalk/65">
              <div className="p-4 border-b sm:border-b-0 border-r border-ink/12">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Drivetrain
                </span>
                <span className="block font-display font-extrabold text-2xl text-ink uppercase mt-0.5">
                  {winner.drive}
                </span>
              </div>
              <div className="p-4 border-b sm:border-b-0 sm:border-r border-ink/12">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  House Power
                </span>
                <span className="block font-display font-extrabold text-2xl text-ink uppercase mt-0.5 truncate">
                  {winnerTel.batteryShort}
                </span>
              </div>
              <div className="p-4 border-r border-ink/12">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Thermal Grade
                </span>
                <span className="block font-display font-extrabold text-2xl text-alpine uppercase mt-0.5">
                  {winner.winterRating}
                </span>
              </div>
              <div className="p-4">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Berths &amp; Bath
                </span>
                <span className="block font-display font-extrabold text-xl text-ink uppercase mt-0.5 truncate">
                  Sleeps {winner.sleepingCapacity}
                  {winner.sleepsMax > winner.sleepingCapacity
                    ? `–${winner.sleepsMax}`
                    : ""}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 border-b border-ink/12">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-signal-ink mb-3">
                Why This Rig Fits Your Configuration
              </p>
              <ul className="space-y-2.5">
                {reasons.map((r) => (
                  <li
                    key={r}
                    className="flex gap-2.5 text-sm sm:text-base text-ink"
                  >
                    <span className="font-mono text-alpine font-bold mt-0.5 shrink-0">
                      +
                    </span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Chassis & Service-Network Audit Block */}
            {chassisAssessment && (
              <div className="p-6 sm:p-7 border-b border-ink/12 bg-chalk/75 text-ink relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 h-[3px] w-24 ${
                    chassisAssessment.status === "caution"
                      ? "bg-signal"
                      : "bg-alpine"
                  }`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-signal-ink">
                    Chassis &amp; Service-Network Fit
                  </p>
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border ${
                      chassisAssessment.status === "caution"
                        ? "bg-signal/15 border-signal text-signal-ink"
                        : "bg-alpine/15 border-alpine/40 text-alpine"
                    }`}
                  >
                    {chassisAssessment.badge}
                  </span>
                </div>
                <p className="text-sm text-ink leading-relaxed">
                  {chassisAssessment.serviceAndPlatformNote}
                </p>
                {chassisAssessment.conflictNote && (
                  <p className="mt-2.5 rounded-lg bg-stone-card border-l-[3px] border-signal px-3.5 py-2.5 text-xs text-ink font-medium leading-relaxed">
                    {chassisAssessment.conflictNote}
                  </p>
                )}
                <div className="mt-3 pt-2.5 border-t border-ink/10 font-mono text-xs">
                  <Link
                    href="/blog/promaster-vs-sprinter-vs-transit-class-b"
                    className="text-signal-ink underline decoration-signal underline-offset-3 hover:text-signal"
                  >
                    Compare Sprinter vs. Ford Transit AWD vs. Ram ProMaster Service &amp; Specs &rarr;
                  </Link>
                </div>
              </div>
            )}

            {/* Gas vs. Diesel, Mountain Passes & Everyday Driving Fit Block */}
            {powertrainAssessment && (
              <div className="p-6 sm:p-7 border-b border-ink/12 bg-stone-card text-ink relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 h-[3px] w-24 ${
                    powertrainAssessment.status === "caution"
                      ? "bg-signal"
                      : "bg-alpine"
                  }`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-signal-ink">
                    Gas vs. Diesel &amp; Mountain-Pass Fit
                  </p>
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border ${
                      powertrainAssessment.status === "caution"
                        ? "bg-signal/15 border-signal text-signal-ink"
                        : "bg-alpine/15 border-alpine/40 text-alpine"
                    }`}
                  >
                    {powertrainAssessment.badge}
                  </span>
                </div>
                <div className="space-y-2 text-sm text-ink leading-relaxed">
                  <p>
                    <strong className="font-semibold">
                      Short-Trip vs. Highway Duty Cycle:{" "}
                    </strong>
                    {powertrainAssessment.dutyCycleNote}
                  </p>
                  <p>
                    <strong className="font-semibold">
                      Altitude, MPG &amp; Resale:{" "}
                    </strong>
                    {powertrainAssessment.altitudeAndResaleNote}
                  </p>
                </div>
                {powertrainAssessment.conflictNote && (
                  <p className="mt-3 rounded-lg bg-chalk border-l-[3px] border-signal px-3.5 py-2.5 text-xs text-ink font-medium leading-relaxed">
                    {powertrainAssessment.conflictNote}
                  </p>
                )}
                <div className="flex flex-wrap gap-4 mt-3.5 pt-3 border-t border-ink/10 font-mono text-xs">
                  {powertrainAssessment.showRegenProtocolLink && (
                    <Link
                      href="/blog/diesel-vs-gas-camper-van-dpf-def-mountain-passes#dpf-regen-routine"
                      className="text-signal-ink font-semibold underline decoration-signal decoration-2 underline-offset-3 hover:text-signal"
                    >
                      Driving Short Errands in a Diesel? How to Mix In Highway Clean-Out Drives &rarr;
                    </Link>
                  )}
                  <Link
                    href="/blog/diesel-vs-gas-camper-van-dpf-def-mountain-passes"
                    className="text-ink-muted underline decoration-ink/30 underline-offset-3 hover:text-signal-ink"
                  >
                    Plain-English Diesel vs. Gas Buyer&apos;s Guide &rarr;
                  </Link>
                </div>
              </div>
            )}

            {/* Pet Safety & Furry-Friend Comfort Cockpit Block */}
            {petAssessment && (
              <div className="p-6 sm:p-7 border-b border-ink/12 bg-basalt text-chalk relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 h-[3px] w-24 ${
                    petAssessment.status === "caution"
                      ? "bg-signal"
                      : "bg-alpine-bright"
                  }`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne">
                    Pet Safety &amp; Furry-Friend Comfort Audit
                  </p>
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border ${
                      petAssessment.status === "caution"
                        ? "bg-signal/20 border-signal text-champagne"
                        : petAssessment.status === "moderate"
                          ? "bg-basalt-deep border-champagne/50 text-champagne"
                          : "bg-alpine/35 border-alpine-bright/60 text-alpine-bright"
                    }`}
                  >
                    {petAssessment.badge}
                  </span>
                </div>

                <div className="space-y-2.5 text-sm text-chalk/90 leading-relaxed">
                  <p>
                    <strong className="text-chalk font-semibold">
                      Unplugged A/C &amp; Thermal Safety:{" "}
                    </strong>
                    {petAssessment.climateNote}
                  </p>
                  <p>
                    <strong className="text-chalk font-semibold">
                      Cabin Space, Tie-Downs &amp; Paw Washdown:{" "}
                    </strong>
                    {petAssessment.spaceAndSafetyNote}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 mt-4 pt-3 border-t border-white/12 font-mono text-xs">
                  <Link
                    href="/systems/off-grid-power-kits"
                    className="text-champagne underline decoration-signal underline-offset-3 hover:text-signal"
                  >
                    Size 48V Pet A/C Battery Runtime &rarr;
                  </Link>
                  <Link
                    href={`/systems/payload-calculator?model=${winner.id}`}
                    className="text-champagne underline decoration-signal underline-offset-3 hover:text-signal"
                  >
                    Check Dog + Water OCCC Payload &rarr;
                  </Link>
                </div>
              </div>
            )}

            <div className="p-6 sm:p-7 border-b border-ink/12 bg-chalk/45">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-ink-muted mb-3">
                Trade-Offs To Weigh Before Touring One
              </p>
              <ul className="space-y-2">
                {winner.considerations.map((c) => (
                  <li key={c} className="flex gap-2.5 text-sm text-ink-muted">
                    <span className="font-mono text-signal-ink font-bold mt-0.5 shrink-0">
                      &ndash;
                    </span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="font-mono text-[11px] text-ink-muted mt-4">
                Price basis: {winner.priceNote} Verified {winner.verifiedDate}{" "}
                against{" "}
                <a
                  href={winner.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-signal-ink underline hover:text-ink"
                >
                  {winner.maker}
                </a>
                .
              </p>
            </div>

            {/* Primary & Referral CTAs */}
            <div className="p-6 sm:p-7 flex flex-col sm:flex-row flex-wrap items-center gap-3">
              <Link
                href={`/models/${winner.id}`}
                className="w-full sm:flex-1 text-center px-5 py-3.5 font-display font-bold text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
              >
                Read Full {winner.name} Dossier &rarr;
              </Link>
              <Link
                href={`/compare?vans=${winner.id},${runnerUp.id}`}
                className="w-full sm:flex-1 text-center px-5 py-3.5 font-display font-bold text-sm tracking-[0.16em] uppercase bg-basalt hover:bg-basalt-mid text-chalk rounded-sm transition-colors"
              >
                Compare Winner vs. Runner-Up
              </Link>
              <SaveToGarageButton
                modelId={winner.id}
                surface="light"
                className="w-full sm:w-auto justify-center"
              />
            </div>
          </div>

          {/* Runner-up Card */}
          <div className="mt-6 bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-xs">
            <div className="h-[3px] w-14 bg-basalt" aria-hidden="true" />
            <div className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-ink-muted">
                    #2 Runner-Up Alternative
                  </p>
                  <span className="font-mono text-[9px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 bg-chalk border border-ink/14 text-ink">
                    {VEHICLE_TYPE_LABELS[runnerUp.vehicleType]}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <SaveToGarageButton
                    modelId={runnerUp.id}
                    surface="light"
                    size="sm"
                  />
                  <Link
                    href={`/models/${runnerUp.id}`}
                    className="font-display font-bold text-xs tracking-[0.16em] uppercase text-signal-ink hover:text-ink"
                  >
                    View {runnerUp.name} Specs &rarr;
                  </Link>
                </div>
              </div>
              <p className="font-display font-extrabold uppercase text-2xl text-ink">
                <Link
                  href={`/models/${runnerUp.id}`}
                  className="hover:text-signal-ink underline decoration-ink/25 underline-offset-4"
                >
                  {formatVanName(runnerUp.maker, runnerUp.name)}
                </Link>{" "}
                <span className="font-mono text-base font-bold text-signal-ink">
                  {runnerUp.priceRange}
                </span>
                {runnerUpOver > 0 && (
                  <span className="font-mono text-xs text-ink-muted">
                    {" "}
                    (+${runnerUpOver.toLocaleString()} over target)
                  </span>
                )}
              </p>
              <p className="text-ink-muted text-sm mt-2">
                Worth cross-shopping if{" "}
                {runnerUp.bestFor[0].toLowerCase()} matches your trips. Main
                compromise: {runnerUp.considerations[0].toLowerCase()}.
              </p>
            </div>
          </div>

          {/* Buying-Journey Readiness Scorecard & Logical Next Step Card */}
          {(() => {
            const effectiveTimeline =
              timelineOverride ?? inferQuizTimeline(answers);
            const readinessTier = scoreBuyerReadinessTier(
              effectiveTimeline,
              purchasePath
            );
            const isTierA = readinessTier === "Tier A (Ready 0–90d)";
            const isTierB = readinessTier === "Tier B (3–6m)";
            const nameRequired = !(!isTierA && !isTierB);
            const phoneEligible = isPhoneEligibleForConcierge(
              effectiveTimeline,
              purchasePath
            );
            const quizPathOptions: { id: PurchasePath; label: string }[] = [
              { id: "new-in-stock", label: "New Stock" },
              { id: "custom-build-slot", label: "Custom Build Slot" },
              { id: "vetted-pre-owned", label: "Vetted Used" },
              { id: "have-quote-to-audit", label: "Sanity-Check a Quote" },
            ];
            const submitLabel = isTierA
              ? "Send My Buyer Dossier to Mark (Free Fit & Price Sanity Check) →"
              : isTierB
                ? "Save Match Dossier & Check Build-Slot Lead Times →"
                : "Email My Match Breakdown + Used Rig Radar →";
            const inputCls =
              "w-full px-3.5 py-2.5 rounded-sm bg-basalt-deep border border-white/20 text-chalk placeholder:text-chalk/40 text-sm focus:outline-none focus:border-signal";

            return (
              <div className="mt-6 bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden shadow-xl">
                <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-alpine-bright">
                      100% Free Buyer&apos;s-Side Concierge &middot; Zero Dealer
                      CRM Call Centers
                    </p>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-xs bg-alpine/30 border border-alpine-bright/50 text-alpine-bright">
                      {readinessTier}
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk mb-2">
                    Your Buying-Readiness Scorecard &amp; Logical Next Step
                  </h3>
                  <p className="text-chalk/80 text-sm leading-relaxed mb-5">
                    Turn your{" "}
                    <strong className="text-chalk">
                      {formatVanName(winner.maker, winner.name)} vs.{" "}
                      {formatVanName(runnerUp.maker, runnerUp.name)}
                    </strong>{" "}
                    engineering profile into a 1-Page Buyer Dossier. Founder
                    Mark Abplanalp reviews every ready-window dossier personally
                    in Post Falls, ID—never auto-routing your contact info into
                    dealership sales call centers.
                  </p>

                  {subState === "done" ? (
                    <div className="bg-basalt-deep border border-alpine-bright/50 rounded-sm p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="font-mono text-alpine-bright font-semibold text-sm">
                          Buyer Dossier Logged ({readinessTier}) ✓ Sent for{" "}
                          {email.trim()}.
                        </p>
                        {submittedDossier && (
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                await navigator.clipboard.writeText(
                                  submittedDossier
                                );
                                setReceiptCopied(true);
                                setTimeout(
                                  () => setReceiptCopied(false),
                                  2500
                                );
                              } catch {
                                // ignore
                              }
                            }}
                            className="px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-alpine hover:bg-alpine/85 border border-alpine-bright text-chalk rounded-xs cursor-pointer"
                          >
                            {receiptCopied
                              ? "Dossier Copied ✓"
                              : "Copy My Buyer Dossier Receipt"}
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-chalk/80 leading-relaxed">
                        {isTierA || isTierB
                          ? "Mark will review your #1 & #2 matches, payload/pet profile, and regional allocation personally within 1–2 business days."
                          : "Your match breakdown and Used Rig Radar preferences are logged—zero sales calls."}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="space-y-4">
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

                      {/* 3-Pill Buying Window Selector */}
                      <div>
                        <span className="block font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-champagne mb-2">
                          01 // Buying Window *
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {(
                            [
                              "0-90-days",
                              "3-6-months",
                              "6-12-plus-months",
                            ] as const
                          ).map((opt) => {
                            const active = effectiveTimeline === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setTimelineOverride(opt)}
                                aria-pressed={active}
                                className={`px-3 py-2.5 rounded-xs font-mono text-xs font-bold uppercase border transition-colors cursor-pointer ${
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

                      {/* 4-Pill Purchase Path Selector */}
                      <div>
                        <span className="block font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-champagne mb-2">
                          02 // Purchase Path *
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {quizPathOptions.map((opt) => {
                            const active = purchasePath === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setPurchasePath(opt.id)}
                                aria-pressed={active}
                                className={`px-2.5 py-2.5 rounded-xs font-mono text-[11px] font-bold uppercase border transition-colors cursor-pointer leading-tight ${
                                  active
                                    ? "bg-alpine text-chalk border-alpine-bright"
                                    : "bg-basalt-deep border-white/18 text-chalk/80 hover:border-champagne/60"
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Name, Email, State/ZIP */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                        <label className="block sm:col-span-4">
                          <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1.5">
                            Your Name {nameRequired ? "*" : "(Optional)"}
                          </span>
                          <input
                            type="text"
                            required={nameRequired}
                            maxLength={100}
                            value={buyerName}
                            onChange={(e) => setBuyerName(e.target.value)}
                            placeholder="Alex Morgan"
                            className={inputCls}
                          />
                        </label>

                        <label className="block sm:col-span-5">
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

                        <label className="block sm:col-span-3">
                          <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1.5">
                            State or ZIP *
                          </span>
                          <input
                            type="text"
                            required
                            maxLength={30}
                            value={stateOrZip}
                            onChange={(e) => setStateOrZip(e.target.value)}
                            placeholder="ID / 83854"
                            className={inputCls}
                          />
                        </label>
                      </div>

                      {/* Optional Phone — ONLY for 0-90 Days or Sanity-Check a Quote */}
                      {phoneEligible && (
                        <label className="block">
                          <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-alpine-bright mb-1.5">
                            Phone (Optional &middot; Only if you want Mark to
                            text/call)
                          </span>
                          <input
                            type="tel"
                            maxLength={30}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Optional — leave blank for email-only reply"
                            className={inputCls}
                          />
                        </label>
                      )}

                      {/* Optional Question / Notes */}
                      <label className="block">
                        <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-1.5">
                          {purchasePath === "have-quote-to-audit"
                            ? "Dealer Quote Numbers, Listing URL / VIN, or Spec Questions (Optional)"
                            : "Garage Door Height, Trade-In, or Question for Mark (Optional)"}
                        </span>
                        <textarea
                          rows={2}
                          maxLength={1200}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={
                            purchasePath === "have-quote-to-audit"
                              ? "Paste dealer quote numbers, out-the-door price, or a listing URL for a free 5-point sanity check..."
                              : "e.g. Have a 10-ft home shop door and 2 dogs—want to confirm real street price vs. custom PNW slot..."
                          }
                          className={inputCls}
                        />
                      </label>

                      <label className="flex items-start gap-2.5 text-chalk/75 text-xs cursor-pointer leading-relaxed">
                        <input
                          type="checkbox"
                          checked={alerts}
                          onChange={(e) => setAlerts(e.target.checked)}
                          className="accent-signal mt-0.5"
                        />
                        <span>
                          Include{" "}
                          <strong className="text-chalk">
                            Priority Used Rig &amp; Build-Slot Alerts
                          </strong>{" "}
                          when vetted {formatVanName(winner.maker, winner.name)}{" "}
                          or {formatVanName(runnerUp.maker, runnerUp.name)}{" "}
                          units match my budget.
                        </span>
                      </label>

                      <button
                        type="submit"
                        disabled={subState === "sending"}
                        className="w-full px-6 py-3.5 font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        {subState === "sending"
                          ? "Sending Dossier…"
                          : submitLabel}
                      </button>

                      {subState === "error" && (
                        <p className="text-champagne bg-basalt-deep border border-signal/60 rounded-sm p-3 text-xs leading-relaxed">
                          {subError}{" "}
                          <a
                            href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent(
                              `Starry Van Buyer Dossier: ${winner.maker} ${winner.name}`
                            )}`}
                            className="underline text-chalk hover:text-champagne"
                          >
                            Email {BUSINESS.email}
                          </a>
                        </p>
                      )}
                    </form>
                  )}
                </div>
              </div>
            );
          })()}

          <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
            <button
              type="button"
              onClick={handleRestart}
              className="font-display font-bold text-xs tracking-[0.18em] uppercase text-ink-muted hover:text-signal-ink underline underline-offset-4 cursor-pointer"
            >
              Retake Configurator
            </button>
            <Link
              href="/compare"
              className="font-display font-bold text-xs tracking-[0.18em] uppercase text-signal-ink hover:text-ink underline underline-offset-4"
            >
              Browse All {vans.length} Verified Models &rarr;
            </Link>
          </div>
        </div>
      </section>
    );
  }

  /* ── Question Stepper (Daylight Chalk + Signal Orange Progress Bar) ── */
  if (!currentStep) return null;
  const progress = (step / steps.length) * 100;

  return (
    <section className="relative z-10 bg-chalk text-ink px-6 py-16 md:py-22">
      <div className="max-w-2xl mx-auto bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-xl">
        {/* Crisp Multi-Step Progress Track in Campfire Signal Orange */}
        <div className="bg-basalt text-chalk px-6 pt-5 pb-4">
          <div className="flex justify-between items-center mb-3">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-champagne">
              Step {String(step).padStart(2, "0")} /{" "}
              {String(steps.length).padStart(2, "0")}
            </span>
            <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-signal">
              {Math.round(progress)}% Configured
            </span>
          </div>
          <div className="w-full bg-basalt-deep h-[3px] overflow-hidden">
            <div
              className="bg-signal h-[3px] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="p-6 sm:p-9">
          <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink mb-2 leading-[0.98]">
            {currentStep.question}
          </h2>
          <p className="text-ink-muted text-sm mb-7">{currentStep.hint}</p>

          <div className="space-y-3 mb-8">
            {currentStep.options.map((option, idx) => {
              const isSelected = selected === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelected(option.id)}
                  className={`w-full text-left rounded-sm overflow-hidden border transition-all cursor-pointer ${
                    isSelected
                      ? "border-basalt bg-basalt text-chalk shadow-lg"
                      : "border-ink/15 bg-chalk/70 hover:bg-chalk hover:border-ink/40 text-ink"
                  }`}
                >
                  {isSelected && (
                    <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
                  )}
                  <div className="p-4 sm:p-5 flex items-start gap-4">
                    <span
                      className={`font-mono text-xs font-bold px-2 py-0.5 mt-0.5 shrink-0 ${
                        isSelected
                          ? "bg-signal text-chalk"
                          : "bg-stone-card border border-ink/15 text-ink-muted"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="font-display font-bold uppercase text-xl leading-snug mb-0.5">
                        {option.label}
                      </p>
                      <p
                        className={`text-sm ${
                          isSelected ? "text-chalk/75" : "text-ink-muted"
                        }`}
                      >
                        {option.sub}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex gap-3 pt-4 border-t border-ink/12">
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-3.5 font-display font-bold text-sm tracking-[0.16em] uppercase border border-ink/25 hover:border-ink text-ink-muted hover:text-ink rounded-sm transition-colors cursor-pointer"
            >
              &larr; Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={!selected}
              className={`flex-1 px-6 py-3.5 font-display font-bold text-sm tracking-[0.18em] uppercase rounded-sm transition-colors ${
                selected
                  ? "bg-signal hover:bg-signal-hover text-chalk cursor-pointer shadow-md"
                  : "bg-sand-warm text-ink-muted/60 cursor-not-allowed"
              }`}
            >
              {step === steps.length ? "Reveal My Match →" : "Continue →"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
