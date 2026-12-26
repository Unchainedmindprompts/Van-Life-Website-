import { getFactAttr } from "./fact-ledgers";
import { vans } from "./vans";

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

interface TelemetryDisplayOverride {
  batteryKwh: number | null;
  batteryShort: string;
  garageShort: string;
  /** Only set when multi-floorplan or range strings cannot parse cleanly from `data/facts/*.json`. */
  freshGal?: number | null;
  freshShort?: string;
  /** Only set for non-catalog reference benchmarks not in `vans.ts`. */
  priceUsd?: number | null;
}

const VAN_BY_ID = new Map(vans.map((van) => [van.id, van]));

/**
 * Compact display-bar overrides layered onto canonical `vans.ts` (`priceFrom`)
 * and `data/facts/*.json` (`freshWaterGal` / `freshWaterCapacity`).
 * AGM banks show usable ~50% DoD equivalent (~1.5–2.2 kWh) vs. 8.4–16.8 kWh lithium
 * so buyers immediately see why 51V lithium rigs run off-grid A/C and AGM rigs cannot.
 */
const TELEMETRY_DISPLAY_OVERRIDES: Record<string, TelemetryDisplayOverride> = {
  "thor-tellaro": {
    batteryKwh: 1.5,
    batteryShort: "Dual AGM",
    freshGal: 35,
    freshShort: "22–35 gal",
    garageShort: "20' 11\" L × 9' 6\" H",
  },
  "winnebago-solis": {
    batteryKwh: 1.5,
    batteryShort: "Dual AGM",
    garageShort: "9' 0\"–9' 5\" H · Pop-Top",
  },
  "thor-sequence": {
    batteryKwh: 1.5,
    batteryShort: "Dual AGM",
    freshGal: 35,
    freshShort: "22–35 gal",
    garageShort: "20' 11\" L × 9' 6\" H",
  },
  "coachmen-nova": {
    batteryKwh: 2.2,
    batteryShort: "345 Ah AGM",
    garageShort: "20' 11\" L × 9' 4\" H",
  },
  "winnebago-travato": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh Li",
    garageShort: "21' 0\" L × 9' 4\" H",
  },
  "storyteller-overland-mode": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh Li",
    garageShort: "20' 0\" L × 10' 0\" H",
  },
  "winnebago-revel": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh Power MAX",
    garageShort: "19' 7\" L × 10' 0\" H",
  },
  "coachmen-galleria": {
    batteryKwh: 2.1,
    batteryShort: "330 Ah AGM",
    garageShort: "24' 3\" L × 9' 6\" H",
  },
  "grech-terreno": {
    batteryKwh: 16.8,
    batteryShort: "16.8 kWh 51V",
    garageShort: "22' 10\" L × 10' 1\" H",
  },
  "airstream-interstate-24glx": {
    batteryKwh: 10.3,
    batteryShort: "10.3 kWh Li",
    garageShort: "24' 9\" L × 9' 9\" H",
  },
  "remote-vans-t45": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh 51V",
    garageShort: "20' 0\" L · 12-ft Door",
  },
  "remote-vans-friday": {
    batteryKwh: 16.8,
    batteryShort: "16.8 kWh 51V",
    garageShort: "20.8 ft · 12-ft Door",
  },
  "remote-vans-oasis": {
    batteryKwh: 16.8,
    batteryShort: "16.8 kWh 51V",
    garageShort: "20.0 ft · 9.5\" Clr",
  },
  "remote-vans-aegis": {
    batteryKwh: 16.8,
    batteryShort: "16.8 kWh 51V",
    garageShort: "21.5 ft · 12-ft Door",
  },
  "thor-palladium": {
    batteryKwh: 5.1,
    batteryShort: "400Ah Li",
    garageShort: "19' 8\" L × 10' 4\" H",
  },
  "pleasure-way-ontour-22": {
    batteryKwh: 5.9,
    batteryShort: "460Ah Eco-Ion",
    garageShort: "21' 10\" L × 10' 0\" H",
  },
  "grand-design-lineage-vt": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh 51V",
    garageShort: "20' 11\" L × 9' 11\"–10' 2\" H",
  },
  "entegra-expanse": {
    batteryKwh: 1.8,
    batteryShort: "AGM (48V Opt)",
    garageShort: "22' 0\" L × 10' 0\" H",
  },
  "coachmen-beyond": {
    batteryKwh: 2.0,
    batteryShort: "AGM (Li3 Opt)",
    garageShort: "22' 2\" L × 9' 11\" H",
  },
  "winnebago-ekko-22a": {
    batteryKwh: 4.1,
    batteryShort: "320Ah Li",
    garageShort: "23' 0\" L × 10' 6\" H · 86.5\" W",
  },
  "winnebago-ekko-23b": {
    batteryKwh: 4.1,
    batteryShort: "320Ah Li (630 Opt)",
    garageShort: "24' 6\" L × 10' 11\" H · 86.5\" W",
  },
  aeonrv: {
    batteryKwh: 5.12,
    batteryShort: "5.12 kWh 24V (15.4 Opt)",
    garageShort: "22' 0\" L × ~10' H · R-15",
  },
  "aeonrv-ext": {
    batteryKwh: 10.24,
    batteryShort: "10.24 kWh 24V (15.4 Opt)",
    garageShort: "23' 6\" L × ~10' H · R-15",
  },
  "tiffin-open-trail-25ao": {
    batteryKwh: 4.0,
    batteryShort: "310Ah Li + 4kW Gen",
    garageShort: "25' 6\" L × 11' 2\" H · 84\" W",
  },
  "supertramp-paragon": {
    batteryKwh: 3.84,
    batteryShort: "300Ah Li (900 Opt)",
    garageShort: "7' 0\" Int. H · Ext. Not Pub.",
  },
  "supertramp-megatron": {
    batteryKwh: null,
    batteryShort: "12V/24V (Ah Not Pub.)",
    freshGal: 60,
    freshShort: "Up to 60 gal",
    garageShort: "41\" Tires · Dim. Not Pub.",
  },
  "rossmonster-baja": {
    batteryKwh: 12.8,
    batteryShort: "1,000Ah Li (~12.8 kWh)",
    garageShort: "23' 6\" L × 9' 11\" H · 85\" W",
  },
  "storyteller-gxv-hilt": {
    batteryKwh: 16.8,
    batteryShort: "16.8 kWh M-Power",
    garageShort: "29' L × 12' 7\" H · 14-ft Door",
  },
  "entegra-condor-22t": {
    batteryKwh: 3.9,
    batteryShort: "3.9 kWh Li",
    garageShort: "23' 5\" L × 11' 1\" H · 85\" W",
  },
  "entegra-condor-23s": {
    batteryKwh: 3.9,
    batteryShort: "3.9 kWh Li",
    garageShort: "25' 2\" L × 11' 3\" H · 85\" W",
  },
  "jayco-granite-ridge-22t": {
    batteryKwh: 3.9,
    batteryShort: "3.9 kWh Li",
    garageShort: "23' 5\" L × 11' 1\" H · 85\" W",
  },
  "entegra-accolade-xt-29t": {
    batteryKwh: 1.8,
    batteryShort: "Dual 6V + 6kW Gen",
    garageShort: "29' 10\" L × 12' 6\" H · 14-ft Door",
  },
  "jayco-seneca-xt-29t": {
    batteryKwh: 1.8,
    batteryShort: "Dual 6V + 6kW Gen",
    garageShort: "29' 10\" L × 12' 6\" H · 14-ft Door",
  },
  "dynamax-isata-5-28ss-4x4": {
    batteryKwh: 5.1,
    batteryShort: "AGM / 400Ah+ Xplorer Li",
    garageShort: "31' 2\" L × 12' 4\" H · 14-ft Door",
  },
  "rugged-mountain-denali-3s": {
    batteryKwh: 4.02,
    batteryShort: "314Ah Li (1,570 Opt)",
    garageShort: "9' 6\" Box · 14-ft Mounted Door",
  },
  "winnebago-arka-20z": {
    batteryKwh: 8.4,
    batteryShort: "8.4 kWh 51V (16.8 Opt)",
    garageShort: "26' 7\" L × 11' 9\" H · 12-ft Door",
  },
  "rugged-mountain-x12-x14": {
    batteryKwh: 4.02,
    batteryShort: "314Ah Li + 1.2–1.6kW Solar",
    garageShort: "8' 6\" Box · 14-ft Mounted Door",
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

function resolveLedgerFreshGal(slug: string): number | null {
  const attr = getFactAttr(slug, "freshWaterGal", "freshWaterCapacity");
  if (!attr || attr.status === "not-published") return null;
  if (typeof attr.value === "number" && Number.isFinite(attr.value)) {
    return attr.value;
  }
  const m = String(attr.value).match(/^(\d+(?:\.\d+)?)\s*(?:gal)?$/i);
  if (!m) return null;
  const parsed = Number.parseFloat(m[1]);
  return Number.isFinite(parsed) ? parsed : null;
}

const VERIFIED_TELEMETRY_MAP: Record<string, VerifiedVanTelemetry> =
  Object.fromEntries(
    Object.entries(TELEMETRY_DISPLAY_OVERRIDES).map(([id, override]) => {
      const van = VAN_BY_ID.get(id);
      const ledgerFresh = resolveLedgerFreshGal(id);
      const freshGal =
        override.freshGal !== undefined ? override.freshGal : ledgerFresh;
      const freshShort =
        override.freshShort ??
        (freshGal !== null ? `${freshGal} gal` : "Verify build sheet");
      const priceUsd =
        override.priceUsd !== undefined
          ? override.priceUsd
          : (van?.priceFrom ?? null);

      return [
        id,
        {
          batteryKwh: override.batteryKwh,
          batteryShort: override.batteryShort,
          freshGal,
          freshShort,
          priceUsd,
          garageShort: override.garageShort,
        },
      ];
    })
  );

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
