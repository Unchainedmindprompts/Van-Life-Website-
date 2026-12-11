"use client";

import { openMyGarageDrawer, useBuyerGarage } from "@/lib/use-buyer-garage";

interface SaveToGarageButtonProps {
  modelId?: string;
  listingSlug?: string;
  surface?: "dark" | "light";
  size?: "sm" | "md";
  showOpenLink?: boolean;
  className?: string;
}

export default function SaveToGarageButton({
  modelId,
  listingSlug,
  surface = "dark",
  size = "md",
  showOpenLink = false,
  className = "",
}: SaveToGarageButtonProps) {
  const {
    isModelSaved,
    isListingSaved,
    toggleSavedModel,
    toggleSavedListing,
    totalSavedCount,
  } = useBuyerGarage();

  const isSaved = modelId
    ? isModelSaved(modelId)
    : listingSlug
      ? isListingSaved(listingSlug)
      : false;

  function handleToggle() {
    if (modelId) toggleSavedModel(modelId);
    else if (listingSlug) toggleSavedListing(listingSlug);
  }

  const sizeCls =
    size === "sm"
      ? "px-3 py-1.5 text-[11px] tracking-[0.14em]"
      : "px-4 py-3 text-xs tracking-[0.15em]";

  const baseCls = isSaved
    ? surface === "dark"
      ? "bg-alpine/35 hover:bg-alpine/45 border border-alpine-bright text-chalk"
      : "bg-alpine/15 hover:bg-alpine/25 border border-alpine text-ink"
    : surface === "dark"
      ? "bg-basalt hover:bg-basalt-mid border border-white/22 hover:border-champagne text-chalk"
      : "bg-stone-card hover:bg-chalk border border-ink/22 hover:border-signal text-ink";

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isSaved}
        className={`inline-flex items-center gap-1.5 font-display font-bold uppercase rounded-sm transition-colors cursor-pointer whitespace-nowrap ${sizeCls} ${baseCls}`}
      >
        <span
          aria-hidden="true"
          className={
            isSaved
              ? surface === "dark"
                ? "text-alpine-bright"
                : "text-alpine"
              : "text-signal"
          }
        >
          {isSaved ? "✓" : "+"}
        </span>
        <span>{isSaved ? "Saved in Garage" : "Save to Garage"}</span>
      </button>

      {showOpenLink && isSaved && totalSavedCount > 0 && (
        <button
          type="button"
          onClick={openMyGarageDrawer}
          className={`font-mono text-[11px] underline cursor-pointer whitespace-nowrap ${
            surface === "dark"
              ? "text-champagne hover:text-chalk"
              : "text-signal-ink hover:text-ink"
          }`}
        >
          Open ({totalSavedCount})
        </button>
      )}
    </span>
  );
}
