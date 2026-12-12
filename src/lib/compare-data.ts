import {
  getVehicleWing,
  vans,
  VEHICLE_TYPE_LABELS,
  VEHICLE_WING_LABELS,
  type VanModel,
} from "./vans";
import { getModelPage, MODEL_PAGE_SLUGS, type FactAttribute } from "./model-pages";

export interface CompareSpecValue {
  text: string;
  subtext?: string;
  unpublished?: boolean;
}

export interface CompareVanProfile {
  van: VanModel;
  modelYear: number;
  tagline: string;
  hasGuide: boolean;
  specs: {
    vehicleType: CompareSpecValue;
    startingPrice: CompareSpecValue;
    chassis: CompareSpecValue;
    drivetrain: CompareSpecValue;
    transferCaseAndTowing: CompareSpecValue;
    suspensionAndTires: CompareSpecValue;
    shellAndSlides: CompareSpecValue;
    groundClearance: CompareSpecValue;
    offRoadRating: CompareSpecValue;
    exteriorLength: CompareSpecValue;
    exteriorWidth: CompareSpecValue;
    exteriorHeight: CompareSpecValue;
    interiorHeight: CompareSpecValue;
    gvwr: CompareSpecValue;
    fuelCapacity: CompareSpecValue;
    sleepingCapacity: CompareSpecValue;
    bathroomAndToilet: CompareSpecValue;
    freshWater: CompareSpecValue;
    grayWater: CompareSpecValue;
    wasteCapacity: CompareSpecValue;
    houseBattery: CompareSpecValue;
    inverter: CompareSpecValue;
    solarAndCharging: CompareSpecValue;
    connectivity: CompareSpecValue;
    winterCapability: CompareSpecValue;
    buildAndWarranty: CompareSpecValue;
  };
}

export interface ComparePreset {
  id: string;
  label: string;
  shortLabel: string;
  sub: string;
  category: "class-b-van" | "crossover-truck";
  featured?: boolean;
  vans: string[];
}

export const COMPARE_PRESETS: ComparePreset[] = [
  {
    id: "entegra-vs-jayco-vs-ekko",
    label: "AWD Class C Trio: Condor 22T ($246.4k) vs. Granite Ridge 22T ($226.5k) vs. EKKO 22A ($215.6k)",
    shortLabel: "Condor 22T vs. Granite Ridge vs. EKKO 22A",
    sub: "Ford Transit 350HD AWD Class C Showdown",
    category: "crossover-truck",
    featured: true,
    vans: ["entegra-condor-22t", "jayco-granite-ridge-22t", "winnebago-ekko-22a"],
  },
  {
    id: "super-c-4x4-showdown",
    label: "4x4 Super C Showdown: Accolade XT 29T ($331.4k) vs. Seneca XT 29T ($306.3k) vs. Isata 5 28SS ($284.5k)",
    shortLabel: "Accolade XT vs. Seneca XT vs. Isata 5",
    sub: "F-550 Power Stroke vs. Ram 5500 Cummins 4x4",
    category: "crossover-truck",
    featured: true,
    vans: ["entegra-accolade-xt-29t", "jayco-seneca-xt-29t", "dynamax-isata-5-28ss-4x4"],
  },
  {
    id: "crossover-vs-van-benchmark",
    label: "Crossover vs. Van: EKKO 22A ($215.6k) vs. AEONrv ($229.5k) vs. Revel ($261.8k)",
    shortLabel: "EKKO 22A vs. AEONrv vs. Revel",
    sub: "AWD Class C Crossovers vs. Class B Benchmark",
    category: "crossover-truck",
    featured: true,
    vans: ["winnebago-ekko-22a", "aeonrv", "winnebago-revel"],
  },
  {
    id: "sprinter-crossover-showdown",
    label: "Sprinter AWD Crossovers: EKKO 23B ($250k) vs. Open Trail 25 AO (~$260.4k)",
    shortLabel: "EKKO 23B vs. Open Trail 25 AO",
    sub: "Sprinter 3500 AWD Composite Class C",
    category: "crossover-truck",
    featured: true,
    vans: ["winnebago-ekko-23b", "tiffin-open-trail-25ao"],
  },
  {
    id: "expedition-truck-trio",
    label: "4x4 Expedition Trucks: Paragon ($199k) vs. Baja Trail ($385k) vs. GXV HILT ($505.2k)",
    shortLabel: "Paragon vs. Baja Trail vs. GXV HILT",
    sub: "F-350 Bed-Delete · Hard Pop-Top · Ram 5500",
    category: "crossover-truck",
    featured: true,
    vans: ["supertramp-paragon", "rossmonster-baja", "storyteller-gxv-hilt"],
  },
  {
    id: "revel-vs-mode",
    label: "Revel vs. Storyteller MODE",
    shortLabel: "Revel vs. Storyteller MODE",
    sub: "Sprinter 144 AWD Benchmark",
    category: "class-b-van",
    featured: true,
    vans: ["winnebago-revel", "storyteller-overland-mode"],
  },
  {
    id: "transit-awd-showdown",
    label: "Ford Transit AWD Trio: Lineage VT ($208.8k) vs. Ontour 2.2 ($208k) vs. Beyond (~$215k)",
    shortLabel: "Lineage VT vs. Ontour 2.2 vs. Beyond",
    sub: "Ford Transit 350HD AWD Trio",
    category: "class-b-van",
    featured: true,
    vans: ["grand-design-lineage-vt", "pleasure-way-ontour-22", "coachmen-beyond"],
  },
  {
    id: "sub-200k-awd-sprinters",
    label: "Sub-$200k AWD Sprinters: T-45 ($174.9k) vs. MODE ($192.2k) vs. Friday ($194.9k)",
    shortLabel: "T-45 vs. MODE vs. Friday",
    sub: "Sub-$200k Sprinter 144 AWD",
    category: "class-b-van",
    featured: true,
    vans: ["remote-vans-t45", "storyteller-overland-mode", "remote-vans-friday"],
  },
  {
    id: "revel-vs-travato",
    label: "Revel vs. Travato",
    shortLabel: "Revel vs. Travato",
    sub: "Sprinter AWD Diesel vs. ProMaster FWD",
    category: "class-b-van",
    featured: true,
    vans: ["winnebago-revel", "winnebago-travato"],
  },
  {
    id: "sprinter-vs-transit-vs-promaster",
    label: "3-Chassis Benchmark: Revel (Sprinter AWD) vs. Lineage VT (Transit AWD) vs. Travato (ProMaster)",
    shortLabel: "Revel vs. Lineage VT vs. Travato",
    sub: "Sprinter vs. Transit vs. ProMaster",
    category: "class-b-van",
    vans: ["winnebago-revel", "grand-design-lineage-vt", "winnebago-travato"],
  },
  {
    id: "oasis-vs-revel",
    label: "Sprinter AWD Showdown: Oasis ($224.9k Direct) vs. Revel ($261.8k MSRP)",
    shortLabel: "Oasis vs. Revel",
    sub: "Direct-Price vs. Factory MSRP",
    category: "class-b-van",
    vans: ["remote-vans-oasis", "winnebago-revel"],
  },
  {
    id: "solis-vs-sequence",
    label: "Solis vs. Sequence",
    shortLabel: "Solis vs. Sequence",
    sub: "Sub-$160k ProMaster Value",
    category: "class-b-van",
    vans: ["winnebago-solis", "thor-sequence"],
  },
  {
    id: "sprinter-awd-trio",
    label: "Revel vs. MODE vs. Friday",
    shortLabel: "Revel vs. MODE vs. Friday",
    sub: "3-Way Sprinter 144 AWD",
    category: "class-b-van",
    vans: ["winnebago-revel", "storyteller-overland-mode", "remote-vans-friday"],
  },
  {
    id: "chassis-use-trio",
    label: "Sprinter AWD vs. ProMaster Tour vs. Pop-Top",
    shortLabel: "Revel vs. Travato vs. Solis 59P",
    sub: "AWD vs. Touring vs. Pop-Top",
    category: "class-b-van",
    vans: ["winnebago-revel", "winnebago-travato", "winnebago-solis"],
  },
  {
    id: "luxury-170-trio",
    label: "Terreno vs. Interstate vs. Galleria",
    shortLabel: "Terreno vs. Interstate vs. Galleria",
    sub: "170\" Luxury Sprinter Coaches",
    category: "class-b-van",
    vans: ["grech-terreno", "airstream-interstate-24glx", "coachmen-galleria"],
  },
];

function formatLedgerAttr(attr?: FactAttribute): string | undefined {
  if (!attr) return undefined;
  if (attr.status === "not-published") return undefined;
  if (typeof attr.value === "number") {
    const num = attr.value.toLocaleString("en-US");
    return attr.unit ? `${num} ${attr.unit}` : num;
  }
  const str = String(attr.value).trim();
  // Avoid duplicating unit if already embedded in string (e.g. "3,000W ... boost" with unit: "W")
  if (attr.unit && attr.unit !== "USD") {
    const u = attr.unit.trim();
    const alreadyEndsWith = str.toLowerCase().endsWith(u.toLowerCase());
    const embeddedUnit =
      (u === "W" && /\d[\d,]*\s*W\b/i.test(str)) ||
      (u === "gal" && /\d[\d.]*\s*gal\b/i.test(str)) ||
      (u === "lbs" && /\d[\d,]*\s*lbs?\b/i.test(str)) ||
      (u === "kWh" && /\d[\d.]*\s*kWh\b/i.test(str));
    if (!alreadyEndsWith && !embeddedUnit) {
      return `${str} ${u}`;
    }
  }
  return str;
}

function notPublished(maker: string, hint?: string): CompareSpecValue {
  return {
    text: `Not published by ${maker}`,
    subtext: hint,
    unpublished: true,
  };
}

export const COMPARE_PROFILES: CompareVanProfile[] = vans.map((van) => {
  const page = getModelPage(van.id);
  const attrs = page?.ledger.attributes ?? [];
  const getAttr = (key: string) => attrs.find((a) => a.attribute === key);

  const chassisVal = formatLedgerAttr(getAttr("chassis")) ?? van.chassis;
  const drivetrainVal = formatLedgerAttr(getAttr("drivetrain")) ?? van.drive;

  const suspLedger = formatLedgerAttr(getAttr("suspension"));
  const tiresLedger = formatLedgerAttr(getAttr("tires"));
  const suspensionCombined = [suspLedger ?? van.suspensionOptions, tiresLedger ? `Tires: ${tiresLedger}` : ""]
    .filter(Boolean)
    .join(" · ");

  const clearanceVal = formatLedgerAttr(getAttr("groundClearance"));
  const extLengthVal = formatLedgerAttr(getAttr("exteriorLength"));
  const extWidthVal = formatLedgerAttr(getAttr("exteriorWidth"));
  const extHeightVal = formatLedgerAttr(getAttr("exteriorHeight"));
  const intHeightVal = formatLedgerAttr(getAttr("interiorHeight"));
  const gvwrVal = formatLedgerAttr(getAttr("gvwr"));
  const fuelVal = formatLedgerAttr(getAttr("fuelGal"));

  const bathVal = formatLedgerAttr(getAttr("bathroom")) ?? van.bathroom;
  const wetBathDim = formatLedgerAttr(getAttr("wetBath"));
  const showerNoteVal = formatLedgerAttr(getAttr("showerNote"));

  const freshVal = formatLedgerAttr(
    getAttr("freshWaterGal") ?? getAttr("freshWaterCapacity")
  );
  const grayVal = formatLedgerAttr(
    getAttr("grayWaterGal") ?? getAttr("grayWaterCapacity")
  );
  const blackVal = formatLedgerAttr(getAttr("blackWaterGal"));
  const cassetteVal = formatLedgerAttr(getAttr("cassetteToiletGal"));

  let wasteSpec: CompareSpecValue;
  if (cassetteVal && blackVal) {
    wasteSpec = { text: `Cassette (${cassetteVal}) or Black tank (${blackVal})` };
  } else if (cassetteVal) {
    wasteSpec = {
      text: `${cassetteVal} cassette`,
      subtext:
        van.id === "thor-tellaro" || van.id === "thor-sequence"
          ? "Cassette on 20U; gravity-flush black tank on 20L & 20Y"
          : "No plumbed black-water tank required",
    };
  } else if (blackVal) {
    wasteSpec = {
      text: `${blackVal.replace(/\s+gal\s+gal$/i, " gal")} black tank`,
      subtext: "Plumbed flush toilet (dump station / macerator)",
    };
  } else if (bathVal.toLowerCase().includes("portable")) {
    wasteSpec = {
      text: "Portable cassette / cartridge toilet",
      subtext: "No fixed black-water tank",
    };
  } else {
    wasteSpec = notPublished(van.maker);
  }

  const batteryVal = formatLedgerAttr(
    getAttr("battery") ?? getAttr("batteryCapacity")
  );
  const batteryWarranty = formatLedgerAttr(getAttr("batteryWarranty"));
  const inverterVal = formatLedgerAttr(getAttr("inverter"));
  const solarVal = formatLedgerAttr(getAttr("solar"))?.replace(/\s+W\s+W$/i, " W");
  const altVal = formatLedgerAttr(getAttr("alternatorCharging"));

  const solarParts = [
    solarVal ? `Solar: ${solarVal}` : "",
    altVal ? `Alternator: ${altVal}` : "",
  ].filter(Boolean);

  const starlinkVal = formatLedgerAttr(getAttr("starlink"));
  const workspaceVal = formatLedgerAttr(getAttr("workspace"));
  const acVal = formatLedgerAttr(getAttr("airConditioner"));
  const connParts = [
    starlinkVal ?? "",
    workspaceVal ?? "",
    acVal ? `A/C: ${acVal}` : "",
  ].filter(Boolean);

  const winterHardware = formatLedgerAttr(getAttr("winter")) ?? van.winterNote;
  const warrantyVal = formatLedgerAttr(
    getAttr("warranty") ?? getAttr("conversionWarranty")
  );
  const wing = getVehicleWing(van);
  const transferLedger = formatLedgerAttr(getAttr("transferCase"));
  const towLedger = formatLedgerAttr(getAttr("towingCapacity"));
  const shellLedger = formatLedgerAttr(getAttr("shellConstruction"));
  const slideLedger = formatLedgerAttr(getAttr("slideOuts"));

  const transferFallback =
    wing === "super-c-4x4"
      ? "True 2-speed 4WD transfer case (4-High / 4-Low)"
      : van.has4x4
        ? "On-demand electronic AWD coupling (no 2-speed low-range)"
        : "Front-wheel drive (2WD)";
  const shellFallback =
    wing === "class-b-van"
      ? "Factory steel high-roof unibody cargo van · 0 slide-outs"
      : "Insulated composite / fiberglass coach body · 0 slide-outs";

  return {
    van,
    modelYear: page?.ledger.modelYear ?? 2026,
    tagline: page?.tagline ?? `${van.maker} ${van.name}`,
    hasGuide: MODEL_PAGE_SLUGS.includes(van.id),
    specs: {
      vehicleType: {
        text: VEHICLE_TYPE_LABELS[van.vehicleType],
        subtext:
          van.orderStatus === "production-hiatus"
            ? van.orderStatusNote ?? "Production hiatus — orders paused"
            : `${VEHICLE_WING_LABELS[wing]}`,
      },
      startingPrice: {
        text: van.priceRange,
        subtext: `${van.msrp} — ${van.priceNote}`,
      },
      chassis: {
        text: chassisVal,
      },
      drivetrain: {
        text: drivetrainVal,
        subtext: van.has4x4 ? "AWD / 4x4 equipped or available" : "Front-wheel drive (2WD)",
      },
      transferCaseAndTowing: {
        text: transferLedger ?? transferFallback,
        subtext: towLedger ? `Tow rating: ${towLedger}` : undefined,
      },
      suspensionAndTires: {
        text: suspensionCombined,
      },
      shellAndSlides: {
        text:
          shellLedger && slideLedger
            ? `${slideLedger} · ${shellLedger}`
            : shellLedger ?? slideLedger ?? shellFallback,
      },
      groundClearance: clearanceVal
        ? { text: clearanceVal }
        : notPublished(van.maker, "Check chassis + tire spec with dealer"),
      offRoadRating: {
        text: van.offRoadCapability,
        subtext: van.offroadNote,
      },
      exteriorLength: extLengthVal
        ? { text: extLengthVal }
        : notPublished(van.maker),
      exteriorWidth: extWidthVal
        ? {
            text: extWidthVal,
            subtext:
              van.vehicleType === "crossover-truck"
                ? "Wider composite box vs. ~79–81 in steel cargo vans"
                : undefined,
          }
        : notPublished(
            van.maker,
            van.vehicleType === "class-b-van"
              ? "Standard cargo-van shell (~79–81 in body width)"
              : "Check exact composite box width with builder"
          ),
      exteriorHeight: extHeightVal
        ? {
            text: extHeightVal,
            subtext:
              van.id === "storyteller-gxv-hilt"
                ? "12' 7\" exceeds 12-ft RV shop doors — requires a 14-ft commercial/ag bay door"
                : van.id === "rossmonster-baja"
                  ? "9' 11\" lowered hard pop-top (1\" margin under 10-ft door); requires 12-ft RV shop door raised/loaded"
                  : van.vehicleType === "crossover-truck"
                    ? "Requires a 12-ft RV shop door — never fits a 7–8 ft home garage or 10-ft door"
                    : "Exceeds standard 7–8 ft residential garage doors",
          }
        : notPublished(
            van.maker,
            van.vehicleType === "crossover-truck"
              ? "Composite truck build — verify exact roof height for 12-ft or 14-ft shop door clearance"
              : "High-roof Class B (~9.5–11+ ft typical with roof A/C; exceeds 7–8 ft home garages)"
          ),
      interiorHeight: intHeightVal
        ? { text: intHeightVal }
        : notPublished(van.maker),
      gvwr: gvwrVal ? { text: gvwrVal } : notPublished(van.maker),
      fuelCapacity: fuelVal ? { text: fuelVal } : notPublished(van.maker),
      sleepingCapacity: {
        text: van.sleepsDisplay,
        subtext: van.sleepsNote,
      },
      bathroomAndToilet: {
        text: bathVal,
        subtext: wetBathDim
          ? `Wet bath footprint: ${wetBathDim}`
          : showerNoteVal,
      },
      freshWater: freshVal ? { text: freshVal } : notPublished(van.maker),
      grayWater: grayVal ? { text: grayVal } : notPublished(van.maker),
      wasteCapacity: wasteSpec,
      houseBattery: batteryVal
        ? {
            text: batteryVal,
            subtext: batteryWarranty ? `Battery warranty: ${batteryWarranty}` : undefined,
          }
        : notPublished(van.maker),
      inverter: inverterVal ? { text: inverterVal } : notPublished(van.maker),
      solarAndCharging:
        solarParts.length > 0
          ? { text: solarParts.join(" · ") }
          : notPublished(van.maker, "See manufacturer floorplan options"),
      connectivity:
        connParts.length > 0
          ? { text: connParts.join(" · ") }
          : notPublished(van.maker, "No factory Starlink / desk package listed in base ledger"),
      winterCapability: {
        text: van.winterRating,
        subtext: winterHardware,
      },
      buildAndWarranty: {
        text: `${van.buildQuality} tier`,
        subtext: warrantyVal ?? `Warranty figure not listed in summary ledger; verify on ${van.maker} spec sheet`,
      },
    },
  };
});

export interface SpecRowDefinition {
  key: keyof CompareVanProfile["specs"];
  label: string;
}

export interface SpecGroupDefinition {
  id: string;
  title: string;
  rows: SpecRowDefinition[];
}

export const COMPARE_SPEC_GROUPS: SpecGroupDefinition[] = [
  {
    id: "pricing",
    title: "Pricing & Positioning",
    rows: [
      { key: "vehicleType", label: "Vehicle Type" },
      { key: "startingPrice", label: "Verified Starting Price" },
      { key: "buildAndWarranty", label: "Build Tier & Warranty" },
    ],
  },
  {
    id: "chassis",
    title: "Chassis, Drivetrain, 4WD Transfer Case & Shell",
    rows: [
      { key: "chassis", label: "Chassis & Wheelbase" },
      { key: "drivetrain", label: "Drivetrain & Engine" },
      { key: "transferCaseAndTowing", label: "4WD / AWD System & Towing" },
      { key: "suspensionAndTires", label: "Suspension & Tires" },
      { key: "shellAndSlides", label: "Body Shell, Seam & Slide-Outs" },
      { key: "groundClearance", label: "Ground Clearance" },
      { key: "offRoadRating", label: "Off-Road Capability" },
    ],
  },
  {
    id: "dimensions",
    title: "Dimensions, Garage Clearance & Weight",
    rows: [
      { key: "exteriorLength", label: "Exterior Length" },
      { key: "exteriorWidth", label: "Exterior Body Width" },
      { key: "exteriorHeight", label: "Exterior Height / Garage Clearance" },
      { key: "interiorHeight", label: "Interior Standing Height" },
      { key: "gvwr", label: "GVWR (Gross Vehicle Weight Rating)" },
      { key: "fuelCapacity", label: "Fuel Tank Capacity" },
    ],
  },
  {
    id: "living",
    title: "Sleeping, Bathroom & Holding Tanks",
    rows: [
      { key: "sleepingCapacity", label: "Sleeping Capacity" },
      { key: "bathroomAndToilet", label: "Bathroom & Shower Setup" },
      { key: "freshWater", label: "Fresh Water Capacity" },
      { key: "grayWater", label: "Gray Water Capacity" },
      { key: "wasteCapacity", label: "Toilet / Black Tank Capacity" },
    ],
  },
  {
    id: "power",
    title: "Lithium Power, Connectivity & 4-Season",
    rows: [
      { key: "houseBattery", label: "House Battery Bank" },
      { key: "inverter", label: "Inverter" },
      { key: "solarAndCharging", label: "Solar & Alternator Charging" },
      { key: "connectivity", label: "Connectivity, Desk & A/C Notes" },
      { key: "winterCapability", label: "4-Season / Cold-Weather Hardware" },
    ],
  },
];
