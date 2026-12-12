"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  GARAGE_DOOR_OPTIONS,
  hasActiveBuyerProfile,
} from "@/lib/buyer-garage";
import { OPEN_DRAWER_EVENT, useBuyerGarage } from "@/lib/use-buyer-garage";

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
    totalSavedCount,
    totalRigsCount,
    isSampleDemo,
    setQuickAnswer,
    setGarageDoorLimit,
    clearProfile,
    clearEntireGarage,
  } = useBuyerGarage();

  const [open, setOpen] = useState(false);
  const hasProfile = hasActiveBuyerProfile(profile);

  // Only open the quick-filter sheet when an inline "Edit Fit Rules" button dispatches OPEN_DRAWER_EVENT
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

  const petsActive =
    (profile?.answers.pets ?? "no-pets") === "unplugged-ac-safety";

  const navLink = mobile ? (
    <Link
      href="/garage"
      onClick={onNavigate}
      className="flex items-center justify-between w-full py-3 px-4 bg-basalt border border-white/20 rounded-sm text-left"
    >
      <span className="font-display text-base font-bold tracking-[0.14em] uppercase text-champagne">
        My Van Garage
      </span>
      <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-xs bg-signal text-chalk">
        {isSampleDemo
          ? "Demo"
          : totalSavedCount > 0
            ? `${totalSavedCount} Saved`
            : "Open"}
      </span>
    </Link>
  ) : mobileCompact ? (
    <Link
      href="/garage"
      onClick={onNavigate}
      aria-label="Open My Van Garage"
      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-display font-bold tracking-[0.13em] uppercase bg-basalt/90 border border-white/22 text-chalk rounded-sm"
    >
      <span>Garage</span>
      <span
        className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-xs leading-none ${
          isSampleDemo
            ? "bg-champagne/25 text-champagne border border-champagne/40"
            : totalSavedCount > 0
              ? "bg-signal text-chalk"
              : "bg-basalt-deep text-champagne"
        }`}
      >
        {isSampleDemo ? "DEMO" : totalSavedCount}
      </span>
    </Link>
  ) : (
    <Link
      href="/garage"
      onClick={onNavigate}
      aria-label="Open My Van Garage"
      title={
        isSampleDemo
          ? "Example Build Library active — click to inspect or clear"
          : totalSavedCount > 0
            ? `${totalRigsCount} Rigs · ${totalSavedCount} total items in My Van Garage`
            : "Open My Van Garage"
      }
      className="relative inline-flex items-center gap-1.5 px-3 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase whitespace-nowrap bg-basalt/90 hover:bg-basalt border border-white/22 hover:border-champagne text-chalk rounded-sm transition-colors"
    >
      <span>Garage</span>
      {isSampleDemo ? (
        <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-xs bg-champagne/20 border border-champagne/45 text-champagne leading-none">
          DEMO
        </span>
      ) : totalSavedCount > 0 ? (
        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-xs bg-signal text-chalk leading-none">
          {totalSavedCount}
        </span>
      ) : hasProfile ? (
        <span
          className="w-2 h-2 rounded-full bg-alpine-bright"
          title="Fit Filter Active"
        />
      ) : (
        <span className="font-mono text-[9px] text-champagne/80 leading-none">
          +
        </span>
      )}
    </Link>
  );

  return (
    <>
      {navLink}

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs p-4"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick Fit Filter"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-basalt-deep text-chalk border border-white/18 rounded-sm shadow-2xl overflow-hidden"
          >
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display font-extrabold uppercase text-xl text-chalk">
                  My Fit Filter
                </h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="px-2.5 py-1 text-xs font-mono text-chalk/70 hover:text-chalk border border-white/16 rounded-xs cursor-pointer"
                >
                  Done
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 py-2 border-y border-white/12">
                <span className="text-sm text-chalk">
                  Traveling with a dog needing A/C?
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuickAnswer(
                      "pets",
                      petsActive ? null : "unplugged-ac-safety"
                    )
                  }
                  className={`px-3 py-1.5 font-mono text-xs font-bold uppercase rounded-xs border cursor-pointer ${
                    petsActive
                      ? "bg-alpine/35 border-alpine-bright text-chalk"
                      : "bg-basalt border-white/18 text-chalk/70"
                  }`}
                >
                  {petsActive ? "Yes" : "No"}
                </button>
              </div>

              <div>
                <p className="text-xs text-chalk/75 mb-2">
                  Garage or Shop Door Height
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {GARAGE_DOOR_OPTIONS.map((opt) => {
                    const active =
                      (profile?.garageDoorLimit ?? "any") === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGarageDoorLimit(opt.id)}
                        className={`px-3 py-2 text-xs font-mono font-semibold rounded-xs border text-left cursor-pointer ${
                          active
                            ? "bg-signal text-chalk border-signal"
                            : "bg-basalt border-white/16 text-chalk/80"
                        }`}
                      >
                        {opt.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                {isSampleDemo ? (
                  <button
                    type="button"
                    onClick={clearEntireGarage}
                    className="text-xs font-mono text-champagne hover:text-signal underline cursor-pointer"
                  >
                    Clear Sample Demo
                  </button>
                ) : hasProfile ? (
                  <button
                    type="button"
                    onClick={clearProfile}
                    className="text-xs font-mono text-chalk/60 hover:text-signal underline cursor-pointer"
                  >
                    Reset Filter
                  </button>
                ) : (
                  <span />
                )}
                <Link
                  href="/garage"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm"
                >
                  Open My Garage ({totalSavedCount}) &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
