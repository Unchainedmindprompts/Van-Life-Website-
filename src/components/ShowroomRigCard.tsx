import Link from "next/link";
import type { VanModel } from "@/lib/vans";
import { formatVanName } from "@/lib/vans";
import type { ModelPageContent } from "@/lib/model-pages";
import type { VerifiedVanTelemetry } from "@/lib/spec-telemetry";
import { getPayloadProfile } from "@/lib/payload-calculator";
import VanVisualHeader, {
  resolveVanVisualSpec,
} from "@/components/VanVisualHeader";
import { SpecMeterBar } from "@/components/SpecTelemetry";
import SaveToGarageButton from "@/components/garage/SaveToGarageButton";

export interface ShowroomRigCardProps {
  van: VanModel;
  content: ModelPageContent;
  telemetry: VerifiedVanTelemetry;
  surface?: "light" | "dark";
}

function shortWinterBadge(rating: VanModel["winterRating"]): {
  value: string;
  isFourSeason: boolean;
} {
  switch (rating) {
    case "Four-season":
      return { value: "4-SEASON", isFourSeason: true };
    case "Extended season":
      return { value: "EXT. SEASON", isFourSeason: false };
    case "Cold-capable":
      return { value: "COLD-READY", isFourSeason: false };
    default:
      return { value: "3-SEASON", isFourSeason: false };
  }
}

function shortChassisTag(van: VanModel): string {
  const c = van.chassis.toLowerCase();
  if (c.includes("ram 5500")) return "RAM 5500 · 4X4";
  if (c.includes("f-550")) return "FORD F-550 · 4X4";
  if (c.includes("f-350")) return "FORD F-350 · 4X4";
  if (c.includes("sprinter") && c.includes("cutaway"))
    return "SPRINTER 3500 · AWD";
  if (c.includes("transit") && c.includes("cutaway"))
    return "TRANSIT CUTAWAY · AWD";
  if (c.includes("sprinter") && (c.includes("170") || c.includes("3500")))
    return `SPRINTER 170 · ${van.drive.toUpperCase()}`;
  if (c.includes("sprinter")) return `SPRINTER 144 · ${van.drive.toUpperCase()}`;
  if (c.includes("transit")) return `FORD TRANSIT · ${van.drive.toUpperCase()}`;
  if (c.includes("promaster")) return "RAM PROMASTER · FWD";
  return `${van.chassis.split("·")[0]?.trim().toUpperCase() ?? "CHASSIS"} · ${van.drive.toUpperCase()}`;
}

export default function ShowroomRigCard({
  van,
  content,
  telemetry,
  surface = "light",
}: ShowroomRigCardProps) {
  const isLight = surface === "light";
  const displayName = formatVanName(van.maker, van.name);
  const payload = getPayloadProfile(van.id);
  const visualSpec = resolveVanVisualSpec(van.id, van.chassis);
  const winter = shortWinterBadge(van.winterRating);
  const isCrossover = van.vehicleType === "crossover-truck";

  const occcNumeral = payload?.publishedOcccLbs
    ? `${payload.publishedOcccLbs.toLocaleString("en-US")} LB`
    : payload
      ? `~${payload.defaultStickerOcccLbs.toLocaleString("en-US")} LB`
      : "VERIFY VIN";
  const occcSub = payload?.publishedOcccLbs
    ? "Published Payload"
    : "Est. Sticker OCCC";

  const cardShellCls = isLight
    ? "bg-stone-card border border-ink/14 text-ink shadow-[0_12px_34px_rgba(22,28,31,0.07)] hover:shadow-[0_20px_46px_rgba(22,28,31,0.13)] hover:border-ink/35"
    : "bg-basalt border border-white/14 text-chalk shadow-[0_16px_40px_rgba(0,0,0,0.38)] hover:border-champagne/55";

  const cellBorderCls = isLight ? "border-ink/12" : "border-white/12";
  const labelMutedCls = isLight ? "text-ink-muted" : "text-chalk/60";
  const numeralCls = isLight ? "text-ink" : "text-chalk";

  return (
    <article
      className={`group rounded-sm overflow-hidden flex flex-col h-full transition-[box-shadow,border-color] duration-300 ${cardShellCls}`}
    >
      {/* Sculpted Basalt-Obsidian Architectural Crown + 3px Signal Orange Accent Bar */}
      <div className="bg-basalt text-chalk">
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-signal transition-transform duration-500 origin-left"
        />
        <div className="px-5 pt-4 pb-3.5 flex items-start justify-between gap-3 border-b border-white/12">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-champagne">
                {shortChassisTag(van)}
              </span>
              <span className="text-white/25 font-mono text-[10px]">/</span>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-chalk/65">
                MY{content.ledger.modelYear}
              </span>
            </div>
            <Link
              href={`/models/${van.id}`}
              className="block font-display font-extrabold uppercase text-2xl sm:text-[1.65rem] leading-[0.98] tracking-tight text-chalk group-hover:text-champagne transition-colors"
            >
              {displayName}
            </Link>
          </div>

          <div className="text-right shrink-0">
            <span className="block font-mono text-[9px] tracking-[0.18em] uppercase text-chalk/55">
              Verified Base
            </span>
            <span className="block font-mono font-bold text-sm sm:text-base text-champagne whitespace-nowrap mt-0.5">
              {van.priceRange}
            </span>
          </div>
        </div>
      </div>

      {/* Visual Photo / Scale Blueprint Stage */}
      <Link
        href={`/models/${van.id}`}
        aria-label={`View verified engineering dossier for ${displayName}`}
        className="block relative overflow-hidden border-b border-black/15"
      >
        <VanVisualHeader
          modelId={van.id}
          fallbackChassis={van.chassis}
          aspect="16/10"
        />
      </Link>

      {/* Showroom Body: Clean Tagline + 4 Monumental Cockpit Numerals */}
      <div className="p-5 flex flex-col flex-1">
        <p
          className={`text-sm leading-relaxed line-clamp-2 mb-4 ${
            isLight ? "text-ink-muted" : "text-chalk/80"
          }`}
        >
          {content.tagline}
        </p>

        {/* 2x2 Monumental Cockpit Numerals Grid */}
        <div
          className={`grid grid-cols-2 border ${cellBorderCls} rounded-xs overflow-hidden mb-4 ${
            isLight ? "bg-chalk/55" : "bg-basalt-deep/65"
          }`}
        >
          {/* Cell 1: Real Payload / OCCC */}
          <div className={`p-3 border-b border-r ${cellBorderCls}`}>
            <div className="flex items-center justify-between gap-1 mb-0.5">
              <span
                className={`font-mono text-[9px] font-semibold tracking-[0.16em] uppercase ${labelMutedCls}`}
              >
                {occcSub}
              </span>
              <span
                className={`font-mono text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.2 rounded-xs ${
                  isLight
                    ? "bg-alpine/12 text-alpine"
                    : "bg-alpine/30 text-alpine-bright"
                }`}
              >
                OCCC
              </span>
            </div>
            <span
              className={`block font-display font-extrabold text-2xl leading-none tracking-tight ${numeralCls}`}
            >
              {occcNumeral}
            </span>
          </div>

          {/* Cell 2: Lithium / House Power */}
          <div className={`p-3 border-b ${cellBorderCls}`}>
            <span
              className={`block font-mono text-[9px] font-semibold tracking-[0.16em] uppercase mb-0.5 ${labelMutedCls}`}
            >
              House Power
            </span>
            <span
              className={`block font-display font-extrabold text-2xl leading-none tracking-tight truncate ${numeralCls}`}
            >
              {telemetry.batteryShort}
            </span>
          </div>

          {/* Cell 3: Four-Season Rating */}
          <div className={`p-3 border-r ${cellBorderCls}`}>
            <span
              className={`block font-mono text-[9px] font-semibold tracking-[0.16em] uppercase mb-0.5 ${labelMutedCls}`}
            >
              Thermal Grade
            </span>
            <span
              className={`block font-display font-extrabold text-xl sm:text-2xl leading-none tracking-tight ${
                winter.isFourSeason
                  ? isLight
                    ? "text-alpine"
                    : "text-alpine-bright"
                  : numeralCls
              }`}
            >
              {winter.value}
            </span>
          </div>

          {/* Cell 4: Exterior Footprint & Shop Door */}
          <div className="p-3">
            <span
              className={`block font-mono text-[9px] font-semibold tracking-[0.16em] uppercase mb-0.5 ${labelMutedCls}`}
            >
              Length · {visualSpec.garageRefFeet}-Ft Door
            </span>
            <span
              className={`block font-display font-extrabold text-xl sm:text-2xl leading-none tracking-tight truncate ${numeralCls}`}
            >
              {visualSpec.lengthLabel}
            </span>
          </div>
        </div>

        {/* Collapsible 100% Server-Rendered Engineering & Payload Cockpit Drawer */}
        <details
          className={`cockpit-drawer rounded-xs border ${cellBorderCls} mb-4 ${
            isLight ? "bg-chalk/80" : "bg-basalt-deep/80"
          }`}
        >
          <summary
            className={`cursor-pointer select-none px-3.5 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors ${
              isLight
                ? "text-ink hover:text-signal-ink"
                : "text-champagne hover:text-chalk"
            }`}
          >
            <span>Open Engineering &amp; Payload Cockpit</span>
            <span
              aria-hidden="true"
              className="cockpit-plus inline-block font-mono text-base leading-none text-signal transition-transform duration-200"
            >
              +
            </span>
          </summary>

          <div
            className={`px-3.5 pb-4 pt-3 border-t ${cellBorderCls} space-y-3 text-xs`}
          >
            <SpecMeterBar
              label="Fresh Water Tank"
              icon="water"
              valueText={telemetry.freshShort}
              numericValue={telemetry.freshGal}
              maxValue={isCrossover ? 120 : 40}
              tone="forest"
              surface={surface}
            />
            <SpecMeterBar
              label="Verified Base MSRP"
              icon="price"
              valueText={van.priceRange}
              numericValue={telemetry.priceUsd}
              maxValue={isCrossover ? 510000 : 315000}
              tone="earth"
              surface={surface}
            />

            <dl
              className={`grid grid-cols-2 gap-2 pt-2 border-t ${cellBorderCls} font-mono text-[11px]`}
            >
              <div>
                <dt className={labelMutedCls}>GVWR Ceiling</dt>
                <dd className={`font-semibold ${numeralCls}`}>
                  {payload?.gvwrDisplay ?? "See dossier"}
                </dd>
              </div>
              <div>
                <dt className={labelMutedCls}>Full Water Mass</dt>
                <dd className={`font-semibold ${numeralCls}`}>
                  {payload && payload.fullFreshWaterLbs > 0
                    ? `${payload.fullFreshWaterLbs} lbs (@ 8.34 lb/gal)`
                    : "Varies by tank"}
                </dd>
              </div>
              <div>
                <dt className={labelMutedCls}>Bathroom</dt>
                <dd className={`font-semibold ${numeralCls}`}>
                  {van.bathroom}
                </dd>
              </div>
              <div>
                <dt className={labelMutedCls}>Sleeping Berths</dt>
                <dd className={`font-semibold ${numeralCls}`}>
                  Sleeps{" "}
                  {van.sleepsMax > van.sleepingCapacity
                    ? `${van.sleepingCapacity}–${van.sleepsMax}`
                    : van.sleepingCapacity}
                </dd>
              </div>
            </dl>

            {payload && (
              <p
                className={`text-[11px] leading-relaxed ${
                  isLight ? "text-ink-muted" : "text-chalk/70"
                }`}
              >
                <strong className={numeralCls}>Payload Audit:</strong>{" "}
                {payload.publishedOcccNote ?? payload.typicalOcccBandNote}
              </p>
            )}

            <p
              className={`text-[11px] leading-relaxed ${
                isLight ? "text-ink-muted" : "text-chalk/70"
              }`}
            >
              <strong className={numeralCls}>Winter Plumbing:</strong>{" "}
              {van.winterNote}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <Link
                href={`/systems/payload-calculator?model=${van.id}`}
                className={`font-mono text-[10px] font-semibold tracking-wider uppercase underline ${
                  isLight
                    ? "text-signal-ink hover:text-ink"
                    : "text-champagne hover:text-chalk"
                }`}
              >
                Test Passenger &amp; Gear Weight &rarr;
              </Link>
              <span className={`font-mono text-[10px] ${labelMutedCls}`}>
                Verified {van.verifiedDate}
              </span>
            </div>
          </div>
        </details>

        {/* Bottom Showroom CTA Row */}
        <div
          className={`mt-auto pt-3.5 border-t ${cellBorderCls} flex flex-wrap items-center justify-between gap-2.5`}
        >
          <SaveToGarageButton
            modelId={van.id}
            surface={surface}
            size="sm"
            label="Save Rig"
            savedLabel="In Garage"
            showOpenLink
          />
          <Link
            href={`/models/${van.id}`}
            className={`inline-flex items-center gap-1.5 font-display font-bold text-sm tracking-[0.16em] uppercase whitespace-nowrap transition-colors ${
              isLight
                ? "text-signal-ink hover:text-ink"
                : "text-champagne hover:text-chalk"
            }`}
          >
            <span>Explore Dossier</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
