import {
  buildPetAssessment,
  buildPowertrainAssessment,
  getChassisFamily,
  getFuelProfile,
  matchesChassisConstraint,
  matchesFuelConstraint,
  steps,
  type VehicleScope,
} from "./quiz";
import {
  activeListings,
  estimateOffGridAcHours,
  type VanListing,
} from "./listings";
import { getPayloadProfile } from "./payload-calculator";
import { getVerifiedTelemetry } from "./spec-telemetry";
import { formatVanName, vans, type VanModel } from "./vans";

export type GarageDoorLimit = "any" | "8ft" | "10ft" | "12ft";

export const GARAGE_DOOR_OPTIONS: {
  id: GarageDoorLimit;
  label: string;
  shortLabel: string;
}[] = [
  { id: "any", label: "Outdoor / No Height Limit", shortLabel: "No Door Limit" },
  { id: "8ft", label: "8-Ft Home Garage Door", shortLabel: "8-Ft Home Door" },
  { id: "10ft", label: "10-Ft Tall Garage Door", shortLabel: "10-Ft Door" },
  { id: "12ft", label: "12-Ft RV Shop Door", shortLabel: "12-Ft RV Bay" },
];

export interface SavedBuyerProfile {
  answers: Record<string, string>;
  vehicleScope: VehicleScope;
  garageDoorLimit: GarageDoorLimit;
  updatedAt: string;
}

export interface BuyerGarageState {
  profile: SavedBuyerProfile | null;
  savedModels: string[];
  savedListings: string[];
}

export const EMPTY_GARAGE_STATE: BuyerGarageState = {
  profile: null,
  savedModels: [],
  savedListings: [],
};

export const MAX_GARAGE_ITEMS = 8;

export interface PersonalFitWin {
  label: string;
  detail: string;
}

export interface PersonalFitWatchOut {
  severity: "conflict" | "tradeoff";
  label: string;
  detail: string;
}

export type PersonalFitTier = "strong-fit" | "tradeoff-fit" | "hard-conflict";

export interface PersonalFitEvaluation {
  subjectId: string;
  subjectName: string;
  tier: PersonalFitTier;
  badgeLabel: string;
  verdict: string;
  conflictCount: number;
  tradeoffCount: number;
  fitScore: number;
  wins: PersonalFitWin[];
  watchOuts: PersonalFitWatchOut[];
}

/**
 * Verified exterior roof heights (in inches) across our 27-model ledger.
 * `null` indicates the builder does not publish exterior height (Supertramp).
 */
const MODEL_ROOF_HEIGHT_INCHES: Record<string, number | null> = {
  "thor-tellaro": 114, // 9' 6"
  "winnebago-solis": 113, // 9' 0"–9' 5"
  "thor-sequence": 114, // 9' 6"
  "coachmen-nova": 112, // 9' 4"
  "winnebago-travato": 112, // 9' 4"
  "storyteller-overland-mode": 120, // 10' 0"
  "winnebago-revel": 120, // 10' 0"
  "coachmen-galleria": 114, // 9' 6"
  "grech-terreno": 121, // 10' 1"
  "airstream-interstate-24glx": 117, // 9' 9"
  "remote-vans-t45": 124, // High-roof Sprinter AWD + rooftop A/C (12-ft door class)
  "remote-vans-friday": 125, // High-roof Sprinter AWD + rack/A/C (12-ft door class)
  "remote-vans-oasis": 125, // High-roof Sprinter AWD + rack/A/C (12-ft door class)
  "remote-vans-aegis": 126, // High-roof Sprinter AWD + VC 4.3 + rack (12-ft door class)
  "thor-palladium": 124, // 10' 4"
  "pleasure-way-ontour-22": 120, // 10' 0"
  "grand-design-lineage-vt": 122, // 9' 11"–10' 2"
  "entegra-expanse": 120, // 10' 0"
  "coachmen-beyond": 119, // 9' 11"
  "winnebago-ekko-22a": 126, // 10' 6"
  "winnebago-ekko-23b": 131, // 10' 11"
  aeonrv: 120, // ~10' 0"
  "tiffin-open-trail-25ao": 134, // 11' 2"
  "supertramp-paragon": null, // Ext. height not published (F-350 4x4 on 35" tires -> 12-ft bay class)
  "supertramp-megatron": null, // Production hiatus (F-550 on 41" tires -> 14-ft bay class)
  "rossmonster-baja": 119, // 9' 11" lowered pop-top
  "storyteller-gxv-hilt": 151, // 12' 7" (requires 14-ft bay)
};

const BUDGET_LIMIT_MAP: Record<string, { max: number; label: string }> = {
  under150: { max: 150000, label: "$150,000" },
  "150to200": { max: 200000, label: "$200,000" },
  "200to275": { max: 275000, label: "$275,000" },
  "275plus": { max: Number.POSITIVE_INFINITY, label: "$275,000+" },
};

function formatInchesAsFeet(inches: number): string {
  const ft = Math.floor(inches / 12);
  const rem = Math.round(inches % 12);
  return `${ft}' ${rem}"`;
}

export function hasActiveBuyerProfile(
  profile: SavedBuyerProfile | null | undefined
): profile is SavedBuyerProfile {
  if (!profile) return false;
  return (
    Object.keys(profile.answers).length > 0 ||
    profile.garageDoorLimit !== "any"
  );
}

/**
 * Produces 3–6 concise human-readable chips summarizing a buyer's saved preferences
 * so both spouses/friends immediately see what criteria are driving the verdict.
 */
export function summarizeSavedProfileChips(
  profile: SavedBuyerProfile
): string[] {
  const chips: string[] = [];
  const a = profile.answers;

  if (a.party === "solo") chips.push("Solo Sleeper");
  else if (a.party === "couple") chips.push("Sleeps 2");
  else if (a.party === "group") chips.push("Sleeps 3+");

  if (a.pets === "unplugged-ac-safety") chips.push("Pets · Unplugged A/C");
  else if (a.pets === "large-or-multi-dogs") chips.push("Large / Multi Dogs");
  else if (a.pets === "small-pet-with-us") chips.push("Small Pet");

  if (a.winter === "serious") chips.push("4-Season Winter");
  else if (a.winter === "occasional") chips.push("Shoulder Cold");

  if (a.chassis === "sprinter-only") chips.push("Sprinter Only");
  else if (a.chassis === "no-sprinter") chips.push("Ford / Ram Only");
  else if (a.chassis === "ford-only") chips.push("Ford Only");
  else if (a.chassis === "promaster-only") chips.push("ProMaster Only");

  if (a.fuel === "gas-only") chips.push("Gas Only");
  else if (a.fuel === "diesel-only") chips.push("Diesel Only");
  else if (a.fuel === "short-trips-lean-gas") chips.push("Short Trips · Lean Gas");
  else if (a.fuel === "highway-passes-lean-diesel")
    chips.push("Long Hauls · Lean Diesel");

  if (a.bathroom === "full") chips.push("Wet Bath Req.");

  if (a.budget === "under150") chips.push("Under $150k");
  else if (a.budget === "150to200") chips.push("$150k–$200k");
  else if (a.budget === "200to275") chips.push("$200k–$275k");
  else if (a.budget === "275plus") chips.push("$275k+");

  if (profile.garageDoorLimit !== "any") {
    const doorOpt = GARAGE_DOOR_OPTIONS.find(
      (g) => g.id === profile.garageDoorLimit
    );
    if (doorOpt) chips.push(doorOpt.shortLabel);
  }

  return chips.slice(0, 7);
}

interface WeightedWin extends PersonalFitWin {
  weight: number;
}

interface WeightedWatchOut extends PersonalFitWatchOut {
  weight: number;
}

function evaluateGarageDoorFit(
  roofHeightInches: number | null,
  fallbackNeeds14Ft: boolean,
  limit: GarageDoorLimit
): { win?: WeightedWin; watchOut?: WeightedWatchOut } {
  if (limit === "any") return {};

  if (limit === "8ft") {
    if (roofHeightInches !== null && roofHeightInches <= 92) {
      return {
        win: {
          weight: 90,
          label: "Fits Your 8-Ft Home Garage",
          detail: `Verified ${formatInchesAsFeet(roofHeightInches)} peak roof clears a standard 8-ft residential door.`,
        },
      };
    }
    return {
      watchOut: {
        severity: "conflict",
        weight: 96,
        label: "Won't Fit Your 8-Ft Home Garage",
        detail:
          roofHeightInches !== null
            ? `At ${formatInchesAsFeet(roofHeightInches)} tall, this high-roof rig exceeds an 8-ft door (~7' 8" usable opening)—plan outdoor storage or a 10–12 ft bay.`
            : "High-clearance overland truck height exceeds an 8-ft residential garage door—plan outdoor or 12–14 ft shop storage.",
      },
    };
  }

  if (limit === "10ft") {
    if (roofHeightInches === null) {
      return {
        watchOut: {
          severity: fallbackNeeds14Ft ? "conflict" : "tradeoff",
          weight: fallbackNeeds14Ft ? 95 : 68,
          label: fallbackNeeds14Ft
            ? "Exceeds Your 10-Ft Garage Limit"
            : "Verify Roof Height Before Pulling Into a 10-Ft Door",
          detail: fallbackNeeds14Ft
            ? "Heavy-duty 4x4 expedition truck height requires a 14-ft commercial bay."
            : "Factory does not publish exact exterior height with tires/A/C—measure physical roof clearance against your 10-ft door apron.",
        },
      };
    }
    if (roofHeightInches <= 117) {
      return {
        win: {
          weight: 88,
          label: "Clears Your 10-Ft Garage Door",
          detail: `At ${formatInchesAsFeet(roofHeightInches)} tall, it clears a 10-ft door with comfortable apron margin.`,
        },
      };
    }
    if (roofHeightInches <= 120) {
      return {
        watchOut: {
          severity: "tradeoff",
          weight: 72,
          label: "Zero-Margin Fit Under a 10-Ft Door",
          detail: `Published at ${formatInchesAsFeet(roofHeightInches)}—a 10-ft door's weather seal and sloped driveway apron often leave 118"–119" usable. Measure physical roof height first.`,
        },
      };
    }
    return {
      watchOut: {
        severity: "conflict",
        weight: 95,
        label: "Too Tall For Your 10-Ft Garage Door",
        detail: `Published at ${formatInchesAsFeet(roofHeightInches)} tall—requires a 12-ft RV shop door${roofHeightInches > 140 ? " (14-ft bay for this truck)" : ""} or outdoor parking.`,
      },
    };
  }

  // 12-ft RV shop door
  if (fallbackNeeds14Ft || (roofHeightInches !== null && roofHeightInches > 140)) {
    return {
      watchOut: {
        severity: "conflict",
        weight: 95,
        label: "Exceeds Even a 12-Ft RV Shop Door",
        detail: `${roofHeightInches ? `${formatInchesAsFeet(roofHeightInches)} peak height` : "Lifted Class 5 4x4 height"} requires a 14-ft commercial overhead door.`,
      },
    };
  }
  return {
    win: {
      weight: 76,
      label: "Clears Your 12-Ft RV Shop Bay",
      detail: `${roofHeightInches ? `${formatInchesAsFeet(roofHeightInches)} peak height` : "Sub-12-ft profile"} rolls cleanly under a 12-ft RV shop door for indoor storage.`,
    },
  };
}

function finalizeEvaluation(
  subjectId: string,
  subjectName: string,
  rawWins: WeightedWin[],
  rawWatchOuts: WeightedWatchOut[],
  baseScore: number
): PersonalFitEvaluation {
  const sortedWins = [...rawWins]
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 2)
    .map(({ label, detail }) => ({ label, detail }));

  const sortedWatchOuts = [...rawWatchOuts]
    .sort((a, b) => {
      if (a.severity !== b.severity) {
        return a.severity === "conflict" ? -1 : 1;
      }
      return b.weight - a.weight;
    })
    .slice(0, 2)
    .map(({ severity, label, detail }) => ({ severity, label, detail }));

  const allConflicts = rawWatchOuts.filter((w) => w.severity === "conflict");
  const allTradeoffs = rawWatchOuts.filter((w) => w.severity === "tradeoff");

  const conflictCount = allConflicts.length;
  const tradeoffCount = allTradeoffs.length;

  let tier: PersonalFitTier;
  let badgeLabel: string;
  let verdict: string;

  if (conflictCount > 0) {
    tier = "hard-conflict";
    badgeLabel =
      conflictCount === 1 ? "1 Hard Conflict" : `${conflictCount} Hard Conflicts`;
    const topConflict = sortedWatchOuts[0];
    verdict =
      conflictCount === 1 && topConflict
        ? `1 hard conflict with your saved profile: ${topConflict.label.toLowerCase()}.`
        : `${conflictCount} hard conflicts against your saved must-haves—review before touring.`;
  } else if (tradeoffCount > 0) {
    tier = "tradeoff-fit";
    badgeLabel =
      tradeoffCount === 1 ? "Strong Fit · 1 Tradeoff" : "Solid Fit · Weigh Tradeoffs";
    verdict =
      tradeoffCount === 1
        ? "Fits your core requirements well, with 1 real-world tradeoff to weigh."
        : "Matches your hard must-haves, with a couple practical tradeoffs to weigh.";
  } else {
    tier = "strong-fit";
    badgeLabel = "Strong Profile Match";
    verdict =
      "Clean match across your saved crew, drivetrain, climate, and storage profile.";
  }

  const fitScore =
    baseScore - conflictCount * 45 - Math.min(tradeoffCount, 3) * 10;

  return {
    subjectId,
    subjectName,
    tier,
    badgeLabel,
    verdict,
    conflictCount,
    tradeoffCount,
    fitScore,
    wins: sortedWins,
    watchOuts: sortedWatchOuts,
  };
}

/**
 * Evaluates any of our 27 verified models against a buyer's saved preferences,
 * strictly enforcing the calm "1 Verdict + Max 2 Wins + Max 2 Watch-Outs" rule.
 */
export function evaluateModelPersonalFit(
  vanOrId: VanModel | string,
  profile: SavedBuyerProfile
): PersonalFitEvaluation | null {
  const van =
    typeof vanOrId === "string"
      ? vans.find((v) => v.id === vanOrId)
      : vanOrId;
  if (!van || !hasActiveBuyerProfile(profile)) return null;

  const a = profile.answers;
  const tel = getVerifiedTelemetry(van.id);
  const payload = getPayloadProfile(van.id);
  const kwh = tel.batteryKwh ?? 0;
  const family = getChassisFamily(van);
  const fuelProfile = getFuelProfile(van);
  const displayName = formatVanName(van.maker, van.name);

  const wins: WeightedWin[] = [];
  const watchOuts: WeightedWatchOut[] = [];
  let score = 100;

  // 0. Production availability check
  if (van.orderStatus === "production-hiatus") {
    watchOuts.push({
      severity: "conflict",
      weight: 99,
      label: "New Factory Orders Currently Paused",
      detail: `${displayName} is currently on production hiatus—shop pre-owned units or active production alternatives.`,
    });
  }

  // 1. Vehicle scope preference (Class B vs. 4x4 Crossover/Truck)
  if (
    profile.vehicleScope === "class-b-van" &&
    van.vehicleType === "crossover-truck"
  ) {
    watchOuts.push({
      severity: "tradeoff",
      weight: 64,
      label: "Wider Composite Body Than a Pure Class B Van",
      detail: `At ${van.bodyWidth ?? '84"+'} wide, it trades standard cargo-van parking agility for deeper tanks and insulation.`,
    });
  } else if (
    profile.vehicleScope === "crossover-truck" &&
    van.vehicleType === "class-b-van"
  ) {
    watchOuts.push({
      severity: "tradeoff",
      weight: 60,
      label: "Narrower Steel Cargo-Van Envelope",
      detail:
        "Easier to park anywhere, though tank capacities and wall R-values are smaller than composite 4x4 crossovers.",
    });
  }

  // 2. Garage door height physics
  const roofHeight =
    van.id in MODEL_ROOF_HEIGHT_INCHES
      ? MODEL_ROOF_HEIGHT_INCHES[van.id]
      : null;
  const garageEval = evaluateGarageDoorFit(
    roofHeight,
    van.id === "storyteller-gxv-hilt" || van.id === "supertramp-megatron",
    profile.garageDoorLimit
  );
  if (garageEval.win) {
    wins.push(garageEval.win);
    score += 8;
  }
  if (garageEval.watchOut) {
    watchOuts.push(garageEval.watchOut);
  }

  // 3. Sleeping capacity
  if (a.party === "group") {
    if (van.sleepsMax >= 3) {
      wins.push({
        weight: 92,
        label: `Sleeps Your Group (${van.sleepingCapacity} Berths)`,
        detail: `${van.sleepsNote ? `${van.sleepsNote}—` : ""}no aftermarket cab-bunk workaround required for 3+ sleepers.`,
      });
      score += 12;
    } else {
      watchOuts.push({
        severity: "conflict",
        weight: 98,
        label: `Sleeps ${van.sleepsMax} Standard (You Need 3+)`,
        detail:
          "Built around a 2-sleeper floor plan—accommodating 3–4 requires an aftermarket front-cab bunk or choosing a pop-top / 4-berth model.",
      });
    }
  } else if (a.party === "couple" && van.sleepsMax >= 2) {
    wins.push({
      weight: 56,
      label: "Dedicated 2-Person Sleeping Layout",
      detail: `Sleeps ${van.sleepingCapacity} without sacrificing galley or aisle storage to unused extra bunks.`,
    });
    score += 5;
  }

  // 4. Pet travel & unplugged A/C safety
  if (a.pets && a.pets !== "no-pets") {
    const pet = buildPetAssessment(van, a);
    if (a.pets === "unplugged-ac-safety") {
      if (kwh >= 8) {
        wins.push({
          weight: 95,
          label: `Pet-Safe Unplugged A/C (${tel.batteryShort})`,
          detail: `${tel.batteryShort} lithium supports ${estimateOffGridAcHours(kwh).replace(/^~/, "roughly ")} at warm trailheads (always pair with a cellular temp alarm).`,
        });
        score += 16;
      } else if (kwh >= 3.5) {
        watchOuts.push({
          severity: "tradeoff",
          weight: 80,
          label: `Short Base Unplugged A/C Window (${tel.batteryShort})`,
          detail:
            "Base lithium bank covers ~2–4 hours of unplugged A/C; option the expanded factory lithium upgrade if pets rest inside solo.",
        });
      } else {
        watchOuts.push({
          severity: "conflict",
          weight: 97,
          label: `Stock ${tel.batteryShort} Cannot Run Unplugged Pet A/C`,
          detail:
            "AGM lead-acid batteries (~1.5–2.2 kWh usable) cannot power rooftop A/C off-grid—requires shore power or a lithium package upgrade.",
        });
      }
    } else if (a.pets === "large-or-multi-dogs") {
      if (kwh >= 5) {
        wins.push({
          weight: 86,
          label: `Strong Dog-Cooling & Water Reserve (${tel.batteryShort})`,
          detail: `${tel.batteryShort} power plus ${tel.freshShort} fresh water for trailhead paw rinses.`,
        });
        score += 10;
      } else if (pet?.status === "caution") {
        watchOuts.push({
          severity: "tradeoff",
          weight: 74,
          label: `Base ${tel.batteryShort} Limits Off-Grid Pet Cooling`,
          detail:
            "Fine when plugged into campground hookups, but upgrade to lithium if your dogs ever wait inside unplugged.",
        });
      }
    } else if (kwh >= 8) {
      wins.push({
        weight: 68,
        label: `Quiet Off-Grid Climate Reserve (${tel.batteryShort})`,
        detail: `Runs cabin climate control silently on battery without waking your pet with a generator.`,
      });
      score += 6;
    }
  }

  // 5. Chassis & dealership service constraint
  if (a.chassis && a.chassis !== "any") {
    if (matchesChassisConstraint(van, a.chassis)) {
      const chassisLabel =
        a.chassis === "sprinter-only"
          ? "Matches Your Mercedes Sprinter Requirement"
          : a.chassis === "ford-only"
            ? "Matches Your Ford Platform & Service Preference"
            : a.chassis === "promaster-only"
              ? "Matches Your Ram ProMaster Cabin Preference"
              : `Zero-Sprinter Domestic Service (${family === "transit" || family === "ford-truck" ? "Ford" : "Ram"})`;
      wins.push({
        weight: 90,
        label: chassisLabel,
        detail:
          family === "sprinter"
            ? `${van.chassis} with factory torque-on-demand AWD availability and deep overland aftermarket support.`
            : `Built on ${van.chassis} for straightforward domestic dealership parts and repair coverage.`,
      });
      score += 12;
    } else {
      watchOuts.push({
        severity: "conflict",
        weight: 96,
        label: "Conflicts With Your Chassis Filter",
        detail: `Built on ${van.chassis}, whereas your saved profile specifies ${
          a.chassis === "sprinter-only"
            ? "Mercedes-Benz Sprinter only"
            : a.chassis === "ford-only"
              ? "Ford platforms only"
              : a.chassis === "promaster-only"
                ? "Ram ProMaster only"
                : "non-Sprinter domestic Ford/Ram service only"
        }.`,
      });
    }
  }

  // 6. Gas vs. Diesel & weekly driving duty cycle
  if (a.fuel) {
    if (!matchesFuelConstraint(van, a.fuel)) {
      watchOuts.push({
        severity: "conflict",
        weight: 94,
        label:
          a.fuel === "gas-only"
            ? "Turbo-Diesel Only (You Selected Gasoline Only)"
            : "Gasoline Only (You Selected Turbo-Diesel Only)",
        detail:
          a.fuel === "gas-only"
            ? "Every new U.S. Sprinter and Class 5 Ram 5500 is turbo-diesel—cross-shop Ford Transit AWD or F-350 7.3L V8 for regular gasoline."
            : "North American Ford Transit and Ram ProMaster rigs run exclusively on gasoline—look at Sprinter or Super Duty 6.7L for diesel.",
      });
    } else {
      const pt = buildPowertrainAssessment(van, a);
      const isShortTripProfile =
        a.fuel === "short-trips-lean-gas" ||
        (a.fuel === "auto-duty" && a.usage === "weekend");
      const isLongHaulProfile =
        a.fuel === "highway-passes-lean-diesel" || a.fuel === "diesel-only";

      if (fuelProfile === "diesel-only" && isShortTripProfile) {
        watchOuts.push({
          severity: "tradeoff",
          weight: 79,
          label: "Diesel Needs Periodic Highway Regen Drives",
          detail:
            "Modern diesel soot filters dislike constant 10-min cold errands—mix in a 30–45 min steady 55–70 MPH highway drive every couple weeks.",
        });
      } else if (
        (fuelProfile === "gas-only" || fuelProfile === "gas-or-diesel") &&
        isShortTripProfile
      ) {
        wins.push({
          weight: 84,
          label: "Worry-Free Gasoline For Short Local Drives",
          detail:
            "No diesel exhaust filter or DEF fluid—handles quick grocery runs, school drop-offs, and cold weekend starts cleanly.",
        });
        score += 10;
      } else if (
        (fuelProfile === "diesel-only" || fuelProfile === "gas-or-diesel") &&
        isLongHaulProfile
      ) {
        wins.push({
          weight: 85,
          label: "Turbo-Diesel Mountain Torque & Highway Range",
          detail:
            pt?.badge
              ? `${pt.badge} pulls 10,000-ft passes effortlessly with strong highway MPG and resale.`
              : "Low-RPM turbo-diesel torque excels on mountain passes, long highway legs, and 5-to-10-year resale.",
        });
        score += 10;
      } else if (family === "promaster" && isLongHaulProfile) {
        watchOuts.push({
          severity: "tradeoff",
          weight: 66,
          label: "Naturally Aspirated Gas V6 at High Altitude",
          detail:
            "Non-turbo 3.6L V6 loses ~3% power per 1,000 ft of elevation—expect higher RPMs on 10,000-ft Western passes than a twin-turbo Sprinter or EcoBoost Transit.",
        });
      }
    }
  }

  // 7. Real winter / four-season camping
  if (a.winter === "serious") {
    if (van.winterRating === "Four-season") {
      wins.push({
        weight: 89,
        label: "True Four-Season Cold-Weather Plumbing",
        detail: van.winterNote,
      });
      score += 12;
    } else {
      watchOuts.push({
        severity: "tradeoff",
        weight: 82,
        label: `${van.winterRating} Plumbing For Sub-Freezing Trips`,
        detail: `${van.winterNote} Expect to winterize tanks during sustained deep-freeze ski trips.`,
      });
    }
  }

  // 8. Bathroom requirement
  if (a.bathroom === "full") {
    if (van.bathroom === "Wet bath") {
      wins.push({
        weight: 78,
        label: "Enclosed Rigid Wet Bath Included",
        detail:
          "Meets your non-negotiable requirement for an enclosed indoor shower and toilet.",
      });
      score += 8;
    } else {
      watchOuts.push({
        severity: "conflict",
        weight: 93,
        label: `No Permanent Enclosed Wet Bath (${van.bathroom})`,
        detail:
          "Uses a flexible/fold-away shower and portable or cassette toilet to free up open cabin floor space.",
      });
    }
  } else if (
    (a.bathroom === "flexible" || a.bathroom === "minimal") &&
    van.bathroom !== "Wet bath"
  ) {
    wins.push({
      weight: 64,
      label: "Open Cabin Floor Without a Permanent Bath Box",
      detail:
        "Skipping a rigid wet-bath closet opens noticeably more living aisle, gear-garage, and sightline room.",
    });
    score += 5;
  }

  // 9. Off-road / terrain capability
  if (a.terrain === "offroad" || a.priority === "offroad") {
    if (
      van.has4x4 &&
      (van.offRoadCapability === "Very High" ||
        van.offRoadCapability === "High")
    ) {
      wins.push({
        weight: 83,
        label: `${van.drive} Backcountry Traction (${van.offRoadCapability})`,
        detail: van.offroadNote,
      });
      score += 10;
    } else if (!van.has4x4) {
      watchOuts.push({
        severity: a.terrain === "offroad" ? "conflict" : "tradeoff",
        weight: a.terrain === "offroad" ? 91 : 75,
        label: `2WD (${van.drive}) On Technical 4WD Routes`,
        detail:
          "Lacks AWD/4x4 traction and transfer-case clearance for steep, loose backcountry two-tracks.",
      });
    }
  }

  // 10. Budget ceiling check
  const budgetCfg = a.budget ? BUDGET_LIMIT_MAP[a.budget] : undefined;
  if (budgetCfg && Number.isFinite(budgetCfg.max)) {
    const over = van.priceFrom - budgetCfg.max;
    if (over <= 0) {
      const cushion = budgetCfg.max - van.priceFrom;
      wins.push({
        weight: cushion >= 15000 ? 81 : 72,
        label: `Inside Your ${budgetCfg.label} Budget Ceiling`,
        detail:
          cushion >= 10000
            ? `Starts at ${van.priceRange}—leaving ~$${Math.round(cushion / 1000)}k of headroom below your ${budgetCfg.label} cap.`
            : `Verified base price (${van.priceRange}) lands inside your ${budgetCfg.label} target.`,
      });
      score += 10;
    } else if (over <= budgetCfg.max * 0.12) {
      watchOuts.push({
        severity: "tradeoff",
        weight: 77,
        label: `Starts $${over.toLocaleString("en-US")} Over Your ${budgetCfg.label} Target`,
        detail: `New MSRP starts at ${van.priceRange} (~${Math.round((over / budgetCfg.max) * 100)}% stretch), or shop a 1–2 year pre-owned unit inside budget.`,
      });
    } else {
      watchOuts.push({
        severity: "conflict",
        weight: 88,
        label: `Starts $${over.toLocaleString("en-US")} Above Your ${budgetCfg.label} Limit`,
        detail: `Verified new starting price is ${van.priceRange}—target pre-owned inventory if ${budgetCfg.label} is a hard cap.`,
      });
    }
  }

  // 11. Fallback high-signal win or honest tradeoff if user only set 1–2 preferences
  if (wins.length === 0) {
    if (kwh >= 8.4) {
      wins.push({
        weight: 50,
        label: `High-Capacity ${tel.batteryShort} Power System`,
        detail: `Supports ${estimateOffGridAcHours(kwh)} without running a generator.`,
      });
    } else if (payload && payload.defaultStickerOcccLbs >= 1800) {
      wins.push({
        weight: 48,
        label: `Generous ~${payload.defaultStickerOcccLbs.toLocaleString("en-US")}-Lb Payload Class`,
        detail: `Leaves real weight margin after filling the ${tel.freshShort} fresh water tank.`,
      });
    } else if (van.highlights[0]) {
      wins.push({
        weight: 45,
        label: "Verified Core Strength",
        detail: `${van.highlights[0]}.`,
      });
    }
  }

  return finalizeEvaluation(van.id, displayName, wins, watchOuts, score);
}

/**
 * Evaluates a specific `/for-sale/[slug]` vehicle listing (including QR scans on a dealer lot!)
 * against the buyer's saved preferences using the exact unit's price, battery kWh, roof height,
 * sleeping count, drivetrain, and 4-season plumbing.
 */
export function evaluateListingPersonalFit(
  listing: VanListing,
  profile: SavedBuyerProfile
): PersonalFitEvaluation | null {
  if (!hasActiveBuyerProfile(profile)) return null;

  const a = profile.answers;
  const wins: WeightedWin[] = [];
  const watchOuts: WeightedWatchOut[] = [];
  let score = 100;

  const isDieselUnit =
    listing.chassisPlatform === "Mercedes-Benz Sprinter" ||
    /diesel|cummins|power stroke|om642|om654/i.test(
      `${listing.buildSheet?.engineAndFuel ?? ""} ${listing.summary}`
    );

  // 1. Garage door fit on exact measured unit height
  const unitHeight = listing.exteriorHeightInches ?? null;
  const garageEval = evaluateGarageDoorFit(
    unitHeight,
    unitHeight !== null && unitHeight > 140,
    profile.garageDoorLimit
  );
  if (garageEval.win) {
    wins.push(garageEval.win);
    score += 8;
  }
  if (garageEval.watchOut) {
    watchOuts.push(garageEval.watchOut);
  }

  // 2. Sleeping capacity
  const requiredSleepers =
    a.party === "group" ? 3 : a.party === "couple" ? 2 : 1;
  const bedDesc =
    listing.buildSheet?.primaryBedDimensions ?? `${listing.sleeps}-berth layout`;
  if (listing.sleeps < requiredSleepers) {
    watchOuts.push({
      severity: "conflict",
      weight: 97,
      label: `Unit Sleeps ${listing.sleeps} (Your Profile Needs ${requiredSleepers}+)`,
      detail: `Configured for ${listing.sleeps} sleepers (${bedDesc}).`,
    });
  } else if (a.party === "group" && listing.sleeps >= 3) {
    wins.push({
      weight: 91,
      label: `Sleeps Your Crew (${listing.sleeps} Berths)`,
      detail: `Verified sleeping setup: ${bedDesc}.`,
    });
    score += 12;
  }

  // 3. Pet unplugged A/C safety
  const kwh = listing.lithiumKwh ?? 0;
  if (a.pets === "unplugged-ac-safety") {
    if (kwh >= 8) {
      wins.push({
        weight: 95,
        label: `Pet-Safe ${kwh} kWh Unplugged A/C Bank`,
        detail: `Supports ${estimateOffGridAcHours(kwh)} on battery power—always pair with a cellular cabin temp monitor.`,
      });
      score += 15;
    } else if (listing.lithiumKwh === null && listing.chemistry !== "AGM") {
      watchOuts.push({
        severity: "tradeoff",
        weight: 76,
        label: "Confirm Exact Lithium kWh For Unplugged Pet A/C",
        detail:
          "Ask seller for exact battery voltage × Ah to verify off-grid air-conditioning runtime for your pet.",
      });
    } else if (kwh < 3.5 || listing.chemistry === "AGM") {
      watchOuts.push({
        severity: "conflict",
        weight: 96,
        label: `${listing.batterySystemLabel} Cannot Run Unplugged Pet A/C`,
        detail:
          "Requires shore power or a high-capacity lithium upgrade before leaving pets inside unplugged in warm weather.",
      });
    } else {
      watchOuts.push({
        severity: "tradeoff",
        weight: 78,
        label: `Moderate ${kwh} kWh Unplugged A/C Reserve`,
        detail: `Provides ${estimateOffGridAcHours(kwh)}—keep unplugged warm-weather stops short and use a cellular temp alarm.`,
      });
    }
  }

  // 4. Chassis filter
  if (a.chassis && a.chassis !== "any") {
    const isSprinter = listing.chassisPlatform === "Mercedes-Benz Sprinter";
    const isFord =
      listing.chassisPlatform === "Ford Transit" ||
      (listing.chassisPlatform === "Other" &&
        /ford|f-350|f-450|f-550|e-350|e-450/i.test(listing.title));
    const isProMaster = listing.chassisPlatform === "Ram ProMaster";

    const ok =
      (a.chassis === "sprinter-only" && isSprinter) ||
      (a.chassis === "no-sprinter" && !isSprinter) ||
      (a.chassis === "ford-only" && isFord) ||
      (a.chassis === "promaster-only" && isProMaster);

    if (ok) {
      wins.push({
        weight: 88,
        label: `Matches Your ${listing.chassisPlatform} Preference`,
        detail: `${listing.year} ${listing.chassisPlatform} (${listing.drivetrain}).`,
      });
      score += 10;
    } else {
      watchOuts.push({
        severity: "conflict",
        weight: 94,
        label: "Different Chassis Than Your Saved Filter",
        detail: `This unit is built on ${listing.chassisPlatform}, which differs from your saved chassis filter.`,
      });
    }
  }

  // 5. Fuel / duty cycle
  if (a.fuel === "gas-only" && isDieselUnit) {
    watchOuts.push({
      severity: "conflict",
      weight: 92,
      label: "Diesel Engine (You Selected Gasoline Only)",
      detail: "This rig runs a turbo-diesel powertrain.",
    });
  } else if (a.fuel === "diesel-only" && !isDieselUnit) {
    watchOuts.push({
      severity: "conflict",
      weight: 92,
      label: "Gasoline Engine (You Selected Diesel Only)",
      detail: "This rig runs a gasoline powertrain.",
    });
  } else if (a.fuel === "short-trips-lean-gas" && isDieselUnit) {
    watchOuts.push({
      severity: "tradeoff",
      weight: 78,
      label: "Diesel Needs Periodic 30+ Min Highway Drives",
      detail:
        "Mix in a steady highway drive every couple weeks if using this diesel rig for short weekday errands.",
    });
  } else if (
    (a.fuel === "highway-passes-lean-diesel" || a.fuel === "diesel-only") &&
    isDieselUnit
  ) {
    wins.push({
      weight: 84,
      label: "Turbo-Diesel Torque For Passes & Long Hauls",
      detail:
        "Matches your long-distance highway and mountain-pass driving profile.",
    });
    score += 9;
  }

  // 6. Winter camping
  if (a.winter === "serious") {
    if (listing.winterTier === "True 4-Season (Heated Interior Plumbing)") {
      wins.push({
        weight: 89,
        label: "Verified 4-Season Cold-Weather Plumbing",
        detail: `Equipped with ${listing.heatingSystem}.`,
      });
      score += 10;
    } else {
      watchOuts.push({
        severity: "tradeoff",
        weight: 82,
        label: `${listing.winterTier} On Sub-Freezing Ski Trips`,
        detail:
          "Plan tank-freeze precautions or winterization during sustained sub-freezing nights.",
      });
    }
  }

  // 7. Asking price vs. saved budget
  const budgetCfg = a.budget ? BUDGET_LIMIT_MAP[a.budget] : undefined;
  if (
    budgetCfg &&
    Number.isFinite(budgetCfg.max) &&
    listing.priceUsd !== null
  ) {
    const over = listing.priceUsd - budgetCfg.max;
    if (over <= 0) {
      wins.push({
        weight: 85,
        label: `Priced Inside Your ${budgetCfg.label} Budget (${listing.priceLabel})`,
        detail:
          budgetCfg.max - listing.priceUsd >= 10000
            ? `Sits $${(budgetCfg.max - listing.priceUsd).toLocaleString("en-US")} below your ${budgetCfg.label} ceiling.`
            : `Asking price (${listing.priceLabel}) lands within your ${budgetCfg.label} cap.`,
      });
      score += 10;
    } else {
      watchOuts.push({
        severity: over <= budgetCfg.max * 0.12 ? "tradeoff" : "conflict",
        weight: over <= budgetCfg.max * 0.12 ? 75 : 88,
        label: `Asking ${listing.priceLabel} ($${over.toLocaleString("en-US")} Over Target)`,
        detail: `Exceeds your saved ${budgetCfg.label} budget ceiling.`,
      });
    }
  }

  if (wins.length === 0 && listing.highlights[0]) {
    wins.push({
      weight: 50,
      label: "Verified Build Strength",
      detail: listing.highlights[0],
    });
  }

  return finalizeEvaluation(listing.slug, listing.title, wins, watchOuts, score);
}

/**
 * Picks the single "Best Overall Fit For Your Profile" winner among 2–3 compared models
 * when at least one model avoids multiple hard conflicts and beats the field cleanly.
 */
export function pickBestComparedFitId(
  evaluations: (PersonalFitEvaluation | null)[]
): string | null {
  const valid = evaluations.filter(
    (e): e is PersonalFitEvaluation => e !== null
  );
  if (valid.length < 2) return null;

  const sorted = [...valid].sort(
    (a, b) =>
      a.conflictCount - b.conflictCount ||
      b.fitScore - a.fitScore ||
      a.tradeoffCount - b.tradeoffCount
  );
  const top = sorted[0];
  const second = sorted[1];
  if (top.conflictCount >= 2) return null;
  if (
    top.conflictCount === second.conflictCount &&
    Math.abs(top.fitScore - second.fitScore) < 3
  ) {
    return null; // Dead heat — don't force an artificial crown
  }
  return top.subjectId;
}

/* ─── Compact URL-Safe Spouse / Friend Share Codec (`?g=...`) ────────────
   Format: `v1.<11-char answers>.<scope><door>.<dash-joined base36 model indices>[.<listing slugs>]`
   Keeps iMessage / WhatsApp / SMS links ~30–45 chars instead of 500-char JSON blobs! */

const SCOPE_CODES: VehicleScope[] = ["all", "class-b-van", "crossover-truck"];
const DOOR_CODES: GarageDoorLimit[] = ["any", "8ft", "10ft", "12ft"];

export function encodeGarageShareToken(state: BuyerGarageState): string {
  const answersChars = steps
    .map((step) => {
      const val = state.profile?.answers[step.id];
      if (!val) return "_";
      const idx = step.options.findIndex((o) => o.id === val);
      return idx >= 0 ? idx.toString(36) : "_";
    })
    .join("");

  const scopeIdx = Math.max(
    0,
    SCOPE_CODES.indexOf(state.profile?.vehicleScope ?? "all")
  );
  const doorIdx = Math.max(
    0,
    DOOR_CODES.indexOf(state.profile?.garageDoorLimit ?? "any")
  );
  const hasProfileBit = hasActiveBuyerProfile(state.profile) ? "1" : "0";

  const modelPart = state.savedModels
    .map((id) => vans.findIndex((v) => v.id === id))
    .filter((idx) => idx >= 0)
    .slice(0, MAX_GARAGE_ITEMS)
    .map((idx) => idx.toString(36))
    .join("-");

  const listingPart = state.savedListings
    .filter((slug) => activeListings.some((l) => l.slug === slug))
    .slice(0, 4)
    .join(",");

  const base = `v1.${hasProfileBit}${answersChars}.${scopeIdx}${doorIdx}.${modelPart}`;
  return listingPart ? `${base}.${encodeURIComponent(listingPart)}` : base;
}

export function decodeGarageShareToken(
  token: string | null | undefined
): BuyerGarageState | null {
  if (!token || typeof token !== "string") return null;
  const trimmed = token.trim();
  if (!trimmed.startsWith("v1.")) return null;

  const parts = trimmed.split(".");
  if (parts.length < 4) return null;

  const ansPart = parts[1] ?? "";
  const metaPart = parts[2] ?? "00";
  const modelPart = parts[3] ?? "";
  const listingPart = parts[4] ?? "";

  const hasProfile = ansPart[0] === "1";
  const rawChars = ansPart.slice(1);
  const answers: Record<string, string> = {};

  steps.forEach((step, idx) => {
    const ch = rawChars[idx];
    if (!ch || ch === "_") return;
    const optIdx = Number.parseInt(ch, 36);
    if (!Number.isNaN(optIdx) && step.options[optIdx]) {
      answers[step.id] = step.options[optIdx].id;
    }
  });

  const scopeIdx = Number.parseInt(metaPart[0] ?? "0", 10);
  const doorIdx = Number.parseInt(metaPart[1] ?? "0", 10);
  const vehicleScope = SCOPE_CODES[scopeIdx] ?? "all";
  const garageDoorLimit = DOOR_CODES[doorIdx] ?? "any";

  const savedModels: string[] = [];
  if (modelPart) {
    for (const code of modelPart.split("-")) {
      const vIdx = Number.parseInt(code, 36);
      if (!Number.isNaN(vIdx) && vans[vIdx]) {
        const id = vans[vIdx].id;
        if (!savedModels.includes(id)) savedModels.push(id);
      }
    }
  }

  const savedListings: string[] = [];
  if (listingPart) {
    try {
      const decoded = decodeURIComponent(listingPart);
      for (const slug of decoded.split(",")) {
        if (
          slug &&
          activeListings.some((l) => l.slug === slug) &&
          !savedListings.includes(slug)
        ) {
          savedListings.push(slug);
        }
      }
    } catch {
      // Ignore malformed trailing listing segment
    }
  }

  const profile: SavedBuyerProfile | null =
    hasProfile && (Object.keys(answers).length > 0 || garageDoorLimit !== "any")
      ? {
          answers,
          vehicleScope,
          garageDoorLimit,
          updatedAt: "shared",
        }
      : null;

  if (!profile && savedModels.length === 0 && savedListings.length === 0) {
    return null;
  }

  return {
    profile,
    savedModels: savedModels.slice(0, MAX_GARAGE_ITEMS),
    savedListings,
  };
}

/**
 * Builds a clean spouse / friend shareable link opening `/compare` (when 2+ rigs exist)
 * or `/find-my-van` with both the saved rigs and personalized fit profile encoded in `?g=`.
 */
export function buildPartnerGarageShareUrl(
  origin: string,
  state: BuyerGarageState,
  focusModelIds?: string[]
): string {
  const token = encodeGarageShareToken(state);
  const candidateModels =
    focusModelIds && focusModelIds.length > 0
      ? focusModelIds
      : state.savedModels;
  const validCompareIds = Array.from(
    new Set(candidateModels.filter((id) => vans.some((v) => v.id === id)))
  ).slice(0, 3);

  if (validCompareIds.length >= 2) {
    return `${origin}/compare?vans=${validCompareIds.join(",")}&g=${token}`;
  }
  if (validCompareIds.length === 1) {
    return `${origin}/models/${validCompareIds[0]}?g=${token}`;
  }
  return `${origin}/compare?g=${token}`;
}
