"use client";

import Link from "next/link";
import { useState } from "react";
import {
  steps,
  rankVans,
  buildReasons,
  type VehicleScope,
} from "@/lib/quiz";
import { formatVanName, vans, VEHICLE_TYPE_LABELS } from "@/lib/vans";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  getWeb3FormsKey,
  isValidEmail,
  submitWeb3Forms,
} from "@/lib/web3forms";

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
    label: `4x4 Crossovers & Trucks Only (${CROSSOVER_COUNT})`,
    sub: "Wider composite AWD cutaways & 4x4 expedition trucks",
  },
];

export default function Quiz() {
  const [step, setStep] = useState(0); // 0 = intro, 1..8 = questions, 9 = result
  const [vehicleScope, setVehicleScope] = useState<VehicleScope>("all");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [alerts, setAlerts] = useState(true);
  const [subState, setSubState] = useState<
    "idle" | "sending" | "done" | "error"
  >("idle");
  const [subError, setSubError] = useState("");

  const isIntro = step === 0;
  const isDone = step > steps.length;
  const currentStep = !isIntro && !isDone ? steps[step - 1] : null;

  function handleNext() {
    if (!selected || !currentStep) return;
    setAnswers((a) => ({ ...a, [currentStep.id]: selected }));
    setSelected(null);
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

  function handleRestart() {
    setStep(0);
    setAnswers({});
    setSelected(null);
    setEmail("");
    setBotcheck("");
    setSubState("idle");
    setSubError("");
  }

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!isValidEmail(cleanEmail)) {
      setSubState("error");
      setSubError("Please enter a valid email address.");
      return;
    }
    if (botcheck.trim() !== "") {
      setSubState("error");
      setSubError(`Unable to submit. Please email ${BUSINESS.email} directly.`);
      return;
    }

    setSubState("sending");
    setSubError("");

    const ranked = rankVans(answers, vehicleScope);
    const winner = ranked[0]?.van;
    const runnerUp = ranked[1]?.van;
    const web3Key =
      (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim() || getWeb3FormsKey();

    try {
      if (web3Key && winner && runnerUp) {
        const answerSummary = steps
          .map((s) => {
            const ansId = answers[s.id];
            const opt = s.options.find((o) => o.id === ansId);
            return `${s.question}: ${opt ? `${opt.label} (${opt.sub})` : "Not answered"}`;
          })
          .join("\n");

        const compareUrl = `${ORIGIN}/compare?vans=${winner.id},${runnerUp.id}`;
        const result = await submitWeb3Forms({
          accessKey: web3Key,
          subject: `Starry Van Quiz Match${alerts ? " / Used Van Alert" : ""}: ${winner.maker} ${winner.name}`,
          email: cleanEmail,
          botcheck,
          fields: {
            form_source: "Find My Van 8-Question Quiz",
            top_match: `${winner.maker} ${winner.name} (${winner.priceRange})`,
            runner_up: `${runnerUp.maker} ${runnerUp.name} (${runnerUp.priceRange})`,
            used_class_b_van_alert: alerts
              ? "Yes — notify me when vetted used matches become available"
              : "No — match breakdown only",
            comparison_link: compareUrl,
            message: [
              `Top Match: ${winner.maker} ${winner.name} (${ORIGIN}/models/${winner.id})`,
              `Runner-Up: ${runnerUp.maker} ${runnerUp.name} (${ORIGIN}/models/${runnerUp.id})`,
              `Side-by-Side Comparison: ${compareUrl}`,
              `Used Class B Van Alert Opt-In: ${alerts ? "Yes" : "No"}`,
              "",
              "Buyer Quiz Answers:",
              answerSummary,
            ].join("\n"),
          },
        });

        if (result.ok) {
          setSubState("done");
        } else {
          setSubState("error");
          setSubError(
            `${result.error} You can compare your top two matches above or email ${BUSINESS.email} directly.`
          );
        }
        return;
      }

      // Fallback when NEXT_PUBLIC_WEB3FORMS_KEY is unset
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: cleanEmail,
          alerts,
          answers,
          matchId: winner?.id,
          runnerUpId: runnerUp?.id,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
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

  /* ── Intro ── */
  if (isIntro) {
    return (
      <section className="bg-charcoal-900 px-6 py-12 md:py-16">
        <div className="max-w-2xl mx-auto bg-charcoal-800 border border-charcoal-600 rounded-2xl p-8 md:p-10 text-center shadow-lg">
          <div className="flex flex-wrap justify-center gap-2 mb-5">
            <span className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-earth-300 bg-earth-900/45 border border-earth-700/60 px-3 py-1 rounded-full">
              {vans.length} Verified Models ({CLASS_B_COUNT} Class B +{" "}
              {CROSSOVER_COUNT} 4x4 Crossovers)
            </span>
            <span className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-forest-400 bg-forest-900/40 border border-forest-800 px-3 py-1 rounded-full">
              Hard Constraints Enforced
            </span>
            <span className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-sand-300 bg-charcoal-900 border border-charcoal-600 px-3 py-1 rounded-full">
              60 Seconds · No Sign-Up Required
            </span>
          </div>
          <h2 className="font-display font-black text-2xl md:text-4xl text-sand-100 leading-tight mb-4">
            Ready to Match Your{" "}
            <span className="text-earth-400">Travel Style?</span>
          </h2>
          <p className="text-sand-300 text-base leading-relaxed mb-6 max-w-xl mx-auto">
            Answer eight quick questions about your roads, sleeping berths,
            cold-weather camping, bathroom non-negotiables, and budget ceiling
            to rank the rigs built for your trips.
          </p>

          {/* Vehicle Scope Selector */}
          <div className="text-left mb-7">
            <p className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-earth-400 mb-2.5 text-center">
              Choose Vehicle Scope
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {SCOPE_OPTIONS.map((opt) => {
                const active = vehicleScope === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setVehicleScope(opt.id)}
                    className={`text-left p-3.5 rounded-xl border transition-colors ${
                      active
                        ? "bg-earth-900/45 border-earth-500 text-sand-100"
                        : "bg-charcoal-900 border-charcoal-600 hover:border-earth-600 text-sand-300"
                    }`}
                  >
                    <span className="block font-display font-bold text-xs tracking-wide text-sand-100 mb-1">
                      {opt.label}
                    </span>
                    <span className="block text-[11px] text-sand-400 leading-snug">
                      {opt.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStep(1)}
            className="px-8 py-4 font-display font-bold text-sm tracking-widest uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded-lg transition-colors shadow-md"
          >
            Start the Questionnaire &rarr;
          </button>
          <p className="text-sand-500 text-xs mt-4">
            Results appear immediately with trade-offs and manufacturer vs.
            dealer price notes stated plainly.
          </p>
        </div>
      </section>
    );
  }

  /* ── Result ── */
  if (isDone) {
    const ranked = rankVans(answers, vehicleScope);
    const winner = ranked[0].van;
    const runnerUp = ranked[1]?.van ?? ranked[0].van;
    const winnerOver = ranked[0].tier > 0 ? ranked[0].overBy : 0;
    const runnerUpOver = ranked[1] && ranked[1].tier > 0 ? ranked[1].overBy : 0;
    const reasons = buildReasons(winner, ranked[0].byStep, answers);
    const budgetLabel = steps
      .find((s) => s.id === "budget")
      ?.options.find((o) => o.id === answers["budget"])?.label;
    const timelineLabel = steps
      .find((s) => s.id === "timeline")
      ?.options.find((o) => o.id === answers["timeline"])?.label;

    return (
      <section className="bg-charcoal-900 px-6 py-12 md:py-16">
        <div className="max-w-2xl mx-auto">
          <p className="font-display text-earth-400 text-xs font-bold tracking-[0.3em] uppercase mb-3 text-center">
            Your Recommendation
          </p>
          <h2 className="font-display font-black text-3xl md:text-4xl text-sand-100 text-center leading-tight mb-2">
            We matched you with:
          </h2>
          {(budgetLabel || timelineLabel) && (
            <p className="text-sand-400 text-sm text-center mb-4">
              Based on your answers
              {budgetLabel ? `: ${budgetLabel}` : ""}
              {timelineLabel ? ` · ${timelineLabel}` : ""}
            </p>
          )}

          {/* Toggleable Vehicle Scope Switcher on Results */}
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {SCOPE_OPTIONS.map((opt) => {
              const active = vehicleScope === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setVehicleScope(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-display font-bold tracking-wider uppercase transition-colors ${
                    active
                      ? "bg-earth-600 text-sand-100 border border-earth-500"
                      : "bg-charcoal-800 text-sand-300 border border-charcoal-600 hover:border-earth-600"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {winnerOver > 0 && (
            <div className="mt-6 bg-charcoal-800 border border-yellow-600/60 rounded-xl px-6 py-4">
              <p className="text-yellow-400 font-semibold text-sm">
                Honest note: this match starts ${winnerOver.toLocaleString()} over
                the new-van budget you set.
              </p>
              <p className="text-sand-300 text-sm mt-1">
                Nothing inside your budget met every hard requirement you chose,
                so this is the closest factory stretch—and a prime candidate to
                watch on the late-model used market.
              </p>
            </div>
          )}

          <div className="mt-8 bg-charcoal-800 border-2 border-earth-600 rounded-xl overflow-hidden">
            <div className="bg-earth-900/30 px-6 py-5 border-b border-earth-800">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
                  Top Match · {winner.maker}
                </p>
                <span
                  className={`font-display text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border ${
                    winner.vehicleType === "crossover-truck"
                      ? "bg-earth-900/60 border-earth-500 text-earth-300"
                      : "bg-charcoal-900 border-charcoal-600 text-sand-300"
                  }`}
                >
                  {VEHICLE_TYPE_LABELS[winner.vehicleType]}
                </span>
              </div>
              <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100">
                <Link
                  href={`/models/${winner.id}`}
                  className="hover:text-earth-300 underline decoration-earth-700 underline-offset-4 transition-colors"
                >
                  {formatVanName(winner.maker, winner.name)}
                </Link>
              </h2>
              <p className="text-sand-300 text-sm mt-1">{winner.chassis}</p>
            </div>

            <div className="p-6 grid grid-cols-2 gap-4 border-b border-charcoal-700">
              <div>
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-1">
                  Starting Price
                </p>
                <p className="text-earth-300 font-semibold text-sm">
                  {winner.priceRange}
                </p>
              </div>
              <div>
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-1">
                  Drive
                </p>
                <p className="text-sand-200 font-semibold text-sm">
                  {winner.drive}
                </p>
              </div>
              <div>
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-1">
                  Sleeps
                </p>
                <p className="text-sand-200 font-semibold text-sm">
                  {winner.sleepsDisplay}
                </p>
              </div>
              <div>
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-1">
                  Bathroom
                </p>
                <p className="text-sand-200 font-semibold text-sm">
                  {winner.bathroom}
                </p>
              </div>
              <div>
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-1">
                  Cold-Weather Rating
                </p>
                <p className="text-sand-200 font-semibold text-sm">
                  {winner.winterRating}
                </p>
              </div>
              <div>
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-1">
                  Build Quality
                </p>
                <p className="text-earth-400 font-semibold text-sm">
                  {winner.buildQuality}
                </p>
              </div>
            </div>

            <div className="p-6 border-b border-charcoal-700">
              <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-3">
                Why this van fits your answers
              </p>
              <ul className="space-y-2">
                {reasons.map((r) => (
                  <li key={r} className="flex gap-2 text-sm text-sand-200">
                    <span className="text-earth-400 mt-0.5 shrink-0">+</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 border-b border-charcoal-700">
              <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-400 mb-3">
                Trade-offs to know before touring one
              </p>
              <ul className="space-y-2">
                {winner.considerations.map((c) => (
                  <li key={c} className="flex gap-2 text-sm text-sand-400">
                    <span className="text-sand-500 mt-0.5 shrink-0">&ndash;</span>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="text-sand-500 text-xs mt-4">
                Price basis: {winner.priceNote} Specs verified{" "}
                {winner.verifiedDate} against{" "}
                <a
                  href={winner.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-earth-300"
                >
                  {winner.maker}
                </a>
                .
              </p>
            </div>

            {/* Primary & Comparison CTAs */}
            <div className="p-6 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/models/${winner.id}`}
                className="flex-1 text-center px-5 py-3.5 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
              >
                Read Full {winner.name} Guide &rarr;
              </Link>
              <Link
                href={`/compare?vans=${winner.id},${runnerUp.id}`}
                className="flex-1 text-center px-5 py-3.5 font-display font-bold text-xs tracking-wider uppercase border border-earth-600 bg-earth-900/30 hover:bg-earth-900/50 text-earth-300 rounded transition-colors"
              >
                Compare Winner vs. Runner-Up
              </Link>
            </div>
          </div>

          {/* Runner-up */}
          <div className="mt-6 bg-charcoal-800 border border-charcoal-600 rounded-xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-400">
                  Runner-Up Alternative
                </p>
                <span
                  className={`font-display text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border ${
                    runnerUp.vehicleType === "crossover-truck"
                      ? "bg-earth-900/50 border-earth-600 text-earth-300"
                      : "bg-charcoal-900 border-charcoal-600 text-sand-300"
                  }`}
                >
                  {VEHICLE_TYPE_LABELS[runnerUp.vehicleType]}
                </span>
              </div>
              <Link
                href={`/models/${runnerUp.id}`}
                className="text-xs font-display font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300"
              >
                View {runnerUp.name} Specs &rarr;
              </Link>
            </div>
            <p className="font-display font-black text-xl text-sand-100">
              <Link
                href={`/models/${runnerUp.id}`}
                className="hover:text-earth-300 underline decoration-charcoal-600 underline-offset-4"
              >
                {formatVanName(runnerUp.maker, runnerUp.name)}
              </Link>{" "}
              <span className="text-earth-300 text-base font-semibold">
                {runnerUp.priceRange}
              </span>
              {runnerUpOver > 0 && (
                <span className="text-yellow-400 text-sm font-semibold">
                  {" "}
                  (over your budget by ${runnerUpOver.toLocaleString()})
                </span>
              )}
            </p>
            <p className="text-sand-400 text-sm mt-2">
              Worth cross-shopping if {runnerUp.bestFor[0].toLowerCase()} sounds
              like your trips. Its main trade-off:{" "}
              {runnerUp.considerations[0].toLowerCase()}.
            </p>
          </div>

          {/* Stage-1 Buyer Value & Used Class B Van Alert Capture */}
          <div className="mt-6 bg-earth-900/25 border border-earth-800 rounded-xl p-6">
            <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-1">
              Optional · Save Breakdown &amp; Used Rig Alerts
            </p>
            <h3 className="font-display font-black text-xl text-sand-100 mb-2">
              Save your match breakdown + Used Class B Van Alert
            </h3>
            <p className="text-sand-300 text-sm leading-relaxed mb-4">
              Have us email your{" "}
              <strong className="text-sand-100">
                {winner.name} vs. {runnerUp.name}
              </strong>{" "}
              spec comparison and in-person inspection notes—plus opt in to our{" "}
              <strong className="text-sand-100">Used Class B Van Alert</strong>{" "}
              when vetted factory or pro-upfitted rigs matching your specs come
              up for sale.
            </p>
            {subState === "done" ? (
              <p className="text-forest-400 font-semibold text-sm">
                Saved. We have logged your {winner.maker} {winner.name} match
                preferences for {email.trim()}.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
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
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 px-4 py-3 rounded bg-charcoal-900 border border-charcoal-600 text-sand-100 placeholder:text-sand-500 text-sm focus:outline-none focus:border-earth-500"
                  />
                  <button
                    type="submit"
                    disabled={subState === "sending"}
                    className="px-6 py-3 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors disabled:opacity-50 shrink-0"
                  >
                    {subState === "sending"
                      ? "Saving…"
                      : "Save Match & Alert"}
                  </button>
                </div>
                <label className="flex items-start gap-2.5 text-sand-300 text-xs cursor-pointer leading-relaxed">
                  <input
                    type="checkbox"
                    checked={alerts}
                    onChange={(e) => setAlerts(e.target.checked)}
                    className="accent-earth-500 mt-0.5"
                  />
                  <span>
                    Include{" "}
                    <strong className="text-sand-100">
                      Used Class B Van Alerts
                    </strong>{" "}
                    when vetted used {winner.maker} {winner.name} or{" "}
                    {formatVanName(runnerUp.maker, runnerUp.name)} builds matching my budget
                    and drivetrain become available.
                  </span>
                </label>
                {subState === "error" && (
                  <p className="text-earth-300 bg-charcoal-900 border border-earth-700/60 rounded p-3 text-xs leading-relaxed">
                    {subError}{" "}
                    <a
                      href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent(
                        `Starry Van Match Alert: ${winner.maker} ${winner.name}`
                      )}`}
                      className="underline text-earth-400 hover:text-earth-300"
                    >
                      Email {BUSINESS.email}
                    </a>
                  </p>
                )}
              </form>
            )}
          </div>

          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              type="button"
              onClick={handleRestart}
              className="text-xs font-display font-bold tracking-widest uppercase text-sand-400 hover:text-earth-300 underline underline-offset-4"
            >
              Retake Questionnaire
            </button>
            <Link
              href="/compare"
              className="text-xs font-display font-bold tracking-widest uppercase text-earth-400 hover:text-earth-300 underline underline-offset-4"
            >
              Browse All {vans.length} Verified Models &rarr;
            </Link>
          </div>
        </div>
      </section>
    );
  }

  /* ── Question ── */
  if (!currentStep) return null;
  const progress = (step / steps.length) * 100;

  return (
    <section className="bg-charcoal-900 px-6 py-12 md:py-16">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="font-display text-[10px] font-bold tracking-[0.2em] uppercase text-sand-500">
              Question {step} of {steps.length}
            </span>
            <span className="font-display text-[10px] font-bold tracking-[0.2em] uppercase text-earth-500">
              {Math.round(progress)}% done
            </span>
          </div>
          <div className="w-full bg-charcoal-700 rounded-full h-1.5">
            <div
              className="bg-earth-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-2 leading-tight">
          {currentStep.question}
        </h2>
        <p className="text-sand-400 text-sm mb-8">{currentStep.hint}</p>

        <div className="space-y-3 mb-8">
          {currentStep.options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelected(option.id)}
              className={`w-full text-left p-5 rounded-lg border transition-all ${
                selected === option.id
                  ? "border-earth-500 bg-earth-900/30"
                  : "border-charcoal-600 bg-charcoal-800 hover:border-charcoal-500"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`mt-0.5 w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-all ${
                    selected === option.id
                      ? "border-earth-500 bg-earth-500"
                      : "border-charcoal-600"
                  }`}
                >
                  {selected === option.id && (
                    <div className="w-1.5 h-1.5 rounded-full bg-charcoal-900" />
                  )}
                </div>
                <div>
                  <p className="font-display font-bold text-base text-sand-100 mb-0.5">
                    {option.label}
                  </p>
                  <p className="text-sand-400 text-sm">{option.sub}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="px-6 py-3 font-display font-bold text-sm tracking-wider uppercase border border-charcoal-600 hover:border-charcoal-500 text-sand-400 hover:text-sand-300 rounded transition-colors"
          >
            Back
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!selected}
            className={`flex-1 px-6 py-3 font-display font-bold text-sm tracking-wider uppercase rounded transition-colors ${
              selected
                ? "bg-earth-600 hover:bg-earth-500 text-sand-100"
                : "bg-charcoal-700 text-charcoal-600 cursor-not-allowed"
            }`}
          >
            {step === steps.length ? "Get My Recommendation" : "Next"}
          </button>
        </div>
      </div>
    </section>
  );
}
