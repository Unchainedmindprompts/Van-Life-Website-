"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { MarketBrand, MarketModel } from "@/lib/market";
import {
  formatVanName,
  getVehicleWing,
  vans,
  VEHICLE_WING_SHORT_LABELS,
  type VehicleWing,
} from "@/lib/vans";
import VanVisualHeader from "@/components/VanVisualHeader";
import { getVerifiedTelemetry, SpecIcon } from "@/components/SpecTelemetry";
import SideGlideShowcase from "@/components/kinetic/SideGlideShowcase";
import SaveToGarageButton from "@/components/garage/SaveToGarageButton";

type ChassisFilter = "all" | "Sprinter" | "Transit" | "ProMaster" | "Truck";
type ScopeFilter = "all" | "verified" | "awd" | "factory" | "builder";
type WingFilter = "all" | VehicleWing | "all-class-c";
type PriceFilter = "all" | "under200" | "under250" | "under350" | "350plus";
type SortMode = "brand" | "price-asc" | "price-desc" | "water-desc" | "power-desc";

const VERIFIED_VAN_LOOKUP = new Map(vans.map((v) => [v.id, v]));

/** Normalizes common buyer misspellings & search shorthand (e.g. "Integra" -> "Entegra"). */
export function normalizeMarketQuery(raw: string): {
  normalized: string;
  aliasNotice?: string;
} {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return { normalized: "" };
  if (/\bintegra\b/.test(trimmed)) {
    return {
      normalized: trimmed.replace(/\bintegra\b/g, "entegra"),
      aliasNotice: 'Showing Entegra Coach matches for "Integra"',
    };
  }
  return { normalized: trimmed };
}

function matchesPriceFilter(priceFrom: number | undefined, filter: PriceFilter): boolean {
  if (filter === "all") return true;
  if (priceFrom === undefined) return false;
  if (filter === "under200") return priceFrom < 200000;
  if (filter === "under250") return priceFrom < 250000;
  if (filter === "under350") return priceFrom < 350000;
  return priceFrom >= 350000;
}

export default function MarketDirectory({
  brands,
  verifiedIds,
  awdVerifiedIds,
}: {
  brands: MarketBrand[];
  verifiedIds: string[];
  awdVerifiedIds: string[];
}) {
  const [query, setQuery] = useState("");
  const [wing, setWing] = useState<WingFilter>("all");
  const [chassis, setChassis] = useState<ChassisFilter>("all");
  const [scope, setScope] = useState<ScopeFilter>("all");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("brand");

  const counts = useMemo(() => {
    let total = 0;
    let classB = 0;
    let awdClassC = 0;
    let superC = 0;
    for (const b of brands) {
      for (const m of b.models) {
        total++;
        const w = getVehicleWing(m);
        if (w === "class-b-van") classB++;
        else if (w === "awd-class-c") awdClassC++;
        else superC++;
      }
    }
    return { total, classB, awdClassC, superC };
  }, [brands]);

  const verifiedSet = useMemo(() => new Set(verifiedIds), [verifiedIds]);
  const awdSet = useMemo(() => new Set(awdVerifiedIds), [awdVerifiedIds]);
  const { normalized: q, aliasNotice } = useMemo(
    () => normalizeMarketQuery(query),
    [query]
  );

  const filteredBrands = useMemo(() => {
    return brands
      .filter((b) => {
        if (scope === "factory" && b.type !== "factory") return false;
        if (scope === "builder" && b.type !== "builder") return false;
        return true;
      })
      .map((b) => {
        const models = b.models.filter((m) => {
          const mWing = getVehicleWing(m);
          if (wing === "all-class-c") {
            if (mWing === "class-b-van") return false;
          } else if (wing !== "all" && mWing !== wing) {
            return false;
          }

          if (scope === "verified" && !verifiedSet.has(m.id)) return false;
          if (scope === "awd" && !awdSet.has(m.id)) return false;

          const verifiedVan = VERIFIED_VAN_LOOKUP.get(m.id);
          if (!matchesPriceFilter(verifiedVan?.priceFrom, priceFilter)) {
            return false;
          }

          if (chassis !== "all") {
            const c = (m.chassis ?? "").toLowerCase();
            if (chassis === "Truck") {
              if (
                !c.includes("f-350") &&
                !c.includes("f-550") &&
                !c.includes("f-600") &&
                !c.includes("5500") &&
                !c.includes("6500") &&
                !c.includes("super c") &&
                !c.includes("truck")
              ) {
                return false;
              }
            } else if (!c.includes(chassis.toLowerCase())) {
              return false;
            }
          }

          if (q) {
            const wingText = VEHICLE_WING_SHORT_LABELS[mWing];
            const hay = `${b.brand} ${m.name} ${m.chassis ?? ""} ${wingText} ${verifiedVan?.drive ?? ""} ${verifiedVan?.bathroom ?? ""}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        return { ...b, models };
      })
      .filter((b) => b.models.length > 0);
  }, [brands, q, wing, chassis, scope, priceFilter, verifiedSet, awdSet]);

  const sortedVerifiedModels = useMemo(() => {
    if (sortMode === "brand" && priceFilter === "all") return [];
    const items: { brand: MarketBrand; model: MarketModel }[] = [];
    for (const b of filteredBrands) {
      for (const m of b.models) {
        if (verifiedSet.has(m.id)) {
          items.push({ brand: b, model: m });
        }
      }
    }
    items.sort((a, b) => {
      const va = VERIFIED_VAN_LOOKUP.get(a.model.id);
      const vb = VERIFIED_VAN_LOOKUP.get(b.model.id);
      const ta = getVerifiedTelemetry(a.model.id);
      const tb = getVerifiedTelemetry(b.model.id);
      if (sortMode === "price-desc") {
        return (vb?.priceFrom ?? 0) - (va?.priceFrom ?? 0);
      }
      if (sortMode === "water-desc") {
        return (tb.freshGal ?? 0) - (ta.freshGal ?? 0);
      }
      if (sortMode === "power-desc") {
        return (tb.batteryKwh ?? 0) - (ta.batteryKwh ?? 0);
      }
      return (va?.priceFrom ?? 999999) - (vb?.priceFrom ?? 999999);
    });
    return items;
  }, [filteredBrands, sortMode, priceFilter, verifiedSet]);

  const factoryFiltered = filteredBrands.filter((b) => b.type === "factory");
  const builderFiltered = filteredBrands.filter((b) => b.type === "builder");
  const totalShown = filteredBrands.reduce(
    (acc, b) => acc + b.models.length,
    0
  );
  const isFiltered =
    query.trim() !== "" ||
    wing !== "all" ||
    chassis !== "all" ||
    scope !== "all" ||
    priceFilter !== "all" ||
    sortMode !== "brand";

  function resetFilters() {
    setQuery("");
    setWing("all");
    setChassis("all");
    setScope("all");
    setPriceFilter("all");
    setSortMode("brand");
  }

  return (
    <div>
      {/* Sculpted Basalt & Signal Orange Command Bar */}
      <div className="bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden mb-10 shadow-xl">
        <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
        <div className="p-5 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <label className="flex-1">
              <span className="sr-only">
                Search by brand, model, or chassis
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${counts.total} Class B, AWD Class C & 4x4 Super C rigs (e.g., Entegra Condor, Accolade XT, EKKO, Revel, Isata 5)…`}
                className="w-full bg-basalt-deep border border-white/20 rounded-sm px-4 py-3 text-sm text-chalk font-mono placeholder:text-chalk/45 focus:border-signal focus:outline-none"
              />
            </label>
            {isFiltered && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-3 text-xs font-display font-bold tracking-[0.16em] uppercase text-chalk bg-signal hover:bg-signal-hover rounded-sm transition-colors shrink-0 cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>

          {aliasNotice && (
            <p className="mb-4 font-mono text-xs text-alpine-bright bg-alpine/20 border border-alpine-bright/40 rounded-xs px-3 py-1.5 inline-block">
              ✓ {aliasNotice}
            </p>
          )}

          {/* 3-Wing Shopping Filter Row */}
          <div className="flex flex-wrap items-center gap-2 mb-4 pb-4 border-b border-white/12">
            <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mr-2">
              Shopping Wing:
            </span>
            {(
              [
                { id: "all", label: `All Rigs (${counts.total})` },
                { id: "class-b-van", label: `Class B Vans (${counts.classB})` },
                { id: "awd-class-c", label: `AWD Class C (${counts.awdClassC})` },
                { id: "super-c-4x4", label: `4x4 Super C & Trucks (${counts.superC})` },
                {
                  id: "all-class-c",
                  label: `All 4x4 Class C + Super C (${counts.awdClassC + counts.superC})`,
                },
              ] as const
            ).map((opt) => {
              const active = wing === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setWing(opt.id)}
                  className={`px-3.5 py-2 rounded-sm text-xs font-display font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                    active
                      ? "bg-signal text-chalk"
                      : "bg-basalt-deep text-chalk/80 border border-white/15 hover:border-champagne hover:text-chalk"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 mb-4 border-b border-white/12">
            {/* Chassis filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mr-1.5">
                Chassis:
              </span>
              {(
                [
                  { id: "all", label: "All" },
                  { id: "Sprinter", label: "Sprinter" },
                  { id: "Transit", label: "Transit" },
                  { id: "ProMaster", label: "ProMaster" },
                  { id: "Truck", label: "Super Duty / Ram 5500" },
                ] as const
              ).map((c) => {
                const active = chassis === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setChassis(c.id)}
                    className={`px-3 py-1.5 rounded-sm text-xs font-display font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      active
                        ? "bg-champagne text-basalt-deep"
                        : "bg-basalt-deep text-chalk/80 border border-white/15 hover:border-champagne"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            {/* Scope / Drivetrain filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mr-1.5">
                Ledger:
              </span>
              {(
                [
                  { id: "all", label: `All (${counts.total})` },
                  {
                    id: "verified",
                    label: `Full Dossier (${verifiedIds.length})`,
                  },
                  { id: "awd", label: "AWD / 4x4 Verified" },
                  { id: "factory", label: "Factory" },
                  { id: "builder", label: "Builders" },
                ] as const
              ).map((opt) => {
                const active = scope === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setScope(opt.id)}
                    className={`px-3 py-1.5 rounded-sm text-xs font-display font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      active
                        ? "bg-signal text-chalk"
                        : "bg-basalt-deep text-chalk/80 border border-white/15 hover:border-champagne"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Band & Sort Controls (Verified Dossiers) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mr-1.5">
                Verified Price:
              </span>
              {(
                [
                  { id: "all", label: "Any Price" },
                  { id: "under200", label: "< $200k" },
                  { id: "under250", label: "< $250k" },
                  { id: "under350", label: "< $350k" },
                  { id: "350plus", label: "$350k+" },
                ] as const
              ).map((p) => {
                const active = priceFilter === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPriceFilter(p.id)}
                    className={`px-2.5 py-1.5 rounded-sm text-xs font-mono font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-alpine text-chalk border border-alpine-bright"
                        : "bg-basalt-deep text-chalk/75 border border-white/15 hover:border-champagne"
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <label className="flex items-center gap-2 text-xs font-mono text-champagne">
              <span className="uppercase tracking-wider text-[10px]">
                Sort Dossiers:
              </span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="bg-basalt-deep border border-white/22 text-chalk rounded-sm px-3 py-1.5 text-xs font-mono focus:border-signal focus:outline-none"
              >
                <option value="brand">Group by Manufacturer</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="water-desc">Fresh Water: Most Gallons</option>
                <option value="power-desc">House Lithium: Most kWh</option>
              </select>
            </label>
          </div>

          <p className="font-mono text-xs text-chalk/65 mt-4 pt-3.5 border-t border-white/12">
            SHOWING <strong className="text-champagne">{totalShown}</strong>{" "}
            {totalShown === 1 ? "MODEL" : "MODELS"} ACROSS{" "}
            <strong className="text-champagne">{filteredBrands.length}</strong>{" "}
            {filteredBrands.length === 1 ? "MANUFACTURER" : "MANUFACTURERS"}
          </p>
        </div>
      </div>

      {/* Sorted Verified Showroom Grid (Active when sorting by Price, Water, or Lithium!) */}
      {sortedVerifiedModels.length > 0 && (
        <div className="mb-14">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
              <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink">
                Sorted Verified Rigs ({sortedVerifiedModels.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSortMode("brand")}
              className="font-mono text-xs text-signal-ink underline cursor-pointer"
            >
              Return to Brand Grouping
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {sortedVerifiedModels.map(({ brand, model }) => {
              const v = VERIFIED_VAN_LOOKUP.get(model.id);
              if (!v) return null;
              const tel = getVerifiedTelemetry(v.id);
              const w = getVehicleWing(v);
              const displayName = formatVanName(brand.brand, model.name);
              const partnerId =
                v.id === "winnebago-revel"
                  ? "storyteller-overland-mode"
                  : w === "awd-class-c"
                    ? v.id === "winnebago-ekko-22a"
                      ? "entegra-condor-22t"
                      : "winnebago-ekko-22a"
                    : w === "super-c-4x4"
                      ? v.id === "entegra-accolade-xt-29t"
                        ? "dynamax-isata-5-28ss-4x4"
                        : "entegra-accolade-xt-29t"
                      : "winnebago-revel";

              return (
                <article
                  key={v.id}
                  className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-sm flex flex-col"
                >
                  <Link href={`/models/${v.id}`} className="block border-b border-ink/12">
                    <VanVisualHeader
                      modelId={v.id}
                      fallbackChassis={v.chassis}
                      aspect="16/10"
                      compact
                    />
                  </Link>
                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-signal/12 border border-signal/40 text-signal-ink">
                          {VEHICLE_WING_SHORT_LABELS[w]}
                        </span>
                        <span className="font-mono text-xs font-bold bg-basalt text-champagne px-2.5 py-0.5">
                          {v.priceRange}
                        </span>
                      </div>
                      <h3 className="font-display font-extrabold uppercase text-xl text-ink leading-tight">
                        <Link href={`/models/${v.id}`} className="hover:text-signal-ink">
                          {displayName}
                        </Link>
                      </h3>
                      <p className="font-mono text-[11px] text-ink-muted mt-1">
                        {tel.freshShort} water · {tel.batteryShort} · {tel.garageShort}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-ink/12 flex items-center justify-between gap-2">
                      <SaveToGarageButton modelId={v.id} surface="light" size="sm" />
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/compare?vans=${v.id},${partnerId}`}
                          className="px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase bg-basalt hover:bg-signal text-chalk rounded-xs transition-colors"
                        >
                          Compare
                        </Link>
                        <Link
                          href={`/models/${v.id}`}
                          className="font-mono text-xs font-bold text-signal-ink hover:text-ink underline"
                        >
                          Dossier &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {filteredBrands.length === 0 ? (
        <div className="bg-stone-card border border-ink/16 rounded-sm p-10 text-center my-8 shadow-xs">
          <p className="text-ink font-display font-extrabold uppercase text-2xl mb-2">
            No models match that filter combination.
          </p>
          <p className="text-ink-muted text-sm mb-5">
            Clear the shopping wing, price, chassis, or search filter to browse
            the full {counts.total}-model ledger.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-3 font-display font-bold text-xs tracking-[0.18em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
          >
            Show All {counts.total} Models
          </button>
        </div>
      ) : (
        <>
          {factoryFiltered.length > 0 && (
            <>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink">
                  Factory Brands ({factoryFiltered.length})
                </h2>
              </div>
              <div className="space-y-6">
                {factoryFiltered.map((b, idx) => (
                  <SideGlideShowcase
                    key={b.brand}
                    direction={idx % 2 === 0 ? "left" : "right"}
                    distancePx={36}
                  >
                    <BrandSection brand={b} verifiedSet={verifiedSet} />
                  </SideGlideShowcase>
                ))}
              </div>
            </>
          )}

          {builderFiltered.length > 0 && (
            <>
              <div className="flex items-center gap-3 mt-14 mb-6">
                <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
                <h2 className="font-display font-extrabold uppercase text-3xl md:text-4xl text-ink">
                  Builders &amp; Production Upfitters ({builderFiltered.length})
                </h2>
              </div>
              <div className="space-y-6">
                {builderFiltered.map((b, idx) => (
                  <SideGlideShowcase
                    key={b.brand}
                    direction={idx % 2 === 0 ? "left" : "right"}
                    distancePx={36}
                  >
                    <BrandSection brand={b} verifiedSet={verifiedSet} />
                  </SideGlideShowcase>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

function BrandSection({
  brand,
  verifiedSet,
}: {
  brand: MarketBrand;
  verifiedSet: Set<string>;
}) {
  const hasVerifiedModel = brand.models.some((m) => verifiedSet.has(m.id));

  return (
    <section className="bg-stone-card border border-ink/15 rounded-sm overflow-hidden shadow-xs">
      <div
        aria-hidden="true"
        className={`h-[3px] ${hasVerifiedModel ? "w-full bg-signal" : "w-14 bg-basalt"}`}
      />
      <div className="p-5 md:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-3.5 border-b border-ink/12">
          <div>
            <h3 className="font-display font-extrabold uppercase text-2xl text-ink">
              {brand.brand}
            </h3>
            {brand.note && (
              <p className="text-xs text-ink-muted mt-0.5">{brand.note}</p>
            )}
          </div>
          <a
            href={brand.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs font-semibold text-signal-ink hover:text-ink underline shrink-0"
          >
            Manufacturer site ↗
          </a>
        </div>

        <ul className="divide-y divide-ink/10 mt-1">
          {brand.models.map((m) => {
            const hasPage = verifiedSet.has(m.id);
            const verifiedVan = VERIFIED_VAN_LOOKUP.get(m.id);
            const mWing = getVehicleWing(m);
            const partnerCompareId =
              m.id === "winnebago-revel"
                ? "storyteller-overland-mode"
                : mWing === "awd-class-c"
                  ? m.id === "winnebago-ekko-22a"
                    ? "entegra-condor-22t"
                    : "winnebago-ekko-22a"
                  : mWing === "super-c-4x4"
                    ? m.id === "entegra-accolade-xt-29t"
                      ? "dynamax-isata-5-28ss-4x4"
                      : "entegra-accolade-xt-29t"
                    : "winnebago-revel";

            return (
              <li
                key={m.id}
                className={`py-3.5 ${
                  hasPage
                    ? "bg-chalk/75 -mx-3 px-3 rounded-xs my-2 border border-ink/14"
                    : ""
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-4 min-w-0">
                    {hasPage && (
                      <Link
                        href={`/models/${m.id}`}
                        className="hidden sm:block w-28 shrink-0 rounded-xs overflow-hidden border border-ink/16"
                        aria-hidden="true"
                        tabIndex={-1}
                      >
                        <VanVisualHeader
                          modelId={m.id}
                          fallbackChassis={m.chassis}
                          aspect="16/10"
                          thumbnail
                        />
                      </Link>
                    )}

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-bold uppercase text-xl text-ink tracking-tight">
                          {hasPage ? (
                            <Link
                              href={`/models/${m.id}`}
                              className="hover:text-signal-ink underline decoration-ink/30 underline-offset-4"
                            >
                              {m.name}
                            </Link>
                          ) : (
                            m.name
                          )}
                        </span>

                        {verifiedVan && (
                          <span className="font-mono text-xs font-bold text-champagne bg-basalt px-2.5 py-0.5">
                            {verifiedVan.priceRange}
                          </span>
                        )}

                        {mWing !== "class-b-van" && (
                          <span
                            className={`font-mono text-[10px] font-semibold tracking-[0.14em] uppercase px-2 py-0.5 border ${
                              mWing === "super-c-4x4"
                                ? "bg-basalt text-champagne border-basalt"
                                : "bg-signal/12 border-signal/50 text-signal-ink"
                            }`}
                          >
                            {VEHICLE_WING_SHORT_LABELS[mWing]}
                          </span>
                        )}

                        {verifiedVan?.orderStatus === "production-hiatus" && (
                          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase px-2 py-0.5 border bg-amber-100 border-amber-500 text-amber-950">
                            Orders Paused
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mt-1 font-mono text-xs text-ink-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <SpecIcon
                            kind="drive"
                            className="w-3.5 h-3.5 text-signal-ink"
                          />
                          {m.chassis
                            ? `${m.chassis} chassis`
                            : "Chassis: see manufacturer"}
                        </span>
                        {verifiedVan && (
                          <span>
                            · {verifiedVan.drive} · {verifiedVan.bathroom} · Sleeps{" "}
                            {verifiedVan.sleepingCapacity}
                            {verifiedVan.sleepsMax >
                            verifiedVan.sleepingCapacity
                              ? `–${verifiedVan.sleepsMax}`
                              : ""}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Status Pill + Save to Garage + Action */}
                  <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 shrink-0">
                    {m.verified ? (
                      <>
                        <SaveToGarageButton
                          modelId={m.id}
                          surface="light"
                          size="sm"
                          label="Save"
                          savedLabel="Saved"
                        />
                        <Link
                          href={`/compare?vans=${m.id},${partnerCompareId}`}
                          className="px-3.5 py-1.5 rounded-sm text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt hover:bg-signal text-chalk transition-colors"
                        >
                          Compare &rarr;
                        </Link>
                      </>
                    ) : (
                      <>
                        <span className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase px-2.5 py-1 text-ink-muted bg-chalk border border-ink/15">
                          Listed
                        </span>
                        <a
                          href={brand.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs font-semibold text-ink-muted hover:text-signal-ink underline"
                        >
                          Manufacturer ↗
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
