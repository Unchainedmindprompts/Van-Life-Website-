export type SpecIconKind =
  | "drive"
  | "winter"
  | "sleeps"
  | "water"
  | "power"
  | "garage"
  | "price"
  | "bath";

export interface VerifiedVanTelemetry {
  batteryKwh: number | null;
  batteryShort: string;
  freshGal: number | null;
  freshShort: string;
  priceUsd: number | null;
  garageShort: string;
}

/**
 * Strictly ledger-traced numeric & short-label telemetry for visual fill bars.
 * AGM banks show usable ~50% DoD equivalent (~1.5–2.2 kWh) vs. 8.4–16.8 kWh lithium
 * so buyers immediately see why 51V lithium rigs run off-grid A/C and AGM rigs cannot.
 */
const VERIFIED_TELEMETRY_MAP: Record<string, VerifiedVanTelemetry> = {
  "thor-tellaro": {
    batteryKwh: 1.5,
    batteryShort: "Dual AGM",
    freshGal: 35,
    freshShort: "22–35 gal",
    priceUsd: 140560,
    garageShort: "20' 11\" L × 9' 6\" H",
  },
  "winnebago-solis": {
    batteryKwh: 1.5,
    batteryShort: "Dual AGM",
    freshGal: 20,
    freshShort: "20 gal",
    priceUsd: 156254,
    garageShort: "9' 0\"–9' 5\" H · Pop-Top",
  },
  "thor-sequence": {
    batteryKwh: 1.5,
    batteryShort: "Dual AGM",
    freshGal: 35,
    freshShort: "22–35 gal",
    priceUsd: 151060,
    garageShort: "20' 11\" L × 9' 6\" H",
  },
  "coachmen-nova": {
    batteryKwh: 2.2,
    batteryShort: "345 Ah AGM",
    freshGal: 27,
    freshShort: "27 gal",
    priceUsd: 178801,
    garageShort: "20' 11\" L × 9' 4\" H",
  },
  "winnebago-travato": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh Li",
    freshGal: 18,
    freshShort: "18 gal",
    priceUsd: 183783,
    garageShort: "21' 0\" L × 9' 4\" H",
  },
  "storyteller-overland-mode": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh Li",
    freshGal: 37,
    freshShort: "37 gal",
    priceUsd: 192206,
    garageShort: "20' 0\" L × 10' 0\" H",
  },
  "winnebago-revel": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh Power MAX",
    freshGal: 21,
    freshShort: "21 gal",
    priceUsd: 223495,
    garageShort: "19' 7\" L × 10' 0\" H",
  },
  "coachmen-galleria": {
    batteryKwh: 2.1,
    batteryShort: "330 Ah AGM",
    freshGal: 26,
    freshShort: "26 gal",
    priceUsd: 236822,
    garageShort: "24' 3\" L × 9' 6\" H",
  },
  "grech-terreno": {
    batteryKwh: 16.8,
    batteryShort: "16.8 kWh 51V",
    freshGal: 26,
    freshShort: "26 gal",
    priceUsd: 290400,
    garageShort: "22' 0\" L × 10' 1\" H",
  },
  "airstream-interstate-24glx": {
    batteryKwh: 10.3,
    batteryShort: "10.3 kWh Li",
    freshGal: 23,
    freshShort: "23 gal",
    priceUsd: 312600,
    garageShort: "24' 9\" L × 9' 9\" H",
  },
  "remote-vans-t45": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh 51V",
    freshGal: 30,
    freshShort: "30 gal",
    priceUsd: 174900,
    garageShort: "20' 0\" L · 12-ft Door",
  },
  "remote-vans-friday": {
    batteryKwh: 16.8,
    batteryShort: "16.8 kWh 51V",
    freshGal: 30,
    freshShort: "30 gal",
    priceUsd: 194900,
    garageShort: "20.8 ft · 12-ft Door",
  },
  "remote-vans-oasis": {
    batteryKwh: 16.8,
    batteryShort: "16.8 kWh 51V",
    freshGal: 30,
    freshShort: "30 gal",
    priceUsd: 224900,
    garageShort: "20.0 ft · 9.5\" Clr",
  },
  "remote-vans-aegis": {
    batteryKwh: 16.8,
    batteryShort: "16.8 kWh 51V",
    freshGal: 30,
    freshShort: "30 gal",
    priceUsd: 247900,
    garageShort: "21.5 ft · 12-ft Door",
  },
  "thor-palladium": {
    batteryKwh: 5.1,
    batteryShort: "400Ah Li",
    freshGal: 23,
    freshShort: "23 gal",
    priceUsd: 189560,
    garageShort: "19' 8\" L × 10' 4\" H",
  },
  "pleasure-way-ontour-22": {
    batteryKwh: 5.9,
    batteryShort: "460Ah Eco-Ion",
    freshGal: 28.2,
    freshShort: "28.2 gal",
    priceUsd: 207995,
    garageShort: "21' 10\" L × 10' 0\" H",
  },
  "grand-design-lineage-vt": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh 51V",
    freshGal: 34,
    freshShort: "34 gal",
    priceUsd: 208813,
    garageShort: "20' 11\" L × 9' 11\"–10' 2\" H",
  },
  "entegra-expanse": {
    batteryKwh: 1.8,
    batteryShort: "AGM (48V Opt)",
    freshGal: 26,
    freshShort: "26 gal",
    priceUsd: 213713,
    garageShort: "22' 0\" L × 10' 0\" H",
  },
  "coachmen-beyond": {
    batteryKwh: 2.0,
    batteryShort: "AGM (Li3 Opt)",
    freshGal: 27,
    freshShort: "27 gal",
    priceUsd: 215000,
    garageShort: "22' 2\" L × 9' 11\" H",
  },
  "winnebago-ekko-22a": {
    batteryKwh: 4.1,
    batteryShort: "320Ah Li",
    freshGal: 50,
    freshShort: "50 gal",
    priceUsd: 215551,
    garageShort: "23' 0\" L × 10' 6\" H · 86.5\" W",
  },
  "winnebago-ekko-23b": {
    batteryKwh: 4.1,
    batteryShort: "320Ah Li (630 Opt)",
    freshGal: 50,
    freshShort: "50 gal",
    priceUsd: 250014,
    garageShort: "24' 6\" L × 10' 11\" H · 86.5\" W",
  },
  aeonrv: {
    batteryKwh: 5.12,
    batteryShort: "5.12 kWh 24V (15.4 Opt)",
    freshGal: 59,
    freshShort: "59 gal",
    priceUsd: 229500,
    garageShort: "22' 0\" L × ~10' H · R-15",
  },
  "tiffin-open-trail-25ao": {
    batteryKwh: 4.0,
    batteryShort: "310Ah Li + 4kW Gen",
    freshGal: 48,
    freshShort: "48 gal",
    priceUsd: 260379,
    garageShort: "25' 6\" L × 11' 2\" H · 84\" W",
  },
  "supertramp-paragon": {
    batteryKwh: 3.84,
    batteryShort: "300Ah Li (900 Opt)",
    freshGal: 40,
    freshShort: "40 gal",
    priceUsd: 199000,
    garageShort: "7' 0\" Int. H · Ext. Not Pub.",
  },
  "supertramp-megatron": {
    batteryKwh: null,
    batteryShort: "12V/24V (Ah Not Pub.)",
    freshGal: 60,
    freshShort: "Up to 60 gal",
    priceUsd: 495975,
    garageShort: "41\" Tires · Dim. Not Pub.",
  },
  "rossmonster-baja": {
    batteryKwh: 12.8,
    batteryShort: "1,000Ah Li (~12.8 kWh)",
    freshGal: 40,
    freshShort: "40 gal",
    priceUsd: 384979,
    garageShort: "23' 6\" L × 9' 11\" H · 85\" W",
  },
  "storyteller-gxv-hilt": {
    batteryKwh: 16.8,
    batteryShort: "16.8 kWh M-Power",
    freshGal: 120,
    freshShort: "120 gal",
    priceUsd: 505222,
    garageShort: "29' L × 12' 7\" H · 14-ft Door",
  },
  "used-winnebago-boldt": {
    batteryKwh: null,
    batteryShort: "Pure3 58V Li",
    freshGal: null,
    freshShort: "Inside-Cabin Bath",
    priceUsd: null,
    garageShort: "~24' · 12-ft Door",
  },
  "custom-sportsmobile-sprinter-170": {
    batteryKwh: null,
    batteryShort: "Per-Client Spec",
    freshGal: null,
    freshShort: "Per-Client Tanks",
    priceUsd: 164400,
    garageShort: "24' 2\" · 12-ft Door",
  },
};

export function getVerifiedTelemetry(modelId: string): VerifiedVanTelemetry {
  return (
    VERIFIED_TELEMETRY_MAP[modelId] ?? {
      batteryKwh: null,
      batteryShort: "Verify build sheet",
      freshGal: null,
      freshShort: "Verify build sheet",
      priceUsd: null,
      garageShort: "Measure exact rig",
    }
  );
}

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
