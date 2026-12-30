"use client";

import Link from "next/link";
import { useState } from "react";
import {
  evaluateModelPersonalFit,
  hasActiveBuyerProfile,
  pickBestComparedFitId,
  summarizeSavedProfileChips,
  type PersonalFitTier,
} from "@/lib/buyer-garage";
import { openMyGarageDrawer, useBuyerGarage } from "@/lib/use-buyer-garage";
import SaveToGarageButton from "./SaveToGarageButton";

function tierPillCls(tier: PersonalFitTier): string {
  if (tier === "strong-fit") {
    return "bg-alpine/30 border-alpine-bright text-alpine-bright";
  }
  if (tier === "tradeoff-fit") {
    return "bg-champagne/15 border-champagne/55 text-champagne";
  }
  return "bg-signal/25 border-signal text-chalk";
}

export default function ComparePersonalFitStrip({
  modelIds,
  onLoadSavedModels,
  visibility = "always",
}: {
  modelIds: string[];
  onLoadSavedModels?: (ids: string[]) => void;
  visibility?: "always" | "active-only" | "empty-only";
}) {
  const {
    profile,
    savedModels,
    isSampleDemo,
    isSharedPreview,
    adoptSharedGarage,
    clearEntireGarage,
    getShareUrl,
  } = useBuyerGarage();
  const [copied, setCopied] = useState(false);

  const hasProfile = hasActiveBuyerProfile(profile);
  const canLoadGarage =
    Boolean(onLoadSavedModels) &&
    savedModels.length >= 2 &&
    !savedModels
      .slice(0, Math.min(3, savedModels.length))
      .every((id) => modelIds.includes(id));

  async function handleShareComparisonWithFit() {
    const url = getShareUrl(modelIds);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Share this personalized comparison with your partner:", url);
    }
  }

  /* ── Compact Bar When Visitor Has No Profile Set Yet ── */
  if (!hasProfile || !profile) {
    if (visibility === "active-only") {
      return null;
    }
    return (
      <div className="mb-8 bg-stone-card border border-ink/16 rounded-sm px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-start md:items-center gap-3">
          <span
            className="w-2.5 h-2.5 rounded-full bg-signal shrink-0 mt-1.5 md:mt-0"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-ink">
            <strong className="font-display font-bold uppercase tracking-wide text-sm mr-1.5">
              Deciding With a Partner?
            </strong>
            Save rigs to{" "}
            <strong className="font-semibold">My Garage</strong> or run the
            60-second matcher to compare{" "}
            <strong className="font-semibold">
              tailored Pros &amp; Watch-Outs
            </strong>{" "}
            for your exact crew, pets &amp; garage height.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {canLoadGarage && onLoadSavedModels && (
            <button
              type="button"
              onClick={() => onLoadSavedModels(savedModels.slice(0, 3))}
              className="px-3.5 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
            >
              Load Saved Rigs ({Math.min(savedModels.length, 3)})
            </button>
          )}
          {savedModels.length > 0 && (
            <button
              type="button"
              onClick={openMyGarageDrawer}
              className="px-3.5 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase bg-stone-card hover:bg-chalk border border-ink/22 text-ink rounded-sm transition-colors cursor-pointer"
            >
              My Garage ({savedModels.length})
            </button>
          )}
          <Link
            href="/find-my-van"
            className="px-4 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase bg-basalt hover:bg-basalt-mid text-chalk rounded-sm transition-colors"
          >
            Set 60-Sec Profile &rarr;
          </Link>
        </div>
      </div>
    );
  }

  if (visibility === "empty-only") {
    return null;
  }

  const evaluations = modelIds.map((id) =>
    evaluateModelPersonalFit(id, profile)
  );
  const bestFitId = pickBestComparedFitId(evaluations);
  const chips = summarizeSavedProfileChips(profile);

  return (
    <section
      aria-label="Personalized Head-to-Head Fit Summary"
      className="mb-8 bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-2xl"
    >
      <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
      <div className="p-5 md:p-6">
        {isSharedPreview && (
          <div className="mb-4 px-3.5 py-2.5 bg-alpine/25 border border-alpine-bright/45 rounded-xs flex flex-wrap items-center justify-between gap-2 text-xs">
            <span>
              Viewing shared partner/friend shortlist &amp; trip preferences.
            </span>
            <button
              type="button"
              onClick={adoptSharedGarage}
              className="font-mono text-[11px] font-bold uppercase tracking-wider text-alpine-bright underline cursor-pointer"
            >
              Save To My Device
            </button>
          </div>
        )}

        {isSampleDemo && !isSharedPreview && (
          <div className="mb-4 px-3.5 py-2.5 bg-champagne/14 border border-champagne/45 rounded-xs flex flex-wrap items-center justify-between gap-2 text-xs text-chalk">
            <span>
              <strong className="font-mono uppercase tracking-wider text-champagne mr-1.5">
                Sample Demo Profile:
              </strong>
              Scoring against the example Sprinter + Pet A/C + 12-Ft Shop profile.
            </span>
            <button
              type="button"
              onClick={clearEntireGarage}
              className="font-mono text-[11px] font-bold uppercase tracking-wider text-champagne hover:text-chalk underline cursor-pointer"
            >
              Clear Sample &amp; Set My Own
            </button>
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 mb-5 border-b border-white/12">
          <div>
            <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-champagne mb-1">
              Personalized Head-to-Head Advisor · Calm 2+2 Summary
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {chips.map((c) => (
                <span
                  key={c}
                  className="font-mono text-[10px] px-2 py-0.5 bg-basalt-deep border border-white/14 text-chalk/85 rounded-xs"
                >
                  {c}
                </span>
              ))}
              <Link
                href="/find-my-van"
                className="font-mono text-[10px] text-champagne hover:text-chalk underline ml-1"
              >
                Edit Profile
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {canLoadGarage && onLoadSavedModels && (
              <button
                type="button"
                onClick={() => onLoadSavedModels(savedModels.slice(0, 3))}
                className="px-3.5 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-champagne/60 text-champagne rounded-sm transition-colors cursor-pointer"
              >
                Load Saved Rigs ({Math.min(savedModels.length, 3)})
              </button>
            )}
            <button
              type="button"
              onClick={handleShareComparisonWithFit}
              className="px-4 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
            >
              {copied
                ? "Partner Link Copied ✓"
                : "Share With Partner Or Friend"}
            </button>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-4 ${
            evaluations.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
          }`}
        >
          {evaluations.map((ev, idx) => {
            const id = modelIds[idx];
            if (!ev) return null;
            const isWinner = bestFitId === ev.subjectId;

            return (
              <div
                key={ev.subjectId}
                className={`rounded-sm p-4 flex flex-col justify-between border ${
                  isWinner
                    ? "bg-basalt-deep border-alpine-bright shadow-lg"
                    : "bg-basalt-deep border-white/14"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-xs ${tierPillCls(
                        ev.tier
                      )}`}
                    >
                      {ev.badgeLabel}
                    </span>
                    {isWinner && (
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-alpine text-chalk rounded-xs">
                        &#9733; Best Fit For You
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-extrabold uppercase text-xl text-chalk mb-1">
                    {ev.subjectName}
                  </h3>
                  <p className="text-xs text-chalk/80 leading-snug mb-3.5 pb-3 border-b border-white/10">
                    {ev.verdict}
                  </p>

                  {/* Top 2 Wins */}
                  <ul className="space-y-2 mb-3">
                    {ev.wins.map((w) => (
                      <li
                        key={w.label}
                        className="flex gap-2 text-xs leading-snug"
                      >
                        <span className="font-mono font-bold text-alpine-bright shrink-0">
                          +
                        </span>
                        <span className="text-chalk/90">
                          <strong className="text-chalk">{w.label}:</strong>{" "}
                          {w.detail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Top 1–2 Watch-Outs */}
                  {ev.watchOuts.length > 0 && (
                    <ul className="space-y-2 pt-2.5 border-t border-white/10">
                      {ev.watchOuts.map((wo) => (
                        <li
                          key={wo.label}
                          className="flex gap-2 text-xs leading-snug"
                        >
                          <span
                            className={`font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-xs shrink-0 h-fit mt-0.5 ${
                              wo.severity === "conflict"
                                ? "bg-signal text-chalk"
                                : "bg-champagne/20 text-champagne"
                            }`}
                          >
                            {wo.severity === "conflict"
                              ? "Conflict"
                              : "Tradeoff"}
                          </span>
                          <span className="text-chalk/80">
                            <strong className="text-chalk">{wo.label}:</strong>{" "}
                            {wo.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <SaveToGarageButton
                    modelId={id}
                    surface="dark"
                    size="sm"
                  />
                  <Link
                    href={`/models/${id}`}
                    className="font-mono text-[11px] text-champagne hover:text-chalk underline"
                  >
                    Full Specs &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
