import type { SpecIconKind } from "@/lib/spec-telemetry";
export {
  getVerifiedTelemetry,
  type SpecIconKind,
  type VerifiedVanTelemetry,
} from "@/lib/spec-telemetry";

export function SpecIcon({
  kind,
  className = "w-3.5 h-3.5 shrink-0",
}: {
  kind: SpecIconKind;
  className?: string;
}) {
  switch (kind) {
    case "drive":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          className={className}
        >
          <rect x="1.5" y="2.5" width="3" height="4.5" rx="1" />
          <rect x="11.5" y="2.5" width="3" height="4.5" rx="1" />
          <rect x="1.5" y="9" width="3" height="4.5" rx="1" />
          <rect x="11.5" y="9" width="3" height="4.5" rx="1" />
          <path d="M4.5 4.75h7M4.5 11.25h7M8 4.75v6.5" strokeLinecap="round" />
        </svg>
      );
    case "winter":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          className={className}
        >
          <path
            d="M8 1.5v13M2.4 4.75l11.2 6.5M13.6 4.75l-11.2 6.5"
            strokeLinecap="round"
          />
          <circle cx="8" cy="8" r="1.6" />
        </svg>
      );
    case "sleeps":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          className={className}
        >
          <path
            d="M1.75 12.5V5.5M1.75 10.25h12.5V12.5M14.25 10.25V8a1.75 1.75 0 0 0-1.75-1.75H7.25v4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="4.5" cy="7.5" r="1.25" />
        </svg>
      );
    case "water":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          className={className}
        >
          <path
            d="M8 1.75C8 1.75 3.25 7.1 3.25 10.1a4.75 4.75 0 0 0 9.5 0C12.75 7.1 8 1.75 8 1.75Z"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "power":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          className={className}
        >
          <path
            d="M8.9 1.75L3.5 8.75h4.1l-.5 5.5 5.4-7H8.4l.5-5.5Z"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "garage":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          className={className}
        >
          <path
            d="M2 13.75V6.2L8 2.5l6 3.7v7.55M4.75 13.75V8.5h6.5v5.25M4.75 11h6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bath":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          className={className}
        >
          <path
            d="M4.5 13.5V4.75a2.25 2.25 0 0 1 4.5 0V6M7 6h4M7.75 8.5v1.25M9.75 8.5v1.25M8.75 11v1.25"
            strokeLinecap="round"
          />
        </svg>
      );
    case "price":
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          className={className}
        >
          <path
            d="M8 2v12M10.75 5.25c0-1.1-1.23-2-2.75-2s-2.75.9-2.75 2 1.1 1.75 2.75 2.15 2.75 1.05 2.75 2.25-1.23 2.1-2.75 2.1-2.75-.9-2.75-2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function SpecMeterBar({
  label,
  valueText,
  numericValue,
  maxValue,
  tone = "earth",
  surface = "dark",
  icon,
  badgeText,
  sublabel,
}: {
  label: string;
  valueText: string;
  numericValue: number | null;
  maxValue: number;
  tone?: "earth" | "forest";
  surface?: "dark" | "light";
  icon?: SpecIconKind;
  badgeText?: string;
  sublabel?: string;
}) {
  const pct =
    numericValue !== null && numericValue > 0 && maxValue > 0
      ? Math.min(100, Math.max(8, Math.round((numericValue / maxValue) * 100)))
      : 0;

  const isLight = surface === "light";

  const labelCls = isLight ? "text-charcoal-600" : "text-sand-400";
  const valueCls = isLight ? "text-charcoal-950" : "text-sand-100";
  const trackCls = isLight
    ? "bg-sand-200 border border-sand-300/80"
    : "bg-charcoal-950 border border-charcoal-700";

  const fillCls =
    tone === "forest"
      ? isLight
        ? "bg-forest-600"
        : "bg-forest-500"
      : isLight
        ? "bg-earth-700"
        : "bg-earth-500";

  const badgeCls = isLight
    ? "bg-forest-900/10 border border-forest-700/40 text-forest-800"
    : "bg-forest-900/60 border border-forest-700 text-forest-400";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 mb-1">
        <span
          className={`inline-flex items-center gap-1.5 font-display text-[10px] font-bold tracking-widest uppercase ${labelCls}`}
        >
          {icon && (
            <SpecIcon
              kind={icon}
              className={`w-3.5 h-3.5 ${
                isLight ? "text-earth-700" : "text-earth-400"
              }`}
            />
          )}
          <span>{label}</span>
        </span>
        <div className="flex items-center gap-1.5">
          {badgeText && (
            <span
              className={`px-1.5 py-0.5 rounded font-display text-[9px] font-bold tracking-wider uppercase shrink-0 ${badgeCls}`}
            >
              {badgeText}
            </span>
          )}
          <span className={`text-xs font-bold whitespace-nowrap ${valueCls}`}>
            {valueText}
          </span>
        </div>
      </div>

      <div className={`w-full h-2 rounded-full overflow-hidden ${trackCls}`}>
        {pct > 0 ? (
          <div
            className={`h-full rounded-full transition-all duration-300 ${fillCls}`}
            style={{ width: `${pct}%` }}
          />
        ) : (
          <div className="h-full w-full opacity-35 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(168,144,106,0.35)_4px,rgba(168,144,106,0.35)_8px)]" />
        )}
      </div>

      {sublabel && (
        <p
          className={`text-[11px] mt-1 leading-snug ${
            isLight ? "text-charcoal-600" : "text-sand-400"
          }`}
        >
          {sublabel}
        </p>
      )}
    </div>
  );
}

export function SpecPillRow({
  items,
  surface = "dark",
}: {
  items: { icon: SpecIconKind; label: string; highlight?: boolean }[];
  surface?: "dark" | "light";
}) {
  const isLight = surface === "light";

  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item, idx) => {
        const cls = item.highlight
          ? isLight
            ? "bg-forest-900/10 border-forest-700/40 text-forest-900"
            : "bg-forest-900/45 border-forest-700 text-forest-400"
          : isLight
            ? "bg-sand-100 border-sand-300 text-charcoal-800"
            : "bg-charcoal-900/90 border-charcoal-700 text-sand-200";

        const iconCls = item.highlight
          ? isLight
            ? "text-forest-700"
            : "text-forest-400"
          : isLight
            ? "text-earth-700"
            : "text-earth-400";

        return (
          <span
            key={`${item.icon}-${item.label}-${idx}`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold leading-none ${cls}`}
          >
            <SpecIcon kind={item.icon} className={`w-3.5 h-3.5 ${iconCls}`} />
            <span>{item.label}</span>
          </span>
        );
      })}
    </div>
  );
}
