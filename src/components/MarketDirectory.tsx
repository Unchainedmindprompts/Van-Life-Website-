"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { MarketBrand } from "@/lib/market";
import { vans, VEHICLE_TYPE_LABELS, type VehicleType } from "@/lib/vans";
import VanVisualHeader from "@/components/VanVisualHeader";
import { SpecIcon } from "@/components/SpecTelemetry";
import { SideGlideShowcase } from "@/components/kinetic";
import SaveToGarageButton from "@/components/garage/SaveToGarageButton";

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
          b.models.filter(
            (m) => (m.vehicleType ?? "class-b-van") === "class-b-van"
          ).length,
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
            const hay =
              `${b.brand} ${m.name} ${m.chassis ?? ""}`.toLowerCase();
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
  const totalShown = filteredBrands.reduce(
    (acc, b) => acc + b.models.length,
    0
  );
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
      {/* Sculpted Basalt & Signal Orange Command Bar */}
      <div className="bg-basalt text-chalk border border-white/15 rounded-sm overflow-hidden mb-10 shadow-xl">
        <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
        <div className="p-5 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
            <label className="flex-1">
              <span className="sr-only">
                Search by brand, model, or chassis
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Filter ${totalModels} models by brand, model, or chassis (e.g., Revel, EKKO, AEONrv, Baja, Storyteller, Transit)…`}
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

          {/* Vehicle Type Filter Row */}
          <div className="flex flex-wrap items-center gap-2 mb-4 pb-4 border-b border-white/12">
            <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-champagne mr-2">
              Vehicle Wing:
            </span>
            {(
              [
                { id: "all", label: `All Rigs (${totalModels})` },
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

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
                  { id: "Truck", label: "Truck (F-350 / 5500)" },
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
                  { id: "all", label: `All (${totalModels})` },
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

          <p className="font-mono text-xs text-chalk/65 mt-4 pt-3.5 border-t border-white/12">
            SHOWING <strong className="text-champagne">{totalShown}</strong>{" "}
            {totalShown === 1 ? "MODEL" : "MODELS"} ACROSS{" "}
            <strong className="text-champagne">{filteredBrands.length}</strong>{" "}
            {filteredBrands.length === 1 ? "MANUFACTURER" : "MANUFACTURERS"}
          </p>
        </div>
      </div>

      {filteredBrands.length === 0 ? (
        <div className="bg-stone-card border border-ink/16 rounded-sm p-10 text-center my-8 shadow-xs">
          <p className="text-ink font-display font-extrabold uppercase text-2xl mb-2">
            No models match that filter combination.
          </p>
          <p className="text-ink-muted text-sm mb-5">
            Clear the vehicle wing, chassis, or search filter to browse the
            full {totalModels}-model ledger.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-3 font-display font-bold text-xs tracking-[0.18em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
          >
            Show All {totalModels} Models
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
            const partnerCompareId =
              m.id === "winnebago-revel"
                ? "storyteller-overland-mode"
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

                        {m.vehicleType === "crossover-truck" && (
                          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase px-2 py-0.5 border bg-signal/12 border-signal/50 text-signal-ink">
                            {VEHICLE_TYPE_LABELS["crossover-truck"]}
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
                            · {verifiedVan.drive} · Sleeps{" "}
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
