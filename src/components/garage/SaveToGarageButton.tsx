"use client";

import Link from "next/link";
import { useBuyerGarage } from "@/lib/use-buyer-garage";

interface SaveToGarageButtonProps {
  modelId?: string;
  listingSlug?: string;
  kitSlug?: string;
  label?: string;
  savedLabel?: string;
  surface?: "dark" | "light";
  size?: "sm" | "md";
  showOpenLink?: boolean;
  className?: string;
}

export default function SaveToGarageButton({
  modelId,
  listingSlug,
  kitSlug,
  label,
  savedLabel,
  surface = "dark",
  size = "md",
  showOpenLink = false,
  className = "",
}: SaveToGarageButtonProps) {
  const {
    isModelSaved,
    isListingSaved,
    isKitSaved,
    toggleSavedModel,
    toggleSavedListing,
    toggleSavedKit,
    totalSavedCount,
  } = useBuyerGarage();

  const isSaved = modelId
    ? isModelSaved(modelId)
    : listingSlug
      ? isListingSaved(listingSlug)
      : kitSlug
        ? isKitSaved(kitSlug)
        : false;

  function handleToggle() {
    if (modelId) toggleSavedModel(modelId);
    else if (listingSlug) toggleSavedListing(listingSlug);
    else if (kitSlug) toggleSavedKit(kitSlug);
  }

  const defaultUnsavedLabel = kitSlug ? "Save Part to Garage" : "Save to Garage";
  const defaultSavedLabel = "Saved in Garage";

  const sizeCls =
    size === "sm"
      ? "px-3 py-1.5 text-[11px] tracking-[0.14em]"
      : "px-4 py-2.5 text-xs tracking-[0.15em]";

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
        <span>
          {isSaved
            ? savedLabel ?? defaultSavedLabel
            : label ?? defaultUnsavedLabel}
        </span>
      </button>

      {showOpenLink && isSaved && totalSavedCount > 0 && (
        <Link
          href="/garage"
          className={`font-mono text-[11px] underline whitespace-nowrap ${
            surface === "dark"
              ? "text-champagne hover:text-chalk"
              : "text-signal-ink hover:text-ink"
          }`}
        >
          Open Garage ({totalSavedCount})
        </Link>
      )}
    </span>
  );
}
