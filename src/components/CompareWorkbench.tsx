"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  COMPARE_PRESETS,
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
  Low: "text-charcoal-800 bg-sand-200 border-sand-400",
  Moderate: "text-earth-900 bg-earth-100 border-earth-300",
  High: "text-forest-900 bg-forest-900/10 border-forest-700/35",
  "Very High": "text-forest-900 bg-forest-900/15 border-forest-700/50",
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
  profiles,
}: {
  profiles: CompareVanProfile[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const validIds = useMemo(
    () => new Set(profiles.map((p) => p.van.id)),
    [profiles]
  );

  const urlSlugs = useMemo(
    () => parseValidSlugs(searchParams.get("vans"), validIds),
    [searchParams, validIds]
  );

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
  const [manualCategory, setManualCategory] = useState<VehicleType | null>(null);
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downPct, setDownPct] = useState<10 | 20 | 30>(20);
  const [aprPct, setAprPct] = useState<number>(7.25);
  const [termYears, setTermYears] = useState<10 | 15 | 20>(20);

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
    const params = new URLSearchParams(searchParams.toString());
    params.set("vans", cleaned.join(","));
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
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
    const url = `${window.location.origin}/compare?vans=${selectedIds.join(",")}`;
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
      {/* ─── Interactive Side-by-Side Comparison Engine (Dark Technical Matrix) ─── */}
      <section
        id="side-by-side-engine"
        className="py-12 px-6 bg-charcoal-950 border-b border-charcoal-700 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          {/* Clean 2-Category Switcher: Class B Vans vs. Compact 4x4 Class C & Expedition Trucks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              aria-pressed={activeCategory === "class-b-van"}
              onClick={() => switchCategory("class-b-van")}
              className={`text-left rounded-xl p-5 border-2 transition-all ${
                activeCategory === "class-b-van"
                  ? "bg-earth-900/35 border-earth-500 shadow-md"
                  : "bg-charcoal-900 border-charcoal-700 hover:border-charcoal-500"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-display font-black text-lg text-sand-100">
                  Class B Camper Vans
                </span>
                <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-charcoal-950 border border-charcoal-600 text-earth-300">
                  {classBProfiles.length} Verified
                </span>
              </div>
              <p className="text-xs text-sand-400">
                Steel-body Mercedes Sprinter, Ford Transit AWD &amp; Ram ProMaster vans
              </p>
            </button>

            <button
              type="button"
              aria-pressed={activeCategory === "crossover-truck"}
              onClick={() => switchCategory("crossover-truck")}
              className={`text-left rounded-xl p-5 border-2 transition-all ${
                activeCategory === "crossover-truck"
                  ? "bg-earth-900/35 border-earth-500 shadow-md"
                  : "bg-charcoal-900 border-charcoal-700 hover:border-charcoal-500"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-display font-black text-lg text-sand-100">
                  Compact 4x4 Class C &amp; Expedition Trucks
                </span>
                <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-charcoal-950 border border-charcoal-600 text-earth-300">
                  {crossoverProfiles.length} Verified
                </span>
              </div>
              <p className="text-xs text-sand-400">
                Zero-slide composite AWD cutaways &amp; 4x4 trucks (EKKO, AEONrv, Open Trail, Paragon, Baja, GXV HILT)
              </p>
            </button>
          </div>

          {/* Van Selector Controls + 1-Row Quick Matchups */}
          <div className="bg-charcoal-900 border border-charcoal-700 rounded-xl p-5 md:p-6 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100">
                  {activeCategory === "crossover-truck"
                    ? "4x4 Class C & Expedition Truck Matrix"
                    : "Class B Side-by-Side Spec Matrix"}
                </h2>
                <p className="text-sand-400 text-sm mt-1">
                  Pick any 2 or 3 models below—or jump straight to the{" "}
                  <a
                    href="#class-c-section"
                    className="text-earth-400 underline hover:text-earth-300"
                  >
                    Class C &amp; Expedition directory
                  </a>{" "}
                  further down the page.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <label className="inline-flex items-center gap-2 text-xs font-display font-bold tracking-wider uppercase text-sand-300 bg-charcoal-800 border border-charcoal-600 px-3.5 py-2.5 rounded cursor-pointer hover:border-earth-600">
                  <input
                    type="checkbox"
                    checked={differencesOnly}
                    onChange={(e) => setDifferencesOnly(e.target.checked)}
                    className="accent-earth-500"
                  />
                  Differences Only
                </label>
                {selectedIds.length < 3 && (
                  <button
                    type="button"
                    onClick={addThirdVan}
                    className="px-3.5 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-800 hover:bg-charcoal-700 border border-earth-700 text-earth-300 rounded transition-colors"
                  >
                    + Add 3rd Rig
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="px-3.5 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
                >
                  {copied ? "Link Copied ✓" : "Share Matchup"}
                </button>
              </div>
            </div>

            {/* Clean Single-Row Quick Matchups (Only 3–4 Short Pills for Active Category) */}
            <div className="mb-5 pb-5 border-b border-charcoal-800">
              <p className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-sand-400 mb-2.5">
                Quick{" "}
                {activeCategory === "crossover-truck"
                  ? "Class C & Expedition"
                  : "Class B"}{" "}
                Matchups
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
                      className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                        isActive
                          ? "bg-earth-900/50 border-earth-500 text-sand-100"
                          : "bg-charcoal-800 border-charcoal-600 hover:border-earth-600 text-sand-300"
                      }`}
                    >
                      <span className="block font-display font-bold text-xs text-sand-100 leading-snug">
                        {preset.shortLabel}
                      </span>
                      <span className="block text-[11px] text-sand-400 mt-0.5 truncate">
                        {preset.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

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
                    className="bg-charcoal-800 border border-charcoal-600 rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <label
                        htmlFor={`compare-slot-${idx}`}
                        className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400"
                      >
                        Rig {idx + 1}
                      </label>
                      {colCount > 2 && (
                        <button
                          type="button"
                          onClick={() => removeSlot(idx)}
                          className="text-xs text-sand-400 hover:text-earth-300 underline"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <select
                      id={`compare-slot-${idx}`}
                      value={profile.van.id}
                      onChange={(e) => updateSlot(idx, e.target.value)}
                      className="w-full bg-charcoal-950 border border-charcoal-600 rounded px-3 py-2.5 text-sand-100 text-sm font-medium focus:border-earth-500 focus:outline-none"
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
                    <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-charcoal-700 text-xs">
                      <span className="text-earth-300 font-semibold">
                        {profile.van.priceRange}
                      </span>
                      <Link
                        href={`/models/${profile.van.id}`}
                        className="font-display font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300"
                      >
                        Full {profile.van.name} Guide &rarr;
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {hasCrossoverSelected && (
            <div className="mb-8 rounded-2xl overflow-hidden border border-earth-700/60">
              <CrossoverTradeoffBanner
                context="compare"
                requires14FtDoor={has14FtSelected}
              />
            </div>
          )}

          {/* Side-by-Side Comparison Table (Desktop & Mobile Horizontal Scroll) */}
          <div className="overflow-x-auto rounded-xl border border-charcoal-700 bg-charcoal-900">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="bg-charcoal-800 border-b border-charcoal-700">
                  <th className="p-4 w-48 md:w-56 font-display text-[10px] font-bold tracking-widest uppercase text-sand-400 sticky left-0 bg-charcoal-800 z-10 border-r border-charcoal-700 align-bottom">
                    Specification
                  </th>
                  {activeProfiles.map((p) => (
                    <th
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-charcoal-700"
                    >
                      <VanVisualHeader
                        modelId={p.van.id}
                        fallbackChassis={p.van.chassis}
                        aspect="16/9"
                        compact
                        className="rounded-lg overflow-hidden border border-charcoal-700 mb-3 font-normal"
                      />
                      <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                        <span
                          className={`font-display text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border ${
                            p.van.vehicleType === "crossover-truck"
                              ? "bg-earth-900/50 border-earth-600 text-earth-300"
                              : "bg-charcoal-900 border-charcoal-600 text-sand-300"
                          }`}
                        >
                          {VEHICLE_TYPE_SHORT_LABELS[p.van.vehicleType]}
                        </span>
                        {p.van.orderStatus === "production-hiatus" && (
                          <span className="font-display text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border bg-amber-950/70 border-amber-500/80 text-amber-300">
                            Orders Paused
                          </span>
                        )}
                      </div>
                      <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-0.5">
                        {p.van.maker} · {p.modelYear}
                      </p>
                      <Link
                        href={`/models/${p.van.id}`}
                        className="font-display font-black text-lg md:text-xl text-sand-100 hover:text-earth-300 underline decoration-charcoal-600 underline-offset-4"
                      >
                        {p.van.name}
                      </Link>
                      <p className="text-xs text-sand-400 font-normal mt-1">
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
                    />
                  );
                })}

                {/* Strengths & Trade-Offs Summary Rows */}
                <tr className="bg-charcoal-950 border-y border-charcoal-700">
                  <td
                    colSpan={colCount + 1}
                    className="py-2.5 px-4 font-display text-[11px] font-bold tracking-[0.22em] uppercase text-earth-400"
                  >
                    Real-World Fit, Strengths &amp; Trade-Offs
                  </td>
                </tr>
                <tr className="border-b border-charcoal-700">
                  <th className="p-4 text-xs font-display font-bold uppercase tracking-wider text-sand-400 align-top sticky left-0 bg-charcoal-900 z-10 border-r border-charcoal-700">
                    Best For
                  </th>
                  {activeProfiles.map((p) => (
                    <td
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-charcoal-700"
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {p.van.bestFor.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs text-sand-200 bg-charcoal-800 border border-charcoal-600 px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-charcoal-700">
                  <th className="p-4 text-xs font-display font-bold uppercase tracking-wider text-sand-400 align-top sticky left-0 bg-charcoal-900 z-10 border-r border-charcoal-700">
                    Key Strengths
                  </th>
                  {activeProfiles.map((p) => (
                    <td
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-charcoal-700"
                    >
                      <ul className="space-y-1.5 text-sm text-sand-200">
                        {p.van.highlights.map((h) => (
                          <li key={h} className="flex gap-2">
                            <span className="text-earth-400 shrink-0">+</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-charcoal-700">
                  <th className="p-4 text-xs font-display font-bold uppercase tracking-wider text-sand-400 align-top sticky left-0 bg-charcoal-900 z-10 border-r border-charcoal-700">
                    Honest Trade-Offs
                  </th>
                  {activeProfiles.map((p) => (
                    <td
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-charcoal-700"
                    >
                      <ul className="space-y-1.5 text-sm text-sand-400">
                        {p.van.considerations.map((c) => (
                          <li key={c} className="flex gap-2">
                            <span className="text-sand-500 shrink-0">&ndash;</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="p-4 text-xs font-display font-bold uppercase tracking-wider text-sand-400 align-top sticky left-0 bg-charcoal-900 z-10 border-r border-charcoal-700">
                    Full Dossier &amp; Source
                  </th>
                  {activeProfiles.map((p) => (
                    <td
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-charcoal-700"
                    >
                      <div className="flex flex-col gap-2">
                        <Link
                          href={`/models/${p.van.id}`}
                          className="inline-block w-fit px-4 py-2 font-display font-bold text-xs tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
                        >
                          Read {p.van.name} Guide &rarr;
                        </Link>
                        <a
                          href={p.van.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-sand-400 hover:text-earth-300 underline"
                        >
                          Verified against {p.van.maker} ({p.van.verifiedDate}) ↗
                        </a>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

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

      {/* ─── Section 1 (Warm Sand): Verified Class B Camper Vans (19) ─── */}
      <section
        id="class-b-section"
        className="py-16 px-6 bg-sand-100 text-charcoal-950 border-b border-sand-300 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-800 mb-2">
                Section 1 · Class B Camper Vans ({classBProfiles.length} Verified)
              </p>
              <h2 className="font-display font-black text-2xl md:text-4xl text-charcoal-950">
                Steel-Body Class B Camper Vans
              </h2>
              <p className="text-sm text-charcoal-700 mt-1.5 max-w-2xl">
                Sprinter, Ford Transit AWD, and Ram ProMaster cargo-van conversions that park in standard spaces. Looking for wider composite AWD Class Cs or 4x4 trucks?{" "}
                <a
                  href="#class-c-section"
                  className="text-earth-800 font-semibold underline hover:text-charcoal-950"
                >
                  Jump to Class C &amp; Expedition Trucks &darr;
                </a>
              </p>
            </div>
            <p className="text-sm text-charcoal-700 shrink-0">
              Click{" "}
              <strong className="text-charcoal-950">+ Compare This Van</strong>{" "}
              to load any model into the matrix above.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {classBProfiles.map(({ van, modelYear }) => {
              const inCompare = selectedIds.includes(van.id);
              const tel = getVerifiedTelemetry(van.id);
              return (
                <article
                  key={van.id}
                  className={`group bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col ${
                    inCompare
                      ? "border-earth-700 ring-2 ring-earth-600/30"
                      : "border-sand-300 hover:border-earth-600"
                  }`}
                >
                  <VanVisualHeader
                    modelId={van.id}
                    fallbackChassis={van.chassis}
                    aspect="16/9"
                    className="border-b border-sand-200"
                  />

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-800">
                        {van.maker} · {modelYear}
                      </p>
                      <span
                        className={`font-display text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border ${lightOffRoadColors[van.offRoadCapability]}`}
                      >
                        {van.offRoadCapability} off-road
                      </span>
                    </div>

                    <h3 className="font-display font-black text-2xl text-charcoal-950 mb-1">
                      <Link
                        href={`/models/${van.id}`}
                        className="hover:text-earth-800 transition-colors"
                      >
                        {van.name}
                      </Link>
                    </h3>
                    <p className="text-charcoal-600 text-xs mb-3">
                      {van.chassis}
                    </p>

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

                    <div className="space-y-3 mb-5">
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
                      <SpecMeterBar
                        label="Starting Price"
                        icon="price"
                        valueText={van.priceRange}
                        numericValue={tel.priceUsd}
                        maxValue={315000}
                        tone="earth"
                        surface="light"
                      />
                    </div>

                    <div className="mt-auto pt-4 border-t border-sand-200 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleCardInComparison(van.id)}
                        className={`px-3.5 py-2 rounded-lg font-display font-bold text-xs tracking-wider uppercase transition-colors ${
                          inCompare
                            ? "bg-earth-800 text-sand-100"
                            : "bg-charcoal-950 hover:bg-earth-800 text-sand-100"
                        }`}
                      >
                        {inCompare ? "In Matrix Above ↑" : "+ Compare This Van"}
                      </button>
                      <Link
                        href={`/models/${van.id}`}
                        className="text-xs font-display font-bold tracking-wider uppercase text-earth-800 hover:text-charcoal-950 transition-colors"
                      >
                        Full Guide &rarr;
                      </Link>
                    </div>
                  </div>

                  <div className="px-5 py-2.5 bg-sand-100 border-t border-sand-200 flex items-center justify-between text-[11px] text-charcoal-700">
                    <span>Hunting this model?</span>
                    <Link
                      href={`/for-sale?model=${van.id}#buyer-alert`}
                      className="text-earth-800 hover:text-charcoal-950 underline font-semibold"
                    >
                      Set Buyer Alert &rarr;
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Section 2 (Dedicated Separate Wing): Compact 4x4 Class C & Expedition Trucks (8) ─── */}
      <section
        id="class-c-section"
        className="py-16 px-6 bg-charcoal-900 text-sand-100 border-b border-charcoal-700 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-2">
                Section 2 · Separate Wing ({crossoverProfiles.length} Verified)
              </p>
              <h2 className="font-display font-black text-2xl md:text-4xl text-sand-100">
                Compact 4x4 Class C Crossovers &amp; Expedition Trucks
              </h2>
              <p className="text-sm text-sand-300 mt-2 max-w-3xl leading-relaxed">
                Zero-slide AWD composite cutaways (Winnebago EKKO 22A &amp; 23B, AEONrv, Tiffin Open Trail 25 AO) and true 4x4 bed-delete expedition trucks (Supertramp Paragon &amp; Megatron, Rossmönster Baja Trail, Storyteller GXV HILT) — kept completely separate from steel-body Class B vans.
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
              className="px-4 py-2.5 rounded-lg text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 transition-colors shrink-0 w-fit"
            >
              Load Class C Matrix Above &uarr;
            </button>
          </div>

          <div className="mb-10 rounded-2xl overflow-hidden border border-earth-700/60">
            <CrossoverTradeoffBanner context="compare" requires14FtDoor />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {crossoverProfiles.map(({ van, modelYear }) => {
              const inCompare = selectedIds.includes(van.id);
              const tel = getVerifiedTelemetry(van.id);
              return (
                <article
                  key={van.id}
                  className={`group bg-charcoal-800 border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col ${
                    inCompare
                      ? "border-earth-500 ring-2 ring-earth-500/35"
                      : "border-charcoal-600 hover:border-earth-500"
                  }`}
                >
                  <VanVisualHeader
                    modelId={van.id}
                    fallbackChassis={van.chassis}
                    aspect="16/9"
                    className="border-b border-charcoal-700"
                  />

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-display text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border bg-earth-900/50 border-earth-600 text-earth-300">
                        {VEHICLE_TYPE_LABELS[van.vehicleType]}
                      </span>
                      {van.orderStatus === "production-hiatus" ? (
                        <span className="font-display text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border bg-amber-950/70 border-amber-500/80 text-amber-300">
                          Orders Paused
                        </span>
                      ) : (
                        <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border bg-forest-900/40 border-forest-700 text-forest-400">
                          {van.offRoadCapability} off-road
                        </span>
                      )}
                    </div>

                    <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400 mb-0.5">
                      {van.maker} · {modelYear}
                    </p>
                    <h3 className="font-display font-black text-2xl text-sand-100 mb-1">
                      <Link
                        href={`/models/${van.id}`}
                        className="hover:text-earth-300 transition-colors"
                      >
                        {van.name}
                      </Link>
                    </h3>
                    <p className="text-sand-400 text-xs mb-3">{van.chassis}</p>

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

                    <div className="space-y-3 mb-5">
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
                      <SpecMeterBar
                        label="Starting Price"
                        icon="price"
                        valueText={van.priceRange}
                        numericValue={tel.priceUsd}
                        maxValue={510000}
                        tone="earth"
                        surface="dark"
                      />
                    </div>

                    <div className="mt-auto pt-4 border-t border-charcoal-700 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleCardInComparison(van.id)}
                        className={`px-3.5 py-2 rounded-lg font-display font-bold text-xs tracking-wider uppercase transition-colors ${
                          inCompare
                            ? "bg-earth-600 text-sand-100"
                            : "bg-charcoal-950 hover:bg-earth-600 border border-charcoal-600 text-sand-100"
                        }`}
                      >
                        {inCompare ? "In Matrix Above ↑" : "+ Compare This Rig"}
                      </button>
                      <Link
                        href={`/models/${van.id}`}
                        className="text-xs font-display font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300 transition-colors"
                      >
                        Full Guide &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Key Buying Guides Cross-Link Strip ─── */}
      <section className="py-12 px-6 bg-sand-100 text-charcoal-950 border-b border-sand-300">
        <div className="max-w-7xl mx-auto">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <p className="font-display text-[11px] font-bold tracking-[0.25em] uppercase text-earth-800 mb-1">
                  Key Buying Guides
                </p>
                <h3 className="font-display font-black text-xl md:text-2xl text-charcoal-950">
                  Deep-Dive Specs Behind the Matrix
                </h3>
              </div>
              <Link
                href="/blog"
                className="text-xs font-display font-bold tracking-wider uppercase text-earth-800 hover:text-charcoal-950 underline w-fit"
              >
                Browse All 27 Guides &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {[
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
                  title: "Best Class B Vans & Crossovers for Winter Camping",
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
                  className="group bg-white border border-sand-300 hover:border-earth-600 rounded-xl p-4 flex flex-col justify-between transition-colors shadow-2xs"
                >
                  <span className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-800 mb-1.5">
                    {guide.tag}
                  </span>
                  <span className="font-display font-bold text-sm text-charcoal-950 group-hover:text-earth-800 leading-snug">
                    {guide.title} &rarr;
                  </span>
                </Link>
              ))}
            </div>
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
}: {
  title: string;
  colSpan: number;
  rows: { key: keyof CompareVanProfile["specs"]; label: string }[];
  profiles: CompareVanProfile[];
}) {
  // Compute "Best in Matchup" leaders strictly when a single model leads cleanly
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
      <tr className="bg-charcoal-950 border-y border-charcoal-700">
        <td
          colSpan={colSpan}
          className="py-2.5 px-4 font-display text-[11px] font-bold tracking-[0.22em] uppercase text-earth-400"
        >
          {title}
        </td>
      </tr>
      {rows.map((row, idx) => (
        <tr
          key={row.key}
          className={`border-b border-charcoal-700 ${
            idx % 2 === 0 ? "bg-charcoal-900" : "bg-charcoal-800/35"
          }`}
        >
          <th className="p-4 text-xs font-display font-bold uppercase tracking-wider text-sand-400 align-top sticky left-0 bg-charcoal-900 z-10 border-r border-charcoal-700">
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
                className="p-4 align-top border-r last:border-r-0 border-charcoal-700"
              >
                {isPriceRow ? (
                  <div className="mb-1.5">
                    <SpecMeterBar
                      label="Base Price"
                      valueText={val.text}
                      numericValue={tel.priceUsd}
                      maxValue={315000}
                      tone="earth"
                      surface="dark"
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
                      surface="dark"
                      badgeText={isBestBattery ? "Best in Matchup" : undefined}
                    />
                    <p className="text-xs text-sand-200 mt-1.5 leading-snug">
                      {val.text}
                    </p>
                  </div>
                ) : isFreshRow ? (
                  <div className="mb-1">
                    <SpecMeterBar
                      label="Fresh Tank"
                      valueText={tel.freshShort}
                      numericValue={tel.freshGal}
                      maxValue={40}
                      tone="forest"
                      surface="dark"
                      badgeText={isBestFresh ? "Best in Matchup" : undefined}
                    />
                    {val.text !== tel.freshShort && (
                      <p className="text-xs text-sand-300 mt-1 leading-snug">
                        {val.text}
                      </p>
                    )}
                  </div>
                ) : (
                  <p
                    className={`text-sm ${
                      val.unpublished
                        ? "text-sand-500 italic"
                        : "text-sand-100 font-medium"
                    }`}
                  >
                    {val.text}
                  </p>
                )}

                {val.subtext &&
                  (shouldCollapseFootnote ? (
                    <details className="group mt-1.5">
                      <summary className="cursor-pointer list-none inline-flex items-center gap-1 font-display text-[10px] font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300 select-none">
                        <span>
                          {row.key === "startingPrice"
                            ? "Source & sticker note"
                            : "Verification note"}
                        </span>
                        <span className="transition-transform duration-150 group-open:rotate-180">
                          ▾
                        </span>
                      </summary>
                      <p className="text-xs text-sand-400 mt-1.5 leading-relaxed bg-charcoal-950/70 border border-charcoal-800 rounded p-2.5">
                        {val.subtext}
                      </p>
                    </details>
                  ) : (
                    <p className="text-xs text-sand-400 mt-1 leading-relaxed">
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
      className="mt-10 bg-sand-100 text-charcoal-950 border border-sand-300 rounded-2xl p-6 md:p-8 shadow-md"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-6 border-b border-sand-300">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-800 mb-1.5">
            20-Year RV Financing &amp; Upfit-Tax Calculator
          </p>
          <h3 className="font-display font-black text-2xl md:text-3xl text-charcoal-950 leading-tight">
            Monthly RV Payment &amp; Aftermarket Upfit Reality Check
          </h3>
          <p className="text-sm text-charcoal-700 mt-1.5 leading-relaxed">
            Most RVIA-certified Class B camper vans finance on 15-to-20-year
            recreational vehicle notes—while aftermarket lithium, suspension,
            and rooftop A/C upgrades require cash out of pocket after delivery.
          </p>
        </div>

        {pairDelta && (
          <div className="bg-charcoal-950 text-sand-100 rounded-xl px-4 py-3 border border-charcoal-700 shrink-0">
            <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
              {pairDelta.first.profile.van.name} vs.{" "}
              {pairDelta.second.profile.van.name} Gap
            </p>
            <p className="font-display font-black text-lg text-sand-100 mt-0.5">
              {pairDelta.monthlyDiff === 0
                ? "$0 / month difference"
                : `$${pairDelta.monthlyDiff.toLocaleString("en-US")} / mo difference`}
            </p>
            <p className="text-[11px] text-sand-400">
              ${pairDelta.stickerDiff.toLocaleString("en-US")} base gap over{" "}
              {termYears} yrs @ {aprPct.toFixed(2)}% APR ({downPct}% down)
            </p>
          </div>
        )}
      </div>

      {/* Interactive Financing Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7 bg-white border border-sand-300 rounded-xl p-4 md:p-5">
        <div>
          <p className="font-display text-[10px] font-bold tracking-widest uppercase text-charcoal-700 mb-2">
            1. Down Payment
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
                  className={`py-2 rounded-lg font-display font-bold text-xs uppercase border transition-colors ${
                    active
                      ? "bg-charcoal-950 border-charcoal-950 text-sand-100"
                      : "bg-sand-100 border-sand-300 hover:border-earth-600 text-charcoal-800"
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
              className="font-display text-[10px] font-bold tracking-widest uppercase text-charcoal-700"
            >
              2. Estimated RV Loan APR
            </label>
            <span className="font-display font-black text-sm text-earth-800">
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
            className="w-full accent-earth-700 cursor-pointer"
          />
          <div className="flex flex-wrap justify-between gap-1 mt-1">
            {APR_QUICK_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAprPct(preset)}
                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded transition-colors ${
                  Math.abs(aprPct - preset) < 0.02
                    ? "bg-earth-800 text-sand-100"
                    : "text-charcoal-600 hover:text-charcoal-950"
                }`}
              >
                {preset.toFixed(2)}%
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-display text-[10px] font-bold tracking-widest uppercase text-charcoal-700 mb-2">
            3. RV Loan Term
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
                  className={`py-2 rounded-lg font-display font-bold text-xs uppercase border transition-colors ${
                    active
                      ? "bg-earth-800 border-earth-800 text-sand-100"
                      : "bg-sand-100 border-sand-300 hover:border-earth-600 text-charcoal-800"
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
                className="bg-white border border-sand-300 rounded-xl p-5 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-800">
                      {profile.van.maker}
                    </p>
                    <span
                      className={`font-display text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded border ${
                        deltaFromMin === 0
                          ? "bg-forest-900/10 border-forest-700/40 text-forest-900"
                          : "bg-earth-100 border-earth-300 text-earth-900"
                      }`}
                    >
                      {deltaFromMin === 0
                        ? "Lowest Monthly in Matchup"
                        : `+$${deltaFromMin.toLocaleString("en-US")}/mo vs. lowest`}
                    </span>
                  </div>

                  <h4 className="font-display font-black text-xl text-charcoal-950 mb-3">
                    {profile.van.name}
                  </h4>

                  <div className="flex items-baseline gap-1.5 mb-1">
                    <span className="font-display font-black text-3xl md:text-4xl text-charcoal-950">
                      ${monthlyPayment.toLocaleString("en-US")}
                    </span>
                    <span className="text-sm font-semibold text-charcoal-600">
                      / month est.
                    </span>
                  </div>

                  <p className="text-xs text-charcoal-600 mb-4">
                    Based on{" "}
                    <strong className="text-charcoal-900">
                      ${profile.van.priceFrom.toLocaleString("en-US")}
                    </strong>{" "}
                    {isDealerSticker
                      ? "(verified dealer baseline)"
                      : "(published manufacturer price)"}
                  </p>
                </div>

                <div className="pt-3 border-t border-sand-200 text-xs text-charcoal-700 space-y-1">
                  <div className="flex justify-between">
                    <span>{downPct}% Down Payment:</span>
                    <span className="font-semibold text-charcoal-950">
                      ${downPayment.toLocaleString("en-US")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Financed Principal ({termYears} yrs):</span>
                    <span className="font-semibold text-charcoal-950">
                      ${principal.toLocaleString("en-US")}
                    </span>
                  </div>
                  {stickerDeltaFromMin > 0 && (
                    <div className="flex justify-between text-earth-800 pt-1">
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
      <div className="bg-charcoal-950 text-sand-100 border border-charcoal-700 rounded-xl p-5 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <p className="font-display text-[10px] font-bold tracking-[0.24em] uppercase text-earth-400 mb-1">
              The Hidden Cash Cost of Buying Under-Equipped
            </p>
            <h4 className="font-display font-black text-lg md:text-xl text-sand-100">
              The $25,000–$34,000 &ldquo;Aftermarket Upfit Tax&rdquo;
            </h4>
          </div>
          <Link
            href="/builders"
            className="px-4 py-2 rounded-lg bg-earth-600 hover:bg-earth-500 text-sand-100 font-display font-bold text-xs tracking-wider uppercase transition-colors w-fit shrink-0"
          >
            Compare PNW Custom Upfitters &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-charcoal-900 border border-charcoal-700 rounded-lg p-4">
            <p className="font-display font-bold text-xs uppercase tracking-wider text-earth-300 mb-1">
              15+ kWh 48V Lithium + 2nd Alternator
            </p>
            <p className="font-display font-black text-lg text-sand-100 mb-1">
              $14,000–$18,000 installed
            </p>
            <p className="text-xs text-sand-400 leading-relaxed">
              Retrofitting an AGM or small 12V lithium bank to high-voltage 48V/51V
              power with a dedicated under-hood second alternator and new wiring.{" "}
              <Link
                href="/systems/off-grid-power-kits"
                className="text-earth-400 underline hover:text-earth-300"
              >
                Compare 6 verified 48V &amp; 12V kits &rarr;
              </Link>
            </p>
          </div>

          <div className="bg-charcoal-900 border border-charcoal-700 rounded-lg p-4">
            <p className="font-display font-bold text-xs uppercase tracking-wider text-earth-300 mb-1">
              Tuned Piggyback Suspension + 5 AT Tires
            </p>
            <p className="font-display font-black text-lg text-sand-100 mb-1">
              $6,000–$9,000 installed
            </p>
            <p className="text-xs text-sand-400 leading-relaxed">
              Upgrading stock Sprinter dampers and leaf springs to adjustable
              piggyback shocks (such as Van Compass 4.3), brackets, alignment,
              and five KO2/KO3 tires.{" "}
              <Link
                href="/systems/van-suspension"
                className="text-earth-400 underline hover:text-earth-300"
              >
                Compare 6 verified Sprinter, Transit &amp; ProMaster suspension
                kits &rarr;
              </Link>
            </p>
          </div>

          <div className="bg-charcoal-900 border border-charcoal-700 rounded-lg p-4">
            <p className="font-display font-bold text-xs uppercase tracking-wider text-earth-300 mb-1">
              48V DC Rooftop A/C + Integrated Starlink
            </p>
            <p className="font-display font-black text-lg text-sand-100 mb-1">
              $5,000–$7,000 installed
            </p>
            <p className="text-xs text-sand-400 leading-relaxed">
              Swapping a noisy 120V shore-power rooftop A/C for a quiet high-efficiency
              48V unit plus permanent roof-mounted satellite internet hardware.
            </p>
          </div>
        </div>

        <p className="text-xs text-sand-300 leading-relaxed">
          <strong className="text-sand-100">Why this matters:</strong> Factory-integrated
          lithium, suspension, and A/C roll into a single 20-year RV loan (often
          ~$160–$210/month) under unified delivery support—whereas adding{" "}
          <strong className="text-sand-100">$25,000–$34,000</strong> at a shop
          after purchase requires upfront cash and splits warranty responsibility
          between the chassis dealer, RV maker, and third-party upfitter. Want a
          purpose-built custom rig from day one? Browse our{" "}
          <Link
            href="/builders"
            className="text-earth-400 underline hover:text-earth-300"
          >
            8 verified Pacific Northwest custom builders &amp; outfitters
          </Link>
          .
        </p>
      </div>

      <p className="text-[11px] text-charcoal-600 mt-4 leading-relaxed">
        Illustrative principal &amp; interest estimate only, excluding tax,
        title, license, and insurance; StarryVan is not a lender. Verify RVIA
        certification, lender terms, and dealer out-the-door pricing on the
        specific VIN before financing.
      </p>
    </div>
  );
}
