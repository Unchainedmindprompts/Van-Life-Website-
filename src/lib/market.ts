/**
 * The Class B market index: every current model we can find, factory and
 * builder, compiled from the market census (Oct 2026).
 *
 * `verified` means the model has a completed fact ledger and appears in the
 * full comparison (/compare) and the match quiz. Everything else is LISTED
 * only: brand, model, chassis where the manufacturer publishes it, and a
 * link to the manufacturer. No specifications are claimed for listed models.
 *
 * Chassis is filled only where the census or a completed ledger states it.
 * Brand URLs were checked live on Oct 14, 2026.
 */

import type { VehicleType, VehicleWing } from "./vans";

export interface MarketModel {
  id: string;
  name: string;
  chassis?: string;
  verified?: boolean;
  vehicleType?: VehicleType;
  vehicleWing?: VehicleWing;
}

export interface MarketBrand {
  brand: string;
  url: string;
  type: "factory" | "builder";
  note?: string;
  models: MarketModel[];
}

export const MARKET: MarketBrand[] = [
  {
    brand: "Winnebago",
    url: "https://www.winnebago.com",
    type: "factory",
    models: [
      { id: "winnebago-revel", name: "Revel", chassis: "Sprinter", verified: true },
      { id: "winnebago-revel-sport", name: "Revel Sport", chassis: "Sprinter" },
      { id: "winnebago-travato", name: "Travato", chassis: "ProMaster", verified: true },
      { id: "winnebago-solis", name: "Solis", chassis: "ProMaster", verified: true },
      { id: "winnebago-solis-pocket", name: "Solis Pocket", chassis: "ProMaster" },
      { id: "winnebago-ekko-22a", name: "EKKO 22A", chassis: "Transit AWD Cutaway", verified: true, vehicleType: "crossover-truck" },
      { id: "winnebago-ekko-23b", name: "EKKO 23B", chassis: "Sprinter AWD Cutaway", verified: true, vehicleType: "crossover-truck" },
      { id: "winnebago-arka-20z", name: "ARKA 20Z", chassis: "Ram 5500 4x4 Expedition", verified: true, vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
    ],
  },
  {
    brand: "Thor Motor Coach",
    url: "https://www.thormotorcoach.com",
    type: "factory",
    models: [
      { id: "thor-scope", name: "Scope", chassis: "ProMaster" },
      { id: "thor-rize", name: "Rize", chassis: "ProMaster" },
      { id: "thor-sequence", name: "Sequence", chassis: "ProMaster", verified: true },
      { id: "thor-tellaro", name: "Tellaro", chassis: "ProMaster", verified: true },
      { id: "thor-palladium", name: "Palladium", chassis: "Transit", verified: true },
      { id: "thor-talavera", name: "Talavera", chassis: "Transit" },
      { id: "thor-sanctuary", name: "Sanctuary", chassis: "Sprinter" },
      { id: "thor-tranquility", name: "Tranquility", chassis: "Sprinter" },
      { id: "thor-tiburon-awd", name: "Tiburon AWD", chassis: "Sprinter 3500 AWD Cutaway", vehicleType: "crossover-truck", vehicleWing: "awd-class-c" },
      { id: "thor-magnitude-4x4", name: "Magnitude 4x4", chassis: "Ford F-550 / F-600 4x4", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
    ],
  },
  {
    brand: "Coachmen",
    url: "https://www.coachmenrv.com",
    type: "factory",
    models: [
      { id: "coachmen-beyond", name: "Beyond", chassis: "Transit", verified: true },
      { id: "coachmen-galleria", name: "Galleria", chassis: "Sprinter", verified: true },
      { id: "coachmen-nova", name: "Nova", chassis: "ProMaster", verified: true },
      { id: "coachmen-pixel", name: "Pixel" },
      { id: "coachmen-cross-trail-awd", name: "Cross Trail EV / AWD", chassis: "Transit 350HD AWD Cutaway", vehicleType: "crossover-truck", vehicleWing: "awd-class-c" },
    ],
  },
  {
    brand: "Airstream",
    url: "https://www.airstream.com",
    type: "factory",
    models: [
      { id: "airstream-interstate-19", name: "Interstate 19", chassis: "Sprinter" },
      { id: "airstream-interstate-19x", name: "Interstate 19X", chassis: "Sprinter" },
      { id: "airstream-interstate-24gl", name: "Interstate 24GL", chassis: "Sprinter" },
      { id: "airstream-interstate-24gt", name: "Interstate 24GT", chassis: "Sprinter" },
      { id: "airstream-interstate-24glx", name: "Interstate 24GLX", chassis: "Sprinter", verified: true },
      { id: "airstream-rangeline", name: "Rangeline", chassis: "ProMaster" },
    ],
  },
  {
    brand: "Jayco",
    url: "https://www.jayco.com",
    type: "factory",
    models: [
      { id: "jayco-swift", name: "Swift" },
      { id: "jayco-terrain", name: "Terrain", chassis: "Sprinter" },
      { id: "jayco-comet", name: "Comet" },
      { id: "jayco-granite-ridge-22t", name: "Granite Ridge 22T", chassis: "Transit 350HD AWD Cutaway", verified: true, vehicleType: "crossover-truck", vehicleWing: "awd-class-c" },
      { id: "jayco-granite-ridge-23s", name: "Granite Ridge 23S", chassis: "Sprinter 3500 AWD Cutaway", vehicleType: "crossover-truck", vehicleWing: "awd-class-c" },
      { id: "jayco-seneca-xt-29t", name: "Seneca XT 29T", chassis: "Ford F-550 4x4 Super C", verified: true, vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "jayco-seneca-xt-35l", name: "Seneca XT 32U / 35L", chassis: "Ford F-600 4x4 Super C", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
    ],
  },
  {
    brand: "Entegra Coach",
    url: "https://www.entegracoach.com",
    type: "factory",
    models: [
      { id: "entegra-ethos", name: "Ethos" },
      { id: "entegra-launch", name: "Launch", chassis: "Sprinter" },
      { id: "entegra-expanse", name: "Expanse", chassis: "Transit", verified: true },
      { id: "entegra-condor-22t", name: "Condor 22T", chassis: "Transit 350HD AWD Cutaway", verified: true, vehicleType: "crossover-truck", vehicleWing: "awd-class-c" },
      { id: "entegra-condor-23s", name: "Condor 23S", chassis: "Sprinter 3500 AWD Cutaway", verified: true, vehicleType: "crossover-truck", vehicleWing: "awd-class-c" },
      { id: "entegra-qwest-se", name: "Qwest / Qwest SE", chassis: "Sprinter 3500/4500 Cutaway", vehicleType: "crossover-truck", vehicleWing: "awd-class-c" },
      { id: "entegra-accolade-xt-29t", name: "Accolade XT 29T", chassis: "Ford F-550 4x4 Super C", verified: true, vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "entegra-accolade-xt-35l", name: "Accolade XT 32U / 35L", chassis: "Ford F-600 4x4 Super C", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
    ],
  },
  {
    brand: "Dynamax",
    url: "https://dynamaxcorp.com",
    type: "factory",
    note: "Heavy-duty Super C & luxury Class C manufacturer (Elkhart, Indiana).",
    models: [
      { id: "dynamax-isata-5-28ss-4x4", name: "Isata 5 28SS 4x4", chassis: "Ram 5500 SLT 4x4 Super C", verified: true, vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "dynamax-isata-5-30fw-4x4", name: "Isata 5 30FW / 34DS 4x4", chassis: "Ram 5500 SLT 4x4 Super C", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
    ],
  },
  {
    brand: "Renegade RV",
    url: "https://www.renegaderv.com",
    type: "factory",
    note: "Heavy-duty Super C diesel builder on Ford F-550/F-600 4x4 and Freightliner chassis.",
    models: [
      { id: "renegade-veracruz-4x4", name: "Veracruz 4x4", chassis: "Ford F-550 / F-600 4x4 Super C", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "renegade-villager-4x4", name: "Villager 4x4", chassis: "Ford F-550 4x4 Super C", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
    ],
  },
  {
    brand: "Grand Design",
    url: "https://www.granddesignrv.com",
    type: "factory",
    models: [
      { id: "grand-design-lineage-vt", name: "Lineage Series VT", chassis: "Transit", verified: true },
    ],
  },
  {
    brand: "Forest River",
    url: "https://www.forestriverinc.com",
    type: "factory",
    note: "New to Class B for 2027 under the Forest River name.",
    models: [
      { id: "forest-river-lucent", name: "Lucent", chassis: "Transit" },
      { id: "forest-river-sommar", name: "Sommar", chassis: "ProMaster" },
    ],
  },
  {
    brand: "Tiffin",
    url: "https://tiffinmotorhomes.com",
    type: "factory",
    models: [
      { id: "tiffin-gh1", name: "GH1", chassis: "Sprinter" },
      { id: "tiffin-gh2", name: "GH2", chassis: "Sprinter" },
      { id: "tiffin-open-trail-25ao", name: "Open Trail 25 AO", chassis: "Sprinter 3500XD AWD Cutaway", verified: true, vehicleType: "crossover-truck" },
      { id: "tiffin-open-trail-25co", name: "Open Trail 25 CO", chassis: "Sprinter 3500XD AWD Cutaway", vehicleType: "crossover-truck" },
    ],
  },
  {
    brand: "Pleasure-Way",
    url: "https://www.pleasureway.com",
    type: "factory",
    models: [
      { id: "pleasure-way-plateau", name: "Plateau" },
      { id: "pleasure-way-ascent", name: "Ascent" },
      { id: "pleasure-way-ontour-20", name: "Ontour 2.0", chassis: "Transit" },
      { id: "pleasure-way-ontour-22", name: "Ontour 2.2", chassis: "Transit", verified: true },
      { id: "pleasure-way-lexor", name: "Lexor" },
    ],
  },
  {
    brand: "Grech RV",
    url: "https://www.grechrv.com",
    type: "factory",
    models: [
      { id: "grech-strada-ion", name: "Strada-ion", chassis: "Sprinter" },
      { id: "grech-terreno", name: "Terreno-ion", chassis: "Sprinter", verified: true },
      { id: "grech-turismo-ion", name: "Turismo-ion", chassis: "Sprinter" },
      { id: "grech-vacanza-ion", name: "Vacanza-ion", chassis: "Sprinter" },
    ],
  },
  {
    brand: "Midwest Automotive Designs",
    url: "https://www.midwestautomotivedesigns.com",
    type: "factory",
    models: [
      { id: "midwest-passage", name: "Passage" },
      { id: "midwest-patriot", name: "Patriot" },
      { id: "midwest-patriot-cruiser", name: "Patriot Cruiser" },
    ],
  },
  {
    brand: "Chinook RV",
    url: "https://www.chinookrv.com",
    type: "factory",
    models: [
      { id: "chinook-bayside", name: "Bayside" },
      { id: "chinook-maverick-awd", name: "Maverick AWD", chassis: "Transit 350HD AWD Cutaway", vehicleType: "crossover-truck", vehicleWing: "awd-class-c" },
    ],
  },
  {
    brand: "Roadtrek",
    url: "https://www.roadtrek.com",
    type: "factory",
    note: "Still selling through dealers; factory lineup confirmation in progress.",
    models: [
      { id: "roadtrek-zion", name: "Zion" },
      { id: "roadtrek-play", name: "Play" },
      { id: "roadtrek-chase", name: "Chase" },
      { id: "roadtrek-ss-agile", name: "SS Agile" },
      { id: "roadtrek-westfalia-wave", name: "Westfalia Wave" },
    ],
  },
  {
    brand: "Remote Vans",
    url: "https://www.remotevans.com",
    type: "builder",
    note: "Production builder in Cincinnati, Ohio. Fixed-spec series on the Sprinter 144.",
    models: [
      { id: "remote-vans-t45", name: "T-45 Series", chassis: "Sprinter", verified: true },
      { id: "remote-vans-friday", name: "Friday Series", chassis: "Sprinter", verified: true },
      { id: "remote-vans-oasis", name: "Oasis Series", chassis: "Sprinter", verified: true },
      { id: "remote-vans-aegis", name: "Aegis Series", chassis: "Sprinter", verified: true },
    ],
  },
  {
    brand: "Storyteller Overland",
    url: "https://www.storytelleroverland.com",
    type: "builder",
    models: [
      { id: "storyteller-overland-mode", name: "MODE OG (Classic)", chassis: "Sprinter", verified: true },
      { id: "storyteller-mode-xo", name: "MODE XO", chassis: "Sprinter" },
      { id: "storyteller-mode-xl-crew", name: "MODE XL CREW", chassis: "Sprinter" },
      { id: "storyteller-mode-xl-tour", name: "MODE XL TOUR", chassis: "Sprinter" },
      { id: "storyteller-gxv-hilt", name: "GXV HILT", chassis: "Ram 5500 4x4", verified: true, vehicleType: "crossover-truck" },
    ],
  },
  {
    brand: "Sportsmobile",
    url: "https://www.sportsmobile.com",
    type: "builder",
    note: "Built to order since 1961, no fixed models. See our Sportsmobile review.",
    models: [
      { id: "sportsmobile-custom", name: "Custom conversions", chassis: "Sprinter / Transit / ProMaster" },
    ],
  },
  {
    brand: "Outside Van",
    url: "https://www.outsidevan.com",
    type: "builder",
    models: [
      { id: "outside-van-approach", name: "Approach" },
      { id: "outside-van-syncline", name: "Syncline" },
      { id: "outside-van-baseline", name: "Baseline" },
    ],
  },
  {
    brand: "VanDOit",
    url: "https://www.vandoit.com",
    type: "builder",
    models: [
      { id: "vandoit-moov", name: "MOOV", chassis: "Transit" },
      { id: "vandoit-liv", name: "LIV", chassis: "Transit" },
      { id: "vandoit-do", name: "DO", chassis: "Transit" },
    ],
  },
  {
    brand: "Rossmönster",
    url: "https://rossmonster.com",
    type: "builder",
    note: "Longmont, Colorado builder of Sprinter vans and F-350 / Class 5 hard-sided actuated pop-top expedition trucks.",
    models: [
      { id: "rossmonster-skye", name: "Skye", chassis: "Sprinter" },
      { id: "rossmonster-baja", name: "Baja Trail", chassis: "Ford F-350 4x4", verified: true, vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "rossmonster-baja-plus", name: "Baja Plus", chassis: "Ram 5500 / Ford F-550 4x4", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "rossmonster-haven", name: "Haven", chassis: "Ford F-350 4x4 Composite Cabin", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
    ],
  },
  {
    brand: "Dave & Matt Vans",
    url: "https://www.dmvans.com",
    type: "builder",
    note: "Direct-to-consumer value builds from Gypsum, Colorado.",
    models: [
      { id: "dave-matt-lv3", name: "LV3", chassis: "ProMaster" },
      { id: "dave-matt-lv5", name: "LV5", chassis: "ProMaster" },
      { id: "dave-matt-lv7", name: "LV7", chassis: "ProMaster" },
    ],
  },
  {
    brand: "TOURIG",
    url: "https://www.mytourig.com",
    type: "builder",
    note: "Bespoke expedition builds from Golden, Colorado. No production line.",
    models: [{ id: "tourig-custom", name: "Custom builds", chassis: "Sprinter / Transit" }],
  },
  {
    brand: "Titan Vans",
    url: "https://www.titanvans.com",
    type: "builder",
    models: [
      { id: "titan-classic", name: "Classic" },
      { id: "titan-metis", name: "Metis" },
      { id: "titan-ultra", name: "Ultra" },
    ],
  },
  {
    brand: "Field Van",
    url: "https://fieldvan.com",
    type: "builder",
    note: "Formerly Sportsmobile West (1989–2020); independent since July 2021 in Fresno, CA & Reno, NV. See our Field Van vs. Sportsmobile guide.",
    models: [
      { id: "field-van-shyft", name: "SHYFT", chassis: "Sprinter / Transit" },
      { id: "field-van-summit-s1", name: "Summit S1", chassis: "Sprinter / Transit" },
    ],
  },
  {
    brand: "Advanced RV",
    url: "https://www.advanced-rv.com",
    type: "builder",
    note: "One-off ultra-custom builds, from roughly $550,000. No fixed models.",
    models: [{ id: "advanced-rv-custom", name: "One-off custom builds", chassis: "Sprinter" }],
  },
  {
    brand: "ModVans",
    url: "https://www.modvans.com",
    type: "builder",
    models: [
      { id: "modvans-cv1", name: "CV1", chassis: "Transit" },
      { id: "modvans-mh1", name: "MH1", chassis: "Transit" },
    ],
  },
  {
    brand: "Vanworks",
    url: "https://www.vanworks.com",
    type: "builder",
    models: [{ id: "vanworks-switchback", name: "Switchback", chassis: "Sprinter" }],
  },
  {
    brand: "Benchmark Vehicles",
    url: "https://www.benchmarkvehicles.com",
    type: "builder",
    note: "Fully custom overland builds. No production line.",
    models: [{ id: "benchmark-custom", name: "Custom builds", chassis: "Sprinter" }],
  },
  {
    brand: "AEONrv",
    url: "https://www.aeonrv.com",
    type: "builder",
    note: "Reno, Nevada builder of all-electric R-15 composite AWD Transit crossovers.",
    models: [
      { id: "aeonrv", name: "AEONrv", chassis: "Ford Transit AWD SRW Cutaway", verified: true, vehicleType: "crossover-truck" },
      { id: "aeonrv-ext", name: "AEONrv EXT", chassis: "Ford Transit AWD DRW Cutaway", verified: true, vehicleType: "crossover-truck" },
    ],
  },
  {
    brand: "Supertramp Campers",
    url: "https://supertrampcampers.com",
    type: "builder",
    note: "Golden, Colorado vacuum-infused composite 4x4 expedition truck builder.",
    models: [
      { id: "supertramp-paragon", name: "Paragon", chassis: "Ford F-350 4x4", verified: true, vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "supertramp-megatron", name: "Megatron", chassis: "Ford F-550 4x4 (EOG)", verified: true, vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
    ],
  },
  {
    brand: "Rugged Mountain RV",
    url: "https://ruggedmountaincustomrv.com",
    type: "builder",
    note: "Emmett, Idaho factory-direct RVIA four-season flatbed and slide-in truck camper manufacturer (wood & 1.5\" full-composite).",
    models: [
      { id: "rugged-mountain-denali-3s", name: "Denali 3S / 3SC", chassis: "Class 5+ 4x4 Flatbed (550/5500+)", verified: true, vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "rugged-mountain-x12-x14", name: "X12 / X14 & Composite X12C / X14C", chassis: "Class 5+ 4x4 Flatbed (550/5500+)", verified: true, vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "rugged-mountain-denali-1s", name: "Denali 1S", chassis: "Class 4 / Class 5 4x4 Flatbed", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "rugged-mountain-granite-11rl", name: "Granite 11RL", chassis: "1-Ton DRW 4x4 Pickup", vehicleType: "crossover-truck", vehicleWing: "awd-class-c" },
    ],
  },
  {
    brand: "EarthRoamer",
    url: "https://earthroamer.com",
    type: "builder",
    note: "Dacono, Colorado carbon-fiber monocoque 4x4 expedition vehicle pioneer.",
    models: [
      { id: "earthroamer-lti", name: "LTi", chassis: "Ford F-550 4x4 Carbon Monocoque", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
      { id: "earthroamer-sx", name: "SX", chassis: "Chevy Silverado 6500HD 4x4 Carbon Monocoque", vehicleType: "crossover-truck", vehicleWing: "super-c-4x4" },
    ],
  },
];

export const ALL_MODELS: (MarketModel & { brand: string })[] = MARKET.flatMap((b) =>
  b.models.map((m) => ({ ...m, brand: b.brand }))
);

export function findModel(id: string) {
  return ALL_MODELS.find((m) => m.id === id);
}

export const VERIFIED_COUNT = ALL_MODELS.filter((m) => m.verified).length;
export const MODEL_COUNT = ALL_MODELS.length;
export const BRAND_COUNT = MARKET.length;
