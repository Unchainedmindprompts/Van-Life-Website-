"use client";

import Link from "next/link";
import { useState } from "react";
import {
  evaluateListingPersonalFit,
  evaluateModelPersonalFit,
  GARAGE_DOOR_OPTIONS,
  hasActiveBuyerProfile,
  summarizeSavedProfileChips,
  type GarageDoorLimit,
  type PersonalFitTier,
} from "@/lib/buyer-garage";
import type { VanListing } from "@/lib/listings";
import { openMyGarageDrawer, useBuyerGarage } from "@/lib/use-buyer-garage";
import SaveToGarageButton from "./SaveToGarageButton";

function tierBadgeStyle(tier: PersonalFitTier): string {
  if (tier === "strong-fit") {
    return "bg-alpine/30 border-alpine-bright text-alpine-bright";
  }
  if (tier === "tradeoff-fit") {
    return "bg-champagne/15 border-champagne/60 text-champagne";
  }
  return "bg-signal/25 border-signal text-chalk";
}

export default function PersonalFitReceiptCard({
  modelId,
  listing,
  visibility = "always",
}: {
  modelId?: string;
  listing?: VanListing;
  visibility?: "always" | "active-only" | "empty-only";
}) {
  const {
    profile,
    isSharedPreview,
    setGarageDoorLimit,
    adoptSharedGarage,
    getShareUrl,
    totalSavedCount,
  } = useBuyerGarage();
  const [copied, setCopied] = useState(false);

  const hasProfile = hasActiveBuyerProfile(profile);
  const evaluation =
    hasProfile && profile
      ? modelId
        ? evaluateModelPersonalFit(modelId, profile)
        : listing
          ? evaluateListingPersonalFit(listing, profile)
          : null
      : null;

  async function handleCopyPartnerLink() {
    const focusIds = modelId
      ? [modelId]
      : listing?.linkedModelId
        ? [listing.linkedModelId]
        : undefined;
    const url = getShareUrl(focusIds);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt("Share this link with your spouse or friend:", url);
    }
  }

  /* ── Quiet, Single-Line Bar When Visitor Has Not Set Preferences Yet ── */
  if (!evaluation || !profile) {
    if (visibility === "active-only") {
      return null;
    }
    return (
      <div
        id="personal-fit"
        className="bg-stone-card border border-ink/16 rounded-sm px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
      >
        <div className="flex items-start sm:items-center gap-3">
          <span
            className="w-2.5 h-2.5 rounded-full bg-signal shrink-0 mt-1.5 sm:mt-0"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-ink leading-snug">
            <strong className="font-display font-bold uppercase tracking-wide text-sm mr-1.5">
              Personal Fit Advisor:
            </strong>
            Set your crew, pet, driving habits, or garage height once to see
            tailored <strong className="font-semibold">Pros &amp; Watch-Outs</strong>{" "}
            on every rig.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <SaveToGarageButton
            modelId={modelId}
            listingSlug={listing?.slug}
            surface="light"
            size="sm"
            showOpenLink
          />
          <Link
            href="/find-my-van"
            className="px-3.5 py-1.5 text-[11px] font-display font-bold tracking-[0.14em] uppercase bg-basalt hover:bg-basalt-mid text-chalk rounded-sm transition-colors whitespace-nowrap"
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

  const chips = summarizeSavedProfileChips(profile);

  /* ── Active Calm "1 Verdict + Max 2 Wins + Max 2 Watch-Outs" Fit Monolith ── */
  return (
    <section
      id="personal-fit"
      aria-label="Your Personalized Fit Receipt"
      className="bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-xl"
    >
      <div
        aria-hidden="true"
        className={`h-[3px] w-full ${
          evaluation.tier === "hard-conflict"
            ? "bg-signal"
            : evaluation.tier === "strong-fit"
              ? "bg-alpine-bright"
              : "bg-champagne"
        }`}
      />

      <div className="p-5 sm:p-6">
        {isSharedPreview && (
          <div className="mb-4 px-3.5 py-2.5 bg-alpine/25 border border-alpine-bright/45 rounded-xs flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-chalk/90">
              Viewing shared partner/friend preferences on this rig.
            </span>
            <button
              type="button"
              onClick={adoptSharedGarage}
              className="font-mono text-[11px] font-bold uppercase tracking-wider text-alpine-bright underline cursor-pointer"
            >
              Keep Profile On My Device
            </button>
          </div>
        )}

        {/* Top Row: Eyebrow + Verdict Badge + Save / Share Actions */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-white/12">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-champagne">
              Your Saved Profile Fit
            </span>
            <span
              className={`font-mono text-[10px] font-bold tracking-[0.16em] uppercase px-2.5 py-0.5 border rounded-xs ${tierBadgeStyle(
                evaluation.tier
              )}`}
            >
              {evaluation.badgeLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 font-mono text-[11px] text-chalk/75 bg-basalt-deep border border-white/16 px-2.5 py-1 rounded-xs">
              <span>Garage:</span>
              <select
                aria-label="Garage door height limit"
                value={profile.garageDoorLimit}
                onChange={(e) =>
                  setGarageDoorLimit(e.target.value as GarageDoorLimit)
                }
                className="bg-transparent text-champagne font-semibold focus:outline-none cursor-pointer"
              >
                {GARAGE_DOOR_OPTIONS.map((opt) => (
                  <option
                    key={opt.id}
                    value={opt.id}
                    className="bg-basalt-deep text-chalk"
                  >
                    {opt.shortLabel}
                  </option>
                ))}
              </select>
            </label>

            <SaveToGarageButton
              modelId={modelId}
              listingSlug={listing?.slug}
              surface="dark"
              size="sm"
            />

            <button
              type="button"
              onClick={handleCopyPartnerLink}
              className="px-3 py-1.5 text-[11px] font-display font-bold tracking-[0.14em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/20 hover:border-champagne text-champagne rounded-sm transition-colors cursor-pointer"
            >
              {copied ? "Shared Link Copied ✓" : "Share With Partner"}
            </button>
          </div>
        </div>

        {/* Verdict Headline + Saved Chips */}
        <div className="py-4 border-b border-white/12">
          <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk leading-tight">
            {evaluation.verdict}
          </h3>
          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-chalk/55 mr-1">
                Checked against:
              </span>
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
                Edit
              </Link>
              {totalSavedCount > 0 && (
                <button
                  type="button"
                  onClick={openMyGarageDrawer}
                  className="font-mono text-[10px] text-alpine-bright hover:underline ml-1 cursor-pointer"
                >
                  My Garage ({totalSavedCount})
                </button>
              )}
            </div>
          )}
        </div>

        {/* Calm 2 + 2 Grid (Max 2 Wins + Max 2 Watch-Outs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          {/* Left: Top 1–2 Wins */}
          <div className="bg-basalt-deep border border-white/12 rounded-xs p-4">
            <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-alpine-bright mb-3">
              Why It Fits Your Profile (Top {evaluation.wins.length})
            </p>
            <ul className="space-y-3">
              {evaluation.wins.map((w) => (
                <li key={w.label} className="flex gap-2.5 text-xs leading-relaxed">
                  <span className="font-mono font-bold text-alpine-bright shrink-0 mt-0.5">
                    +
                  </span>
                  <div>
                    <strong className="block text-chalk font-semibold">
                      {w.label}
                    </strong>
                    <span className="text-chalk/75">{w.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Top 1–2 Watch-Outs (Hard Conflict vs. Manageable Tradeoff) */}
          <div className="bg-basalt-deep border border-white/12 rounded-xs p-4">
            <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne mb-3">
              Watch-Outs For You (
              {evaluation.watchOuts.length === 0
                ? "None Flagged"
                : `Top ${evaluation.watchOuts.length}`}
              )
            </p>
            {evaluation.watchOuts.length === 0 ? (
              <p className="text-xs text-chalk/75 leading-relaxed">
                No conflicts or notable friction points flagged against your
                saved preferences.
              </p>
            ) : (
              <ul className="space-y-3">
                {evaluation.watchOuts.map((wo) => {
                  const isConflict = wo.severity === "conflict";
                  return (
                    <li
                      key={wo.label}
                      className="flex gap-2.5 text-xs leading-relaxed"
                    >
                      <span
                        className={`font-mono text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-xs shrink-0 h-fit mt-0.5 ${
                          isConflict
                            ? "bg-signal text-chalk"
                            : "bg-champagne/20 text-champagne border border-champagne/40"
                        }`}
                      >
                        {isConflict ? "Conflict" : "Tradeoff"}
                      </span>
                      <div>
                        <strong className="block text-chalk font-semibold">
                          {wo.label}
                        </strong>
                        <span className="text-chalk/75">{wo.detail}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
