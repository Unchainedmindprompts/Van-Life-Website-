"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { MarketBrand } from "@/lib/market";
import {
  vans,
  VEHICLE_TYPE_LABELS,
  type VehicleType,
} from "@/lib/vans";
import VanVisualHeader from "@/components/VanVisualHeader";
import { SpecIcon } from "@/components/SpecTelemetry";

type ChassisFilter = "all" | "Sprinter" | "Transit" | "ProMaster" | "Truck";
type ScopeFilter = "all" | "verified" | "awd" | "factory" | "builder";
type VehicleTypeFilter = "all" | VehicleType;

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
  const [vehicleType, setVehicleType] = useState<VehicleTypeFilter>("all");
  const [chassis, setChassis] = useState<ChassisFilter>("all");
  const [scope, setScope] = useState<ScopeFilter>("all");

  const totalModels = useMemo(
    () => brands.reduce((sum, b) => sum + b.models.length, 0),
    [brands]
  );
  const classBTotal = useMemo(
    () =>
      brands.reduce(
        (sum, b) =>
          sum +
          b.models.filter((m) => (m.vehicleType ?? "class-b-van") === "class-b-van")
            .length,
        0
      ),
    [brands]
  );
  const crossoverTotal = totalModels - classBTotal;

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
          const mType = m.vehicleType ?? "class-b-van";
          if (vehicleType !== "all" && mType !== vehicleType) return false;
          if (scope === "verified" && !verifiedSet.has(m.id)) return false;
          if (scope === "awd" && !awdSet.has(m.id)) return false;
          if (chassis !== "all") {
            const c = (m.chassis ?? "").toLowerCase();
            if (chassis === "Truck") {
              if (
                !c.includes("f-350") &&
                !c.includes("f-550") &&
                !c.includes("5500") &&
                !c.includes("truck")
              ) {
                return false;
              }
            } else if (!c.includes(chassis.toLowerCase())) {
              return false;
            }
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
  }, [brands, query, vehicleType, chassis, scope, verifiedSet, awdSet]);

  const factoryFiltered = filteredBrands.filter((b) => b.type === "factory");
  const builderFiltered = filteredBrands.filter((b) => b.type === "builder");
  const totalShown = filteredBrands.reduce((acc, b) => acc + b.models.length, 0);
  const isFiltered =
    query.trim() !== "" ||
    vehicleType !== "all" ||
    chassis !== "all" ||
    scope !== "all";

  function resetFilters() {
    setQuery("");
    setVehicleType("all");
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
              placeholder={`Filter ${totalModels} models by brand or name (e.g., Revel, EKKO, AEONrv, Baja, Storyteller, Transit)…`}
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

        {/* Vehicle Type Filter Row */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3 pb-3 border-b border-sand-200">
          <span className="font-display text-[10px] font-bold tracking-widest uppercase text-charcoal-600 mr-1.5">
            Vehicle Type:
          </span>
          {(
            [
              { id: "all", label: `All (${totalModels})` },
              { id: "class-b-van", label: `Class B Vans (${classBTotal})` },
              {
                id: "crossover-truck",
                label: `4x4 Crossovers & Trucks (${crossoverTotal})`,
              },
            ] as const
          ).map((opt) => {
            const active = vehicleType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setVehicleType(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-display font-bold tracking-wider uppercase transition-colors ${
                  active
                    ? "bg-charcoal-950 text-sand-100"
                    : "bg-sand-100 text-charcoal-800 border border-sand-300 hover:border-earth-700"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Chassis filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[10px] font-bold tracking-widest uppercase text-charcoal-600 mr-1.5">
              Chassis:
            </span>
            {(
              [
                { id: "all", label: "All Chassis" },
                { id: "Sprinter", label: "Sprinter" },
                { id: "Transit", label: "Transit" },
                { id: "ProMaster", label: "ProMaster" },
                { id: "Truck", label: "Truck (F-350/5500)" },
              ] as const
            ).map((c) => {
              const active = chassis === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setChassis(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-display font-bold tracking-wider uppercase transition-colors ${
                    active
                      ? "bg-charcoal-950 text-sand-100"
                      : "bg-sand-100 text-charcoal-800 border border-sand-300 hover:border-earth-700"
                  }`}
                >
                  {c.label}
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
                { id: "all", label: `All (${totalModels})` },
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
            No models match that filter combination.
          </p>
          <p className="text-charcoal-600 text-sm mb-4">
            Try clearing the vehicle type, chassis, or search filter to browse
            the full {totalModels}-model ledger.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 font-display font-bold text-xs tracking-widest uppercase bg-charcoal-950 hover:bg-earth-800 text-sand-100 rounded-lg transition-colors"
          >
            Show All {totalModels} Models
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

                      {m.vehicleType === "crossover-truck" && (
                        <span className="font-display text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border bg-earth-100 border-earth-400 text-earth-900">
                          {VEHICLE_TYPE_LABELS["crossover-truck"]}
                        </span>
                      )}

                      {verifiedVan?.orderStatus === "production-hiatus" && (
                        <span className="font-display text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border bg-amber-100 border-amber-400 text-amber-900">
                          Orders Paused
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
