"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { MarketBrand } from "@/lib/market";
import { vans } from "@/lib/vans";
import VanVisualHeader from "@/components/VanVisualHeader";
import { SpecIcon } from "@/components/SpecTelemetry";

type ChassisFilter = "all" | "Sprinter" | "Transit" | "ProMaster";
type ScopeFilter = "all" | "verified" | "awd" | "factory" | "builder";

const VERIFIED_VAN_LOOKUP = new Map(vans.map((v) => [v.id, v]));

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
  const isFiltered =
    query.trim() !== "" || chassis !== "all" || scope !== "all";

  function resetFilters() {
    setQuery("");
    setChassis("all");
    setScope("all");
  }

  return (
    <div>
      {/* Crisp White Filter Controls on Warm Sand */}
      <div className="bg-white border border-sand-300 rounded-2xl p-5 md:p-6 mb-10 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <label className="flex-1">
            <span className="sr-only">Search by brand, model, or chassis</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter 82 Class B models by brand or name (e.g., Revel, Storyteller, Grand Design, Transit)…"
              className="w-full bg-sand-100 border border-sand-400 rounded-lg px-4 py-2.5 text-sm text-charcoal-950 font-medium placeholder:text-charcoal-600/70 focus:border-earth-700 focus:outline-none"
            />
          </label>
          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="px-3.5 py-2 text-xs font-display font-bold tracking-wider uppercase text-earth-800 border border-earth-500 hover:bg-earth-100 rounded-lg transition-colors shrink-0"
            >
              Reset Filters
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Chassis filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[10px] font-bold tracking-widest uppercase text-charcoal-600 mr-1.5">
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
                  className={`px-3 py-1.5 rounded-lg text-xs font-display font-bold tracking-wider uppercase transition-colors ${
                    active
                      ? "bg-charcoal-950 text-sand-100"
                      : "bg-sand-100 text-charcoal-800 border border-sand-300 hover:border-earth-700"
                  }`}
                >
                  {c === "all" ? "All Chassis" : c}
                </button>
              );
            })}
          </div>

          {/* Scope / Drivetrain filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[10px] font-bold tracking-widest uppercase text-charcoal-600 mr-1.5">
              Show:
            </span>
            {(
              [
                { id: "all", label: "All (82)" },
                { id: "verified", label: `Full Guide (${verifiedIds.length})` },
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
                  className={`px-3 py-1.5 rounded-lg text-xs font-display font-bold tracking-wider uppercase transition-colors ${
                    active
                      ? "bg-earth-700 text-sand-100"
                      : "bg-sand-100 text-charcoal-800 border border-sand-300 hover:border-earth-700"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-charcoal-600 mt-3 pt-3 border-t border-sand-200">
          Showing <strong className="text-charcoal-950">{totalShown}</strong>{" "}
          {totalShown === 1 ? "model" : "models"} across{" "}
          <strong className="text-charcoal-950">{filteredBrands.length}</strong>{" "}
          {filteredBrands.length === 1 ? "manufacturer" : "manufacturers"}.
        </p>
      </div>

      {filteredBrands.length === 0 ? (
        <div className="bg-white border border-sand-300 rounded-2xl p-8 text-center my-8 shadow-sm">
          <p className="text-charcoal-950 font-display font-bold text-lg mb-2">
            No Class B models match that filter combination.
          </p>
          <p className="text-charcoal-600 text-sm mb-4">
            Try clearing the chassis or search filter to browse the full 82-van
            ledger.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 font-display font-bold text-xs tracking-widest uppercase bg-charcoal-950 hover:bg-earth-800 text-sand-100 rounded-lg transition-colors"
          >
            Show All 82 Models
          </button>
        </div>
      ) : (
        <>
          {factoryFiltered.length > 0 && (
            <>
              <h2 className="font-display font-black text-2xl md:text-3xl text-charcoal-950 mb-6">
                Factory Brands
              </h2>
              <div className="space-y-6">
                {factoryFiltered.map((b) => (
                  <BrandSection
                    key={b.brand}
                    brand={b}
                    verifiedSet={verifiedSet}
                  />
                ))}
              </div>
            </>
          )}

          {builderFiltered.length > 0 && (
            <>
              <h2 className="font-display font-black text-2xl md:text-3xl text-charcoal-950 mt-14 mb-6">
                Builders &amp; Production Upfitters
              </h2>
              <div className="space-y-6">
                {builderFiltered.map((b) => (
                  <BrandSection
                    key={b.brand}
                    brand={b}
                    verifiedSet={verifiedSet}
                  />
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
  return (
    <section className="bg-white border border-sand-300 rounded-2xl p-5 md:p-6 shadow-sm">
      <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-sand-200">
        <div>
          <h3 className="font-display font-black text-xl text-charcoal-950">
            {brand.brand}
          </h3>
          {brand.note && (
            <p className="text-xs text-charcoal-600 mt-0.5">{brand.note}</p>
          )}
        </div>
        <a
          href={brand.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-earth-800 hover:text-charcoal-950 underline shrink-0"
        >
          Manufacturer site ↗
        </a>
      </div>

      <ul className="divide-y divide-sand-200">
        {brand.models.map((m) => {
          const hasPage = verifiedSet.has(m.id);
          const verifiedVan = VERIFIED_VAN_LOOKUP.get(m.id);
          const partnerCompareId =
            m.id === "winnebago-revel"
              ? "storyteller-overland-mode"
              : "winnebago-revel";

          return (
            <li
              key={m.id}
              className={`py-3.5 ${
                hasPage
                  ? "bg-sand-100/55 -mx-3 px-3 rounded-xl my-1.5 border border-sand-300/80"
                  : ""
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {/* Left: Optional Mini Visual Thumbnail for Verified Models + Name */}
                <div className="flex items-center gap-3.5 min-w-0">
                  {hasPage && (
                    <Link
                      href={`/models/${m.id}`}
                      className="hidden sm:block w-28 shrink-0 rounded-lg overflow-hidden border border-sand-300"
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
                      <span className="text-charcoal-950 font-bold text-base">
                        {hasPage ? (
                          <Link
                            href={`/models/${m.id}`}
                            className="hover:text-earth-800 underline decoration-sand-400 underline-offset-4"
                          >
                            {m.name}
                          </Link>
                        ) : (
                          m.name
                        )}
                      </span>

                      {verifiedVan && (
                        <span className="font-display text-[11px] font-bold text-earth-800 bg-earth-100 border border-earth-300 px-2 py-0.5 rounded">
                          {verifiedVan.priceRange}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-charcoal-600">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <SpecIcon
                          kind="drive"
                          className="w-3.5 h-3.5 text-earth-700"
                        />
                        {m.chassis
                          ? `${m.chassis} chassis`
                          : "Chassis: see manufacturer"}
                      </span>
                      {verifiedVan && (
                        <span>
                          · {verifiedVan.drive} · Sleeps{" "}
                          {verifiedVan.sleepingCapacity}
                          {verifiedVan.sleepsMax > verifiedVan.sleepingCapacity
                            ? `–${verifiedVan.sleepsMax}`
                            : ""}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Status Pill + Action */}
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  {m.verified ? (
                    <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded text-forest-900 bg-forest-900/10 border border-forest-700/35">
                      Full Dossier
                    </span>
                  ) : (
                    <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded text-charcoal-700 bg-sand-200 border border-sand-300">
                      Listed
                    </span>
                  )}

                  {m.verified ? (
                    <Link
                      href={`/compare?vans=${m.id},${partnerCompareId}`}
                      className="px-3 py-1.5 rounded-lg text-xs font-display font-bold tracking-wider uppercase bg-charcoal-950 hover:bg-earth-800 text-sand-100 transition-colors"
                    >
                      Compare &rarr;
                    </Link>
                  ) : (
                    <a
                      href={brand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-charcoal-700 hover:text-earth-800 underline"
                    >
                      Manufacturer ↗
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
