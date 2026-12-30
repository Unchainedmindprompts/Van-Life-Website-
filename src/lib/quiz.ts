import { getVerifiedTelemetry } from "./spec-telemetry";
import { vans, type VanModel, type VehicleType } from "./vans";

/* ─── Questionnaire data and matching engine ─────────────────
   Extracted from the quiz UI so the matching logic can be tested
   independently. Chassis preference, strict fuel lock, budget
   ceiling, group sleeping capacity, required wet bath, and
   production-hiatus status are enforced as hard constraints in
   rankVans rather than soft preferences. */

export type VehicleScope = "all" | VehicleType;

export type ChassisFamily =
  | "sprinter"
  | "transit"
  | "ford-truck"
  | "promaster"
  | "ram-truck";

export type FuelProfile = "diesel-only" | "gas-only" | "gas-or-diesel";

type ModelId =
  | "winnebago-revel"
  | "winnebago-travato"
  | "winnebago-solis"
  | "storyteller-overland-mode"
  | "airstream-interstate-24glx"
  | "coachmen-nova"
  | "thor-sequence"
  | "thor-tellaro"
  | "coachmen-galleria"
  | "grech-terreno"
  | "remote-vans-t45"
  | "remote-vans-friday"
  | "remote-vans-oasis"
  | "remote-vans-aegis"
  | "thor-palladium"
  | "pleasure-way-ontour-22"
  | "grand-design-lineage-vt"
  | "entegra-expanse"
  | "coachmen-beyond"
  | "winnebago-ekko-22a"
  | "winnebago-ekko-23b"
  | "aeonrv"
  | "aeonrv-ext"
  | "tiffin-open-trail-25ao"
  | "supertramp-paragon"
  | "supertramp-megatron"
  | "rossmonster-baja"
  | "storyteller-gxv-hilt"
  | "entegra-condor-22t"
  | "entegra-condor-23s"
  | "jayco-granite-ridge-22t"
  | "entegra-accolade-xt-29t"
  | "jayco-seneca-xt-29t"
  | "dynamax-isata-5-28ss-4x4"
  | "rugged-mountain-denali-3s"
  | "winnebago-arka-20z"
  | "rugged-mountain-x12-x14";

export interface Option {
  id: string;
  label: string;
  sub: string;
  scores: Partial<Record<ModelId, number>>;
}

export interface Step {
  id: string;
  question: string;
  hint: string;
  segment?: boolean;
  options: Option[];
}

export function getChassisFamily(van: VanModel): ChassisFamily {
  if (van.chassis.includes("Mercedes-Benz Sprinter")) return "sprinter";
  if (van.chassis.includes("Ford Transit")) return "transit";
  if (van.chassis.includes("Ford F-")) return "ford-truck";
  if (van.chassis.includes("Ram 5500")) return "ram-truck";
  return "promaster";
}

export function getFuelProfile(van: VanModel): FuelProfile {
  if (
    van.id === "rugged-mountain-denali-3s" ||
    van.id === "rugged-mountain-x12-x14"
  ) {
    return "gas-or-diesel";
  }
  const family = getChassisFamily(van);
  if (family === "sprinter" || family === "ram-truck") return "diesel-only";
  if (
    family === "ford-truck" &&
    (van.chassis.includes("F-550") ||
      van.chassis.includes("F-600") ||
      van.chassis.includes("Power Stroke"))
  ) {
    return "diesel-only";
  }
  if (family === "ford-truck") return "gas-or-diesel";
  return "gas-only";
}

export function matchesChassisConstraint(
  van: VanModel,
  chassisPref?: string
): boolean {
  if (!chassisPref || chassisPref === "any") return true;
  const family = getChassisFamily(van);
  switch (chassisPref) {
    case "sprinter-only":
      return family === "sprinter";
    case "no-sprinter":
      return family !== "sprinter";
    case "ford-only":
      return (
        family === "transit" ||
        family === "ford-truck" ||
        van.id === "rugged-mountain-denali-3s" ||
        van.id === "rugged-mountain-x12-x14"
      );
    case "promaster-only":
      return family === "promaster";
    default:
      return true;
  }
}

export function matchesFuelConstraint(
  van: VanModel,
  fuelPref?: string
): boolean {
  if (!fuelPref) return true;
  const profile = getFuelProfile(van);
  if (fuelPref === "gas-only") {
    return profile === "gas-only" || profile === "gas-or-diesel";
  }
  if (fuelPref === "diesel-only") {
    return profile === "diesel-only" || profile === "gas-or-diesel";
  }
  return true;
}

export const steps: Step[] = [
  {
    id: "usage",
    question: "How will you use your van?",
    hint: "This shapes everything, from power system sizing to chassis choice.",
    options: [
      {
        id: "weekend",
        label: "Weekend trips",
        sub: "Mostly Friday to Sunday, home during the week",
        scores: { "winnebago-solis": 3, "thor-tellaro": 3, "thor-sequence": 3, "remote-vans-t45": 3, "thor-palladium": 3, "winnebago-travato": 2, "coachmen-nova": 2, "storyteller-overland-mode": 2, "grand-design-lineage-vt": 2, "entegra-expanse": 2, "coachmen-beyond": 2, "winnebago-ekko-22a": 2, "aeonrv": 2, "aeonrv-ext": 2, "supertramp-paragon": 2, "pleasure-way-ontour-22": 1, "winnebago-revel": 1, "airstream-interstate-24glx": 1, "coachmen-galleria": 1, "grech-terreno": 1, "remote-vans-friday": 1, "remote-vans-oasis": 1, "remote-vans-aegis": 1, "winnebago-ekko-23b": 1, "tiffin-open-trail-25ao": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1, "supertramp-megatron": 1 },
      },
      {
        id: "multiweek",
        label: "Multi-week adventures",
        sub: "Extended trips, a mix of campgrounds and boondocking",
        scores: { "winnebago-revel": 3, "storyteller-overland-mode": 3, "winnebago-travato": 3, "remote-vans-t45": 3, "remote-vans-friday": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "grand-design-lineage-vt": 3, "pleasure-way-ontour-22": 3, "thor-palladium": 3, "entegra-expanse": 3, "coachmen-beyond": 3, "winnebago-ekko-22a": 3, "winnebago-ekko-23b": 3, "aeonrv": 3, "aeonrv-ext": 4, "tiffin-open-trail-25ao": 3, "supertramp-paragon": 3, "rossmonster-baja": 3, "storyteller-gxv-hilt": 3, "supertramp-megatron": 3, "rugged-mountain-denali-3s": 3, "rugged-mountain-x12-x14": 4, "winnebago-arka-20z": 4, "winnebago-solis": 2, "coachmen-nova": 2, "coachmen-galleria": 2, "grech-terreno": 2, "airstream-interstate-24glx": 2, "thor-tellaro": 1, "thor-sequence": 1 },
      },
      {
        id: "fulltime",
        label: "Full-time van life",
        sub: "This is my home. It has to work every day",
        scores: { "grech-terreno": 3, "coachmen-galleria": 3, "airstream-interstate-24glx": 3, "remote-vans-friday": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "pleasure-way-ontour-22": 3, "grand-design-lineage-vt": 3, "coachmen-beyond": 3, "winnebago-ekko-22a": 3, "winnebago-ekko-23b": 3, "aeonrv": 3, "aeonrv-ext": 4, "tiffin-open-trail-25ao": 3, "rossmonster-baja": 3, "storyteller-gxv-hilt": 3, "supertramp-megatron": 3, "rugged-mountain-denali-3s": 4, "rugged-mountain-x12-x14": 4, "winnebago-arka-20z": 3, "entegra-expanse": 2, "winnebago-revel": 2, "storyteller-overland-mode": 2, "winnebago-travato": 2, "coachmen-nova": 2, "thor-palladium": 2, "supertramp-paragon": 2, "remote-vans-t45": 1, "winnebago-solis": 1 },
      },
    ],
  },
  {
    id: "terrain",
    question: "What terrain do you regularly drive?",
    hint: "Be honest. Most van trips stay on graded roads.",
    options: [
      {
        id: "pavement",
        label: "Mostly paved roads",
        sub: "Campgrounds, highway, the occasional dirt road",
        scores: { "winnebago-travato": 3, "coachmen-galleria": 3, "grech-terreno": 3, "coachmen-nova": 3, "pleasure-way-ontour-22": 4, "coachmen-beyond": 4, "entegra-expanse": 4, "grand-design-lineage-vt": 3, "thor-palladium": 3, "tiffin-open-trail-25ao": 3, "winnebago-ekko-22a": 3, "winnebago-ekko-23b": 2, "aeonrv": 2, "aeonrv-ext": 3, "airstream-interstate-24glx": 2, "thor-sequence": 2, "thor-tellaro": 2, "winnebago-solis": 2, "remote-vans-t45": 2, "remote-vans-friday": 1, "remote-vans-oasis": 1, "remote-vans-aegis": 1, "supertramp-paragon": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1 },
      },
      {
        id: "gravel",
        label: "Gravel and forest service roads",
        sub: "Rough terrain but not technical. Clearance helps",
        scores: { "storyteller-overland-mode": 4, "winnebago-revel": 4, "remote-vans-oasis": 4, "remote-vans-aegis": 4, "grand-design-lineage-vt": 4, "thor-palladium": 4, "winnebago-ekko-22a": 4, "winnebago-ekko-23b": 4, "aeonrv": 4, "aeonrv-ext": 4, "tiffin-open-trail-25ao": 3, "supertramp-paragon": 4, "rossmonster-baja": 4, "storyteller-gxv-hilt": 3, "supertramp-megatron": 3, "winnebago-arka-20z": 4, "rugged-mountain-x12-x14": 4, "rugged-mountain-denali-3s": 4, "remote-vans-t45": 3, "remote-vans-friday": 3, "airstream-interstate-24glx": 3, "pleasure-way-ontour-22": 3, "entegra-expanse": 3, "coachmen-beyond": 3, "grech-terreno": 2, "coachmen-galleria": 2, "winnebago-travato": 1, "coachmen-nova": 1, "winnebago-solis": 1 },
      },
      {
        id: "offroad",
        label: "Technical off-road",
        sub: "4WD-required routes, steep two-tracks, serious overlanding",
        scores: { "winnebago-revel": 5, "storyteller-overland-mode": 4, "remote-vans-oasis": 4, "remote-vans-aegis": 4, "supertramp-paragon": 5, "rossmonster-baja": 5, "storyteller-gxv-hilt": 5, "supertramp-megatron": 5, "winnebago-arka-20z": 5, "rugged-mountain-x12-x14": 3, "rugged-mountain-denali-3s": 2, "aeonrv": 4, "aeonrv-ext": 3, "winnebago-ekko-23b": 3, "winnebago-ekko-22a": 2, "tiffin-open-trail-25ao": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "airstream-interstate-24glx": 2, "thor-palladium": 2, "grand-design-lineage-vt": 2, "grech-terreno": 1, "coachmen-galleria": 1, "pleasure-way-ontour-22": 1, "entegra-expanse": 1, "coachmen-beyond": 1 },
      },
    ],
  },
  {
    id: "chassis",
    question: "Do you have a chassis or dealership service preference?",
    hint: "We enforce this as a strict filter—whether you specifically want a Mercedes-Benz Sprinter, or prefer a Ford or Ram that can be serviced at thousands of small-town American dealerships.",
    segment: true,
    options: [
      {
        id: "any",
        label: "Open to any chassis (Match by my needs & budget)",
        sub: "Compare Mercedes Sprinter, Ford, and Ram rigs purely on capability, layout, and price",
        scores: {},
      },
      {
        id: "sprinter-only",
        label: "Mercedes-Benz Sprinter only",
        sub: "High ground clearance, all-wheel drive, strong resale, and the biggest adventure-van following",
        scores: {},
      },
      {
        id: "no-sprinter",
        label: "No Mercedes Sprinter — Ford or Ram dealerships only",
        sub: "Easier small-town repair access at 3,000+ Ford and Ram service bays across North America",
        scores: {},
      },
      {
        id: "ford-only",
        label: "Ford only (Transit AWD van or Ford F-350 4x4)",
        sub: "Factory all-wheel drive or 4x4 truck capability with Ford dealerships in almost every town",
        scores: {},
      },
      {
        id: "promaster-only",
        label: "Ram ProMaster only",
        sub: "Widest steel cargo cabin for sleeping sideways, lowest step-in floor, and sharpest starting price",
        scores: {},
      },
    ],
  },
  {
    id: "fuel",
    question:
      "How will you drive it week-to-week—and do you prefer Gas or Diesel?",
    hint: "Modern diesel engines dislike constant 10-minute local errands, whereas they shine on long highway road trips, steep mountain passes, towing, fuel mileage, and resale value.",
    options: [
      {
        id: "auto-duty",
        label: "Not sure — match Gas or Diesel to how I travel",
        sub: "Leans Gas for short local drives & weekenders, or Diesel for long highway & mountain travel",
        scores: {},
      },
      {
        id: "short-trips-lean-gas",
        label: "Short local errands / second car + weekend trips (Lean Gas)",
        sub: "Frequent grocery runs, commuting, and quick starts where gasoline is simpler and worry-free",
        scores: {
          "thor-palladium": 3,
          "pleasure-way-ontour-22": 3,
          "grand-design-lineage-vt": 3,
          "entegra-expanse": 3,
          "coachmen-beyond": 3,
          "winnebago-ekko-22a": 3,
          "aeonrv": 3,
          "aeonrv-ext": 3,
          "winnebago-travato": 3,
          "winnebago-solis": 3,
          "coachmen-nova": 3,
          "thor-sequence": 3,
          "thor-tellaro": 3,
          "supertramp-paragon": 2,
          "rossmonster-baja": 2,
        },
      },
      {
        id: "highway-passes-lean-diesel",
        label: "Long highway road trips, mountain passes & towing (Lean Diesel)",
        sub: "Costs more upfront, but delivers better highway MPG, effortless high-altitude climbing, and stronger resale",
        scores: {
          "winnebago-revel": 4,
          "storyteller-overland-mode": 4,
          "remote-vans-t45": 4,
          "remote-vans-friday": 4,
          "remote-vans-oasis": 4,
          "remote-vans-aegis": 4,
          "grech-terreno": 4,
          "airstream-interstate-24glx": 4,
          "coachmen-galleria": 3,
          "winnebago-ekko-23b": 4,
          "tiffin-open-trail-25ao": 4,
          "storyteller-gxv-hilt": 4,
          "rossmonster-baja": 4,
          "supertramp-paragon": 3,
          "grand-design-lineage-vt": 2,
          "pleasure-way-ontour-22": 2,
          "coachmen-beyond": 2,
          "entegra-expanse": 2,
          "thor-palladium": 2,
          "winnebago-ekko-22a": 2,
          "aeonrv": 2,
          "aeonrv-ext": 2,
        },
      },
      {
        id: "gas-only",
        label: "Gasoline only",
        sub: "Simple fill-ups at any regular gas pump and easy everyday driving anywhere",
        scores: {
          "grand-design-lineage-vt": 3,
          "pleasure-way-ontour-22": 3,
          "thor-palladium": 3,
          "coachmen-beyond": 3,
          "entegra-expanse": 3,
          "winnebago-ekko-22a": 3,
          "aeonrv": 3,
          "aeonrv-ext": 3,
          "winnebago-travato": 3,
          "winnebago-solis": 3,
          "coachmen-nova": 3,
          "thor-sequence": 3,
          "thor-tellaro": 3,
          "supertramp-paragon": 3,
          "rossmonster-baja": 2,
        },
      },
      {
        id: "diesel-only",
        label: "Turbo-Diesel only",
        sub: "Maximum low-end mountain torque, long-distance highway range, towing power, and resale value",
        scores: {
          "winnebago-revel": 3,
          "storyteller-overland-mode": 3,
          "remote-vans-t45": 3,
          "remote-vans-friday": 3,
          "remote-vans-oasis": 3,
          "remote-vans-aegis": 3,
          "grech-terreno": 3,
          "airstream-interstate-24glx": 3,
          "coachmen-galleria": 3,
          "winnebago-ekko-23b": 3,
          "tiffin-open-trail-25ao": 3,
          "storyteller-gxv-hilt": 3,
          "rossmonster-baja": 3,
          "supertramp-paragon": 2,
        },
      },
    ],
  },
  {
    id: "party",
    question: "How many people will sleep in the van?",
    hint: "The most common mistake in this market is buying a van that sleeps fewer people than travel in it.",
    options: [
      {
        id: "solo",
        label: "Just me",
        sub: "Solo traveler. Space is less critical",
        scores: { "winnebago-solis": 2, "thor-tellaro": 2, "thor-sequence": 2, "storyteller-overland-mode": 2, "winnebago-revel": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "remote-vans-oasis": 2, "remote-vans-aegis": 2, "thor-palladium": 2, "grand-design-lineage-vt": 2, "aeonrv": 2, "aeonrv-ext": 1, "supertramp-paragon": 2, "winnebago-ekko-22a": 2, "winnebago-travato": 1, "coachmen-nova": 1, "airstream-interstate-24glx": 1, "coachmen-galleria": 1, "grech-terreno": 1, "pleasure-way-ontour-22": 1, "entegra-expanse": 1, "coachmen-beyond": 1, "winnebago-ekko-23b": 1, "tiffin-open-trail-25ao": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1, "supertramp-megatron": 1 },
      },
      {
        id: "couple",
        label: "Two people",
        sub: "A couple living and traveling together",
        scores: { "winnebago-travato": 3, "airstream-interstate-24glx": 3, "coachmen-galleria": 3, "grech-terreno": 3, "remote-vans-t45": 3, "remote-vans-friday": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "pleasure-way-ontour-22": 3, "grand-design-lineage-vt": 3, "entegra-expanse": 3, "coachmen-beyond": 3, "winnebago-ekko-22a": 3, "winnebago-ekko-23b": 3, "aeonrv": 3, "aeonrv-ext": 3, "tiffin-open-trail-25ao": 3, "supertramp-paragon": 3, "rossmonster-baja": 3, "storyteller-gxv-hilt": 3, "supertramp-megatron": 3, "thor-palladium": 2, "winnebago-revel": 2, "storyteller-overland-mode": 2, "coachmen-nova": 2, "thor-sequence": 2, "thor-tellaro": 2, "winnebago-solis": 2 },
      },
      {
        id: "group",
        label: "3 or more",
        sub: "Family or group. Real sleeping capacity matters",
        scores: { "winnebago-solis": 5, "aeonrv-ext": 5, "grand-design-lineage-vt": 4, "winnebago-ekko-23b": 5, "winnebago-ekko-22a": 4, "supertramp-paragon": 4, "rossmonster-baja": 4, "rugged-mountain-denali-3s": 4, "rugged-mountain-x12-x14": 4, "winnebago-arka-20z": 4, "aeonrv": 3, "tiffin-open-trail-25ao": 3, "storyteller-gxv-hilt": 3, "thor-tellaro": 3, "storyteller-overland-mode": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "remote-vans-oasis": 2, "remote-vans-aegis": 2 },
      },
    ],
  },
  {
    id: "pets",
    question: "Are pets or furry friends traveling with you?",
    hint: "Pets change the safety and comfort math—from running air conditioning on battery power (unplugged) at trailheads and grocery stops to crate floor space, step-in height, and water for muddy paws.",
    options: [
      {
        id: "no-pets",
        label: "No pets on board",
        sub: "Human crew only—no unplugged pet-cooling or crate-floor constraints",
        scores: {},
      },
      {
        id: "small-pet-with-us",
        label: "Small dog or cat (mostly stays with us)",
        sub: "Under ~35 lbs · Quiet cabin insulation, climate stability, and easy step-in comfort matter",
        scores: {
          "remote-vans-t45": 3,
          "remote-vans-friday": 3,
          "remote-vans-oasis": 3,
          "remote-vans-aegis": 3,
          "storyteller-overland-mode": 3,
          "winnebago-travato": 3,
          "pleasure-way-ontour-22": 3,
          "grand-design-lineage-vt": 3,
          "grech-terreno": 3,
          "airstream-interstate-24glx": 3,
          "aeonrv": 3,
          "aeonrv-ext": 3,
          "winnebago-ekko-22a": 3,
          "coachmen-nova": 2,
          "thor-palladium": 2,
          "winnebago-revel": 2,
          "tiffin-open-trail-25ao": 2,
          "winnebago-ekko-23b": 2,
          "rossmonster-baja": 2,
          "storyteller-gxv-hilt": 2,
          "coachmen-beyond": 1,
          "entegra-expanse": 1,
          "coachmen-galleria": 1,
          "supertramp-paragon": 1,
        },
      },
      {
        id: "unplugged-ac-safety",
        label: "Pets wait inside the van at stops (Battery A/C critical)",
        sub: "Trailheads, grocery runs, or National Parks—needs strong lithium battery A/C & thermal safety",
        scores: {
          "grech-terreno": 5,
          "remote-vans-friday": 5,
          "remote-vans-oasis": 5,
          "remote-vans-aegis": 5,
          "storyteller-gxv-hilt": 5,
          "rossmonster-baja": 5,
          "airstream-interstate-24glx": 4,
          "storyteller-overland-mode": 4,
          "winnebago-revel": 4,
          "winnebago-travato": 4,
          "remote-vans-t45": 4,
          "grand-design-lineage-vt": 4,
          "aeonrv": 4,
          "aeonrv-ext": 5,
          "pleasure-way-ontour-22": 3,
          "thor-palladium": 3,
          "tiffin-open-trail-25ao": 3,
          "winnebago-ekko-22a": 2,
          "winnebago-ekko-23b": 2,
          "supertramp-paragon": 2,
        },
      },
      {
        id: "large-or-multi-dogs",
        label: "Large dog (60+ lbs) or multiple pets",
        sub: "Needs open floor or gear-garage crate room, strong off-grid A/C reserve, and exterior paw washdown",
        scores: {
          "remote-vans-friday": 5,
          "remote-vans-aegis": 5,
          "aeonrv": 5,
          "aeonrv-ext": 5,
          "winnebago-ekko-23b": 5,
          "remote-vans-oasis": 4,
          "storyteller-overland-mode": 4,
          "grand-design-lineage-vt": 4,
          "winnebago-revel": 4,
          "winnebago-ekko-22a": 4,
          "tiffin-open-trail-25ao": 4,
          "rossmonster-baja": 4,
          "storyteller-gxv-hilt": 4,
          "grech-terreno": 4,
          "airstream-interstate-24glx": 3,
          "remote-vans-t45": 3,
          "supertramp-paragon": 3,
          "pleasure-way-ontour-22": 2,
          "thor-palladium": 2,
          "winnebago-travato": 2,
          "coachmen-galleria": 1,
          "coachmen-nova": 1,
        },
      },
    ],
  },
  {
    id: "winter",
    question: "Will you camp in real winter?",
    hint: "Snow, freezing nights, ski trips, hunting season. Be honest about how cold.",
    options: [
      {
        id: "rarely",
        label: "Rarely or never",
        sub: "Three-season use, stored or parked in winter",
        scores: { "thor-sequence": 2, "thor-tellaro": 2, "winnebago-solis": 2, "remote-vans-t45": 2, "thor-palladium": 1, "pleasure-way-ontour-22": 1, "grand-design-lineage-vt": 1, "entegra-expanse": 1, "coachmen-beyond": 1, "winnebago-travato": 1, "coachmen-nova": 1, "winnebago-revel": 1, "storyteller-overland-mode": 1, "coachmen-galleria": 1, "grech-terreno": 1, "airstream-interstate-24glx": 1, "remote-vans-friday": 1, "remote-vans-oasis": 1, "remote-vans-aegis": 1, "winnebago-ekko-22a": 1, "winnebago-ekko-23b": 1, "aeonrv": 1, "aeonrv-ext": 1, "tiffin-open-trail-25ao": 1, "supertramp-paragon": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1, "supertramp-megatron": 1 },
      },
      {
        id: "occasional",
        label: "Occasional cold nights",
        sub: "Shoulder seasons and mild freezes, not deep winter",
        scores: { "winnebago-travato": 3, "coachmen-nova": 3, "pleasure-way-ontour-22": 3, "thor-palladium": 3, "entegra-expanse": 3, "coachmen-beyond": 3, "winnebago-ekko-22a": 3, "winnebago-ekko-23b": 3, "tiffin-open-trail-25ao": 3, "aeonrv": 3, "aeonrv-ext": 3, "supertramp-paragon": 3, "rossmonster-baja": 3, "storyteller-gxv-hilt": 3, "grand-design-lineage-vt": 2, "winnebago-revel": 2, "thor-tellaro": 2, "winnebago-solis": 2, "coachmen-galleria": 2, "airstream-interstate-24glx": 2, "storyteller-overland-mode": 2, "grech-terreno": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "remote-vans-oasis": 3, "remote-vans-aegis": 2, "thor-sequence": 1, "supertramp-megatron": 2 },
      },
      {
        id: "serious",
        label: "Serious four-season use",
        sub: "Sustained freezing temps are part of the plan",
        scores: { "grech-terreno": 5, "aeonrv": 5, "aeonrv-ext": 5, "rossmonster-baja": 5, "storyteller-gxv-hilt": 5, "supertramp-paragon": 5, "supertramp-megatron": 5, "rugged-mountain-denali-3s": 5, "rugged-mountain-x12-x14": 5, "winnebago-arka-20z": 5, "storyteller-overland-mode": 4, "grand-design-lineage-vt": 4, "coachmen-galleria": 4, "coachmen-nova": 4, "winnebago-ekko-22a": 4, "winnebago-ekko-23b": 4, "tiffin-open-trail-25ao": 3, "airstream-interstate-24glx": 3, "winnebago-revel": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "pleasure-way-ontour-22": 3, "thor-palladium": 3, "entegra-expanse": 2, "coachmen-beyond": 2, "winnebago-travato": 2, "thor-tellaro": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "winnebago-solis": 1 },
      },
    ],
  },
  {
    id: "bathroom",
    question: "What do you need for a bathroom?",
    hint: "This quietly eliminates half the market, so it matters more than most people expect.",
    options: [
      {
        id: "full",
        label: "A real enclosed wet bath",
        sub: "Shower and toilet in the van, non-negotiable",
        scores: { "winnebago-revel": 2, "winnebago-travato": 2, "winnebago-solis": 2, "airstream-interstate-24glx": 2, "coachmen-nova": 2, "thor-sequence": 2, "thor-tellaro": 2, "coachmen-galleria": 2, "grech-terreno": 2, "thor-palladium": 2, "pleasure-way-ontour-22": 2, "grand-design-lineage-vt": 2, "entegra-expanse": 2, "coachmen-beyond": 2, "winnebago-ekko-22a": 2, "winnebago-ekko-23b": 2, "aeonrv": 2, "aeonrv-ext": 2, "tiffin-open-trail-25ao": 2, "supertramp-paragon": 2, "rossmonster-baja": 2, "storyteller-gxv-hilt": 2, "supertramp-megatron": 2 },
      },
      {
        id: "flexible",
        label: "Flexible",
        sub: "A shower system and a portable or cassette toilet are fine",
        scores: { "storyteller-overland-mode": 3, "remote-vans-t45": 3, "remote-vans-friday": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "winnebago-revel": 1, "winnebago-travato": 1, "winnebago-solis": 1, "airstream-interstate-24glx": 1, "coachmen-nova": 1, "thor-sequence": 1, "thor-tellaro": 1, "coachmen-galleria": 1, "grech-terreno": 1, "thor-palladium": 1, "pleasure-way-ontour-22": 1, "grand-design-lineage-vt": 1, "entegra-expanse": 1, "coachmen-beyond": 1, "winnebago-ekko-22a": 1, "winnebago-ekko-23b": 1, "aeonrv": 1, "aeonrv-ext": 1, "tiffin-open-trail-25ao": 1, "supertramp-paragon": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1, "supertramp-megatron": 1 },
      },
      {
        id: "minimal",
        label: "Minimal is fine",
        sub: "Campground facilities or the outdoors work for me",
        scores: { "storyteller-overland-mode": 3, "winnebago-solis": 2, "remote-vans-t45": 3, "remote-vans-friday": 2, "remote-vans-oasis": 2, "remote-vans-aegis": 2, "winnebago-revel": 1, "winnebago-travato": 1, "airstream-interstate-24glx": 1, "coachmen-nova": 1, "thor-sequence": 1, "thor-tellaro": 1, "coachmen-galleria": 1, "grech-terreno": 1, "thor-palladium": 1, "pleasure-way-ontour-22": 1, "grand-design-lineage-vt": 1, "entegra-expanse": 1, "coachmen-beyond": 1, "winnebago-ekko-22a": 1, "winnebago-ekko-23b": 1, "aeonrv": 1, "aeonrv-ext": 1, "tiffin-open-trail-25ao": 1, "supertramp-paragon": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1, "supertramp-megatron": 1 },
      },
    ],
  },
  {
    id: "budget",
    question: "What is your budget for the van?",
    hint: "We treat this as a hard limit, not a suggestion. Prices are new, at the manufacturer or dealer starting price, verified against the maker.",
    options: [
      {
        id: "under150",
        label: "Under $150,000",
        sub: "The most affordable new Class B vans",
        scores: { "thor-tellaro": 5, "winnebago-solis": 2, "thor-sequence": 2 },
      },
      {
        id: "150to200",
        label: "$150,000 to $200,000",
        sub: "Where most factory Class B vans & the F-350 Paragon start",
        scores: { "remote-vans-t45": 5, "supertramp-paragon": 5, "thor-palladium": 4, "winnebago-solis": 4, "thor-sequence": 4, "coachmen-nova": 4, "winnebago-travato": 4, "storyteller-overland-mode": 4, "remote-vans-friday": 4, "thor-tellaro": 2 },
      },
      {
        id: "200to275",
        label: "$200,000 to $275,000",
        sub: "Premium AWD vans & composite crossovers (EKKO, AEONrv / EXT, Open Trail, Denali + truck)",
        scores: { "winnebago-revel": 4, "remote-vans-oasis": 4, "remote-vans-aegis": 4, "coachmen-galleria": 4, "pleasure-way-ontour-22": 4, "grand-design-lineage-vt": 4, "entegra-expanse": 4, "coachmen-beyond": 4, "winnebago-ekko-22a": 4, "winnebago-ekko-23b": 4, "aeonrv": 4, "aeonrv-ext": 4, "tiffin-open-trail-25ao": 4, "rugged-mountain-denali-3s": 4, "rugged-mountain-x12-x14": 4, "supertramp-paragon": 2, "thor-palladium": 1, "airstream-interstate-24glx": 1, "storyteller-overland-mode": 1, "remote-vans-friday": 1, "remote-vans-t45": 1 },
      },
      {
        id: "275plus",
        label: "$275,000 and up",
        sub: "Top-tier luxury vans & 4x4 expedition trucks",
        scores: { "grech-terreno": 5, "airstream-interstate-24glx": 5, "rossmonster-baja": 5, "storyteller-gxv-hilt": 5, "winnebago-arka-20z": 5, "supertramp-megatron": 4, "coachmen-galleria": 2, "remote-vans-aegis": 2, "pleasure-way-ontour-22": 2, "grand-design-lineage-vt": 2, "winnebago-ekko-23b": 2, "aeonrv": 2, "aeonrv-ext": 2, "tiffin-open-trail-25ao": 2, "remote-vans-oasis": 1, "winnebago-revel": 1 },
      },
    ],
  },
  {
    id: "timeline",
    question: "When are you hoping to buy?",
    hint: "No scoring here. This just lets us tailor what we send you.",
    segment: true,
    options: [
      { id: "now", label: "Ready now", sub: "Actively shopping, want to buy in the next few months", scores: {} },
      { id: "soon", label: "Within 3 to 6 months", sub: "Narrowing it down, doing final research", scores: {} },
      { id: "researching", label: "Just researching", sub: "Learning the market, no deadline", scores: {} },
    ],
  },
  {
    id: "priority",
    question: "What matters most to you?",
    hint: "Your honest answer here is the tiebreaker.",
    options: [
      {
        id: "offroad",
        label: "Off-road capability",
        sub: "I want to go places other vans cannot",
        scores: { "winnebago-revel": 5, "storyteller-overland-mode": 5, "supertramp-paragon": 5, "rossmonster-baja": 5, "storyteller-gxv-hilt": 5, "supertramp-megatron": 5, "remote-vans-oasis": 4, "remote-vans-aegis": 4, "aeonrv": 4, "aeonrv-ext": 3, "winnebago-ekko-23b": 3, "thor-palladium": 3, "grand-design-lineage-vt": 3, "winnebago-ekko-22a": 2, "tiffin-open-trail-25ao": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "airstream-interstate-24glx": 2, "grech-terreno": 1, "coachmen-galleria": 1, "pleasure-way-ontour-22": 1, "entegra-expanse": 1, "coachmen-beyond": 1 },
      },
      {
        id: "reliability",
        label: "Service network and support",
        sub: "When something breaks, I want a dealer who can fix it",
        scores: { "winnebago-travato": 4, "pleasure-way-ontour-22": 4, "coachmen-beyond": 4, "entegra-expanse": 4, "winnebago-ekko-22a": 4, "winnebago-ekko-23b": 4, "tiffin-open-trail-25ao": 3, "thor-palladium": 3, "grand-design-lineage-vt": 3, "winnebago-revel": 3, "winnebago-solis": 3, "airstream-interstate-24glx": 3, "coachmen-nova": 2, "coachmen-galleria": 2, "thor-sequence": 2, "thor-tellaro": 2, "aeonrv": 2, "aeonrv-ext": 2, "rossmonster-baja": 2, "supertramp-paragon": 2, "storyteller-gxv-hilt": 2, "grech-terreno": 1, "storyteller-overland-mode": 1, "remote-vans-t45": 1, "remote-vans-friday": 1, "remote-vans-oasis": 1, "remote-vans-aegis": 1, "supertramp-megatron": 1 },
      },
      {
        id: "value",
        label: "Value for money",
        sub: "Maximum van for minimum spend",
        scores: { "thor-tellaro": 5, "thor-sequence": 4, "winnebago-solis": 4, "remote-vans-t45": 4, "supertramp-paragon": 4, "aeonrv-ext": 4, "thor-palladium": 3, "coachmen-nova": 3, "winnebago-ekko-22a": 3, "aeonrv": 3, "grand-design-lineage-vt": 2, "winnebago-travato": 2, "remote-vans-friday": 2, "entegra-expanse": 2, "coachmen-beyond": 2, "pleasure-way-ontour-22": 2, "tiffin-open-trail-25ao": 2, "winnebago-ekko-23b": 2, "storyteller-overland-mode": 1, "remote-vans-oasis": 1, "remote-vans-aegis": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1 },
      },
      {
        id: "comfort",
        label: "Interior comfort and finish",
        sub: "I want it to feel like a premium living space",
        scores: { "grech-terreno": 5, "airstream-interstate-24glx": 5, "tiffin-open-trail-25ao": 4, "aeonrv": 4, "aeonrv-ext": 4, "rossmonster-baja": 4, "storyteller-gxv-hilt": 4, "pleasure-way-ontour-22": 4, "coachmen-galleria": 4, "winnebago-ekko-23b": 3, "winnebago-ekko-22a": 3, "grand-design-lineage-vt": 3, "coachmen-beyond": 3, "entegra-expanse": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "supertramp-megatron": 3, "winnebago-travato": 2, "coachmen-nova": 2, "remote-vans-friday": 2, "thor-palladium": 2, "supertramp-paragon": 2, "winnebago-revel": 1, "storyteller-overland-mode": 1, "winnebago-solis": 1, "thor-sequence": 1, "thor-tellaro": 1, "remote-vans-t45": 1 },
      },
    ],
  },
];

/* ─── Scoring engine ─────────────────────────────────────── */

const ALL_IDS = vans.map((v) => v.id) as ModelId[];

export interface RankedVan {
  van: VanModel;
  total: number;
  byStep: Record<string, number>;
  tier: number; // 0 = inside budget, 1 = within 10% stretch, 2 = beyond
  overBy: number;
}

export interface PetSafetyAssessment {
  status: "strong" | "moderate" | "caution";
  badge: string;
  climateNote: string;
  spaceAndSafetyNote: string;
}

export interface ChassisAssessment {
  status: "strong" | "caution";
  badge: string;
  serviceAndPlatformNote: string;
  conflictNote?: string;
}

export interface PowertrainAssessment {
  status: "strong" | "caution";
  badge: string;
  dutyCycleNote: string;
  altitudeAndResaleNote: string;
  showRegenProtocolLink: boolean;
  conflictNote?: string;
}

const BUDGET_CEILINGS: Record<string, number> = {
  under150: 150000,
  "150to200": 200000,
  "200to275": 275000,
  "275plus": Number.POSITIVE_INFINITY,
};

const POWER_LIFT_GARAGE_IDS = new Set<string>([
  "winnebago-revel",
  "storyteller-overland-mode",
  "remote-vans-t45",
  "remote-vans-friday",
  "remote-vans-oasis",
  "remote-vans-aegis",
  "grand-design-lineage-vt",
]);

const HIGH_STEP_EXPEDITION_IDS = new Set<string>([
  "storyteller-gxv-hilt",
  "rossmonster-baja",
  "supertramp-paragon",
  "supertramp-megatron",
  "entegra-accolade-xt-29t",
  "jayco-seneca-xt-29t",
  "dynamax-isata-5-28ss-4x4",
  "rugged-mountain-denali-3s",
  "winnebago-arka-20z",
  "rugged-mountain-x12-x14",
]);

export function rankVans(
  answers: Record<string, string>,
  vehicleScope: VehicleScope = "all"
): RankedVan[] {
  const totals: Record<string, { total: number; byStep: Record<string, number> }> = {};
  ALL_IDS.forEach((id) => (totals[id] = { total: 0, byStep: {} }));

  steps.forEach((step) => {
    const answerId = answers[step.id];
    if (!answerId) return;
    const option = step.options.find((o) => o.id === answerId);
    if (!option) return;
    Object.entries(option.scores).forEach(([vanId, pts]) => {
      if (pts === undefined || !totals[vanId]) return;
      totals[vanId].total += pts;
      totals[vanId].byStep[step.id] = pts;
    });
  });

  // Auto duty-cycle inference when a first-time buyer selects "auto-duty"
  if (answers["fuel"] === "auto-duty") {
    const isShortTripProfile =
      answers["usage"] === "weekend" && answers["terrain"] === "pavement";
    const isLongHaulMountainProfile =
      (answers["usage"] === "multiweek" || answers["usage"] === "fulltime") &&
      (answers["terrain"] === "gravel" ||
        answers["terrain"] === "offroad" ||
        answers["winter"] === "serious");

    vans.forEach((v) => {
      const fp = getFuelProfile(v);
      const fam = getChassisFamily(v);
      if (isShortTripProfile && (fp === "gas-only" || fp === "gas-or-diesel")) {
        totals[v.id].total += 2;
        totals[v.id].byStep["fuel"] = 2;
      } else if (isLongHaulMountainProfile) {
        if (fp === "diesel-only" || fp === "gas-or-diesel") {
          totals[v.id].total += 2;
          totals[v.id].byStep["fuel"] = 2;
        } else if (fam === "transit") {
          totals[v.id].total += 1;
          totals[v.id].byStep["fuel"] = 1;
        }
      }
    });
  }

  const scopedVans = (
    vehicleScope === "all"
      ? vans
      : vans.filter((v) => v.vehicleType === vehicleScope)
  ).filter((v) => v.orderStatus !== "production-hiatus");

  const ceiling = BUDGET_CEILINGS[answers["budget"]] ?? Number.POSITIVE_INFINITY;
  const stretch = Number.isFinite(ceiling) ? Math.round(ceiling * 1.1) : Number.POSITIVE_INFINITY;

  const evaluated = scopedVans.map((van) => {
    const effectivePrice =
      van.id === "rugged-mountain-denali-3s" ||
      van.id === "rugged-mountain-x12-x14"
        ? van.priceFrom + 105000
        : van.priceFrom;
    const tier =
      effectivePrice <= ceiling ? 0 : effectivePrice <= stretch ? 1 : 2;
    const chassisOk = matchesChassisConstraint(van, answers["chassis"]);
    const fuelOk = matchesFuelConstraint(van, answers["fuel"]);
    const bathOk =
      answers["bathroom"] !== "full" ||
      van.bathroom === "Wet bath" ||
      van.bathroom === "Dry bath";
    const partyOk =
      answers["party"] !== "group" || van.sleepsMax >= 3;

    return {
      van,
      total: totals[van.id].total,
      byStep: totals[van.id].byStep,
      tier,
      overBy: Number.isFinite(ceiling) ? Math.max(0, effectivePrice - ceiling) : 0,
      chassisOk,
      fuelOk,
      bathOk,
      partyOk,
    };
  });

  const strictPool = evaluated.filter(
    (r) => r.chassisOk && r.fuelOk && r.bathOk && r.partyOk
  );
  const chassisAndFuelPool = evaluated.filter(
    (r) => r.chassisOk && r.fuelOk && (r.bathOk || r.partyOk)
  );
  const chassisAndFuelOnlyPool = evaluated.filter(
    (r) => r.chassisOk && r.fuelOk
  );
  const chassisAndCabinPool = evaluated.filter(
    (r) => r.chassisOk && r.bathOk && r.partyOk
  );
  const chassisOnlyPool = evaluated.filter((r) => r.chassisOk);
  const fuelAndCabinPool = evaluated.filter(
    (r) => r.fuelOk && r.bathOk && r.partyOk
  );
  const fuelOnlyPool = evaluated.filter((r) => r.fuelOk);
  const cabinOnlyPool = evaluated.filter((r) => r.bathOk && r.partyOk);

  const pool =
    strictPool.length > 0
      ? strictPool
      : chassisAndFuelPool.length > 0
        ? chassisAndFuelPool
        : chassisAndFuelOnlyPool.length > 0
          ? chassisAndFuelOnlyPool
          : chassisAndCabinPool.length > 0
            ? chassisAndCabinPool
            : chassisOnlyPool.length > 0
              ? chassisOnlyPool
              : fuelAndCabinPool.length > 0
                ? fuelAndCabinPool
                : fuelOnlyPool.length > 0
                  ? fuelOnlyPool
                  : cabinOnlyPool.length > 0
                    ? cabinOnlyPool
                    : evaluated;

  return pool
    .sort((a, b) => a.tier - b.tier || b.total - a.total)
    .map(({ chassisOk: _c, fuelOk: _f, bathOk: _b, partyOk: _p, ...rest }) => {
      void _c;
      void _f;
      void _b;
      void _p;
      return rest;
    });
}

export function buildPowertrainAssessment(
  van: VanModel,
  answers: Record<string, string>
): PowertrainAssessment | null {
  const fuelPref = answers["fuel"];
  if (!fuelPref) return null;

  const family = getChassisFamily(van);
  const fuelProfile = getFuelProfile(van);
  const isShortTripDriver =
    fuelPref === "short-trips-lean-gas" ||
    (fuelPref === "auto-duty" && answers["usage"] === "weekend");

  if (fuelProfile === "diesel-only") {
    const hadGasConflict = fuelPref === "gas-only";
    const status: PowertrainAssessment["status"] =
      hadGasConflict || isShortTripDriver ? "caution" : "strong";

    const badge =
      family === "ram-truck"
        ? "6.7L Cummins Turbo-Diesel"
        : "2.0L Twin-Turbo Diesel";

    const dutyCycleNote = isShortTripDriver
      ? "Short-trip heads-up: Modern diesel engines use an exhaust soot filter that needs steady highway heat to burn clean. If you use this rig for 10-minute local errands, schedule a 30–45 minute steady 55–70 MPH highway drive every 150–250 town miles (with fuel above 1/4 tank)."
      : "Long-haul highway sweet spot: Sustained 2+ hour highway drives naturally keep a modern diesel's exhaust soot filter clean—avoiding short-trip buildup while stretching fuel range.";

    const altitudeAndResaleNote =
      family === "ram-truck"
        ? "Massive low-RPM Cummins diesel torque pulls 10,000-ft mountain passes and heavy trailers effortlessly with exhaust-brake downhill control and benchmark expedition resale."
        : "332 lb-ft of twin-turbo torque @ 1,400 RPM holds power over 10,000-ft Western passes without high-RPM screaming, delivers 16–19+ MPG highway, and commands top 5-to-10-year Class B resale.";

    const conflictNote = hadGasConflict
      ? "Market reality: Mercedes-Benz discontinued the U.S. gasoline Sprinter after MY2022—every new Sprinter is turbo-diesel. For a brand-new gasoline AWD van, cross-shop Ford Transit 3.5L EcoBoost AWD (Lineage VT, Ontour 2.2, Beyond), or track a pre-owned 2019–2022 gas Sprinter."
      : undefined;

    return {
      status,
      badge,
      dutyCycleNote,
      altitudeAndResaleNote,
      showRegenProtocolLink: true,
      ...(conflictNote ? { conflictNote } : {}),
    };
  }

  if (fuelProfile === "gas-or-diesel") {
    const leanDiesel =
      fuelPref === "diesel-only" || fuelPref === "highway-passes-lean-diesel";
    return {
      status: "strong",
      badge: leanDiesel
        ? "Ford Super Duty: Order 6.7L Power Stroke Diesel"
        : "Ford Super Duty: 7.3L V8 Gas or 6.7L Diesel",
      dutyCycleNote: leanDiesel
        ? "Order the 6.7L Power Stroke Turbo-Diesel for maximum mountain-pass torque, heavy towing, fuel range, and resale—and mix in 30–45 minute highway clean-out drives whenever you run short town errands."
        : "The standard 7.3L V8 gasoline engine handles short cold-start town errands with zero diesel emissions maintenance, while the optional 6.7L Power Stroke Turbo-Diesel maximizes pass torque, towing, and resale.",
      altitudeAndResaleNote:
        "Ford F-350 Super Duty is one of the only platforms left in North America offering buyers a direct factory choice between heavy-duty gas V8 simplicity and 1,000+ lb-ft turbo-diesel torque.",
      showRegenProtocolLink: true,
    };
  }

  // Gas-only platforms (Ford Transit & Ram ProMaster)
  const hadDieselConflict = fuelPref === "diesel-only";
  if (family === "transit") {
    return {
      status: hadDieselConflict ? "caution" : "strong",
      badge: "Gasoline Powertrain (Short-Trip Friendly)",
      dutyCycleNote:
        "Short-trip & cold-errand friendly: Runs on regular gasoline with no diesel soot filter or diesel exhaust fluid—drive 3 miles to the grocery store or 3,000 miles cross-country without short-trip emissions worries.",
      altitudeAndResaleNote:
        "High-altitude tip: On Ford Transit AWD, look for or option the 3.5L EcoBoost Twin-Turbo V6 (310 hp / 400 lb-ft)—its twin turbos compensate for thin 10,000-ft mountain-pass air almost like a diesel, trading ~2–4 MPG against a Sprinter for gas simplicity.",
      showRegenProtocolLink: false,
      ...(hadDieselConflict
        ? {
            conflictNote:
              "Market reality: Ford discontinued the North American diesel Transit after MY2019—every new Ford Transit AWD runs on gasoline. Switch chassis filter to Mercedes-Benz Sprinter or 4x4 trucks if turbo-diesel is non-negotiable.",
          }
        : {}),
    };
  }

  return {
    status:
      hadDieselConflict || fuelPref === "highway-passes-lean-diesel"
        ? "caution"
        : "strong",
    badge: "3.6L Gas V6 (Short-Trip Friendly)",
    dutyCycleNote:
      "Short-trip & daily-driver friendly: Runs on regular gasoline with no diesel soot-filter maintenance, fast winter warm-ups, and inexpensive oil service at any Chrysler/Dodge/Jeep/Ram shop.",
    altitudeAndResaleNote:
      "Mountain-pass reality: Naturally aspirated gas V6 engines lose ~3% power per 1,000 ft of elevation (~30% down at 10,000-ft passes) and carry lower tow ratings and resale than twin-turbo Sprinter diesels—expect higher RPMs on long Western climbs.",
    showRegenProtocolLink: false,
    ...(hadDieselConflict
      ? {
          conflictNote:
            "Market reality: Every North American Ram ProMaster runs the 3.6L Pentastar gasoline V6—no diesel ProMaster is sold in the U.S. Switch chassis filter to Sprinter or 4x4 trucks if turbo-diesel is required.",
        }
      : {}),
  };
}

export function buildChassisAssessment(
  van: VanModel,
  answers: Record<string, string>,
  vehicleScope: VehicleScope = "all"
): ChassisAssessment | null {
  const chassisPref = answers["chassis"];
  if (!chassisPref || chassisPref === "any") return null;

  const family = getChassisFamily(van);
  const matchedConstraint = matchesChassisConstraint(van, chassisPref);

  if (!matchedConstraint && chassisPref === "promaster-only" && vehicleScope === "crossover-truck") {
    return {
      status: "caution",
      badge: "Scope Conflict: ProMaster Is Class B Only",
      serviceAndPlatformNote:
        "Ram ProMaster is built strictly as a front-wheel-drive Class B unibody cargo van—no 4x4 cutaway crossover exists on ProMaster.",
      conflictNote:
        "Click 'Class B Vans Only' or 'All Verified Rigs' above to rank all 5 verified Ram ProMaster camper vans (Travato, Solis 59P, Nova, Sequence, and Tellaro).",
    };
  }

  let status: ChassisAssessment["status"] = "strong";
  let badge: string;
  let serviceAndPlatformNote: string;
  const conflicts: string[] = [];

  switch (family) {
    case "sprinter":
      badge = "Mercedes-Benz Sprinter Platform Verified";
      serviceAndPlatformNote =
        "High-clearance Mercedes-Benz twin-turbo diesel torque, factory Torque-on-Demand AWD availability, and the deepest suspension/armor aftermarket in North America—plan routine A/B maintenance around certified Mercedes commercial Sprinter bays.";
      if (answers["budget"] === "under150" && van.priceFrom > 150000) {
        status = "caution";
        conflicts.push(
          "New factory Sprinter builds in our verified ledger start at $174,900 (Remote Vans T-45). To stay under $150,000 on a Sprinter chassis, target a vetted late-model pre-owned unit via Priority Used Rig Alerts below."
        );
      }
      if (
        vehicleScope === "class-b-van" &&
        answers["party"] === "group" &&
        answers["bathroom"] === "full" &&
        (van.bathroom !== "Wet bath" || van.sleepsMax < 3)
      ) {
        status = "caution";
        conflicts.push(
          "No steel-body Sprinter Class B van in our verified pool combines 3+ sleeping berths with a rigid enclosed wet bath. Toggle 'All Verified Rigs' above to unlock the Sprinter 3500 AWD composite Winnebago EKKO 23B (sleeps 4 + enclosed pivoting wet bath)."
        );
      }
      break;

    case "transit":
      badge =
        chassisPref === "no-sprinter"
          ? "Zero-Sprinter Domestic Gas AWD (Ford Transit)"
          : "Ford Transit AWD Platform Verified";
      serviceAndPlatformNote =
        "Runs on regular unleaded gasoline with factory All-Wheel Drive and 3,000+ Ford service bays across small-town North America.";
      if (answers["budget"] === "under150" && van.priceFrom > 150000) {
        status = "caution";
        conflicts.push(
          "New factory Ford Transit AWD camper vans start at $189,560 (Thor Palladium). For an under-$150,000 Ford Transit AWD, track pre-owned inventory or consider a new Ram ProMaster ($140,560+)."
        );
      }
      break;

    case "ford-truck":
      badge =
        chassisPref === "no-sprinter"
          ? "Zero-Sprinter Heavy-Duty 4x4 (Ford Super Duty)"
          : "Ford F-350 Super Duty 4x4 Verified";
      serviceAndPlatformNote =
        "True 2-speed 4WD Low transfer case, heavy-duty solid axles, and domestic Ford truck parts/service availability in nearly every rural county across the U.S. and Canada.";
      break;

    case "ram-truck":
      badge = "Zero-Sprinter Class 5 4x4 (Ram 5500)";
      serviceAndPlatformNote =
        "Commercial Class 5 Ram 5500 4x4 chassis with 19,500 lb GVWR headroom, true 4WD Low range, and nationwide Ram heavy-duty commercial truck service.";
      break;

    case "promaster":
    default:
      badge =
        chassisPref === "no-sprinter"
          ? "Zero-Sprinter Domestic Gas V6 (Ram ProMaster)"
          : "Ram ProMaster Gas V6 Verified";
      serviceAndPlatformNote =
        "3.6L Pentastar gasoline V6 serviceable at Chrysler/Dodge/Jeep/Ram dealers nationwide, paired with the widest steel cargo cabin in the segment (east-west sleeping without flare pods) and the lowest step-in floor height.";
      if (
        answers["terrain"] === "gravel" ||
        answers["terrain"] === "offroad" ||
        answers["priority"] === "offroad"
      ) {
        status = "caution";
        conflicts.push(
          "Traction & clearance check: Every Ram ProMaster is Front-Wheel Drive (FWD) with a low rear beam axle and zero factory AWD/4x4 option. All-terrain tires + SumoSprings handle graded gravel and snowy highways well, but switch to Ford Transit AWD if you want domestic gas service with 4-wheel traction."
        );
      }
      break;
  }

  return {
    status,
    badge,
    serviceAndPlatformNote,
    ...(conflicts.length > 0 ? { conflictNote: conflicts.join(" ") } : {}),
  };
}

export function buildPetAssessment(
  van: VanModel,
  answers: Record<string, string>
): PetSafetyAssessment | null {
  const petAnswer = answers["pets"];
  if (!petAnswer || petAnswer === "no-pets") return null;

  const tel = getVerifiedTelemetry(van.id);
  const kwh = tel.batteryKwh ?? 0;

  let status: PetSafetyAssessment["status"];
  let badge: string;
  let climateNote: string;

  if (kwh >= 10) {
    status = "strong";
    badge = `High-Reserve Pet A/C (${tel.batteryShort})`;
    climateNote = `Verified ${tel.batteryShort} lithium storage supports roughly 8–12+ hours of unplugged A/C cooling for trailheads, grocery runs, or National Park stops—always pair with an independent cellular temperature & power-loss monitor (e.g., Waggle or Victron VRM) and insulated cab shades.`;
  } else if (kwh >= 5) {
    status = "strong";
    badge = `Unplugged Pet A/C Capable (${tel.batteryShort})`;
    climateNote = `Verified ${tel.batteryShort} lithium bank provides roughly 3.5–6 hours of unplugged A/C margin for non-dog trailheads and restaurant stops—pair with a cellular cabin temperature monitor and insulated window shades whenever pets rest inside.`;
  } else if (kwh >= 3.5) {
    status = "moderate";
    badge = `Moderate Lithium Reserve (${tel.batteryShort})`;
    climateNote = `Base ${tel.batteryShort} battery handles short ~2–3 hour unplugged A/C stops; if your pet will nap inside regularly during warm trips, option the expanded factory lithium package (or onboard generator backup) and add a cellular temperature alarm.`;
  } else {
    status = "caution";
    badge = `AGM Base Bank (${tel.batteryShort}) — Upgrade Needed for Unplugged Pet A/C`;
    climateNote = `Pet-safety alert: Stock ${tel.batteryShort} (~1.5–2.2 kWh usable) cannot run rooftop air conditioning off-grid. Never leave pets unattended unplugged in warm weather unless you option a factory lithium A/C package, plug into shore power, or upfit a 48V lithium bank.`;
  }

  let spaceAndSafetyNote: string;
  if (HIGH_STEP_EXPEDITION_IDS.has(van.id)) {
    spaceAndSafetyNote = `Wide composite cabin with ${tel.freshShort} fresh water for muddy-paw washdowns, though lifted 4x4 truck entry steps sit steeper for senior or large dogs—plan a folding ramp or assist harness and anchor crash-tested travel tie-downs.`;
  } else if (van.vehicleType === "crossover-truck") {
    spaceAndSafetyNote = `Wider composite body (${van.bodyWidth ?? '84"+'}) gives noticeably more center-aisle turning and dog-bed room than a narrow cargo van, backed by ${tel.freshShort} of fresh water for exterior paw washdowns.`;
  } else if (POWER_LIFT_GARAGE_IDS.has(van.id)) {
    spaceAndSafetyNote = `Open rear gear-garage / power-lift bed architecture makes it easy to anchor a crash-tested RuffLand or Gunner kennel on L-track tie-downs, with ${tel.freshShort} of fresh water onboard for trailhead paw rinses.`;
  } else if (van.id === "winnebago-solis") {
    spaceAndSafetyNote = `Main-floor dinette and rear deck fit travel harnesses, though canvas pop-top roofs let in more heat and campground noise than hard-wall cabins—keep large dogs sleeping on the lower insulated deck.`;
  } else {
    spaceAndSafetyNote = `Hard-wall high-roof cabin (${tel.garageShort}) with ${tel.freshShort} fresh water; verify D-ring or seat-base anchor points for a crash-tested travel harness so pets ride safely on highway braking.`;
  }

  return {
    status,
    badge,
    climateNote,
    spaceAndSafetyNote,
  };
}

export function buildReasons(
  van: VanModel,
  byStep: Record<string, number>,
  answers: Record<string, string>
): string[] {
  const reasons: string[] = [];
  const push = (cond: boolean, text: string) => {
    if (cond && text && !reasons.includes(text)) reasons.push(text);
  };

  const tel = getVerifiedTelemetry(van.id);
  const petAnswer = answers["pets"];
  const chassisPref = answers["chassis"];
  const fuelPref = answers["fuel"];
  const family = getChassisFamily(van);
  const fuelProfile = getFuelProfile(van);

  if (chassisPref && chassisPref !== "any" && matchesChassisConstraint(van, chassisPref)) {
    if (chassisPref === "sprinter-only") {
      push(true, `Matches your Mercedes-Benz Sprinter chassis requirement (${van.chassis}).`);
    } else if (chassisPref === "no-sprinter") {
      push(
        true,
        `Zero-Sprinter domestic serviceability: built on ${van.chassis} for nationwide ${family === "transit" || family === "ford-truck" ? "Ford" : "Ram"} service access.`
      );
    } else if (chassisPref === "ford-only") {
      push(true, `Matches your Ford platform requirement (${van.chassis}) with 3,000+ U.S. dealer service bays.`);
    } else if (chassisPref === "promaster-only") {
      push(true, `Matches your Ram ProMaster requirement (${van.chassis})—widest steel cabin & gas V6 serviceability.`);
    }
  }

  if (
    (fuelPref === "short-trips-lean-gas" || fuelPref === "gas-only") &&
    fuelProfile === "gas-only"
  ) {
    push(
      true,
      "Gasoline engine handles short local errands and cold starts without diesel emissions-filter maintenance."
    );
  } else if (
    (fuelPref === "highway-passes-lean-diesel" || fuelPref === "diesel-only") &&
    fuelProfile === "diesel-only"
  ) {
    push(
      true,
      "Turbo-diesel low-end torque excels on long highway legs, high-altitude mountain passes, towing, MPG, and resale."
    );
  }

  if (
    petAnswer &&
    petAnswer !== "no-pets" &&
    (byStep["pets"] ?? 0) >= 3 &&
    (tel.batteryKwh ?? 0) >= 5
  ) {
    push(
      true,
      `For your furry crew: ${tel.batteryShort} lithium power supports unplugged cabin A/C margin at trailheads, backed by ${tel.freshShort} fresh water.`
    );
  } else if (
    petAnswer === "large-or-multi-dogs" &&
    (byStep["pets"] ?? 0) >= 3
  ) {
    push(
      true,
      `Pet space & washdown fit: open cabin/garage floor room for large dogs plus ${tel.freshShort} fresh water.`
    );
  }

  if ((byStep["terrain"] ?? 0) >= 3) push(true, `For your terrain: ${van.offroadNote}.`);
  if ((byStep["winter"] ?? 0) >= 3) push(true, `For your winters: ${van.winterNote}.`);
  if (answers["party"] === "group" && (byStep["party"] ?? 0) >= 3)
    push(true, `It actually sleeps your group: ${van.sleepingCapacity} berths${van.sleepsNote ? ` (${van.sleepsNote.toLowerCase()})` : ""}.`);
  if (answers["bathroom"] === "full" && van.bathroom === "Wet bath")
    push(true, "It has the full enclosed wet bath you required.");
  if ((byStep["budget"] ?? 0) >= 3)
    push(true, `It fits the budget you set: starts at ${van.priceRange}.`);
  if ((byStep["priority"] ?? 0) >= 4 && van.highlights[0]) push(true, van.highlights[0] + ".");
  if (answers["usage"] === "fulltime" && (byStep["usage"] ?? 0) >= 2 && van.bestFor[0])
    push(true, `Suited to full-time life: ${van.bestFor[0].toLowerCase()} is exactly who it is built for.`);

  van.highlights.forEach((h) => {
    if (reasons.length < 3) push(true, h + ".");
  });
  return reasons.slice(0, 4);
}
