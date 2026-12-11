import type { PartnerKey } from "./partner-links";

export type PowerKitArchitecture =
  | "48V Integrated Hub"
  | "48V Modular Component"
  | "12V High-Density Drop-In";

export interface PowerKit {
  slug: string;
  name: string;
  shortName: string;
  brand: string;
  brandUrl: string;
  architecture: PowerKitArchitecture;
  nominalVoltage: number;
  voltageLabel: string;
  usableKwh: number;
  expandableMaxKwh: number;
  expandableLabel: string;
  inverterContinuousW: number;
  inverterSurgeW: number;
  inverterLabel: string;
  maxAlternatorInputW: number;
  alternatorNote: string;
  maxSolarInputW: number;
  solarNote: string;
  coldWeatherSelfHeating: boolean;
  coldHeatingNote: string;
  weightLbs: string;
  priceLowUsd: number;
  priceHighUsd: number;
  priceDisplay: string;
  dollarsPerKwhNote: string;
  bestFor: string[];
  honestTradeoff: string;
  partnerKey: PartnerKey;
  sourceUrl: string;
  verifiedDate: string;
}

export const POWER_KITS: PowerKit[] = [
  {
    slug: "ecoflow-power-kit-5kwh-gen2",
    name: "EcoFlow Power Kit Gen 2 (5kWh · 48V 5kVA Integrated Hub)",
    shortName: "EcoFlow Power Kit Gen 2 (5kWh)",
    brand: "EcoFlow",
    brandUrl: "https://us.ecoflow.com/",
    architecture: "48V Integrated Hub",
    nominalVoltage: 48,
    voltageLabel: "48V (51.2V LFP)",
    usableKwh: 5.0,
    expandableMaxKwh: 15.0,
    expandableLabel: "Expandable to 15 kWh on hub (up to 45 kWh w/ Power Dock)",
    inverterContinuousW: 4000,
    inverterSurgeW: 7500,
    inverterLabel: "4,000W (5kVA) continuous · 7,500VA+ surge",
    maxAlternatorInputW: 1000,
    alternatorNote: "Up to 1,000W built-in alternator input (up to 6,000W w/ dedicated 48V secondary alternator)",
    maxSolarInputW: 4800,
    solarNote: "Up to 4,800W multi-MPPT solar input",
    coldWeatherSelfHeating: true,
    coldHeatingNote: "Auto self-heating 5kWh LFP battery pack for sub-freezing charging protection",
    weightLbs: "~125 lbs (~45 lb hub + ~80 lb 5kWh battery)",
    priceLowUsd: 5200,
    priceHighUsd: 6499,
    priceDisplay: "$5,200–$6,499",
    dollarsPerKwhNote: "~$1,040–$1,300/kWh (all-in w/ 5kVA 5-in-1 hub, MPPTs, & AC/DC distribution)",
    bestFor: [
      "Clean, fast-install 48V camper van builds with minimal wall space",
      "Buyers pairing a dedicated 48V DC rooftop A/C directly off the 48V bus",
      "DIY builders who want plug-and-play harnesses instead of hand-crimping 4/0 lugs",
    ],
    honestTradeoff:
      "Proprietary ecosystem cables and battery modules—if the all-in-one Power Hub faults mid-trip, all five subsystems (inverter, shore charger, MPPTs, DC-DC) wait on EcoFlow warranty service rather than swapping one standalone Victron box.",
    partnerKey: "ecoflow-power-kit-5kwh-gen2",
    sourceUrl: "https://us.ecoflow.com/products/power-kits",
    verifiedDate: "2026-12-03",
  },
  {
    slug: "ecoflow-power-kit-15kwh-gen2",
    name: "EcoFlow Power Kit Gen 2 (15kWh · 48V Off-Grid A/C Builder Spec)",
    shortName: "EcoFlow Power Kit Gen 2 (15kWh)",
    brand: "EcoFlow",
    brandUrl: "https://us.ecoflow.com/",
    architecture: "48V Integrated Hub",
    nominalVoltage: 48,
    voltageLabel: "48V (51.2V LFP)",
    usableKwh: 15.0,
    expandableMaxKwh: 45.0,
    expandableLabel: "3 × 5kWh stacked LFP (expandable to 45 kWh w/ Power Dock)",
    inverterContinuousW: 4000,
    inverterSurgeW: 7500,
    inverterLabel: "4,000W (5kVA) continuous · 7,500VA+ surge",
    maxAlternatorInputW: 6000,
    alternatorNote: "Up to 1,000W standard / up to 6,000W paired w/ secondary 48V alternator",
    maxSolarInputW: 4800,
    solarNote: "Up to 4,800W multi-MPPT solar input",
    coldWeatherSelfHeating: true,
    coldHeatingNote: "Three auto self-heating 5kWh LFP packs engineered for winter charging",
    weightLbs: "~285 lbs total (hub + 3 × 5kWh batteries)",
    priceLowUsd: 11800,
    priceHighUsd: 14999,
    priceDisplay: "$11,800–$14,999",
    dollarsPerKwhNote: "~$787–$1,000/kWh (matches factory 16.8 kWh flagship Sprinter autonomy)",
    bestFor: [
      "Multi-night off-grid rooftop A/C + induction cooking + full-time Starlink work",
      "Pet owners needing climate-controlled cabin redundancy away from hookups",
      "Custom Sprinter/Transit builds targeting Remote Vans (16.8 kWh) / Grech Terreno autonomy",
    ],
    honestTradeoff:
      "~285 lbs of battery and hub mass demands careful Sprinter/Transit axle-weight placement, and 200W–400W of roof solar alone takes days to refill 15 kWh—a high-output secondary alternator is mandatory for heavy boondocking.",
    partnerKey: "ecoflow-power-kit-15kwh-gen2",
    sourceUrl: "https://us.ecoflow.com/products/power-kits",
    verifiedDate: "2026-12-03",
  },
  {
    slug: "bluetti-rv5-5kwh-48v",
    name: "BLUETTI RV5 Complete 5.12kWh 48V RV Power System (RV5 + B4810)",
    shortName: "BLUETTI RV5 48V (5.12kWh)",
    brand: "BLUETTI",
    brandUrl: "https://www.bluettipower.com/",
    architecture: "48V Integrated Hub",
    nominalVoltage: 48,
    voltageLabel: "48V (51.2V LFP)",
    usableKwh: 5.12,
    expandableMaxKwh: 20.48,
    expandableLabel: "5.12 kWh B4810 base (~$5,400 for 10.24 kWh 2× B4810; scales higher)",
    inverterContinuousW: 5000,
    inverterSurgeW: 10000,
    inverterLabel: "5,000W continuous · 10,000W surge",
    maxAlternatorInputW: 1200,
    alternatorNote: "Up to 1,200W built-in DC-DC alternator input (600W on 12V / 1,200W on 24V)",
    maxSolarInputW: 1800,
    solarNote: "Up to 1,800W dual MPPT solar input (50V Voc max per PV port)",
    coldWeatherSelfHeating: true,
    coldHeatingNote: "IP65-rated B4810 LiFePO4 module with integrated cold-weather self-heating",
    weightLbs: "~135 lbs (RV5 hub + single B4810 5.12kWh pack)",
    priceLowUsd: 3299,
    priceHighUsd: 4499,
    priceDisplay: "$3,299–$4,499",
    dollarsPerKwhNote: "~$644–$879/kWh (strongest plug-and-play 48V $/kWh value; ~$5,400 for 10.24 kWh)",
    bestFor: [
      "Value-focused 48V DIY van builders wanting 5,000W continuous inverter headroom",
      "Running induction cooktop, microwave, and A/C simultaneously without tripping",
      "Builders wanting IP65 weather-sealed battery hardware with optional Epanel + Epad display",
    ],
    honestTradeoff:
      "Strongest $/kWh value in plug-and-play 48V, but dual solar PV ports cap at 50V open-circuit per input (requiring parallel roof solar wiring rather than high-voltage series strings) and its RV upfitter installer network is newer than Victron or EcoFlow.",
    partnerKey: "bluetti-rv5-5kwh-48v",
    sourceUrl: "https://www.bluettipower.com/",
    verifiedDate: "2026-12-03",
  },
  {
    slug: "victron-multiplus-ii-48v-epoch-bundle",
    name: "Victron MultiPlus-II 48V/3000VA + Epoch 48V 100Ah (5.12kWh) Modular Pro System",
    shortName: "Victron 48V + Epoch 5.12kWh",
    brand: "Victron Energy",
    brandUrl: "https://www.victronenergy.com/",
    architecture: "48V Modular Component",
    nominalVoltage: 48,
    voltageLabel: "48V (51.2V LFP)",
    usableKwh: 5.12,
    expandableMaxKwh: 15.36,
    expandableLabel: "5.12 kWh Epoch 48V 100Ah V2 Elite (scales cleanly to 10.24–15.36 kWh)",
    inverterContinuousW: 2400,
    inverterSurgeW: 5500,
    inverterLabel: "3,000VA (~2,400W continuous) w/ PowerAssist · 5,500W surge",
    maxAlternatorInputW: 4800,
    alternatorNote: "Pairs with Victron Orion DC-DC or Wakespeed-regulated 48V secondary alternator (up to 4,800W+)",
    maxSolarInputW: 2000,
    solarNote: "Independent SmartSolar MPPT controllers (high-voltage 100V–250V PV strings)",
    coldWeatherSelfHeating: true,
    coldHeatingNote: "Epoch 48V 100Ah V2 Elite includes internal self-heating + native Victron CAN-bus comms",
    weightLbs: "~140 lbs (MultiPlus-II + Lynx + Cerbo GX + Epoch 48V 100Ah)",
    priceLowUsd: 4200,
    priceHighUsd: 6400,
    priceDisplay: "$4,200–$6,400",
    dollarsPerKwhNote: "~$820–$1,250/kWh complete kit (MultiPlus-II UL-1741, Cerbo GX, Lynx, MPPT & Epoch battery)",
    bestFor: [
      "Expedition builders and full-timers prioritizing 10+ year worldwide field serviceability",
      "Custom shops (Outside Van, Benchmark style) that isolate inverter, MPPT, and DC-DC boxes",
      "Buyers wanting Cerbo GX VRM telemetry and Victron PowerAssist on 15A household shore outlets",
    ],
    honestTradeoff:
      "Every module is independently replaceable worldwide, but assembly requires competent lug crimping, Class-T fusing, bus-bar engineering, and noticeably more cabinet wall space than a single integrated hub.",
    partnerKey: "victron-multiplus-ii-48v",
    sourceUrl: "https://www.victronenergy.com/inverters-chargers/multiplus-ii",
    verifiedDate: "2026-12-03",
  },
  {
    slug: "epoch-12v-460ah-victron-upgrade",
    name: "Epoch 12V 460Ah V2 Elite Heated (5.89kWh) Single-Block + Victron 12V/3000 Upgrade",
    shortName: "Epoch 12V 460Ah + Victron 12/3000",
    brand: "Epoch Batteries",
    brandUrl: "https://www.epochbatteries.com/",
    architecture: "12V High-Density Drop-In",
    nominalVoltage: 12,
    voltageLabel: "12V (12.8V LFP)",
    usableKwh: 5.89,
    expandableMaxKwh: 11.78,
    expandableLabel: "5.89 kWh single Group 8D block (parallelable to 11.78 kWh)",
    inverterContinuousW: 2400,
    inverterSurgeW: 6000,
    inverterLabel: "3,000VA (~2,400W continuous) Victron MultiPlus 12/3000 · 6,000W surge",
    maxAlternatorInputW: 700,
    alternatorNote: "Pairs cleanly with Victron Orion XS 50A (~650–700W) DC-DC charger",
    maxSolarInputW: 700,
    solarNote: "Pairs with Victron SmartSolar 100/50 MPPT (up to 700W at 12V)",
    coldWeatherSelfHeating: true,
    coldHeatingNote: "IP67 single-block case with internal cold-weather heating, Bluetooth & Victron VE.Can",
    weightLbs: "~138 lbs (~94 lb battery + ~44 lb MultiPlus 12/3000 & Orion XS)",
    priceLowUsd: 3600,
    priceHighUsd: 4800,
    priceDisplay: "$3,600–$4,800",
    dollarsPerKwhNote: "~$1,599–$2,599 battery alone (~$271–$441/kWh); $3,600–$4,800 w/ Victron 12/3000 + Orion XS",
    bestFor: [
      "Upgrading an existing 12V AGM Class B (Solis, Sequence, Tellaro, older Travato, Sportsmobile)",
      "Replacing two or three heavy AGM batteries with 5.89 kWh inside one compact wheel-well box",
      "Moderate off-grid loads (induction, Starlink, fridge, brief 12V/120V cooling) without 48V rewiring",
    ],
    honestTradeoff:
      "Easiest upgrade path for existing 12V Class B vans without replacing 12V appliances or fuse blocks—but pulling 2,400W–3,000W at 12V draws 200A–250A+, demanding short, thick 4/0 AWG copper cable runs and heavy Class-T fusing.",
    partnerKey: "epoch-12v-460ah-heated",
    sourceUrl: "https://www.epochbatteries.com/products/12v-460ah-essentials-rv-lithium-battery",
    verifiedDate: "2026-12-03",
  },
  {
    slug: "battle-born-gc3-270ah-heated",
    name: "Battle Born 270Ah 12V GC3 Heated (3.45kWh) US-Built Under-Bench Upgrade",
    shortName: "Battle Born GC3 270Ah Heated",
    brand: "Battle Born Batteries",
    brandUrl: "https://battlebornbatteries.com/",
    architecture: "12V High-Density Drop-In",
    nominalVoltage: 12,
    voltageLabel: "12V (12.8V LFP)",
    usableKwh: 3.45,
    expandableMaxKwh: 10.35,
    expandableLabel: "3.45 kWh per GC3 pack (6.9 kWh in 2× GC3 bank)",
    inverterContinuousW: 2000,
    inverterSurgeW: 4000,
    inverterLabel: "Pairs w/ existing 2,000W–3,000W 12V RV inverter (battery module pricing)",
    maxAlternatorInputW: 700,
    alternatorNote: "Standard 12V DC-DC alternator charging (50A Orion XS recommended)",
    maxSolarInputW: 600,
    solarNote: "Works with existing 200W–600W 12V MPPT roof solar controllers",
    coldWeatherSelfHeating: true,
    coldHeatingNote: "Internal low-temp heating kit + cylindrical LiFePO4 cells assembled in Reno, NV",
    weightLbs: "~80 lbs per 270Ah GC3 module",
    priceLowUsd: 2299,
    priceHighUsd: 2599,
    priceDisplay: "$2,299–$2,599",
    dollarsPerKwhNote: "~$666–$753/kWh (battery module; ~$799–$999 for 100Ah 12V Heated; 10-year warranty)",
    bestFor: [
      "Low-profile under-bench or under-bed spaces where standard Group 31 height will not clear",
      "Buyers specifically prioritizing Reno, NV US assembly and proven 10-year warranty support",
      "Weekend and three-season touring vans upgrading from dead lead-acid/AGM house banks",
    ],
    honestTradeoff:
      "Highest cost per kWh in this comparison (and quoted for the battery module itself, excluding inverter/charger), chosen specifically for GC3 geometry, US assembly, and long-term warranty peace of mind rather than budget capacity.",
    partnerKey: "battle-born-gc3-270ah-heated",
    sourceUrl: "https://battlebornbatteries.com/shop/",
    verifiedDate: "2026-12-03",
  },
];

export type CoolingOption =
  | "none"
  | "dc-48v-4h"
  | "dc-48v-8h"
  | "ac-120v-6h";

export type StayDuration = "1-night" | "2-days" | "3-plus-days";
export type DrivingProfile = "parked" | "moderate" | "highway";
export type BuildContext = "new-48v" | "upgrade-12v";

export interface PowerSizerInput {
  cooling: CoolingOption;
  includeFridgeLights: boolean;
  includeInduction: boolean;
  includeStarlinkWork: boolean;
  stay: StayDuration;
  driving: DrivingProfile;
  subFreezingWinter: boolean;
  buildContext: BuildContext;
}

export interface PowerSizerResult {
  dailyDrawKwh: number;
  stayMultiplier: number;
  dailyDrivingRechargeKwh: number;
  typicalSummerSolarKwh: number;
  typicalWinterSolarKwh: number;
  recommendedUsableKwh: number;
  recommendedVoltage: "48V / 51.2V Architecture" | "12V High-Density Upgrade";
  voltageReason: string;
  matchedKits: PowerKit[];
  comparableFactoryVans: { slug: string; label: string; kwhNote: string }[];
}

const COOLING_KWH: Record<CoolingOption, number> = {
  none: 0.15, // Maxxair fan only
  "dc-48v-4h": 2.2,
  "dc-48v-8h": 5.6,
  "ac-120v-6h": 7.8,
};

const STAY_DAYS: Record<StayDuration, number> = {
  "1-night": 1.0,
  "2-days": 1.75,
  "3-plus-days": 2.5,
};

const DRIVING_RECHARGE_KWH: Record<DrivingProfile, number> = {
  parked: 0,
  moderate: 1.5, // ~1–1.5 hrs driving via 1,000W–1,200W DC-DC or brief 48V alt
  highway: 3.6, // 3+ hrs driving
};

export function calculateOffGridPowerPlan(
  input: PowerSizerInput
): PowerSizerResult {
  let dailyDraw = COOLING_KWH[input.cooling];
  if (input.includeFridgeLights) dailyDraw += 0.65;
  if (input.includeInduction) dailyDraw += 1.15;
  if (input.includeStarlinkWork) dailyDraw += 0.65;

  const dailyDrawKwh = Math.round(dailyDraw * 100) / 100;
  const stayMultiplier = STAY_DAYS[input.stay];
  const dailyDrivingRechargeKwh = DRIVING_RECHARGE_KWH[input.driving];
  const typicalSummerSolarKwh = 1.15; // ~300W flat roof array in summer
  const typicalWinterSolarKwh = 0.4; // ~300W flat roof array in Dec/winter

  const solarCredit = input.subFreezingWinter
    ? typicalWinterSolarKwh
    : typicalSummerSolarKwh * 0.7; // conservative partly-shaded assumption

  // Net draw per day after conservative solar + driving refill, floored so overnight reserve is always honored
  const netDailyDeficit = Math.max(
    dailyDrawKwh * 0.55,
    dailyDrawKwh - solarCredit - dailyDrivingRechargeKwh * 0.6
  );

  // Add 15% BMS + inverter conversion reserve buffer
  const rawTarget = Math.max(
    dailyDrawKwh * 1.15,
    netDailyDeficit * stayMultiplier * 1.15
  );
  const recommendedUsableKwh = Math.max(
    2.5,
    Math.round(rawTarget * 10) / 10
  );

  const heavyAcOrMultiDay =
    input.cooling === "dc-48v-8h" ||
    input.cooling === "ac-120v-6h" ||
    recommendedUsableKwh >= 8.0;

  const prefer48V = input.buildContext === "new-48v" || heavyAcOrMultiDay;

  const recommendedVoltage = prefer48V
    ? "48V / 51.2V Architecture"
    : "12V High-Density Upgrade";

  const voltageReason = prefer48V
    ? input.buildContext === "upgrade-12v"
      ? "Even on an existing 12V van, your cooling + multi-day load exceeds comfortable 12V cable ampacity (250A+ at 3,000W). Stepping to a 48V/51.2V hub cuts DC amperage by 4× and resistive heat loss by 16×."
      : "A 48V/51.2V bus cuts wire current by 4× vs. 12V, unlocks native 48V DC rooftop A/C without inverter losses, and supports 4,800W–6,000W secondary alternator refilling."
    : "Keeping 12V avoids rewiring existing lights, pumps, and furnaces on a factory Class B—a single heated 12V high-density LFP block drops into existing battery bays cleanly.";

  // Score and select top 3 verified kits
  const scored = POWER_KITS.map((kit) => {
    let score = 0;

    // Voltage / build context alignment
    if (prefer48V && kit.nominalVoltage === 48) score += 40;
    if (!prefer48V && kit.nominalVoltage === 12) score += 40;
    if (input.buildContext === "upgrade-12v" && kit.nominalVoltage === 12) {
      score += 20;
    }

    // Capacity fit
    if (recommendedUsableKwh >= 10) {
      if (kit.usableKwh >= 14) score += 45;
      else if (kit.expandableMaxKwh >= 15) score += 25;
      else score -= 10;
    } else if (recommendedUsableKwh >= 4.5) {
      if (kit.usableKwh >= 4.8 && kit.usableKwh <= 6.5) score += 35;
      else if (kit.usableKwh >= 14) score += 15;
      else if (kit.expandableMaxKwh >= 6.9) score += 15;
    } else {
      if (kit.usableKwh <= 6.0) score += 30;
      else score -= 15;
    }

    // Heavy 120V AC or induction inverter headroom
    if (input.cooling === "ac-120v-6h" && kit.inverterContinuousW >= 4000) {
      score += 18;
    }
    if (input.includeInduction && kit.inverterContinuousW >= 2400) {
      score += 8;
    }

    // Cold-weather self-heating check (all 6 verified kits include self-heating!)
    if (input.subFreezingWinter && kit.coldWeatherSelfHeating) {
      score += 10;
    }

    return { kit, score };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.kit);

  const comparableFactoryVans =
    recommendedUsableKwh >= 10
      ? [
          {
            slug: "remote-vans-friday",
            label: "Remote Vans Friday ($194,900)",
            kwhNote: "16.8 kWh 51V Lithionics + 48V 100A alt",
          },
          {
            slug: "remote-vans-oasis",
            label: "Remote Vans Oasis ($224,900)",
            kwhNote: "16.8 kWh 51V + Nomadic X3 48V A/C",
          },
          {
            slug: "grech-terreno",
            label: "Grech Terreno-ion ($290,400)",
            kwhNote: "16.8 kWh 51V + 3,000W Victron",
          },
        ]
      : [
          {
            slug: "remote-vans-t45",
            label: "Remote Vans T-45 ($174,900)",
            kwhNote: "8.4 kWh 51V Lithionics + 48V 100A alt",
          },
          {
            slug: "storyteller-overland-mode",
            label: "Storyteller MODE ($192,206)",
            kwhNote: "8.4 kWh M-Power lithium + aux alt",
          },
          {
            slug: "winnebago-revel",
            label: "Winnebago Revel ($261,808 MSRP)",
            kwhNote: "8.4 kWh Power MAX + EcoFlow hub",
          },
        ];

  return {
    dailyDrawKwh,
    stayMultiplier,
    dailyDrivingRechargeKwh,
    typicalSummerSolarKwh,
    typicalWinterSolarKwh,
    recommendedUsableKwh,
    recommendedVoltage,
    voltageReason,
    matchedKits: scored,
    comparableFactoryVans,
  };
}

export const POWER_KIT_FAQS: { question: string; answer: string }[] = [
  {
    question: "Why are modern camper van power kits switching from 12V to 48V (51.2V)?",
    answer:
      "By Ohm's Law (Amps = Watts / Volts), pulling 3,000W for an induction cooktop and rooftop A/C draws 250 amps on a 12V bus—requiring heavy 4/0 AWG copper cable runs and creating 16 times more resistive heat loss (P = I^2R) than a 48V/51.2V bus pulling under 60 amps for the exact same load. Moving to 48V also lets native 48V DC air conditioners run overnight without DC-to-120V-AC inverter conversion losses.",
  },
  {
    question: "How much lithium battery capacity do I actually need to run a rooftop A/C all night off-grid?",
    answer:
      "Plan on roughly 5 to 8 kWh of usable lithium just for an 8-hour hot summer night with an efficient 48V DC inverter-driven rooftop A/C, plus 1.5 to 2.5 kWh for a fridge, Starlink, and induction cooking. A 5 kWh bank covers 3 to 5 hours of evening cooldown before sleep; genuine multi-night off-grid A/C requires 10 to 15+ kWh (such as the 15 kWh EcoFlow Gen 2 builder spec or factory 16.8 kWh Sprinter builds).",
  },
  {
    question: "EcoFlow Power Kit Gen 2 vs. BLUETTI RV5 vs. Victron MultiPlus-II: which should I buy?",
    answer:
      "Choose EcoFlow Gen 2 if you want the cleanest plug-and-play 48V install with up to 4,800W of solar input and tight factory cabinetry integration. Choose BLUETTI RV5 if you want the lowest cost per kWh in plug-and-play 48V plus a 5,000W continuous inverter (noting its 50V solar Voc cap). Choose a modular Victron MultiPlus-II 48V + Epoch 48V 100Ah bundle if worldwide 10-year serviceability matters most—if one module fails, you replace that single box instead of pulling an entire 5-in-1 hub.",
  },
  {
    question: "Can 300W or 400W of van roof solar recharge an off-grid A/C battery bank?",
    answer:
      "No—roof solar is a fridge and standby maintainer, not an A/C refill engine. Flat-mounted 300W roof panels realistically harvest 1.0 to 1.3 kWh on a sunny summer day and just 0.3 to 0.5 kWh in December snow or Pacific Northwest clouds. Refilling 5 to 15 kWh between campsites requires high-amp alternator charging (600W to 1,200W DC-DC chargers for moderate use, or a 4,800W to 6,000W dedicated 48V secondary alternator for heavy A/C boondocking).",
  },
  {
    question: "Why do LiFePO4 van batteries need self-heating below 32°F (0°C)?",
    answer:
      "LiFePO4 cells can safely discharge down to around -4°F (-20°C), but charging frozen cells below 32°F (0°C) causes permanent metallic lithium plating on the anode and ruins the pack. Every winter-capable kit in this ledger uses internal self-heating pads managed by the BMS so shore power, solar, or alternator current warms the cells above freezing before accepting charge.",
  },
  {
    question: "Should I rewire my existing 12V AGM Class B van to 48V or drop in a 12V lithium upgrade?",
    answer:
      "If you own an existing 12V AGM Class B—like a Winnebago Solis, Thor Sequence, Thor Tellaro, Coachmen Nova, or older Sportsmobile—and do not need all-night off-grid rooftop A/C, dropping in a single heated high-density 12V LiFePO4 block (like the Epoch 12V 460Ah 5.89 kWh or Battle Born GC3 270Ah) with a Victron Orion XS 50A DC-DC charger saves thousands in labor and preserves every 12V appliance. Only convert a van to 48V during a full gut or when adding a 48V DC rooftop A/C.",
  },
];

export const POWER_KIT_CITATIONS: { name: string; url: string }[] = [
  {
    name: "EcoFlow — Official Power Kits 48V System Specifications",
    url: "https://us.ecoflow.com/products/power-kits",
  },
  {
    name: "BLUETTI — Official RV5 & B4810 48V Power System",
    url: "https://www.bluettipower.com/",
  },
  {
    name: "Victron Energy — MultiPlus-II 48/3000/35-50 Inverter/Charger Datasheet",
    url: "https://www.victronenergy.com/inverters-chargers/multiplus-ii",
  },
  {
    name: "Epoch Batteries — 48V V2 Elite Heated LiFePO4 Collection",
    url: "https://www.epochbatteries.com/collections/48v-lithium-batteries",
  },
  {
    name: "Epoch Batteries — 12V 460Ah Heated Single-Block LiFePO4 Specs",
    url: "https://www.epochbatteries.com/products/12v-460ah-essentials-rv-lithium-battery",
  },
  {
    name: "Battle Born Batteries — Official US-Assembled Heated LiFePO4 Lineup",
    url: "https://battlebornbatteries.com/shop/",
  },
];
