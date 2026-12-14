"use client";

import Link from "next/link";
import {
  GARAGE_DOOR_OPTIONS,
  hasActiveBuyerProfile,
} from "@/lib/buyer-garage";
import { useBuyerGarage } from "@/lib/use-buyer-garage";

export default function QuickFitFilterDialog({
  onClose,
}: {
  onClose: () => void;
}) {
  const {
    profile,
    totalSavedCount,
    isSampleDemo,
    setQuickAnswer,
    setGarageDoorLimit,
    clearProfile,
    clearEntireGarage,
  } = useBuyerGarage();

  const hasProfile = hasActiveBuyerProfile(profile);
  const petsActive =
    (profile?.answers.pets ?? "no-pets") === "unplugged-ac-safety";

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs p-4"
      onClick={onClose}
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
              onClick={onClose}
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
                const active = (profile?.garageDoorLimit ?? "any") === opt.id;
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
              onClick={onClose}
              className="px-4 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm"
            >
              Open My Garage ({totalSavedCount}) &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
