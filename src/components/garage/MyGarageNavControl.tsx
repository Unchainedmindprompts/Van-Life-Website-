"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  evaluateListingPersonalFit,
  evaluateModelPersonalFit,
  GARAGE_DOOR_OPTIONS,
  hasActiveBuyerProfile,
  summarizeSavedProfileChips,
  type PersonalFitTier,
} from "@/lib/buyer-garage";
import { getListingBySlug } from "@/lib/listings";
import { OPEN_DRAWER_EVENT, useBuyerGarage } from "@/lib/use-buyer-garage";
import { formatVanName, vans } from "@/lib/vans";

function tierPillClasses(tier: PersonalFitTier): string {
  if (tier === "strong-fit") {
    return "bg-alpine/30 border-alpine-bright/60 text-alpine-bright";
  }
  if (tier === "tradeoff-fit") {
    return "bg-champagne/15 border-champagne/50 text-champagne";
  }
  return "bg-signal/25 border-signal text-chalk";
}

export default function MyGarageNavControl({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const {
    profile,
    savedModels,
    savedListings,
    totalSavedCount,
    isSharedPreview,
    setGarageDoorLimit,
    clearProfile,
    adoptSharedGarage,
    toggleSavedModel,
    toggleSavedListing,
    getShareUrl,
  } = useBuyerGarage();

  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const hasProfile = hasActiveBuyerProfile(profile);
  const profileChips = hasProfile ? summarizeSavedProfileChips(profile) : [];

  useEffect(() => {
    if (mobile) return;
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_DRAWER_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_DRAWER_EVENT, onOpen);
  }, [mobile]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function handleShareWithPartner() {
    const shareUrl = getShareUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboards
      window.prompt("Copy this link to share your saved garage & fit verdicts:", shareUrl);
    }
  }

  const compareHref =
    savedModels.length >= 2
      ? `/compare?vans=${savedModels.slice(0, 3).join(",")}`
      : savedModels.length === 1
        ? `/compare?vans=${savedModels[0]},${
            savedModels[0] === "winnebago-revel"
              ? "storyteller-overland-mode"
              : "winnebago-revel"
          }`
        : "/compare";

  function closeAll() {
    setOpen(false);
    onNavigate?.();
  }

  const triggerButton = mobile ? (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="flex items-center justify-between w-full py-2.5 px-3.5 bg-basalt border border-white/18 rounded-sm text-left cursor-pointer"
    >
      <span className="font-display text-base font-bold tracking-[0.14em] uppercase text-champagne">
        My Garage &amp; Saved Fit
      </span>
      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-xs bg-signal text-chalk">
        {totalSavedCount > 0
          ? `${totalSavedCount} Saved`
          : hasProfile
            ? "Profile On"
            : "0"}
      </span>
    </button>
  ) : (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label="Open My Garage shortlist and saved trip preferences"
      className="relative inline-flex items-center gap-1.5 px-3 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase whitespace-nowrap bg-basalt/90 hover:bg-basalt border border-white/22 hover:border-champagne text-chalk rounded-sm transition-colors cursor-pointer"
    >
      <span>Garage</span>
      {totalSavedCount > 0 ? (
        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-xs bg-signal text-chalk leading-none">
          {totalSavedCount}
        </span>
      ) : hasProfile ? (
        <span
          className="w-2 h-2 rounded-full bg-alpine-bright"
          title="Saved Trip Profile Active"
        />
      ) : null}
    </button>
  );

  return (
    <>
      {triggerButton}

      {open && (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-black/65 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="My Garage and Saved Trip Preferences"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-basalt-deep text-chalk border-l border-white/16 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="h-[3px] w-full bg-signal shrink-0" aria-hidden="true" />

            {/* Header */}
            <div className="px-6 py-5 border-b border-white/14 flex items-center justify-between gap-3 shrink-0">
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne">
                  Personal Workspace · Zero Login Required
                </p>
                <h2 className="font-display font-extrabold uppercase text-2xl text-chalk leading-none mt-1">
                  My Garage &amp; Trip Profile
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close My Garage"
                className="p-2 text-chalk/70 hover:text-chalk border border-white/15 rounded-sm cursor-pointer"
              >
                &#10005;
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {isSharedPreview && (
                <div className="bg-alpine/25 border border-alpine-bright/50 rounded-sm p-4">
                  <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-alpine-bright mb-1">
                    Shared Partner / Friend Garage Loaded
                  </p>
                  <p className="text-xs text-chalk/85 leading-relaxed mb-3">
                    You&apos;re viewing a shared shortlist and trip profile. Save
                    it to your browser so these personalized Pros &amp; Cons
                    follow you across every page.
                  </p>
                  <button
                    type="button"
                    onClick={adoptSharedGarage}
                    className="px-4 py-2 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
                  >
                    Keep Shared Garage On My Device
                  </button>
                </div>
              )}

              {/* 1. Saved Trip & Garage Door Profile */}
              <div className="bg-basalt border border-white/14 rounded-sm p-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne">
                    01 // Your Saved Trip Profile
                  </p>
                  {hasProfile && (
                    <button
                      type="button"
                      onClick={clearProfile}
                      className="font-mono text-[10px] text-chalk/60 hover:text-signal underline cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>

                {hasProfile ? (
                  <>
                    <div className="flex flex-wrap gap-1.5 mb-3.5">
                      {profileChips.map((chip) => (
                        <span
                          key={chip}
                          className="font-mono text-[10px] font-semibold px-2 py-1 bg-basalt-deep border border-white/15 text-chalk rounded-xs"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-chalk/70 leading-relaxed mb-3">
                      Every rig you open now displays a calm{" "}
                      <strong className="text-chalk">
                        2 Wins + 2 Watch-Outs
                      </strong>{" "}
                      fit receipt against these preferences.
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-chalk/75 leading-relaxed mb-3.5">
                    Take the 60-second quiz once—or set your garage door limit
                    below—to unlock tailored{" "}
                    <strong className="text-chalk">Pros &amp; Watch-Outs</strong>{" "}
                    on every model and listing.
                  </p>
                )}

                {/* Quick 1-Tap Garage Door Height Limit */}
                <div className="pt-3 border-t border-white/12">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-chalk/70 mb-2">
                    Home / Shop Garage Door Height Limit
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {GARAGE_DOOR_OPTIONS.map((opt) => {
                      const active =
                        (profile?.garageDoorLimit ?? "any") === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setGarageDoorLimit(opt.id)}
                          aria-pressed={active}
                          className={`px-2.5 py-2 text-[11px] font-mono font-semibold rounded-xs border text-left transition-colors cursor-pointer ${
                            active
                              ? "bg-signal/25 border-signal text-chalk"
                              : "bg-basalt-deep border-white/14 text-chalk/75 hover:border-champagne"
                          }`}
                        >
                          {opt.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-white/12 flex items-center justify-between">
                  <Link
                    href="/find-my-van"
                    onClick={closeAll}
                    className="font-display font-bold text-xs tracking-[0.15em] uppercase text-champagne hover:text-chalk underline"
                  >
                    {hasProfile && Object.keys(profile?.answers ?? {}).length > 0
                      ? "Update Quiz Preferences →"
                      : "Take 60-Sec Match Quiz →"}
                  </Link>
                </div>
              </div>

              {/* 2. Saved Rigs Shortlist */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne">
                    02 // Saved Rigs ({totalSavedCount})
                  </p>
                  {savedModels.length >= 2 && (
                    <Link
                      href={compareHref}
                      onClick={closeAll}
                      className="font-mono text-[11px] text-alpine-bright hover:underline"
                    >
                      Compare Top {Math.min(savedModels.length, 3)} &rarr;
                    </Link>
                  )}
                </div>

                {totalSavedCount === 0 ? (
                  <div className="bg-basalt border border-dashed border-white/18 rounded-sm p-5 text-center">
                    <p className="text-xs text-chalk/75 leading-relaxed mb-3">
                      Tap <strong className="text-chalk">+ Save to Garage</strong>{" "}
                      on any model dossier, comparison column, or for-sale
                      listing to build a shortlist you can text to your partner.
                    </p>
                    <Link
                      href="/compare"
                      onClick={closeAll}
                      className="inline-block px-4 py-2.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/20 text-champagne rounded-sm"
                    >
                      Browse All 27 Verified Rigs
                    </Link>
                  </div>
                ) : (
                  <ul className="space-y-2.5">
                    {savedModels.map((modelId) => {
                      const van = vans.find((v) => v.id === modelId);
                      if (!van) return null;
                      const fit =
                        hasProfile && profile
                          ? evaluateModelPersonalFit(van, profile)
                          : null;

                      return (
                        <li
                          key={modelId}
                          className="bg-basalt border border-white/15 rounded-sm p-3.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/models/${van.id}`}
                                onClick={closeAll}
                                className="font-display font-extrabold uppercase text-lg text-chalk hover:text-champagne leading-tight"
                              >
                                {formatVanName(van.maker, van.name)}
                              </Link>
                              <p className="font-mono text-[11px] text-chalk/65 mt-0.5">
                                {van.priceRange} · {van.drive} · Sleeps{" "}
                                {van.sleepsDisplay}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleSavedModel(van.id)}
                              aria-label={`Remove ${van.name} from My Garage`}
                              className="font-mono text-[10px] text-chalk/55 hover:text-signal underline shrink-0 cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>

                          {fit && (
                            <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                              <span
                                className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-xs ${tierPillClasses(
                                  fit.tier
                                )}`}
                              >
                                {fit.badgeLabel}
                              </span>
                              <Link
                                href={`/models/${van.id}#personal-fit`}
                                onClick={closeAll}
                                className="font-mono text-[10px] text-champagne hover:text-chalk underline"
                              >
                                See 2+2 Breakdown
                              </Link>
                            </div>
                          )}
                        </li>
                      );
                    })}

                    {savedListings.map((slug) => {
                      const listing = getListingBySlug(slug);
                      if (!listing) return null;
                      const fit =
                        hasProfile && profile
                          ? evaluateListingPersonalFit(listing, profile)
                          : null;

                      return (
                        <li
                          key={slug}
                          className="bg-basalt border border-champagne/30 rounded-sm p-3.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-champagne block mb-0.5">
                                For-Sale Unit
                              </span>
                              <Link
                                href={`/for-sale/${listing.slug}`}
                                onClick={closeAll}
                                className="font-display font-extrabold uppercase text-base text-chalk hover:text-champagne leading-tight"
                              >
                                {listing.title}
                              </Link>
                              <p className="font-mono text-[11px] text-chalk/65 mt-0.5">
                                {listing.priceLabel} · {listing.location.city},{" "}
                                {listing.location.state}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleSavedListing(listing.slug)}
                              className="font-mono text-[10px] text-chalk/55 hover:text-signal underline shrink-0 cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                          {fit && (
                            <div className="mt-2 pt-2 border-t border-white/10">
                              <span
                                className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-xs ${tierPillClasses(
                                  fit.tier
                                )}`}
                              >
                                {fit.badgeLabel}
                              </span>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

            {/* Footer: Share With Spouse / Friend + Compare CTA */}
            <div className="p-5 bg-basalt border-t border-white/15 space-y-2.5 shrink-0">
              {(totalSavedCount > 0 || hasProfile) && (
                <button
                  type="button"
                  onClick={handleShareWithPartner}
                  className="w-full px-5 py-3.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer shadow-lg"
                >
                  {copied
                    ? "Partner / Friend Link Copied ✓"
                    : "Copy Share Link For Spouse Or Friend"}
                </button>
              )}

              <Link
                href={compareHref}
                onClick={closeAll}
                className="block w-full text-center px-5 py-3 text-xs font-display font-bold tracking-[0.16em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/22 text-chalk rounded-sm transition-colors"
              >
                {savedModels.length >= 2
                  ? `Compare My ${Math.min(savedModels.length, 3)} Saved Rigs Side-by-Side →`
                  : "Open Side-by-Side Compare Engine →"}
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
