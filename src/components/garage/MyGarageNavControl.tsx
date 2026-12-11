"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  evaluateListingPersonalFit,
  evaluateModelPersonalFit,
  GARAGE_DOOR_OPTIONS,
  getVerifiedGarageKitBySlug,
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
  mobileCompact = false,
  onNavigate,
}: {
  mobile?: boolean;
  mobileCompact?: boolean;
  onNavigate?: () => void;
}) {
  const {
    profile,
    savedModels,
    savedListings,
    savedKits,
    savedPins,
    totalSavedCount,
    isSharedPreview,
    setQuickAnswer,
    setGarageDoorLimit,
    clearProfile,
    adoptSharedGarage,
    toggleSavedModel,
    toggleSavedListing,
    toggleSavedKit,
    removeGaragePin,
    getBoardShareUrl,
  } = useBuyerGarage();

  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [quickPickId, setQuickPickId] = useState("");

  const hasProfile = hasActiveBuyerProfile(profile);
  const profileChips =
    hasProfile && profile ? summarizeSavedProfileChips(profile) : [];

  useEffect(() => {
    if (mobile || mobileCompact) return;
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_DRAWER_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_DRAWER_EVENT, onOpen);
  }, [mobile, mobileCompact]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function handleShareWithPartner() {
    const shareUrl = getBoardShareUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      window.prompt(
        "Copy this link to share your saved Van Garage & Build Board:",
        shareUrl
      );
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
        My Van Garage &amp; Build Board
      </span>
      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-xs bg-signal text-chalk">
        {totalSavedCount > 0
          ? `${totalSavedCount} Saved`
          : hasProfile
            ? "Profile On"
            : "Open"}
      </span>
    </button>
  ) : mobileCompact ? (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label="Open My Van Garage shortlist and Build Board"
      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-display font-bold tracking-[0.13em] uppercase bg-basalt/90 border border-white/22 text-chalk rounded-sm cursor-pointer"
    >
      <span>Garage</span>
      <span
        className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-xs leading-none ${
          totalSavedCount > 0
            ? "bg-signal text-chalk"
            : "bg-basalt-deep text-champagne"
        }`}
      >
        {totalSavedCount}
      </span>
    </button>
  ) : (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label="Open My Van Garage shortlist and Build Board"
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
      ) : (
        <span className="font-mono text-[9px] text-champagne/80 leading-none">
          +
        </span>
      )}
    </button>
  );

  const petsActive = (profile?.answers.pets ?? "no-pets") === "unplugged-ac-safety";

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
            aria-label="My Van Garage and Build Board"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-basalt-deep text-chalk border-l border-white/16 shadow-2xl flex flex-col overflow-hidden"
          >
            <div
              className="h-[3px] w-full bg-signal shrink-0"
              aria-hidden="true"
            />

            {/* Header */}
            <div className="px-6 py-4 border-b border-white/14 flex items-center justify-between gap-3 shrink-0">
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne">
                  Free Van Garage App · Zero Login Or Spam
                </p>
                <h2 className="font-display font-extrabold uppercase text-2xl text-chalk leading-none mt-1">
                  My Garage &amp; Build Board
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

            {/* Primary Jump to Full Pinterest-Style Garage Workspace */}
            <div className="px-6 py-3 bg-basalt border-b border-white/12 flex items-center justify-between gap-2 shrink-0">
              <span className="text-xs text-chalk/80">
                Pin external links, wheels, kits &amp; notes:
              </span>
              <Link
                href="/garage"
                onClick={closeAll}
                className="px-3.5 py-1.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-xs whitespace-nowrap"
              >
                Open Full Board &rarr;
              </Link>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {isSharedPreview && (
                <div className="bg-alpine/25 border border-alpine-bright/50 rounded-sm p-4">
                  <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-alpine-bright mb-1">
                    Shared Partner / Builder Garage Loaded
                  </p>
                  <p className="text-xs text-chalk/85 leading-relaxed mb-3">
                    Save this shared shortlist and profile to your browser so
                    personalized fit checks follow you everywhere.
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

              {/* 1. Quick-Add Any Rig Right Inside the Drawer (Never a Dead End!) */}
              <div className="bg-basalt border border-white/14 rounded-sm p-4">
                <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne mb-2">
                  01 // Quick-Add A Rig To Your Garage
                </p>
                <div className="flex gap-2">
                  <select
                    aria-label="Select a verified rig to add to My Garage"
                    value={quickPickId}
                    onChange={(e) => setQuickPickId(e.target.value)}
                    className="flex-1 min-w-0 px-2.5 py-2 text-xs bg-basalt-deep border border-white/18 rounded-xs text-chalk"
                  >
                    <option value="">Pick from 27 verified rigs...</option>
                    {vans.map((v) => (
                      <option key={v.id} value={v.id}>
                        {formatVanName(v.maker, v.name)} ({v.priceRange})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={!quickPickId}
                    onClick={() => {
                      if (!quickPickId) return;
                      if (!savedModels.includes(quickPickId)) {
                        toggleSavedModel(quickPickId);
                      }
                      setQuickPickId("");
                    }}
                    className="px-3.5 py-2 text-xs font-display font-bold uppercase tracking-wider bg-signal hover:bg-signal-hover disabled:opacity-40 text-chalk rounded-xs cursor-pointer shrink-0"
                  >
                    + Add
                  </button>
                </div>
              </div>

              {/* 2. Quick Physics Rules (Garage Door + Dog A/C) */}
              <div className="bg-basalt border border-white/14 rounded-sm p-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne">
                    02 // Instant Fit Rules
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

                {profileChips.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {profileChips.map((chip) => (
                      <span
                        key={chip}
                        className="font-mono text-[10px] font-semibold px-2 py-0.5 bg-basalt-deep border border-white/15 text-chalk rounded-xs"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-chalk/80">
                      Pet Needs Unplugged A/C?
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuickAnswer(
                          "pets",
                          petsActive ? null : "unplugged-ac-safety"
                        )
                      }
                      className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase rounded-xs border cursor-pointer ${
                        petsActive
                          ? "bg-alpine/30 border-alpine-bright text-alpine-bright"
                          : "bg-basalt-deep border-white/16 text-chalk/70"
                      }`}
                    >
                      {petsActive ? "YES (8+ kWh)" : "OFF"}
                    </button>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-chalk/70 mb-1.5">
                      Garage / Shop Door Height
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
                            className={`px-2.5 py-1.5 text-[11px] font-mono font-semibold rounded-xs border text-left transition-colors cursor-pointer ${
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
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/12 flex items-center justify-between text-xs">
                  <Link
                    href="/find-my-van"
                    onClick={closeAll}
                    className="font-display font-bold tracking-[0.14em] uppercase text-champagne hover:text-chalk underline"
                  >
                    11-Question Matcher &rarr;
                  </Link>
                  <Link
                    href="/garage#deal-radar"
                    onClick={closeAll}
                    className="font-mono text-[11px] text-alpine-bright hover:underline"
                  >
                    Deal Radar &rarr;
                  </Link>
                </div>
              </div>

              {/* 3. Saved Items Summary */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <p className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne">
                    03 // Saved On Your Board ({totalSavedCount})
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
                  <div className="bg-basalt border border-dashed border-white/18 rounded-sm p-4 text-center">
                    <p className="text-xs text-chalk/75 leading-relaxed mb-3">
                      Pick a rig above, tap{" "}
                      <strong className="text-chalk">+ Save to Garage</strong>{" "}
                      on any card, or open the full board to paste links from
                      other sites.
                    </p>
                    <Link
                      href="/garage"
                      onClick={closeAll}
                      className="inline-block px-4 py-2 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/20 text-champagne rounded-sm"
                    >
                      Open Full Garage App &rarr;
                    </Link>
                  </div>
                ) : (
                  <ul className="space-y-2">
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
                          className="bg-basalt border border-white/15 rounded-sm p-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/models/${van.id}`}
                                onClick={closeAll}
                                className="font-display font-extrabold uppercase text-base text-chalk hover:text-champagne leading-tight"
                              >
                                {formatVanName(van.maker, van.name)}
                              </Link>
                              <p className="font-mono text-[11px] text-chalk/65 mt-0.5">
                                {van.priceRange} · {van.drive}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleSavedModel(van.id)}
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
                          className="bg-basalt border border-champagne/30 rounded-sm p-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/for-sale/${listing.slug}`}
                                onClick={closeAll}
                                className="font-display font-extrabold uppercase text-base text-chalk hover:text-champagne leading-tight"
                              >
                                {listing.title}
                              </Link>
                              <p className="font-mono text-[11px] text-chalk/65">
                                {listing.priceLabel}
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
                            <span
                              className={`mt-2 inline-block font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-xs ${tierPillClasses(
                                fit.tier
                              )}`}
                            >
                              {fit.badgeLabel}
                            </span>
                          )}
                        </li>
                      );
                    })}

                    {savedKits.map((kitSlug) => {
                      const kit = getVerifiedGarageKitBySlug(kitSlug);
                      if (!kit) return null;
                      return (
                        <li
                          key={kitSlug}
                          className="bg-basalt border border-alpine-bright/30 rounded-sm p-3 flex items-start justify-between gap-2"
                        >
                          <div>
                            <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-alpine-bright block">
                              Pinned Hardware
                            </span>
                            <Link
                              href={kit.href}
                              onClick={closeAll}
                              className="font-display font-bold uppercase text-base text-chalk hover:text-champagne leading-tight"
                            >
                              {kit.shortName}
                            </Link>
                            <p className="font-mono text-[11px] text-chalk/65">
                              {kit.priceDisplay}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleSavedKit(kit.slug)}
                            className="font-mono text-[10px] text-chalk/55 hover:text-signal underline shrink-0 cursor-pointer"
                          >
                            Remove
                          </button>
                        </li>
                      );
                    })}

                    {savedPins.map((pin) => (
                      <li
                        key={pin.id}
                        className="bg-basalt border border-white/15 rounded-sm p-3 flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-champagne block">
                            Web Pin · {pin.siteName || "Link"}
                          </span>
                          <a
                            href={pin.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-display font-bold uppercase text-sm text-chalk hover:text-champagne truncate block"
                          >
                            {pin.title}
                          </a>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeGaragePin(pin.id)}
                          className="font-mono text-[10px] text-chalk/55 hover:text-signal underline shrink-0 cursor-pointer"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Footer: Share With Spouse / Builder + Full Board CTA */}
            <div className="p-5 bg-basalt border-t border-white/15 space-y-2 shrink-0">
              {(totalSavedCount > 0 || hasProfile) && (
                <button
                  type="button"
                  onClick={handleShareWithPartner}
                  className="w-full px-5 py-3 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer shadow-lg"
                >
                  {copied
                    ? "Spouse / Builder Link Copied ✓"
                    : "Copy Share Link For Spouse Or Builder"}
                </button>
              )}

              <Link
                href="/garage"
                onClick={closeAll}
                className="block w-full text-center px-5 py-2.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/22 text-chalk rounded-sm transition-colors"
              >
                Open Full Garage &amp; Builder Notebook &rarr;
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
