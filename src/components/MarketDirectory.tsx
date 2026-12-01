"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { MarketBrand } from "@/lib/market";

type ChassisFilter = "all" | "Sprinter" | "Transit" | "ProMaster";
type ScopeFilter = "all" | "verified" | "awd" | "factory" | "builder";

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
  const [chassis, setChassis] = useState<ChassisFilter>("all");
  const [scope, setScope] = useState<ScopeFilter>("all");

  const verifiedSet = useMemo(() => new Set(verifiedIds), [verifiedIds]);
  const awdSet = useMemo(() => new Set(awdVerifiedIds), [awdVerifiedIds]);

  const filteredBrands = useMemo(() => {
    const q = query.trim().toLowerCase();

    return brands
      .filter((b) => {
        if (scope === "factory" && b.type !== "factory") return false;
        if (scope === "builder" && b.type !== "builder") return false;
        return true;
      })
      .map((b) => {
        const models = b.models.filter((m) => {
          if (scope === "verified" && !verifiedSet.has(m.id)) return false;
          if (scope === "awd" && !awdSet.has(m.id)) return false;
          if (chassis !== "all") {
            const c = (m.chassis ?? "").toLowerCase();
            if (!c.includes(chassis.toLowerCase())) return false;
          }
          if (q) {
            const hay = `${b.brand} ${m.name} ${m.chassis ?? ""}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        return { ...b, models };
      })
      .filter((b) => b.models.length > 0);
  }, [brands, query, chassis, scope, verifiedSet, awdSet]);

  const factoryFiltered = filteredBrands.filter((b) => b.type === "factory");
  const builderFiltered = filteredBrands.filter((b) => b.type === "builder");
  const totalShown = filteredBrands.reduce((acc, b) => acc + b.models.length, 0);
  const isFiltered = query.trim() !== "" || chassis !== "all" || scope !== "all";

  function resetFilters() {
    setQuery("");
    setChassis("all");
    setScope("all");
  }

  return (
    <div>
      {/* Instant Client-Side Filter Controls */}
      <div className="bg-charcoal-800 border border-charcoal-600 rounded-xl p-5 mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <label className="flex-1">
            <span className="sr-only">Search by brand, model, or chassis</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter 81 Class B models by brand or name (e.g., Revel, Storyteller, Sportsmobile, Transit)…"
              className="w-full bg-charcoal-950 border border-charcoal-600 rounded-lg px-4 py-2.5 text-sm text-sand-100 placeholder:text-sand-500 focus:border-earth-500 focus:outline-none"
            />
          </label>
          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="px-3.5 py-2 text-xs font-display font-bold tracking-wider uppercase text-earth-300 border border-earth-700 hover:bg-earth-900/40 rounded-lg transition-colors shrink-0"
            >
              Reset Filters
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Chassis filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mr-1.5">
              Chassis:
            </span>
            {(["all", "Sprinter", "Transit", "ProMaster"] as const).map((c) => {
              const active = chassis === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setChassis(c)}
                  className={`px-3 py-1.5 rounded text-xs font-display font-bold tracking-wider uppercase transition-colors ${
                    active
                      ? "bg-earth-600 text-sand-100"
                      : "bg-charcoal-900 text-sand-300 border border-charcoal-600 hover:border-earth-600"
                  }`}
                >
                  {c === "all" ? "All Chassis" : c}
                </button>
              );
            })}
          </div>

          {/* Scope / Drivetrain filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[10px] font-bold tracking-widest uppercase text-sand-500 mr-1.5">
              Show:
            </span>
            {(
              [
                { id: "all", label: "All (81)" },
                { id: "verified", label: "Full Guide (12)" },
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
                  className={`px-3 py-1.5 rounded text-xs font-display font-bold tracking-wider uppercase transition-colors ${
                    active
                      ? "bg-earth-600 text-sand-100"
                      : "bg-charcoal-900 text-sand-300 border border-charcoal-600 hover:border-earth-600"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-sand-400 mt-3 pt-3 border-t border-charcoal-700">
          Showing <strong className="text-sand-200">{totalShown}</strong>{" "}
          {totalShown === 1 ? "model" : "models"} across{" "}
          <strong className="text-sand-200">{filteredBrands.length}</strong>{" "}
          {filteredBrands.length === 1 ? "manufacturer" : "manufacturers"}.
        </p>
      </div>

      {filteredBrands.length === 0 ? (
        <div className="bg-charcoal-800 border border-charcoal-700 rounded-lg p-8 text-center my-8">
          <p className="text-sand-200 font-display font-bold text-lg mb-2">
            No Class B models match that filter combination.
          </p>
          <p className="text-sand-400 text-sm mb-4">
            Try clearing the chassis or search filter to browse the full 81-van ledger.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 font-display font-bold text-xs tracking-widest uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
          >
            Show All 81 Models
          </button>
        </div>
      ) : (
        <>
          {factoryFiltered.length > 0 && (
            <>
              <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mb-8">
                Factory brands
              </h2>
              {factoryFiltered.map((b) => (
                <BrandSection
                  key={b.brand}
                  brand={b}
                  verifiedSet={verifiedSet}
                />
              ))}
            </>
          )}

          {builderFiltered.length > 0 && (
            <>
              <h2 className="font-display font-black text-2xl md:text-3xl text-sand-100 mt-16 mb-8">
                Builders and production upfitters
              </h2>
              {builderFiltered.map((b) => (
                <BrandSection
                  key={b.brand}
                  brand={b}
                  verifiedSet={verifiedSet}
                />
              ))}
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
  return (
    <section className="mb-10">
      <div className="flex items-baseline justify-between gap-4 mb-1">
        <h3 className="font-display font-bold text-xl text-sand-100">
          {brand.brand}
        </h3>
        <a
          href={brand.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-earth-400 hover:text-earth-300 shrink-0"
        >
          Manufacturer site ↗
        </a>
      </div>
      {brand.note && <p className="text-sm text-sand-500 mb-2">{brand.note}</p>}
      <ul className="divide-y divide-charcoal-700 border-y border-charcoal-700">
        {brand.models.map((m) => {
          const hasPage = verifiedSet.has(m.id);
          const partnerCompareId =
            m.id === "winnebago-revel"
              ? "storyteller-overland-mode"
              : "winnebago-revel";

          return (
            <li
              key={m.id}
              className={`grid grid-cols-[1fr_auto] md:grid-cols-[1fr_190px_170px_140px] items-center gap-2 md:gap-4 py-3 px-2 -mx-2 ${
                hasPage
                  ? "group relative transition-colors hover:bg-charcoal-800/60"
                  : ""
              }`}
            >
              <span className="text-sand-200 font-medium">
                {hasPage ? (
                  <Link
                    href={`/models/${m.id}`}
                    className="underline decoration-charcoal-600 underline-offset-4 hover:text-earth-300 group-hover:text-earth-300"
                  >
                    {m.name}
                  </Link>
                ) : (
                  m.name
                )}
              </span>
              <span className="hidden md:block text-sm text-sand-500">
                {m.chassis
                  ? `${m.chassis} chassis`
                  : "Chassis: see manufacturer"}
              </span>
              {m.verified ? (
                <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded text-earth-300 bg-earth-900/40 border border-earth-700 text-center">
                  Full comparison
                </span>
              ) : (
                <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded text-sand-400 bg-charcoal-700 text-center">
                  Listed
                </span>
              )}
              {m.verified ? (
                <Link
                  href={`/compare?vans=${m.id},${partnerCompareId}`}
                  className="relative z-10 text-sm text-earth-400 hover:text-earth-300 text-right font-medium"
                >
                  Compare →
                </Link>
              ) : (
                <a
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-sand-400 hover:text-sand-300 text-right"
                >
                  Manufacturer ↗
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
