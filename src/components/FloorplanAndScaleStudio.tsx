"use client";

import { useState } from "react";
import type { FloorplanGeometry } from "@/lib/street-pricing";
import { VEHICLE_WING_LABELS } from "@/lib/vans";

type StudioTab = "floorplan" | "scale";
type CabinTimeMode = "day" | "night";
type SleeperHeightCheck = "standard" | "6ft0" | "6ft3";

function formatFtIn(inches: number): string {
  const ft = Math.floor(inches / 12);
  const rem = Math.round(inches % 12);
  return `${ft}' ${rem}"`;
}

export default function FloorplanAndScaleStudio({
  modelName,
  sleepsDisplay,
  geometry,
  embedded = false,
}: {
  modelName: string;
  sleepsDisplay: string;
  geometry: FloorplanGeometry;
  embedded?: boolean;
}) {
  const [tab, setTab] = useState<StudioTab>("floorplan");
  const [timeMode, setTimeMode] = useState<CabinTimeMode>("day");
  const [tallCheck, setTallCheck] = useState<SleeperHeightCheck>("standard");

  const requiredHeadroomInches =
    tallCheck === "6ft3" ? 76 : tallCheck === "6ft0" ? 73 : 70;
  const headroomStatus =
    geometry.interiorHeightInches === null
      ? "verify"
      : geometry.interiorHeightInches >= requiredHeadroomInches
        ? "pass"
        : "caution";

  // Standard US parking stall is 9 ft wide x 19 ft (228 in) long
  const STALL_LENGTH_IN = 228;
  const overhangInches = Math.max(0, geometry.lengthInches - STALL_LENGTH_IN);

  const doorChecks: { label: string; clearInches: number }[] = [
    { label: "8-Ft Home Door", clearInches: 92 },
    { label: "10-Ft Garage Door", clearInches: 118 },
    { label: "12-Ft RV Shop Bay", clearInches: 141 },
    { label: "14-Ft Commercial Bay", clearInches: 165 },
  ];

  // Proportional SVG shell length & width inside 640x240 viewBox
  const svgLen = Math.min(540, Math.max(360, Math.round(geometry.lengthInches * 1.42)));
  const svgWid = Math.min(168, Math.max(116, Math.round(geometry.widthInches * 1.56)));
  const x0 = Math.round((640 - svgLen) / 2);
  const y0 = Math.round((240 - svgWid) / 2);
  const cabW = geometry.wing === "super-c-4x4" ? 112 : 94;
  const coachX = x0 + cabW;
  const coachW = svgLen - cabW;

  return (
    <div
      className={
        embedded
          ? "bg-basalt text-chalk"
          : "mb-14 bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-2xl"
      }
    >
      {!embedded && <div className="h-[3px] w-full bg-signal" aria-hidden="true" />}
      <div className="p-5 sm:p-7">
        {/* Studio Header & Mode Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-white/14">
          <div>
            <p className="font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-champagne mb-1">
              Interactive Spatial &amp; Fitment Blueprint · {VEHICLE_WING_LABELS[geometry.wing]}
            </p>
            <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk leading-tight">
              {modelName} Cabin Architecture &amp; Scale Check
            </h3>
          </div>

          <div
            className="inline-flex bg-basalt-deep border border-white/16 rounded-sm p-1 self-start"
            role="tablist"
            aria-label="Spatial studio views"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "floorplan"}
              onClick={() => setTab("floorplan")}
              className={`px-3.5 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase rounded-xs transition-colors cursor-pointer ${
                tab === "floorplan"
                  ? "bg-signal text-chalk"
                  : "text-chalk/75 hover:text-chalk"
              }`}
            >
              01 · Day / Night Floorplan
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "scale"}
              onClick={() => setTab("scale")}
              className={`px-3.5 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase rounded-xs transition-colors cursor-pointer ${
                tab === "scale"
                  ? "bg-signal text-chalk"
                  : "text-chalk/75 hover:text-chalk"
              }`}
            >
              02 · Parking &amp; Shop Fit
            </button>
          </div>
        </div>

        {tab === "floorplan" ? (
          <div>
            {/* Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-chalk/65 mr-1">
                  Cabin Mode:
                </span>
                <button
                  type="button"
                  onClick={() => setTimeMode("day")}
                  aria-pressed={timeMode === "day"}
                  className={`px-3 py-1.5 font-mono text-xs font-bold uppercase rounded-xs border transition-colors cursor-pointer ${
                    timeMode === "day"
                      ? "bg-champagne text-basalt-deep border-champagne"
                      : "bg-basalt-deep text-chalk/80 border-white/16 hover:border-champagne"
                  }`}
                >
                  Day Lounge &amp; Gear
                </button>
                <button
                  type="button"
                  onClick={() => setTimeMode("night")}
                  aria-pressed={timeMode === "night"}
                  className={`px-3 py-1.5 font-mono text-xs font-bold uppercase rounded-xs border transition-colors cursor-pointer ${
                    timeMode === "night"
                      ? "bg-signal text-chalk border-signal"
                      : "bg-basalt-deep text-chalk/80 border-white/16 hover:border-signal"
                  }`}
                >
                  Night Sleep ({sleepsDisplay})
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-chalk/65 mr-1">
                  Headroom Check:
                </span>
                {(
                  [
                    { id: "standard", label: "5'10\" & Under" },
                    { id: "6ft0", label: "6'0\" Traveler" },
                    { id: "6ft3", label: "6'3\" Tall Check" },
                  ] as const
                ).map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setTallCheck(h.id)}
                    aria-pressed={tallCheck === h.id}
                    className={`px-2.5 py-1 font-mono text-[11px] font-semibold rounded-xs border transition-colors cursor-pointer ${
                      tallCheck === h.id
                        ? "bg-alpine/35 border-alpine-bright text-chalk"
                        : "bg-basalt-deep border-white/14 text-chalk/70 hover:text-chalk"
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Proportional Architectural Top-Down Blueprint SVG */}
            <div className="bg-basalt-deep border border-white/14 rounded-sm p-3 sm:p-4 mb-5">
              <svg
                viewBox="0 0 640 240"
                role="img"
                aria-label={`Top-down schematic layout for ${modelName} in ${timeMode} configuration`}
                className="w-full h-auto"
              >
                {/* Technical Grid Lines */}
                <g stroke="rgba(244,240,232,0.06)" strokeWidth="1">
                  <line x1="0" y1="60" x2="640" y2="60" />
                  <line x1="0" y1="120" x2="640" y2="120" />
                  <line x1="0" y1="180" x2="640" y2="180" />
                  <line x1="160" y1="0" x2="160" y2="240" />
                  <line x1="320" y1="0" x2="320" y2="240" />
                  <line x1="480" y1="0" x2="480" y2="240" />
                </g>

                {/* Optional Driver-Side Full-Wall Slide-Out Projection */}
                {geometry.hasSlideOut && (
                  <g>
                    <rect
                      x={coachX + 20}
                      y={y0 - 20}
                      width={Math.round(coachW * 0.62)}
                      height={22}
                      rx="3"
                      fill={timeMode === "night" ? "rgba(217,93,36,0.2)" : "rgba(212,180,131,0.16)"}
                      stroke="#D4B483"
                      strokeWidth="1.4"
                      strokeDasharray="4 2"
                    />
                    <text
                      x={coachX + 28}
                      y={y0 - 6}
                      fill="#D4B483"
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      SLIDE-OUT DEPLOYED (+18&quot; LIVING AISLE)
                    </text>
                  </g>
                )}

                {/* Outer Vehicle Hull (Front Left -> Rear Right) */}
                <rect
                  x={x0}
                  y={y0}
                  width={svgLen}
                  height={svgWid}
                  rx={geometry.wing === "class-b-van" ? 18 : 10}
                  fill="#161D21"
                  stroke="#D4B483"
                  strokeWidth="2"
                />

                {/* Front Cab / Hood Zone */}
                <rect
                  x={x0 + 4}
                  y={y0 + 6}
                  width={cabW - 8}
                  height={svgWid - 12}
                  rx="10"
                  fill="#0F1417"
                  stroke="rgba(244,240,232,0.22)"
                  strokeWidth="1.2"
                />
                {/* Swivel Driver & Passenger Seats */}
                <rect
                  x={x0 + cabW - 36}
                  y={y0 + 16}
                  width="24"
                  height="26"
                  rx="4"
                  fill="#1F282E"
                  stroke="#D4B483"
                  strokeWidth="1.1"
                />
                <rect
                  x={x0 + cabW - 36}
                  y={y0 + svgWid - 42}
                  width="24"
                  height="26"
                  rx="4"
                  fill="#1F282E"
                  stroke="#D4B483"
                  strokeWidth="1.1"
                />
                <text
                  x={x0 + 14}
                  y={y0 + svgWid / 2 + 3}
                  fill="#D4B483"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {geometry.wing === "super-c-4x4" ? "4x4 CAB" : "SWIVEL CAB"}
                </text>

                {/* Cab-Over Bunk Overlay in Night Mode */}
                {geometry.hasCabOverBunk && timeMode === "night" && (
                  <g>
                    <rect
                      x={x0 + 28}
                      y={y0 + 12}
                      width={cabW - 14}
                      height={svgWid - 24}
                      rx="6"
                      fill="rgba(217,93,36,0.28)"
                      stroke="#D95D24"
                      strokeWidth="1.5"
                    />
                    <text
                      x={x0 + 35}
                      y={y0 + svgWid / 2 + 3}
                      fill="#FAF8F4"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      CAB-OVER BERTH
                    </text>
                  </g>
                )}

                {/* Forward Lounge / Dinette & Galley Zone */}
                <rect
                  x={coachX + 4}
                  y={y0 + 10}
                  width={Math.round(coachW * 0.3)}
                  height={Math.round(svgWid * 0.42)}
                  rx="4"
                  fill={timeMode === "night" && geometry.bedLayout === "cabover-plus-dinette" ? "rgba(217,93,36,0.28)" : "#1F282E"}
                  stroke={timeMode === "night" && geometry.bedLayout === "cabover-plus-dinette" ? "#D95D24" : "rgba(244,240,232,0.28)"}
                  strokeWidth="1.2"
                />
                <text
                  x={coachX + 12}
                  y={y0 + 32}
                  fill="#F4F0E8"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {timeMode === "night" && geometry.bedLayout === "cabover-plus-dinette"
                    ? "DINETTE BERTH"
                    : "LOUNGE / WORK"}
                </text>

                {/* Galley Counter (Passenger / Lower Wall) */}
                <rect
                  x={coachX + 8}
                  y={y0 + svgWid - 44}
                  width={Math.round(coachW * 0.32)}
                  height="32"
                  rx="3"
                  fill="#1F282E"
                  stroke="#3B6B52"
                  strokeWidth="1.2"
                />
                <text
                  x={coachX + 16}
                  y={y0 + svgWid - 24}
                  fill="#A3D9B8"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  GALLEY &amp; FRIDGE
                </text>

                {/* Mid-Ship Bathroom Zone */}
                <rect
                  x={coachX + Math.round(coachW * 0.34)}
                  y={y0 + 10}
                  width={Math.round(coachW * 0.22)}
                  height={
                    geometry.bathKind === "dry-bath"
                      ? Math.round(svgWid * 0.54)
                      : Math.round(svgWid * 0.46)
                  }
                  rx="4"
                  fill="rgba(59,107,82,0.24)"
                  stroke="#5CA87E"
                  strokeWidth="1.4"
                  strokeDasharray={geometry.bathKind === "fold-away-bath" ? "4 2" : undefined}
                />
                <text
                  x={coachX + Math.round(coachW * 0.355)}
                  y={y0 + 30}
                  fill="#FAF8F4"
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {geometry.bathKind === "dry-bath"
                    ? "DRY BATH"
                    : geometry.bathKind === "pivoting-bath"
                      ? "PIVOT BATH"
                      : geometry.bathKind === "fold-away-bath"
                        ? "HALO SHOWER"
                        : "WET BATH"}
                </text>

                {/* Rear Sleeping / Gear Garage Zone */}
                {timeMode === "day" ? (
                  <g>
                    <rect
                      x={coachX + Math.round(coachW * 0.59)}
                      y={y0 + 10}
                      width={Math.round(coachW * 0.38)}
                      height={svgWid - 20}
                      rx="5"
                      fill="rgba(212,180,131,0.12)"
                      stroke="#D4B483"
                      strokeWidth="1.4"
                    />
                    {geometry.bedLayout === "twin-to-king" && (
                      <>
                        <rect
                          x={coachX + Math.round(coachW * 0.61)}
                          y={y0 + 14}
                          width={Math.round(coachW * 0.34)}
                          height={Math.round((svgWid - 44) / 2)}
                          rx="3"
                          fill="#1F282E"
                          stroke="rgba(244,240,232,0.28)"
                        />
                        <rect
                          x={coachX + Math.round(coachW * 0.61)}
                          y={y0 + svgWid - 14 - Math.round((svgWid - 44) / 2)}
                          width={Math.round(coachW * 0.34)}
                          height={Math.round((svgWid - 44) / 2)}
                          rx="3"
                          fill="#1F282E"
                          stroke="rgba(244,240,232,0.28)"
                        />
                      </>
                    )}
                    <text
                      x={coachX + Math.round(coachW * 0.62)}
                      y={y0 + svgWid / 2 + 3}
                      fill="#FAF8F4"
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      {geometry.hasRearGearGarage ? "GEAR GARAGE / BEDS" : "REAR SUITE"}
                    </text>
                  </g>
                ) : (
                  <g>
                    <rect
                      x={coachX + Math.round(coachW * 0.58)}
                      y={y0 + 10}
                      width={Math.round(coachW * 0.39)}
                      height={svgWid - 20}
                      rx="6"
                      fill="rgba(217,93,36,0.28)"
                      stroke="#D95D24"
                      strokeWidth="1.8"
                    />
                    <text
                      x={coachX + Math.round(coachW * 0.61)}
                      y={y0 + svgWid / 2 - 2}
                      fill="#FAF8F4"
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      PRIMARY SLEEPING
                    </text>
                    <text
                      x={coachX + Math.round(coachW * 0.61)}
                      y={y0 + svgWid / 2 + 12}
                      fill="#F4F0E8"
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      SLEEPS {sleepsDisplay.toUpperCase().slice(0, 18)}
                    </text>
                  </g>
                )}

                {/* Pop-Top Indicator */}
                {geometry.hasPopTopOption && timeMode === "night" && (
                  <g>
                    <rect
                      x={coachX + Math.round(coachW * 0.16)}
                      y={y0 + Math.round(svgWid * 0.32)}
                      width={Math.round(coachW * 0.42)}
                      height={Math.round(svgWid * 0.36)}
                      rx="4"
                      fill="rgba(212,180,131,0.2)"
                      stroke="#D4B483"
                      strokeDasharray="3 2"
                    />
                    <text
                      x={coachX + Math.round(coachW * 0.19)}
                      y={y0 + Math.round(svgWid * 0.53)}
                      fill="#D4B483"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      ROOF POP-TOP LOFT
                    </text>
                  </g>
                )}

                {/* Dimension Callouts */}
                <text
                  x="320"
                  y="230"
                  textAnchor="middle"
                  fill="#D4B483"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  LENGTH: {geometry.lengthLabel} · BODY WIDTH: {geometry.widthLabel} · STANDING HEIGHT: {geometry.interiorHeightLabel}
                </text>
              </svg>
            </div>

            {/* 4 Spatial Takeaways Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-basalt-deep border border-white/12 rounded-xs p-3.5">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/60 mb-1">
                  Active Bed Zone
                </span>
                <strong className="block font-display uppercase text-base text-chalk">
                  {timeMode === "day" ? geometry.bedDayLabel : geometry.bedNightLabel}
                </strong>
              </div>
              <div className="bg-basalt-deep border border-white/12 rounded-xs p-3.5">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/60 mb-1">
                  Bathroom Architecture
                </span>
                <strong className="block font-display uppercase text-base text-chalk">
                  {geometry.bathLabel}
                </strong>
              </div>
              <div className="bg-basalt-deep border border-white/12 rounded-xs p-3.5">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/60 mb-1">
                  Body Width &amp; Slides
                </span>
                <strong className="block font-display uppercase text-base text-chalk">
                  {geometry.widthLabel} · {geometry.hasSlideOut ? "1 Slide-Out" : "Zero-Slide"}
                </strong>
              </div>
              <div
                className={`border rounded-xs p-3.5 ${
                  headroomStatus === "pass"
                    ? "bg-alpine/20 border-alpine-bright/50"
                    : headroomStatus === "caution"
                      ? "bg-signal/20 border-signal"
                      : "bg-basalt-deep border-white/12"
                }`}
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/70 mb-1">
                  Standing Headroom ({geometry.interiorHeightLabel})
                </span>
                <strong className="block font-display uppercase text-base text-chalk">
                  {headroomStatus === "pass"
                    ? "Comfortable Upright Clearance"
                    : headroomStatus === "caution"
                      ? "Tight Under Roof A/C Shroud"
                      : "Verify Physical Cabin Height"}
                </strong>
              </div>
            </div>
          </div>
        ) : (
          /* ─── Tab 2: Real-World Parking Stall & Garage Door Scale Visualizer ─── */
          <div className="space-y-5">
            <div className="bg-basalt-deep border border-white/14 rounded-sm p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-champagne">
                  19-Ft Standard Parking Stall Fit ({geometry.lengthLabel} Rig vs. 19&apos; 0&quot; Line)
                </span>
                <span
                  className={`font-mono text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-xs ${
                    overhangInches === 0
                      ? "bg-alpine/35 text-alpine-bright border border-alpine-bright/50"
                      : overhangInches <= 54
                        ? "bg-champagne/20 text-champagne border border-champagne/45"
                        : "bg-signal/25 text-chalk border border-signal"
                  }`}
                >
                  {overhangInches === 0
                    ? "Fits Single Standard Stall"
                    : `+${formatFtIn(overhangInches)} Past 19-Ft Stall Line`}
                </span>
              </div>

              {/* Visual Bar Meter vs 19-ft and 32-ft Max */}
              <div className="relative h-9 bg-basalt border border-white/14 rounded-xs overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-alpine to-signal/85 transition-all duration-300 flex items-center pl-3"
                  style={{
                    width: `${Math.min(100, Math.round((geometry.lengthInches / 400) * 100))}%`,
                  }}
                >
                  <span className="font-mono text-[11px] font-bold text-chalk whitespace-nowrap">
                    {modelName}: {geometry.lengthLabel}
                  </span>
                </div>
                <div
                  className="absolute top-0 bottom-0 border-r-2 border-dashed border-champagne"
                  style={{ left: `${Math.round((STALL_LENGTH_IN / 400) * 100)}%` }}
                  title="19-Ft Standard Parking Space"
                />
              </div>
              <div className="flex justify-between font-mono text-[10px] text-chalk/60 mt-1.5">
                <span>0 ft (Bumper)</span>
                <span className="text-champagne">19 ft Standard National Park / Grocery Stall</span>
                <span>33 ft</span>
              </div>
            </div>

            {/* 4 Overhead Door Clearance Cards */}
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-champagne mb-3">
                Overhead Garage &amp; RV Shop Door Matrix (Rig Roof: {geometry.exteriorHeightLabel})
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {doorChecks.map((door) => {
                  const h = geometry.exteriorHeightInches;
                  const fits = h !== null ? h <= door.clearInches : null;
                  return (
                    <div
                      key={door.label}
                      className={`p-3.5 rounded-xs border ${
                        fits === true
                          ? "bg-alpine/20 border-alpine-bright/55"
                          : fits === false
                            ? "bg-basalt-deep border-white/14 opacity-85"
                            : "bg-basalt-deep border-champagne/40"
                      }`}
                    >
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-chalk/70 mb-1">
                        {door.label}
                      </span>
                      <strong
                        className={`block font-display uppercase text-lg ${
                          fits === true
                            ? "text-alpine-bright"
                            : fits === false
                              ? "text-signal"
                              : "text-champagne"
                        }`}
                      >
                        {fits === true
                          ? "PASS · CLEARS"
                          : fits === false
                            ? "TOO TALL"
                            : "MEASURE RIG"}
                      </strong>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
