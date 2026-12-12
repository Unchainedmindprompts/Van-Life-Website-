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
    freshGal: 35,
    freshShort: "35 gal",
    priceUsd: 261808,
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
    garageShort: "22' 10\" L × 10' 1\" H",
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
  "entegra-condor-22t": {
    batteryKwh: 3.9,
    batteryShort: "3.9 kWh Li",
    freshGal: 53,
    freshShort: "53 gal",
    priceUsd: 246443,
    garageShort: "23' 5\" L × 11' 1\" H · 85\" W",
  },
  "entegra-condor-23s": {
    batteryKwh: 3.9,
    batteryShort: "3.9 kWh Li",
    freshGal: 53,
    freshShort: "53 gal",
    priceUsd: 284850,
    garageShort: "25' 2\" L × 11' 3\" H · 85\" W",
  },
  "jayco-granite-ridge-22t": {
    batteryKwh: 3.9,
    batteryShort: "3.9 kWh Li",
    freshGal: 53,
    freshShort: "53 gal",
    priceUsd: 226493,
    garageShort: "23' 5\" L × 11' 1\" H · 85\" W",
  },
  "entegra-accolade-xt-29t": {
    batteryKwh: 1.8,
    batteryShort: "Dual 6V + 6kW Gen",
    freshGal: 72,
    freshShort: "72 gal",
    priceUsd: 331410,
    garageShort: "29' 10\" L × 12' 6\" H · 14-ft Door",
  },
  "jayco-seneca-xt-29t": {
    batteryKwh: 1.8,
    batteryShort: "Dual 6V + 6kW Gen",
    freshGal: 72,
    freshShort: "72 gal",
    priceUsd: 306300,
    garageShort: "29' 10\" L × 12' 6\" H · 14-ft Door",
  },
  "dynamax-isata-5-28ss-4x4": {
    batteryKwh: 5.1,
    batteryShort: "AGM / 400Ah+ Xplorer Li",
    freshGal: 78,
    freshShort: "78 gal",
    priceUsd: 284518,
    garageShort: "31' 2\" L × 12' 4\" H · 14-ft Door",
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
