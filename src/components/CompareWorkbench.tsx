"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { replaceUrlSearch, useUrlSearch } from "@/lib/url-search";
import {
  COMPARE_PRESETS,
  COMPARE_PROFILES,
  COMPARE_SPEC_GROUPS,
  type CompareVanProfile,
} from "@/lib/compare-data";
import {
  formatVanName,
  VEHICLE_TYPE_LABELS,
  VEHICLE_TYPE_SHORT_LABELS,
  type CapabilityLevel,
  type VehicleType,
} from "@/lib/vans";
import VanVisualHeader from "@/components/VanVisualHeader";
import CrossoverTradeoffBanner from "@/components/CrossoverTradeoffBanner";
import {
  SpecMeterBar,
  SpecPillRow,
  getVerifiedTelemetry,
} from "@/components/SpecTelemetry";
import SideGlideShowcase from "@/components/kinetic/SideGlideShowcase";
import ComparePersonalFitStrip from "@/components/garage/ComparePersonalFitStrip";
import SaveToGarageButton from "@/components/garage/SaveToGarageButton";
import BuyerConciergeCard from "@/components/BuyerConciergeCard";
import OwnershipProtectionCard from "@/components/OwnershipProtectionCard";
import { hasActiveBuyerProfile } from "@/lib/buyer-garage";
import { useBuyerGarage } from "@/lib/use-buyer-garage";

const DEFAULT_PAIR = ["winnebago-revel", "storyteller-overland-mode"];

export function calculateMonthlyRvPayment(
  priceUsd: number,
  downPaymentPct: number,
  aprPct: number,
  termYears: number
): { principal: number; downPayment: number; monthlyPayment: number } {
  const downPayment = Math.round(priceUsd * (downPaymentPct / 100));
  const principal = Math.max(0, priceUsd - downPayment);
  const months = termYears * 12;
  if (months <= 0 || principal === 0) {
    return { principal, downPayment, monthlyPayment: 0 };
  }
  const monthlyRate = aprPct / 100 / 12;
  if (monthlyRate <= 0) {
    return {
      principal,
      downPayment,
      monthlyPayment: Math.round(principal / months),
    };
  }
  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyPayment = Math.round(
    (principal * (monthlyRate * factor)) / (factor - 1)
  );
  return { principal, downPayment, monthlyPayment };
}

const lightOffRoadColors: Record<CapabilityLevel, string> = {
  Low: "text-ink-muted bg-chalk border-ink/15",
  Moderate: "text-signal-ink bg-signal/10 border-signal/30",
  High: "text-alpine bg-alpine/12 border-alpine/35",
  "Very High": "text-alpine bg-alpine/20 border-alpine/45",
};

function parseValidSlugs(raw: string | null, validIds: Set<string>): string[] {
  if (!raw) return DEFAULT_PAIR;
  const parts = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((id) => validIds.has(id));
  const unique = Array.from(new Set(parts)).slice(0, 3);
  if (unique.length >= 2) return unique;
  if (unique.length === 1) {
    const fallback =
      unique[0] === "winnebago-revel"
        ? "storyteller-overland-mode"
        : "winnebago-revel";
    return [unique[0], fallback];
  }
  return DEFAULT_PAIR;
}

export default function CompareWorkbench({
  profiles = COMPARE_PROFILES,
  initialVans,
  guideCount = 28,
}: {
  profiles?: CompareVanProfile[];
  initialVans?: string;
  guideCount?: number;
}) {
  const urlSearch = useUrlSearch();

  const validIds = useMemo(
    () => new Set(profiles.map((p) => p.van.id)),
    [profiles]
  );

  const urlSlugs = useMemo(() => {
    const fromUrl = new URLSearchParams(urlSearch).get("vans");
    return parseValidSlugs(fromUrl ?? initialVans ?? null, validIds);
  }, [urlSearch, initialVans, validIds]);

  const byId = useMemo(
    () => new Map(profiles.map((p) => [p.van.id, p])),
    [profiles]
  );

  const classBProfiles = useMemo(
    () => profiles.filter((p) => p.van.vehicleType === "class-b-van"),
    [profiles]
  );
  const crossoverProfiles = useMemo(
    () => profiles.filter((p) => p.van.vehicleType === "crossover-truck"),
    [profiles]
  );

  const [manualIds, setManualIds] = useState<string[] | null>(null);
  const [manualCategory, setManualCategory] = useState<VehicleType | null>(
    null
  );
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downPct, setDownPct] = useState<10 | 20 | 30>(20);
  const [aprPct, setAprPct] = useState<number>(7.25);
  const [termYears, setTermYears] = useState<10 | 15 | 20>(20);
  const { profile: savedBuyerProfile, totalSavedCount, getShareUrl } =
    useBuyerGarage();

  const selectedIds = manualIds ?? urlSlugs;
  const derivedCategory: VehicleType = selectedIds.some(
    (id) => byId.get(id)?.van.vehicleType === "crossover-truck"
  )
    ? "crossover-truck"
    : "class-b-van";
  const activeCategory: VehicleType = manualCategory ?? derivedCategory;

  const activeProfiles = useMemo(
    () =>
      selectedIds
        .map((id) => byId.get(id))
        .filter((p): p is CompareVanProfile => Boolean(p)),
    [selectedIds, byId]
  );

  const visiblePresets = useMemo(
    () =>
      COMPARE_PRESETS.filter(
        (p) => p.featured && p.category === activeCategory
      ),
    [activeCategory]
  );

  function switchCategory(nextCategory: VehicleType) {
    setManualCategory(nextCategory);
    if (nextCategory === "crossover-truck") {
      const alreadyHasCrossover = activeProfiles.some(
        (p) => p.van.vehicleType === "crossover-truck"
      );
      if (!alreadyHasCrossover) {
        commitSelection(["winnebago-ekko-22a", "aeonrv"]);
      }
    } else {
      const alreadyOnlyClassB = activeProfiles.every(
        (p) => p.van.vehicleType === "class-b-van"
      );
      if (!alreadyOnlyClassB) {
        commitSelection(["winnebago-revel", "storyteller-overland-mode"]);
      }
    }
  }

  function commitSelection(nextIds: string[], scrollToMatrix = false) {
    const cleaned = Array.from(
      new Set(nextIds.filter((id) => validIds.has(id)))
    ).slice(0, 3);
    if (cleaned.length < 2) return;
    setManualIds(cleaned);
    setManualCategory(
      cleaned.some((id) => byId.get(id)?.van.vehicleType === "crossover-truck")
        ? "crossover-truck"
        : "class-b-van"
    );
    const params = new URLSearchParams(urlSearch);
    params.set("vans", cleaned.join(","));
    const pathname =
      typeof window !== "undefined" ? window.location.pathname : "/compare";
    replaceUrlSearch(`${pathname}?${params.toString()}`);
    if (scrollToMatrix && typeof window !== "undefined") {
      document
        .getElementById("side-by-side-engine")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function updateSlot(slotIndex: number, newId: string) {
    if (!validIds.has(newId)) return;
    const next = [...selectedIds];
    const existingIdx = next.indexOf(newId);
    if (existingIdx !== -1 && existingIdx !== slotIndex) {
      next[existingIdx] = next[slotIndex];
    }
    next[slotIndex] = newId;
    commitSelection(next);
  }

  function addThirdVan() {
    if (selectedIds.length >= 3) return;
    const preferredPool =
      activeCategory === "crossover-truck" ? crossoverProfiles : classBProfiles;
    const candidate =
      preferredPool.find((p) => !selectedIds.includes(p.van.id)) ??
      profiles.find((p) => !selectedIds.includes(p.van.id));
    if (candidate) {
      commitSelection([...selectedIds, candidate.van.id]);
    }
  }

  function removeSlot(slotIndex: number) {
    if (selectedIds.length <= 2) return;
    const next = selectedIds.filter((_, idx) => idx !== slotIndex);
    commitSelection(next);
  }

  function toggleCardInComparison(vanId: string) {
    if (selectedIds.includes(vanId)) {
      document
        .getElementById("side-by-side-engine")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (selectedIds.length < 3) {
      commitSelection([...selectedIds, vanId], true);
    } else {
      commitSelection([selectedIds[0], selectedIds[1], vanId], true);
    }
  }

  async function handleCopyShareUrl() {
    if (typeof window === "undefined") return;
    const url =
      hasActiveBuyerProfile(savedBuyerProfile) || totalSavedCount > 0
        ? getShareUrl(selectedIds)
        : `${window.location.origin}/compare?vans=${selectedIds.join(",")}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures silently
    }
  }

  const colCount = activeProfiles.length;
  const hasCrossoverSelected = activeProfiles.some(
    (p) => p.van.vehicleType === "crossover-truck"
  );
  const has14FtSelected = activeProfiles.some(
    (p) => p.van.id === "storyteller-gxv-hilt"
  );

  return (
    <>
      {/* ─── Band 1: Sculpted Basalt Command Bar Rig Selector + Alpine Stone Head-to-Head Showroom Stage ─── */}
      <section
        id="side-by-side-engine"
        className="relative z-10 py-14 md:py-20 px-6 bg-chalk text-ink border-b border-ink/14 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          {/* Clean 2-Wing Switcher */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <button
              type="button"
              aria-pressed={activeCategory === "class-b-van"}
              onClick={() => switchCategory("class-b-van")}
              className={`text-left rounded-sm overflow-hidden border transition-all cursor-pointer ${
                activeCategory === "class-b-van"
                  ? "bg-basalt text-chalk border-basalt shadow-xl"
                  : "bg-stone-card text-ink border-ink/16 hover:border-ink/40"
              }`}
            >
              <div
                aria-hidden="true"
                className={`h-[3px] w-full ${
                  activeCategory === "class-b-van"
                    ? "bg-signal"
                    : "bg-transparent"
                }`}
              />
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-display font-extrabold uppercase text-2xl">
                    01 // Class B Camper Vans
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 ${
                      activeCategory === "class-b-van"
                        ? "bg-signal text-chalk"
                        : "bg-chalk text-ink border border-ink/15"
                    }`}
                  >
                    {classBProfiles.length} Verified
                  </span>
                </div>
                <p
                  className={`text-xs ${
                    activeCategory === "class-b-van"
                      ? "text-chalk/75"
                      : "text-ink-muted"
                  }`}
                >
                  Steel-body Mercedes Sprinter, Ford Transit AWD &amp; Ram
                  ProMaster camper vans
                </p>
              </div>
            </button>

            <button
              type="button"
              aria-pressed={activeCategory === "crossover-truck"}
              onClick={() => switchCategory("crossover-truck")}
              className={`text-left rounded-sm overflow-hidden border transition-all cursor-pointer ${
                activeCategory === "crossover-truck"
                  ? "bg-basalt text-chalk border-basalt shadow-xl"
                  : "bg-stone-card text-ink border-ink/16 hover:border-ink/40"
              }`}
            >
              <div
                aria-hidden="true"
                className={`h-[3px] w-full ${
                  activeCategory === "crossover-truck"
                    ? "bg-signal"
                    : "bg-transparent"
                }`}
              />
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-display font-extrabold uppercase text-2xl">
                    02 // Compact 4x4 Class C &amp; Trucks
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 ${
                      activeCategory === "crossover-truck"
                        ? "bg-signal text-chalk"
                        : "bg-chalk text-ink border border-ink/15"
                    }`}
                  >
                    {crossoverProfiles.length} Verified
                  </span>
                </div>
                <p
                  className={`text-xs ${
                    activeCategory === "crossover-truck"
                      ? "text-chalk/75"
                      : "text-ink-muted"
                  }`}
                >
                  Zero-slide composite AWD cutaways &amp; 4x4 expedition trucks
                  (EKKO, AEONrv, Open Trail, Paragon, Baja, GXV HILT)
                </p>
              </div>
            </button>
          </div>

          {/* Sculpted Basalt Command Bar Selector */}
          <div className="bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden mb-8 shadow-2xl">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-5 md:p-7">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne mb-1">
                    Active Showroom Matchup
                  </p>
                  <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-chalk leading-none">
                    {activeCategory === "crossover-truck"
                      ? "4x4 Class C & Expedition Truck Matrix"
                      : "Class B Side-by-Side Spec Matrix"}
                  </h2>
                  <p className="text-chalk/70 text-xs sm:text-sm mt-1.5">
                    Pick any 2 or 3 models below—or jump straight to the{" "}
                    <a
                      href="#class-c-section"
                      className="text-champagne underline hover:text-chalk"
                    >
                      dedicated 4x4 Class C &amp; Expedition wing
                    </a>{" "}
                    further down.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <label className="inline-flex items-center gap-2 text-xs font-display font-bold tracking-[0.14em] uppercase text-chalk bg-basalt-deep border border-white/20 px-3.5 py-2.5 rounded-sm cursor-pointer hover:border-champagne">
                    <input
                      type="checkbox"
                      checked={differencesOnly}
                      onChange={(e) => setDifferencesOnly(e.target.checked)}
                      className="accent-signal"
                    />
                    Differences Only
                  </label>
                  {selectedIds.length < 3 && (
                    <button
                      type="button"
                      onClick={addThirdVan}
                      className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-champagne/60 text-champagne rounded-sm transition-colors cursor-pointer"
                    >
                      + Add 3rd Rig
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleCopyShareUrl}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
                  >
                    {copied ? "Link Copied ✓" : "Share Matchup"}
                  </button>
                </div>
              </div>

              {/* Clean Single-Row Quick Matchups */}
              <div className="mb-6 pb-5 border-b border-white/12">
                <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mb-2.5">
                  1-Click{" "}
                  {activeCategory === "crossover-truck"
                    ? "4x4 & Class C"
                    : "Class B"}{" "}
                  Rivalries
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {visiblePresets.map((preset) => {
                    const isActive =
                      preset.vans.length === selectedIds.length &&
                      preset.vans.every((v, idx) => v === selectedIds[idx]);
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => commitSelection(preset.vans)}
                        aria-pressed={isActive}
                        className={`text-left px-3.5 py-3 rounded-sm border transition-colors cursor-pointer ${
                          isActive
                            ? "bg-signal/20 border-signal text-chalk"
                            : "bg-basalt-deep border-white/14 hover:border-champagne text-chalk/85"
                        }`}
                      >
                        <span className="block font-display font-bold uppercase text-sm tracking-wide text-chalk leading-snug">
                          {preset.shortLabel}
                        </span>
                        <span className="block font-mono text-[10px] text-chalk/60 mt-0.5 truncate">
                          {preset.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Rig Slot Dropdowns */}
              <div
                className={`grid grid-cols-1 gap-4 ${
                  colCount === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
                }`}
              >
                {activeProfiles.map((profile, idx) => {
                  const primaryGroup =
                    activeCategory === "crossover-truck"
                      ? {
                          label: `Compact 4x4 Class C & Expedition Trucks (${crossoverProfiles.length})`,
                          items: crossoverProfiles,
                        }
                      : {
                          label: `Class B Camper Vans (${classBProfiles.length})`,
                          items: classBProfiles,
                        };
                  const secondaryGroup =
                    activeCategory === "crossover-truck"
                      ? {
                          label: `Class B Camper Vans (${classBProfiles.length})`,
                          items: classBProfiles,
                        }
                      : {
                          label: `Compact 4x4 Class C & Expedition Trucks (${crossoverProfiles.length})`,
                          items: crossoverProfiles,
                        };
                  return (
                    <div
                      key={`${profile.van.id}-${idx}`}
                      className="bg-basalt-deep border border-white/15 rounded-sm p-4"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <label
                          htmlFor={`compare-slot-${idx}`}
                          className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne"
                        >
                          0{idx + 1} / Rig Slot
                        </label>
                        {colCount > 2 && (
                          <button
                            type="button"
                            onClick={() => removeSlot(idx)}
                            className="font-mono text-[11px] text-chalk/65 hover:text-signal underline cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <select
                        id={`compare-slot-${idx}`}
                        value={profile.van.id}
                        onChange={(e) => updateSlot(idx, e.target.value)}
                        className="w-full bg-basalt border border-white/20 rounded-sm px-3 py-2.5 text-chalk text-sm font-medium focus:border-signal focus:outline-none"
                      >
                        <optgroup label={primaryGroup.label}>
                          {primaryGroup.items.map((opt) => (
                            <option key={opt.van.id} value={opt.van.id}>
                              {formatVanName(opt.van.maker, opt.van.name)} (
                              {opt.van.priceRange} · {opt.van.drive})
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label={secondaryGroup.label}>
                          {secondaryGroup.items.map((opt) => (
                            <option key={opt.van.id} value={opt.van.id}>
                              {formatVanName(opt.van.maker, opt.van.name)} (
                              {opt.van.priceRange} · {opt.van.drive})
                            </option>
                          ))}
                        </optgroup>
                      </select>
                      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-3 border-t border-white/12 text-xs">
                        <span className="font-mono text-champagne font-bold">
                          {profile.van.priceRange}
                        </span>
                        <div className="flex items-center gap-2.5">
                          <SaveToGarageButton
                            modelId={profile.van.id}
                            surface="dark"
                            size="sm"
                          />
                          <Link
                            href={`/models/${profile.van.id}`}
                            className="font-display font-bold tracking-[0.14em] uppercase text-chalk hover:text-champagne"
                          >
                            Full Specs &rarr;
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {hasCrossoverSelected && (
            <div className="mb-8 rounded-sm overflow-hidden border border-white/15">
              <CrossoverTradeoffBanner
                context="compare"
                requires14FtDoor={has14FtSelected}
              />
            </div>
          )}

          <ComparePersonalFitStrip
            modelIds={selectedIds}
            onLoadSavedModels={(ids) => commitSelection(ids, true)}
          />

          {/* ─── Alpine Stone Head-to-Head Showroom Matrix (Zero Dark Spreadsheet Fatigue) ─── */}
          <div className="overflow-x-auto rounded-sm border border-ink/18 bg-stone-card shadow-xl">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="bg-basalt text-chalk border-b border-white/15">
                  <th className="p-4 w-48 md:w-56 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne sticky left-0 bg-basalt z-10 border-r border-white/14 align-bottom">
                    Specification
                  </th>
                  {activeProfiles.map((p) => (
                    <th
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-white/14"
                    >
                      <div
                        aria-hidden="true"
                        className="h-[3px] w-12 bg-signal mb-3"
                      />
                      <VanVisualHeader
                        modelId={p.van.id}
                        fallbackChassis={p.van.chassis}
                        aspect="16/9"
                        compact
                        className="rounded-xs overflow-hidden border border-white/14 mb-3 font-normal"
                      />
                      <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                        <span
                          className={`font-mono text-[9px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 border ${
                            p.van.vehicleType === "crossover-truck"
                              ? "bg-signal/20 border-signal text-champagne"
                              : "bg-basalt-deep border-white/16 text-chalk/85"
                          }`}
                        >
                          {VEHICLE_TYPE_SHORT_LABELS[p.van.vehicleType]}
                        </span>
                        {p.van.orderStatus === "production-hiatus" && (
                          <span className="font-mono text-[9px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 border bg-amber-950/75 border-amber-500 text-amber-300">
                            Orders Paused
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-0.5">
                        {p.van.maker} · MY{p.modelYear}
                      </p>
                      <Link
                        href={`/models/${p.van.id}`}
                        className="font-display font-extrabold uppercase text-2xl text-chalk hover:text-champagne underline decoration-white/25 underline-offset-4"
                      >
                        {formatVanName(p.van.maker, p.van.name)}
                      </Link>
                      <p className="text-xs text-chalk/70 font-normal mt-1">
                        {p.van.chassis}
                      </p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_SPEC_GROUPS.map((group) => {
                  const visibleRows = group.rows.filter((row) => {
                    if (!differencesOnly) return true;
                    const values = activeProfiles.map(
                      (p) => p.specs[row.key].text
                    );
                    return new Set(values).size > 1;
                  });
                  if (visibleRows.length === 0) return null;

                  return (
                    <FragmentGroup
                      key={group.id}
                      title={group.title}
                      colSpan={colCount + 1}
                      rows={visibleRows}
                      profiles={activeProfiles}
                      hasCrossover={hasCrossoverSelected}
                    />
                  );
                })}

                {/* Strengths & Trade-Offs Summary Rows */}
                <tr className="bg-basalt text-chalk border-y border-ink/15">
                  <td
                    colSpan={colCount + 1}
                    className="py-2.5 px-4 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne"
                  >
                    Real-World Fit, Strengths &amp; Trade-Offs
                  </td>
                </tr>
                <tr className="border-b border-ink/12 bg-stone-card">
                  <th className="p-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted align-top sticky left-0 bg-stone-card z-10 border-r border-ink/12">
                    Best For
                  </th>
                  {activeProfiles.map((p) => (
                    <td
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-ink/12"
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {p.van.bestFor.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-medium text-ink bg-chalk border border-ink/15 px-2.5 py-0.5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-ink/12 bg-chalk/55">
                  <th className="p-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted align-top sticky left-0 bg-chalk z-10 border-r border-ink/12">
                    Key Strengths
                  </th>
                  {activeProfiles.map((p) => (
                    <td
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-ink/12"
                    >
                      <ul className="space-y-1.5 text-sm text-ink">
                        {p.van.highlights.map((h) => (
                          <li key={h} className="flex gap-2">
                            <span className="font-mono text-alpine font-bold shrink-0">
                              +
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-ink/12 bg-stone-card">
                  <th className="p-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted align-top sticky left-0 bg-stone-card z-10 border-r border-ink/12">
                    Honest Trade-Offs
                  </th>
                  {activeProfiles.map((p) => (
                    <td
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-ink/12"
                    >
                      <ul className="space-y-1.5 text-sm text-ink-muted">
                        {p.van.considerations.map((c) => (
                          <li key={c} className="flex gap-2">
                            <span className="font-mono text-signal-ink font-bold shrink-0">
                              &ndash;
                            </span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr className="bg-chalk/55">
                  <th className="p-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted align-top sticky left-0 bg-chalk z-10 border-r border-ink/12">
                    Full Specs &amp; Source
                  </th>
                  {activeProfiles.map((p) => (
                    <td
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-ink/12"
                    >
                      <div className="flex flex-col gap-2">
                        <Link
                          href={`/models/${p.van.id}`}
                          className="inline-block w-fit px-4 py-2 font-display font-bold text-xs tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                        >
                          View {p.van.name} Specs &rarr;
                        </Link>
                        <a
                          href={p.van.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] text-ink-muted hover:text-signal-ink underline"
                        >
                          Verified against {p.van.maker} ({p.van.verifiedDate})
                          ↗
                        </a>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* ─── Calm Daylight Pre-Purchase Insurance & Weekend Test Check for Selected Vans ─── */}
          <OwnershipProtectionCard
            variant="compare-workbench"
            vans={activeProfiles.map((p) => p.van)}
          />

          {/* ─── Monthly RV Payment & Aftermarket Upfit Reality Check ─── */}
          <RvPaymentAndUpfitCard
            profiles={activeProfiles}
            downPct={downPct}
            setDownPct={setDownPct}
            aprPct={aprPct}
            setAprPct={setAprPct}
            termYears={termYears}
            setTermYears={setTermYears}
          />
        </div>
      </section>

      {/* ─── Section 1 (Daylight Chalk): Verified Class B Camper Vans (19) ─── */}
      <section
        id="class-b-section"
        className="relative z-10 py-18 px-6 bg-sand-warm text-ink border-b border-ink/14 scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
                  Section 01 // Steel-Body Class B Vans ({classBProfiles.length}{" "}
                  Verified)
                </p>
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-ink leading-none">
                Steel-Body Class B Camper Vans.
              </h2>
              <p className="text-sm text-ink-muted mt-2 max-w-2xl">
                Sprinter, Ford Transit AWD, and Ram ProMaster cargo-van
                conversions that park in standard spaces. Looking for wider
                composite AWD Class Cs or 4x4 trucks?{" "}
                <a
                  href="#class-c-section"
                  className="text-signal-ink font-semibold underline hover:text-ink"
                >
                  Jump to 4x4 Class C &amp; Expedition Trucks &darr;
                </a>
              </p>
            </div>
            <p className="font-mono text-xs text-ink-muted shrink-0">
              Click{" "}
              <strong className="text-ink">+ Compare This Van</strong> to load
              into the matrix above.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {classBProfiles.map(({ van, modelYear }, idx) => {
              const inCompare = selectedIds.includes(van.id);
              const tel = getVerifiedTelemetry(van.id);
              return (
                <SideGlideShowcase
                  key={van.id}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  distancePx={44}
                  className="h-full"
                >
                  <article
                    className={`group bg-stone-card border rounded-sm overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col h-full ${
                      inCompare
                        ? "border-signal ring-2 ring-signal/30"
                        : "border-ink/15 hover:border-ink/40"
                    }`}
                  >
                    <div className="bg-basalt text-chalk">
                      <div
                        aria-hidden="true"
                        className={`h-[3px] transition-all duration-500 ${
                          inCompare
                            ? "w-full bg-signal"
                            : "w-14 group-hover:w-full bg-signal"
                        }`}
                      />
                      <div className="px-5 py-3.5 flex items-start justify-between gap-2">
                        <div>
                          <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne">
                            {van.maker} · MY{modelYear}
                          </p>
                          <h3 className="font-display font-extrabold uppercase text-2xl text-chalk group-hover:text-champagne transition-colors leading-none mt-0.5">
                            <Link href={`/models/${van.id}`}>
                              {formatVanName(van.maker, van.name)}
                            </Link>
                          </h3>
                        </div>
                        <span className="font-mono text-sm font-bold text-champagne shrink-0">
                          {van.priceRange}
                        </span>
                      </div>
                    </div>

                    <VanVisualHeader
                      modelId={van.id}
                      fallbackChassis={van.chassis}
                      aspect="16/9"
                      className="border-b border-ink/12"
                    />

                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="font-mono text-[11px] text-ink-muted truncate">
                          {van.chassis}
                        </p>
                        <span
                          className={`font-mono text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 border shrink-0 ${lightOffRoadColors[van.offRoadCapability]}`}
                        >
                          {van.offRoadCapability}
                        </span>
                      </div>

                      <div className="mb-4">
                        <SpecPillRow
                          surface="light"
                          items={[
                            {
                              icon: "drive",
                              label: van.drive,
                              highlight: van.has4x4,
                            },
                            {
                              icon: "winter",
                              label: van.winterRating,
                              highlight: van.winterRating === "Four-season",
                            },
                            {
                              icon: "sleeps",
                              label: `Sleeps ${van.sleepingCapacity}${
                                van.sleepsMax > van.sleepingCapacity
                                  ? `–${van.sleepsMax}`
                                  : ""
                              }`,
                            },
                          ]}
                        />
                      </div>

                      <div className="space-y-2.5 mb-5">
                        <SpecMeterBar
                          label="House Power"
                          icon="power"
                          valueText={tel.batteryShort}
                          numericValue={tel.batteryKwh}
                          maxValue={17}
                          tone="forest"
                          surface="light"
                        />
                        <SpecMeterBar
                          label="Fresh Water"
                          icon="water"
                          valueText={tel.freshShort}
                          numericValue={tel.freshGal}
                          maxValue={40}
                          tone="forest"
                          surface="light"
                        />
                      </div>

                      <div className="mt-auto pt-4 border-t border-ink/12 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => toggleCardInComparison(van.id)}
                          className={`px-4 py-2.5 rounded-sm font-display font-bold text-xs tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                            inCompare
                              ? "bg-signal text-chalk"
                              : "bg-basalt hover:bg-signal text-chalk"
                          }`}
                        >
                          {inCompare
                            ? "In Matrix Above ↑"
                            : "+ Compare This Van"}
                        </button>
                        <Link
                          href={`/models/${van.id}`}
                          className="text-xs font-display font-bold tracking-[0.15em] uppercase text-signal-ink hover:text-ink transition-colors"
                        >
                          Full Specs &rarr;
                        </Link>
                      </div>
                    </div>
                  </article>
                </SideGlideShowcase>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Section 2 (Dedicated Separate Wing — Deep Starry-Night Basalt): Compact 4x4 Class C & Expedition Trucks (8) ─── */}
      <section
        id="class-c-section"
        className="relative z-10 py-18 md:py-22 px-6 bg-basalt-deep text-chalk border-b border-white/14 scroll-mt-20 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne">
                  Section 02 // Separate Expedition Wing (
                  {crossoverProfiles.length} Verified)
                </p>
              </div>
              <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-chalk leading-none">
                Compact 4x4 Class C Crossovers &amp; Expedition Trucks.
              </h2>
              <p className="text-sm text-chalk/78 mt-3 max-w-3xl leading-relaxed">
                Zero-slide AWD composite cutaways (Winnebago EKKO 22A &amp; 23B,
                AEONrv, Tiffin Open Trail 25 AO) and true 4x4 bed-delete
                expedition trucks (Supertramp Paragon &amp; Megatron,
                Rossmönster Baja Trail, Storyteller GXV HILT) — kept completely
                separate from steel-body Class B vans.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                switchCategory("crossover-truck");
                document
                  .getElementById("side-by-side-engine")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="px-5 py-3 rounded-sm text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk transition-colors shrink-0 w-fit cursor-pointer"
            >
              Load 4x4 Class C Matrix Above &uarr;
            </button>
          </div>

          <div className="mb-10 rounded-sm overflow-hidden border border-white/15">
            <CrossoverTradeoffBanner context="compare" requires14FtDoor />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {crossoverProfiles.map(({ van, modelYear }, idx) => {
              const inCompare = selectedIds.includes(van.id);
              const tel = getVerifiedTelemetry(van.id);
              return (
                <SideGlideShowcase
                  key={van.id}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  distancePx={44}
                  className="h-full"
                >
                  <article
                    className={`group bg-basalt border rounded-sm overflow-hidden shadow-xl transition-all flex flex-col h-full ${
                      inCompare
                        ? "border-signal ring-2 ring-signal/35"
                        : "border-white/14 hover:border-champagne/55"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`h-[3px] transition-all duration-500 ${
                        inCompare
                          ? "w-full bg-signal"
                          : "w-14 group-hover:w-full bg-signal"
                      }`}
                    />
                    <VanVisualHeader
                      modelId={van.id}
                      fallbackChassis={van.chassis}
                      aspect="16/9"
                      className="border-b border-white/12"
                    />

                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[9px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 border bg-signal/15 border-signal text-champagne">
                          {VEHICLE_TYPE_LABELS[van.vehicleType]}
                        </span>
                        {van.orderStatus === "production-hiatus" ? (
                          <span className="font-mono text-[9px] font-semibold tracking-[0.16em] uppercase px-2 py-0.5 border bg-amber-950/75 border-amber-500 text-amber-300">
                            Orders Paused
                          </span>
                        ) : (
                          <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase px-2 py-0.5 bg-alpine/30 border border-alpine-bright/40 text-alpine-bright">
                            {van.offRoadCapability}
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne">
                          {van.maker} · MY{modelYear}
                        </p>
                        <span className="font-mono text-sm font-bold text-champagne">
                          {van.priceRange}
                        </span>
                      </div>
                      <h3 className="font-display font-extrabold uppercase text-2xl text-chalk mb-1">
                        <Link
                          href={`/models/${van.id}`}
                          className="hover:text-champagne transition-colors"
                        >
                          {formatVanName(van.maker, van.name)}
                        </Link>
                      </h3>
                      <p className="font-mono text-[11px] text-chalk/65 mb-3">
                        {van.chassis}
                      </p>

                      <div className="mb-4">
                        <SpecPillRow
                          surface="dark"
                          items={[
                            {
                              icon: "drive",
                              label: van.drive,
                              highlight: van.has4x4,
                            },
                            {
                              icon: "winter",
                              label: van.winterRating,
                              highlight: van.winterRating === "Four-season",
                            },
                            {
                              icon: "garage",
                              label: tel.garageShort,
                            },
                          ]}
                        />
                      </div>

                      <div className="space-y-2.5 mb-5">
                        <SpecMeterBar
                          label="House Power"
                          icon="power"
                          valueText={tel.batteryShort}
                          numericValue={tel.batteryKwh}
                          maxValue={17}
                          tone="forest"
                          surface="dark"
                        />
                        <SpecMeterBar
                          label="Fresh Water"
                          icon="water"
                          valueText={tel.freshShort}
                          numericValue={tel.freshGal}
                          maxValue={120}
                          tone="forest"
                          surface="dark"
                        />
                      </div>

                      <div className="mt-auto pt-4 border-t border-white/12 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => toggleCardInComparison(van.id)}
                          className={`px-4 py-2.5 rounded-sm font-display font-bold text-xs tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                            inCompare
                              ? "bg-signal text-chalk"
                              : "bg-basalt-deep hover:bg-signal border border-white/20 text-chalk"
                          }`}
                        >
                          {inCompare
                            ? "In Matrix Above ↑"
                            : "+ Compare This Rig"}
                        </button>
                        <Link
                          href={`/models/${van.id}`}
                          className="text-xs font-display font-bold tracking-[0.15em] uppercase text-champagne hover:text-chalk transition-colors"
                        >
                          Full Specs &rarr;
                        </Link>
                      </div>
                    </div>
                  </article>
                </SideGlideShowcase>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Key Buying Guides Cross-Link Strip (Daylight Chalk) ─── */}
      <section className="relative z-10 py-14 px-6 bg-chalk text-ink border-b border-ink/14">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-signal-ink mb-1">
                Key Buying Guides
              </p>
              <h3 className="font-display font-extrabold uppercase text-2xl md:text-3xl text-ink">
                Deep-Dive Specs Behind The Matrix
              </h3>
            </div>
            <Link
              href="/blog"
              className="font-display font-bold text-sm tracking-[0.14em] uppercase text-signal-ink hover:text-ink underline underline-offset-4 w-fit"
            >
              Browse All {guideCount} Guides &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                href: "/blog/diesel-vs-gas-camper-van-dpf-def-mountain-passes",
                tag: "Diesel vs. Gas & DPF Regen",
                title: "Diesel vs. Gas Vans: DPF Regen, Short Trips & Passes",
              },
              {
                href: "/blog/best-compact-4x4-class-c-rvs",
                tag: "4x4 Class C & Trucks",
                title: "Best Compact 4x4 Class C RVs & Trucks (No Slides)",
              },
              {
                href: "/blog/best-sprinter-awd-camper-vans",
                tag: "Sprinter 2.0L AWD",
                title: "Best Mercedes Sprinter AWD Camper Vans (9 Models)",
              },
              {
                href: "/blog/best-transit-based-class-b-vans",
                tag: "Ford Transit AWD",
                title: "Best Transit-Based Class B Vans (81.5\" Roof)",
              },
              {
                href: "/blog/best-ram-promaster-class-b-vans",
                tag: "Ram ProMaster FWD",
                title: "Best Ram ProMaster Class B Vans ($140.6k–$183.8k)",
              },
              {
                href: "/blog/class-b-vans-that-sleep-four",
                tag: "Sleeping & Pop-Tops",
                title: "Class B Vans That Sleep 4: Pop-Tops & Belted Seats",
              },
              {
                href: "/blog/best-class-b-vans-for-winter",
                tag: "4-Season Hardware",
                title: "Best Camper Vans for Winter (2026–2027)",
              },
              {
                href: "/blog/class-b-van-bathrooms-wet-bath-dry-bath",
                tag: "Wet Bath vs. Dry Bath",
                title: "Camper Van Bathrooms: Wet Bath, Dry Bath & Reality",
              },
              {
                href: "/blog/off-grid-power-systems-class-b",
                tag: "Lithium & 48V A/C",
                title: "Off-Grid Power Systems, Alternators & Cold BMS",
              },
              {
                href: "/blog/field-van-vs-sportsmobile",
                tag: "Custom Converters",
                title: "Field Van vs. Sportsmobile: Split, Pricing & Warranty",
              },
            ].map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group bg-stone-card border border-ink/14 hover:border-signal rounded-sm overflow-hidden flex flex-col justify-between transition-all shadow-2xs"
              >
                <div
                  aria-hidden="true"
                  className="h-[3px] w-10 group-hover:w-full bg-signal transition-all duration-500"
                />
                <div className="p-4">
                  <span className="block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-signal-ink mb-1.5">
                    {guide.tag}
                  </span>
                  <span className="font-display font-bold uppercase text-lg text-ink group-hover:text-signal-ink leading-snug">
                    {guide.title} &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const COLLAPSIBLE_SUBTEXT_ROWS = new Set<keyof CompareVanProfile["specs"]>([
  "startingPrice",
  "buildAndWarranty",
  "offRoadRating",
  "exteriorHeight",
  "winterCapability",
]);

function FragmentGroup({
  title,
  colSpan,
  rows,
  profiles,
  hasCrossover,
}: {
  title: string;
  colSpan: number;
  rows: { key: keyof CompareVanProfile["specs"]; label: string }[];
  profiles: CompareVanProfile[];
  hasCrossover: boolean;
}) {
  const priceValues = profiles
    .map((p) => getVerifiedTelemetry(p.van.id).priceUsd)
    .filter((n): n is number => n !== null);
  const minPrice = priceValues.length >= 2 ? Math.min(...priceValues) : null;
  const minPriceLeaderCount =
    minPrice !== null
      ? profiles.filter(
          (p) => getVerifiedTelemetry(p.van.id).priceUsd === minPrice
        ).length
      : 0;

  const batValues = profiles
    .map((p) => getVerifiedTelemetry(p.van.id).batteryKwh)
    .filter((n): n is number => n !== null);
  const maxBat = batValues.length >= 2 ? Math.max(...batValues) : null;

  const freshValues = profiles
    .map((p) => getVerifiedTelemetry(p.van.id).freshGal)
    .filter((n): n is number => n !== null);
  const maxFresh = freshValues.length >= 2 ? Math.max(...freshValues) : null;
  const maxFreshLeaderCount =
    maxFresh !== null
      ? profiles.filter(
          (p) => getVerifiedTelemetry(p.van.id).freshGal === maxFresh
        ).length
      : 0;

  return (
    <>
      <tr className="bg-basalt text-chalk border-y border-ink/15">
        <td
          colSpan={colSpan}
          className="py-2.5 px-4 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-champagne"
        >
          {title}
        </td>
      </tr>
      {rows.map((row, idx) => (
        <tr
          key={row.key}
          className={`border-b border-ink/12 ${
            idx % 2 === 0 ? "bg-stone-card" : "bg-chalk/55"
          }`}
        >
          <th
            className={`p-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted align-top sticky left-0 z-10 border-r border-ink/12 ${
              idx % 2 === 0 ? "bg-stone-card" : "bg-chalk"
            }`}
          >
            {row.label}
          </th>
          {profiles.map((p) => {
            const val = p.specs[row.key];
            const tel = getVerifiedTelemetry(p.van.id);

            const isPriceRow = row.key === "startingPrice";
            const isBatteryRow = row.key === "houseBattery";
            const isFreshRow = row.key === "freshWater";

            const isBestPrice =
              isPriceRow &&
              minPrice !== null &&
              minPriceLeaderCount === 1 &&
              tel.priceUsd === minPrice;
            const isBestBattery =
              isBatteryRow &&
              maxBat !== null &&
              maxBat >= 8 &&
              tel.batteryKwh === maxBat &&
              new Set(batValues).size > 1;
            const isBestFresh =
              isFreshRow &&
              maxFresh !== null &&
              maxFreshLeaderCount === 1 &&
              tel.freshGal === maxFresh;

            const shouldCollapseFootnote =
              Boolean(val.subtext) &&
              (COLLAPSIBLE_SUBTEXT_ROWS.has(row.key) ||
                (val.subtext?.length ?? 0) > 58);

            return (
              <td
                key={p.van.id}
                className="p-4 align-top border-r last:border-r-0 border-ink/12"
              >
                {isPriceRow ? (
                  <div className="mb-1.5">
                    <SpecMeterBar
                      label="Base Price"
                      valueText={val.text}
                      numericValue={tel.priceUsd}
                      maxValue={hasCrossover ? 510000 : 315000}
                      tone="earth"
                      surface="light"
                      badgeText={isBestPrice ? "Lowest in Matchup" : undefined}
                    />
                  </div>
                ) : isBatteryRow ? (
                  <div className="mb-1.5">
                    <SpecMeterBar
                      label="Usable Scale"
                      valueText={tel.batteryShort}
                      numericValue={tel.batteryKwh}
                      maxValue={17}
                      tone="forest"
                      surface="light"
                      badgeText={isBestBattery ? "Best in Matchup" : undefined}
                    />
                    <p className="text-xs text-ink font-medium mt-1.5 leading-snug">
                      {val.text}
                    </p>
                  </div>
                ) : isFreshRow ? (
                  <div className="mb-1">
                    <SpecMeterBar
                      label="Fresh Tank"
                      valueText={tel.freshShort}
                      numericValue={tel.freshGal}
                      maxValue={hasCrossover ? 120 : 40}
                      tone="forest"
                      surface="light"
                      badgeText={isBestFresh ? "Best in Matchup" : undefined}
                    />
                    {val.text !== tel.freshShort && (
                      <p className="text-xs text-ink font-medium mt-1 leading-snug">
                        {val.text}
                      </p>
                    )}
                  </div>
                ) : (
                  <p
                    className={`text-sm ${
                      val.unpublished
                        ? "text-ink-muted italic"
                        : "text-ink font-semibold"
                    }`}
                  >
                    {val.text}
                  </p>
                )}

                {val.subtext &&
                  (shouldCollapseFootnote ? (
                    <details className="group mt-1.5">
                      <summary className="cursor-pointer list-none inline-flex items-center gap-1 font-mono text-[10px] font-semibold tracking-wider uppercase text-signal-ink hover:text-ink select-none">
                        <span>
                          {row.key === "startingPrice"
                            ? "Source & sticker note"
                            : "Verification note"}
                        </span>
                        <span className="transition-transform duration-150 group-open:rotate-180">
                          ▾
                        </span>
                      </summary>
                      <p className="text-xs text-ink-muted mt-1.5 leading-relaxed bg-chalk border border-ink/12 rounded-xs p-2.5">
                        {val.subtext}
                      </p>
                    </details>
                  ) : (
                    <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                      {val.subtext}
                    </p>
                  ))}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}

const DOWN_OPTIONS: (10 | 20 | 30)[] = [10, 20, 30];
const TERM_OPTIONS: (10 | 15 | 20)[] = [10, 15, 20];
const APR_QUICK_PRESETS = [5.99, 7.25, 8.49, 9.99];

function RvPaymentAndUpfitCard({
  profiles,
  downPct,
  setDownPct,
  aprPct,
  setAprPct,
  termYears,
  setTermYears,
}: {
  profiles: CompareVanProfile[];
  downPct: 10 | 20 | 30;
  setDownPct: (v: 10 | 20 | 30) => void;
  aprPct: number;
  setAprPct: (v: number) => void;
  termYears: 10 | 15 | 20;
  setTermYears: (v: 10 | 15 | 20) => void;
}) {
  const estimates = useMemo(() => {
    return profiles.map((p) => {
      const calc = calculateMonthlyRvPayment(
        p.van.priceFrom,
        downPct,
        aprPct,
        termYears
      );
      return { profile: p, ...calc };
    });
  }, [profiles, downPct, aprPct, termYears]);

  const minMonthly = Math.min(...estimates.map((e) => e.monthlyPayment));
  const minPrice = Math.min(...estimates.map((e) => e.profile.van.priceFrom));

  const pairDelta =
    estimates.length >= 2
      ? {
          first: estimates[0],
          second: estimates[1],
          stickerDiff: Math.abs(
            estimates[0].profile.van.priceFrom -
              estimates[1].profile.van.priceFrom
          ),
          monthlyDiff: Math.abs(
            estimates[0].monthlyPayment - estimates[1].monthlyPayment
          ),
        }
      : null;

  return (
    <div
      id="rv-payment-calculator"
      className="mt-10 bg-stone-card text-ink border border-ink/16 rounded-sm overflow-hidden shadow-lg"
    >
      <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
      <div className="p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-6 border-b border-ink/12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-signal-ink mb-1.5">
              20-Year RV Financing &amp; Upfit-Tax Cockpit
            </p>
            <h3 className="font-display font-extrabold uppercase text-2xl md:text-4xl text-ink leading-none">
              Monthly RV Payment &amp; Aftermarket Upfit Reality Check
            </h3>
            <p className="text-sm text-ink-muted mt-2 leading-relaxed">
              Most RVIA-certified rigs finance on 15-to-20-year recreational
              vehicle notes—while aftermarket lithium, suspension, and rooftop
              A/C upgrades require cash out of pocket after delivery.
            </p>
          </div>

          {pairDelta && (
            <div className="bg-basalt text-chalk rounded-sm px-5 py-3.5 border border-white/15 shrink-0">
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne">
                {pairDelta.first.profile.van.name} vs.{" "}
                {pairDelta.second.profile.van.name} Gap
              </p>
              <p className="font-display font-extrabold text-2xl text-chalk mt-0.5">
                {pairDelta.monthlyDiff === 0
                  ? "$0 / month difference"
                  : `$${pairDelta.monthlyDiff.toLocaleString("en-US")} / mo difference`}
              </p>
              <p className="font-mono text-[11px] text-chalk/70">
                ${pairDelta.stickerDiff.toLocaleString("en-US")} base gap over{" "}
                {termYears} yrs @ {aprPct.toFixed(2)}% APR ({downPct}% down)
              </p>
            </div>
          )}
        </div>

        {/* Interactive Basalt Financing Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7 bg-basalt text-chalk border border-white/15 rounded-sm p-5">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-2">
              01 // Down Payment
            </p>
            <div className="grid grid-cols-3 gap-2">
              {DOWN_OPTIONS.map((pct) => {
                const active = downPct === pct;
                return (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setDownPct(pct)}
                    aria-pressed={active}
                    className={`py-2 rounded-sm font-display font-bold text-xs uppercase border transition-colors cursor-pointer ${
                      active
                        ? "bg-signal border-signal text-chalk"
                        : "bg-basalt-deep border-white/16 hover:border-champagne text-chalk/85"
                    }`}
                  >
                    {pct}% Down
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="rv-apr-slider"
                className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne"
              >
                02 // Estimated RV Loan APR
              </label>
              <span className="font-mono font-bold text-sm text-signal">
                {aprPct.toFixed(2)}%
              </span>
            </div>
            <input
              id="rv-apr-slider"
              type="range"
              min={5.99}
              max={9.99}
              step={0.01}
              value={aprPct}
              onChange={(e) => setAprPct(Number.parseFloat(e.target.value))}
              className="w-full accent-signal cursor-pointer"
            />
            <div className="flex flex-wrap justify-between gap-1 mt-1">
              {APR_QUICK_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAprPct(preset)}
                  className={`font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-xs transition-colors cursor-pointer ${
                    Math.abs(aprPct - preset) < 0.02
                      ? "bg-signal text-chalk"
                      : "text-chalk/65 hover:text-champagne"
                  }`}
                >
                  {preset.toFixed(2)}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne mb-2">
              03 // RV Loan Term
            </p>
            <div className="grid grid-cols-3 gap-2">
              {TERM_OPTIONS.map((yr) => {
                const active = termYears === yr;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setTermYears(yr)}
                    aria-pressed={active}
                    className={`py-2 rounded-sm font-display font-bold text-xs uppercase border transition-colors cursor-pointer ${
                      active
                        ? "bg-champagne border-champagne text-basalt-deep"
                        : "bg-basalt-deep border-white/16 hover:border-champagne text-chalk/85"
                    }`}
                  >
                    {yr} Yrs
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Payment Columns */}
        <div
          className={`grid grid-cols-1 gap-4 mb-7 ${
            estimates.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
          }`}
        >
          {estimates.map(
            ({ profile, downPayment, principal, monthlyPayment }) => {
              const deltaFromMin = monthlyPayment - minMonthly;
              const stickerDeltaFromMin = profile.van.priceFrom - minPrice;
              const isDealerSticker =
                profile.van.msrp.toLowerCase().includes("dealer") ||
                profile.van.priceRange.startsWith("~");

              return (
                <div
                  key={profile.van.id}
                  className="bg-chalk/70 border border-ink/15 rounded-sm p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-signal-ink">
                        {profile.van.maker}
                      </p>
                      <span
                        className={`font-mono text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 border ${
                          deltaFromMin === 0
                            ? "bg-alpine/12 border-alpine/40 text-alpine"
                            : "bg-signal/10 border-signal/35 text-signal-ink"
                        }`}
                      >
                        {deltaFromMin === 0
                          ? "Lowest Monthly"
                          : `+$${deltaFromMin.toLocaleString("en-US")}/mo`}
                      </span>
                    </div>

                    <h4 className="font-display font-extrabold uppercase text-2xl text-ink mb-3">
                      {formatVanName(profile.van.maker, profile.van.name)}
                    </h4>

                    <div className="flex items-baseline gap-1.5 mb-1">
                      <span className="font-display font-extrabold text-4xl md:text-5xl text-ink leading-none">
                        ${monthlyPayment.toLocaleString("en-US")}
                      </span>
                      <span className="font-mono text-xs font-semibold text-ink-muted uppercase">
                        / mo est.
                      </span>
                    </div>

                    <p className="text-xs text-ink-muted mb-4">
                      Based on{" "}
                      <strong className="text-ink font-mono">
                        ${profile.van.priceFrom.toLocaleString("en-US")}
                      </strong>{" "}
                      {isDealerSticker
                        ? "(verified dealer baseline)"
                        : "(published manufacturer price)"}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-ink/12 font-mono text-xs text-ink-muted space-y-1">
                    <div className="flex justify-between">
                      <span>{downPct}% Down Payment:</span>
                      <span className="font-semibold text-ink">
                        ${downPayment.toLocaleString("en-US")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Financed ({termYears} yrs):</span>
                      <span className="font-semibold text-ink">
                        ${principal.toLocaleString("en-US")}
                      </span>
                    </div>
                    {stickerDeltaFromMin > 0 && (
                      <div className="flex justify-between text-signal-ink pt-1">
                        <span>Base Sticker Step-Up:</span>
                        <span className="font-semibold">
                          +${stickerDeltaFromMin.toLocaleString("en-US")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            }
          )}
        </div>

        {/* Honest Aftermarket Upfit Tax Callout */}
        <details className="cockpit-drawer bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden">
          <summary className="cursor-pointer select-none px-6 py-4 flex items-center justify-between gap-3">
            <div>
              <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne">
                The Hidden Cash Cost of Buying Under-Equipped
              </span>
              <span className="block font-display font-extrabold uppercase text-xl sm:text-2xl text-chalk">
                Open The $25,000–$34,000 &ldquo;Aftermarket Upfit Tax&rdquo;
                Breakdown
              </span>
            </div>
            <span
              aria-hidden="true"
              className="cockpit-plus inline-block font-mono text-xl leading-none text-signal transition-transform duration-200 shrink-0"
            >
              +
            </span>
          </summary>

          <div className="px-6 pb-6 pt-4 border-t border-white/12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="bg-basalt-deep border border-white/14 rounded-sm p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-champagne mb-1">
                  15+ kWh 48V Lithium + 2nd Alternator
                </p>
                <p className="font-display font-extrabold text-2xl text-chalk mb-1">
                  $14,000–$18,000 installed
                </p>
                <p className="text-xs text-chalk/75 leading-relaxed">
                  Retrofitting an AGM or small 12V lithium bank to high-voltage
                  48V/51V power with a dedicated under-hood second alternator.{" "}
                  <Link
                    href="/systems/off-grid-power-kits"
                    className="text-champagne underline hover:text-chalk"
                  >
                    Compare 6 verified 48V &amp; 12V kits &rarr;
                  </Link>
                </p>
              </div>

              <div className="bg-basalt-deep border border-white/14 rounded-sm p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-champagne mb-1">
                  Tuned Piggyback Suspension + 5 AT Tires
                </p>
                <p className="font-display font-extrabold text-2xl text-chalk mb-1">
                  $6,000–$9,000 installed
                </p>
                <p className="text-xs text-chalk/75 leading-relaxed">
                  Upgrading stock Sprinter dampers and leaf springs to
                  adjustable piggyback shocks (Van Compass 4.3 / Agile RIP) and
                  five KO2/KO3 tires.{" "}
                  <Link
                    href="/systems/van-suspension"
                    className="text-champagne underline hover:text-chalk"
                  >
                    Compare 6 verified suspension kits &rarr;
                  </Link>
                </p>
              </div>

              <div className="bg-basalt-deep border border-white/14 rounded-sm p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-champagne mb-1">
                  48V DC Rooftop A/C + Integrated Starlink
                </p>
                <p className="font-display font-extrabold text-2xl text-chalk mb-1">
                  $5,000–$7,000 installed
                </p>
                <p className="text-xs text-chalk/75 leading-relaxed">
                  Swapping a noisy 120V shore-power rooftop A/C for a quiet
                  high-efficiency 48V unit plus permanent roof-mounted satellite
                  hardware.
                </p>
              </div>
            </div>

            <p className="text-xs text-chalk/80 leading-relaxed">
              <strong className="text-chalk">Why this matters:</strong>{" "}
              Factory-integrated lithium, suspension, and A/C roll into a single
              20-year RV loan (often ~$160–$210/month) under unified delivery
              support—whereas adding{" "}
              <strong className="text-chalk">$25,000–$34,000</strong> at a shop
              after purchase requires upfront cash. Want a purpose-built custom
              rig from day one? Browse our{" "}
              <Link
                href="/builders"
                className="text-champagne underline hover:text-chalk"
              >
                8 verified Pacific Northwest custom builders &amp; outfitters
              </Link>
              .
            </p>
          </div>
        </details>

        <p className="text-[11px] text-ink-muted mt-4 leading-relaxed">
          Illustrative principal &amp; interest estimate only, excluding tax,
          title, license, and insurance; StarryVan is not a lender. Verify RVIA
          certification, lender terms, and dealer out-the-door pricing on the
          specific VIN before financing.
        </p>

        {/* First-Person Buyer Questions & Builder Intros Strip */}
        <div className="mt-10">
          <BuyerConciergeCard
            comparedModels={profiles.map((p) =>
              formatVanName(p.van.maker, p.van.name)
            )}
            sourceRoute="/compare"
            defaultExpanded={false}
          />
        </div>
      </div>
    </div>
  );
}
