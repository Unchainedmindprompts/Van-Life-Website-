"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  COMPARE_PRESETS,
  COMPARE_SPEC_GROUPS,
  type CompareVanProfile,
} from "@/lib/compare-data";
import type { BuildQuality, CapabilityLevel } from "@/lib/vans";

const DEFAULT_PAIR = ["winnebago-revel", "storyteller-overland-mode"];

const offRoadColors: Record<CapabilityLevel, string> = {
  Low: "text-red-300 bg-red-950/50 border-red-900/60",
  Moderate: "text-yellow-300 bg-yellow-950/50 border-yellow-900/60",
  High: "text-forest-400 bg-forest-900/50 border-forest-800/60",
  "Very High": "text-forest-400 bg-forest-900/70 border-forest-700",
};

const buildQualityColors: Record<BuildQuality, string> = {
  Budget: "text-sand-400",
  "Mid-Range": "text-sand-300",
  Premium: "text-earth-400",
  Luxury: "text-yellow-400",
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
      unique[0] === "winnebago-revel" ? "storyteller-overland-mode" : "winnebago-revel";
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

  const [selectedIds, setSelectedIds] = useState<string[]>(urlSlugs);
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const [copied, setCopied] = useState(false);

  // Keep state synced when browser back/forward or external link changes ?vans=
  useEffect(() => {
    setSelectedIds(urlSlugs);
  }, [urlSlugs]);

  const byId = useMemo(
    () => new Map(profiles.map((p) => [p.van.id, p])),
    [profiles]
  );

  const activeProfiles = useMemo(
    () =>
      selectedIds
        .map((id) => byId.get(id))
        .filter((p): p is CompareVanProfile => Boolean(p)),
    [selectedIds, byId]
  );

  function commitSelection(nextIds: string[], scrollToMatrix = false) {
    const cleaned = Array.from(new Set(nextIds.filter((id) => validIds.has(id)))).slice(
      0,
      3
    );
    if (cleaned.length < 2) return;
    setSelectedIds(cleaned);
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
      // Swap cleanly if user picks a van already in another column
      next[existingIdx] = next[slotIndex];
    }
    next[slotIndex] = newId;
    commitSelection(next);
  }

  function addThirdVan() {
    if (selectedIds.length >= 3) return;
    const candidate = profiles.find((p) => !selectedIds.includes(p.van.id));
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

  return (
    <>
      {/* ─── Interactive Side-by-Side Comparison Engine ─── */}
      <section
        id="side-by-side-engine"
        className="py-12 px-6 bg-charcoal-950 border-b border-charcoal-700 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          {/* Preset Matchup Pills */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <p className="font-display text-xs font-bold tracking-[0.25em] uppercase text-earth-400">
                1-Click Popular Matchups
              </p>
              <p className="text-xs text-sand-400">
                Shopping Ford Transit AWD? See our{" "}
                <Link
                  href="/blog/best-transit-based-class-b-vans"
                  className="text-earth-400 underline hover:text-earth-300"
                >
                  Transit Class B lineup guide
                </Link>{" "}
                &amp;{" "}
                <Link
                  href="/blog/promaster-vs-sprinter-vs-transit-class-b"
                  className="text-earth-400 underline hover:text-earth-300"
                >
                  3-chassis breakdown
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {COMPARE_PRESETS.map((preset) => {
                const isActive =
                  preset.vans.length === selectedIds.length &&
                  preset.vans.every((v, idx) => v === selectedIds[idx]);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => commitSelection(preset.vans)}
                    aria-pressed={isActive}
                    className={`text-left px-3.5 py-2 rounded-lg border transition-colors ${
                      isActive
                        ? "bg-earth-900/50 border-earth-500 text-sand-100"
                        : "bg-charcoal-800 border-charcoal-600 hover:border-earth-600 text-sand-300"
                    }`}
                  >
                    <span className="block font-display font-bold text-xs tracking-wide text-sand-100">
                      {preset.label}
                    </span>
                    <span className="block text-[11px] text-sand-400">
                      {preset.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Van Selector Controls + Share & Filter Bar */}
          <div className="bg-charcoal-900 border border-charcoal-700 rounded-xl p-5 md:p-6 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100">
                  Side-by-Side Spec Matrix
                </h2>
                <p className="text-sand-400 text-sm mt-1">
                  Compare 2 or 3 verified Class B models across every published
                  manufacturer specification. Where a builder omits a number, we
                  mark it plainly rather than guessing.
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
                  Highlight Differences Only
                </label>
                {selectedIds.length < 3 && (
                  <button
                    type="button"
                    onClick={addThirdVan}
                    className="px-3.5 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-charcoal-800 hover:bg-charcoal-700 border border-earth-700 text-earth-300 rounded transition-colors"
                  >
                    + Add 3rd Van
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="px-3.5 py-2.5 text-xs font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
                >
                  {copied ? "Matchup Link Copied ✓" : "Share This Matchup"}
                </button>
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 ${
                colCount === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
              }`}
            >
              {activeProfiles.map((profile, idx) => (
                <div
                  key={`${profile.van.id}-${idx}`}
                  className="bg-charcoal-800 border border-charcoal-600 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor={`compare-slot-${idx}`}
                      className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400"
                    >
                      Van {idx + 1}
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
                    {profiles.map((opt) => (
                      <option key={opt.van.id} value={opt.van.id}>
                        {opt.van.maker} {opt.van.name} ({opt.van.priceRange} ·{" "}
                        {opt.van.drive})
                      </option>
                    ))}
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
              ))}
            </div>
          </div>

          {/* Side-by-Side Comparison Table (Desktop & Mobile Horizontal Scroll) */}
          <div className="overflow-x-auto rounded-xl border border-charcoal-700 bg-charcoal-900">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="bg-charcoal-800 border-b border-charcoal-700">
                  <th className="p-4 w-48 md:w-56 font-display text-[10px] font-bold tracking-widest uppercase text-sand-400 sticky left-0 bg-charcoal-800 z-10 border-r border-charcoal-700">
                    Specification
                  </th>
                  {activeProfiles.map((p) => (
                    <th
                      key={p.van.id}
                      className="p-4 align-top border-r last:border-r-0 border-charcoal-700"
                    >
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
        </div>
      </section>

      {/* ─── All 12 Verified Models Directory Cards (SSR Crawl Parity) ─── */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-2">
                Verified Pool ({profiles.length} Models)
              </p>
              <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100">
                All Manufacturer-Verified Class B Guides
              </h2>
            </div>
            <p className="text-sm text-sand-400">
              Click <strong className="text-sand-200">Compare This Van</strong>{" "}
              on any card to load it into the side-by-side matrix above.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {profiles.map(({ van, modelYear }) => {
              const inCompare = selectedIds.includes(van.id);
              return (
                <article
                  key={van.id}
                  className={`bg-charcoal-800 border rounded-lg overflow-hidden transition-colors flex flex-col ${
                    inCompare
                      ? "border-earth-500"
                      : "border-charcoal-600 hover:border-earth-700"
                  }`}
                >
                  {/* Sculpted Spec Dossier Header */}
                  <div className="p-6 bg-gradient-to-b from-charcoal-950/80 to-charcoal-800 border-b border-charcoal-700">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p className="font-display text-[10px] font-bold tracking-widest uppercase text-earth-400">
                        {van.maker} · {modelYear}
                      </p>
                      <span
                        className={`font-display text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border ${offRoadColors[van.offRoadCapability]}`}
                      >
                        {van.offRoadCapability} off-road
                      </span>
                    </div>
                    <h3 className="font-display font-black text-2xl text-sand-100">
                      <Link
                        href={`/models/${van.id}`}
                        className="hover:text-earth-300 transition-colors"
                      >
                        {van.name}
                      </Link>
                    </h3>
                    <p className="text-sand-400 text-sm mt-1">{van.chassis}</p>
                  </div>

                  {/* Key Specs */}
                  <div className="p-6 grid grid-cols-2 gap-4 border-b border-charcoal-700">
                    <div>
                      <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-1">
                        Starting Price
                      </p>
                      <p className="text-earth-300 font-semibold text-sm">
                        {van.priceRange}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-1">
                        Drivetrain
                      </p>
                      <p
                        className={`font-semibold text-sm ${
                          van.has4x4 ? "text-forest-400" : "text-sand-300"
                        }`}
                      >
                        {van.drive}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-1">
                        Sleeps
                      </p>
                      <p className="text-sand-200 font-semibold text-sm">
                        {van.sleepsDisplay}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-1">
                        Build Tier
                      </p>
                      <p
                        className={`font-semibold text-sm ${buildQualityColors[van.buildQuality]}`}
                      >
                        {van.buildQuality}
                      </p>
                    </div>
                  </div>

                  {/* Best For */}
                  <div className="p-6 border-b border-charcoal-700 flex-1">
                    <p className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mb-3">
                      Best For
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {van.bestFor.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-sand-300 bg-charcoal-700 border border-charcoal-600 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="p-5 bg-charcoal-900/50 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleCardInComparison(van.id)}
                      className={`px-3.5 py-2 rounded font-display font-bold text-xs tracking-wider uppercase transition-colors ${
                        inCompare
                          ? "bg-earth-900/60 border border-earth-500 text-earth-300"
                          : "bg-charcoal-700 hover:bg-charcoal-600 text-sand-200 border border-charcoal-600"
                      }`}
                    >
                      {inCompare ? "In Matrix Above ↑" : "+ Compare This Van"}
                    </button>
                    <Link
                      href={`/models/${van.id}`}
                      className="text-xs font-display font-bold tracking-wider uppercase text-earth-400 hover:text-earth-300 transition-colors"
                    >
                      Full Guide &rarr;
                    </Link>
                  </div>
                  <div className="px-5 py-2.5 bg-charcoal-950/60 border-t border-charcoal-800 flex items-center justify-between text-[11px] text-sand-400">
                    <span>Hunting this model?</span>
                    <Link
                      href={`/for-sale?model=${van.id}#buyer-alert`}
                      className="text-earth-400 hover:text-earth-300 underline font-medium"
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
    </>
  );
}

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
            return (
              <td
                key={p.van.id}
                className="p-4 align-top border-r last:border-r-0 border-charcoal-700"
              >
                <p
                  className={`text-sm ${
                    val.unpublished
                      ? "text-sand-500 italic"
                      : row.key === "startingPrice"
                        ? "text-earth-300 font-semibold"
                        : "text-sand-100 font-medium"
                  }`}
                >
                  {val.text}
                </p>
                {val.subtext && (
                  <p className="text-xs text-sand-400 mt-1 leading-relaxed">
                    {val.subtext}
                  </p>
                )}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}
