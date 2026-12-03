import type { PartnerKey } from "@/lib/partner-links";

export type SuspensionChassisKey =
  | "sprinter-2500-awd"
  | "sprinter-3500-drw"
  | "sprinter-2500-2wd"
  | "transit-awd"
  | "promaster-fwd";

export type RideComplaintKey =
  | "crosswind-sway"
  | "driveway-rock"
  | "rear-sag"
  | "washboard-trail";

export type WeightBandKey = "light-mid" | "full-class-b" | "heavy-dually";
export type GarageLimitKey = "rv-shop-12ft" | "tight-10ft";

export interface SuspensionKit {
  slug: string;
  name: string;
  shortName: string;
  brand: string;
  brandUrl: string;
  partnerKey: PartnerKey;
  sourceUrl: string;
  platformFit: string;
  chassisKeys: SuspensionChassisKey[];
  categoryLabel: string;
  founderTested?: boolean;
  liftInchesMax: number;
  liftLabel: string;
  dampingLabel: string;
  partsLowUsd: number;
  partsHighUsd: number;
  partsDisplay: string;
  installedDisplay: string;
  summary: string;
  bestFor: string;
  factoryCrossRef: string;
  honestTradeoff: string;
  keySpecs: string[];
}

export interface FounderCaseStudyPhoto {
  id: "before" | "after" | "knuckle" | "perch";
  badge: string;
  title: string;
  src: string;
  alt: string;
  caption: string;
  aspectClass: string;
}

export interface FounderCaseStudy {
  vehicleTitle: string;
  photoSrc: string;
  photoAlt: string;
  photoCaption: string;
  gallery: FounderCaseStudyPhoto[];
  lengthAndWeight: string;
  beforeSymptoms: string[];
  installedHardware: {
    position: string;
    product: string;
    priceNote: string;
    engineeringRole: string;
    partnerKey: PartnerKey;
  }[];
  totalHardwareBand: string;
  verdict: string;
}

export const FOUNDER_SUSPENSION_CASE_STUDY: FounderCaseStudy = {
  vehicleTitle:
    "Mark's 24' 2\" 2013 Mercedes-Benz Sprinter 3500 170\" EXT 2WD Dually (DRW) Sportsmobile",
  photoSrc:
    "/images/suspension/sprinter-3500-after-agile-coilover-method-901-golden-hour.webp",
  photoAlt:
    "After upgrade at golden hour: Mark Abplanalp's 2013 Sprinter 3500 170 EXT Sportsmobile lifted ~1.5 to 2 inches up front with Agile Bilstein coilovers visible in the front wheel well, Fox 2.5 rear shocks, and matte-black Method 901 dually wheels",
  photoCaption:
    "After upgrade at golden hour: ~1.5\"–2.0\" higher front stance erasing factory nose-down rake, silver Agile coilover spring visible above the front tire, matte-black Method 901 dually wheels, and better ground clearance on rutted camp pullouts.",
  gallery: [
    {
      id: "before",
      badge: "BEFORE · Stock Suspension",
      title:
        "Stock Sprinter 3500 Suspension & Silver Steel Dually Wheels — Factory Nose-Down Rake",
      src: "/images/suspension/sprinter-3500-before-stock-suspension-steel-wheels.webp",
      alt: "Before upgrade: 2013 Mercedes-Benz Sprinter 3500 170 EXT Sportsmobile on stock suspension and silver 18-hole steel dually wheels showing low front fender gap and nose-down rake",
      caption:
        "Stock 2013 Sprinter 3500 stance on silver 18-hole OEM steel dually wheels: noticeably tucked front fender clearance, nose-down rake, and soft commercial damping that swayed in semi crosswinds and angled driveways.",
      aspectClass: "aspect-video",
    },
    {
      id: "after",
      badge: "AFTER · Agile Coilovers + Fox 2.5 + Method 901",
      title:
        "Higher Ride Height (+1.5\"–2.0\" Front), Better Ground Clearance & Zero Sway",
      src: "/images/suspension/sprinter-3500-after-agile-coilover-method-901-golden-hour.webp",
      alt: "After upgrade at golden hour: 2013 Mercedes-Benz Sprinter 3500 170 EXT Sportsmobile with raised front stance, visible silver Agile coilover spring above the front tire, Fox 2.5 rear shocks, and matte-black Method 901 dually wheels",
      caption:
        "Same van after installing Agile Bilstein B6 front coilovers, Fox 2.5 rear shocks, and matte-black Method 901 dually wheels + AT tires. Look inside the front wheel well: the silver Agile helper coilover spring is clearly visible above the tire, erasing factory nose-down sag and opening front and rocker ground clearance.",
      aspectClass: "aspect-video",
    },
    {
      id: "knuckle",
      badge: "INSTALL CLOSE-UP 1 · Lower Mount",
      title: "Yellow Bilstein B6 Heavy-Duty Front Strut & Knuckle Mount",
      src: "/images/suspension/agile-bilstein-b6-front-coilover-knuckle-install.webp",
      alt: "Close-up inside the Sprinter 3500 front wheel well showing the yellow Bilstein B6 heavy-duty strut bolted to the steering knuckle beside the sway-bar end link and lower coilover boot",
      caption:
        "Heavy-duty yellow Bilstein B6 monotube strut bolted directly into the Sprinter 3500 steering knuckle beside the factory sway-bar end link, replacing the soft OEM twin-tube front damper.",
      aspectClass: "aspect-[4/3]",
    },
    {
      id: "perch",
      badge: "INSTALL CLOSE-UP 2 · Upper Spring Perch",
      title: "Silver Agile Offroad Helper Coilover Spring in Upper Strut Perch",
      src: "/images/suspension/agile-front-coilover-spring-upper-perch.webp",
      alt: "Close-up of the silver Agile Offroad helper coilover spring seated cleanly inside the upper Sprinter strut perch over the Bilstein B6 chrome piston shaft",
      caption:
        "The silver Agile Offroad helper coilover spring seated in the upper strut tower perch—unloading the tired factory transverse composite leaf spring to deliver ~1.5\"–2.0\" of front ride-height gain and stop nose dive.",
      aspectClass: "aspect-[4/3]",
    },
  ],
  lengthAndWeight: "24' 2\" extended wheelbase · 11,030-lb 3500 DRW chassis",
  beforeSymptoms: [
    "Factory nose-down rake and tucked front wheel-well clearance that felt low on rutted gravel pullouts and campground approaches",
    "Sharp interstate crosswind push and lane-tracking corrections whenever passing 18-wheelers on I-90 through North Idaho and Montana",
    "Slow, unsettling side-to-side 'boat rocking' (head toss) entering angled driveways, fuel-station aprons, and uneven pads",
    "Narrow factory 18-hole steel dually wheels flexing tall LT sidewalls under permanent rooftop A/C + rear bike-rack leverage",
  ],
  installedHardware: [
    {
      position: "Front Axle",
      product: "Agile Offroad Front Coilover Bilstein Struts (Sprinter 2WD)",
      priceNote: "From $1,008.67 / pair",
      engineeringRole:
        "Wraps a custom-rate silver coilover helper spring around a heavy-duty yellow Bilstein B6 monotube strut—unloading the tired transverse composite front leaf to raise front ride height ~1.5\"–2.0\", erase nose-down rake, and stop dive.",
      partnerKey: "agile-bilstein-2wd-fox25",
    },
    {
      position: "Rear Axle",
      product: "Agile-Valved Fox 2.5 Rear Shocks (Sprinter 3500 4x4 & 2WD)",
      priceNote: "From $549.99 / pair",
      engineeringRole:
        "Large-body 2.5-inch monotube dampers custom-valved by Agile specifically for 10,000+ lb Class B dually weights—killing rebound oscillation after driveway dips and crosswind gusts.",
      partnerKey: "agile-bilstein-2wd-fox25",
    },
    {
      position: "Wheels (DRW)",
      product:
        "Method Race Wheels 901 Van Dually — Matte Black (16×5.5 | 6×205 | Sprinter)",
      priceNote: "$359 / wheel ($1,436–$2,154 set of 4–6 before tires)",
      engineeringRole:
        "3,000–3,300 lb load-rated A356-T6 cast aluminum dually wheels engineered for Sprinter 3500 hubs, paired with AT tires to stiffen lateral sidewall support and improve clearance.",
      partnerKey: "method-901-703-van-wheels",
    },
  ],
  totalHardwareBand:
    "~$1,559 shocks/struts + $1,436–$2,154 Method 901 wheels (before tires & install labor) — vs. $7,500+ full desert rally lift kits",
  verdict:
    "Delivered ~1.5\"–2.0\" higher front ride height (erasing factory nose-down sag), noticeably better front and rocker ground clearance on rutted camp pullouts, smoother highway ride comfort, and zero side-to-side swaying—while clearing a 12-ft RV shop door easily (owners with tight 10-ft doors should measure carefully since overall roof height rises ~1.5\"+).",
};

export const SUSPENSION_KITS: SuspensionKit[] = [
  {
    slug: "agile-2wd-dually-highway-stack",
    name: "Agile Offroad Bilstein B6 Front Coilovers + Tuned Fox 2.5 Rear Shocks",
    shortName: "Agile 2WD / Dually Coilover + Fox 2.5 Stack",
    brand: "Agile Offroad",
    brandUrl: "https://agileoffroad.com/",
    partnerKey: "agile-bilstein-2wd-fox25",
    sourceUrl:
      "https://agileoffroad.com/products/agile-fox-2-5-rear-shocks-mercedes-sprinter-3500-rv-class-c",
    platformFit: "Sprinter 2500 & 3500 2WD / DRW (NCV3 & VS30)",
    chassisKeys: ["sprinter-3500-drw", "sprinter-2500-2wd"],
    categoryLabel: "Highway Anti-Sway + Front Level Lift",
    founderTested: true,
    liftInchesMax: 1.75,
    liftLabel: "~1.5\"–2.0\" front lift (erases stock nose-down rake)",
    dampingLabel: "Custom-valved Bilstein B6 coilover front + Fox 2.5 monotube rear",
    partsLowUsd: 1558,
    partsHighUsd: 1950,
    partsDisplay: "$1,558–$1,950 parts",
    installedDisplay: "~$2,400–$3,100 installed",
    summary:
      "The exact upgrade stack running on Mark's 24' 2\" Sprinter 3500 EXT Sportsmobile. Pairs Agile's front Bilstein B6 coilover strut kit with large-body Fox 2.5 rear shocks—raising front ride height ~1.5\"–2.0\", improving ground clearance, and eliminating crosswind sway.",
    bestFor:
      "2WD & 3500 dually touring Sprinters (Coachmen Galleria 2WD, older Sportsmobiles, Class B tourers) wanting higher front ground clearance, smoother interstate tracking, and zero driveway head-toss without paying $7,500+ for a desert rally kit.",
    factoryCrossRef:
      "Direct bolt-on upgrade for Coachmen Galleria RWD, Sprinter 3500 touring rigs, and 2WD custom builds",
    honestTradeoff:
      "Raises front and overall roof height by ~1.5\"+ (measure tight 10-ft garage doors carefully; 12-ft RV shop doors clear easily) and retains factory rear leaf springs—if your rear leaves already sag onto the bump stops, add leaf springs.",
    keySpecs: [
      "Agile Bilstein B6 front coilovers erase factory nose-down rake (+1.5\"–2.0\" front ride height)",
      "Noticeably better front & rocker ground clearance on rutted camp pullouts",
      "2.5-inch Fox smooth-body rear shocks kill side-to-side sway and resist heat fade",
      "No external click-knobs to adjust or corrode in winter road salt",
    ],
  },
  {
    slug: "van-compass-stage-43-sprinter",
    name: "Van Compass Stage 4.3 System (Falcon 3.3 Fast Adjust + Opti-Leaf + SumoSprings)",
    shortName: "Van Compass Stage 4.3 (Falcon 3.3)",
    brand: "Van Compass",
    brandUrl: "https://vancompass.com/",
    partnerKey: "van-compass-stage-43-sprinter",
    sourceUrl: "https://vancompass.com/collections/sprinter",
    platformFit: "Sprinter 2500 / 3500 AWD & 4x4 (2015–Present)",
    chassisKeys: ["sprinter-2500-awd", "sprinter-3500-drw"],
    categoryLabel: "Adjustable On-Road / Backcountry Benchmark",
    liftInchesMax: 1.5,
    liftLabel: "Stock-to-1.5\" load recovery (Opti-Leaf mini-pack)",
    dampingLabel:
      "Falcon 3.3 Fast Adjust piggyback (3-mode Soft/Med/Firm + 8 micro-clicks)",
    partsLowUsd: 3645,
    partsHighUsd: 4970,
    partsDisplay: "$3,645–$4,970 parts",
    installedDisplay: "~$5,200–$6,800 installed",
    summary:
      "Dial Firm on I-90 crosswinds to eliminate body roll, then twist the external knobs to Soft at the trailhead so washboard forest gravel disappears. Pairs Falcon 3.3 piggyback dampers with Opti-Leaf rear springs and SumoSprings.",
    bestFor:
      "AWD/4x4 Sprinter adventure vans (Winnebago Revel, Storyteller MODE, custom 144/170 builds) splitting miles between windy interstates and washboard backcountry roads.",
    factoryCrossRef:
      "Factory-installed standard on Remote Vans Oasis & Remote Vans Aegis",
    honestTradeoff:
      "External piggyback reservoirs and shock brackets need periodic cleaning in salty winters, firm mode transmits sharper expansion joints if forgotten on rough pavement, and pairing with 275/70R17 tires pushes tall Sprinters past 10-ft doors.",
    keySpecs: [
      "3-position Fast Adjust lever + 8-position micro-dial on Falcon 3.3 shocks",
      "Opti-Leaf rear mini-spring pack restores ride height under heavy lithium/water",
      "Front & rear SumoSprings cushion hard compression events",
      "Upgradable with Baja brackets & Inverted Rally Struts for extreme weight",
    ],
  },
  {
    slug: "agile-rip-kit-sprinter-awd",
    name: "Agile Offroad RIP Kit (Front Coilovers, Fox 2.0/2.5 Shocks & Weight-Matched Leaf Pack)",
    shortName: "Agile Offroad RIP Kit (AWD / 4x4)",
    brand: "Agile Offroad",
    brandUrl: "https://agileoffroad.com/",
    partnerKey: "agile-rip-kit-sprinter-awd",
    sourceUrl: "https://agileoffroad.com/",
    platformFit: "Sprinter 2500 / 3500 AWD & 4x4 (2015–Present)",
    chassisKeys: ["sprinter-2500-awd", "sprinter-3500-drw"],
    categoryLabel: "Full Weight-Matched Lift & Leaf Overhaul",
    liftInchesMax: 2.0,
    liftLabel: "~1.5\"–2.0\" suspension lift",
    dampingLabel:
      "Front Bilstein/Fox coilover struts + Agile-tuned Fox 2.0/2.5 rear shocks",
    partsLowUsd: 3200,
    partsHighUsd: 5800,
    partsDisplay: "$3,200–$5,800 parts",
    installedDisplay: "~$5,000–$7,800 installed",
    summary:
      "Agile's flagship Ride Improvement Package replaces sagging OEM rear leaves entirely with a progressive multi-leaf spring pack built to your exact CAT-scale rear axle weight, matched with front coilovers and custom-valved Fox rear shocks.",
    bestFor:
      "Heavy Sprinter AWD/4x4 campers (Winnebago Revel, Storyteller MODE, custom 144/170 builds) that bottom out on factory leaves and want set-and-forget highway composure plus extra ground clearance.",
    factoryCrossRef:
      "Most popular aftermarket overhaul for Winnebago Revel 44E & Storyteller Classic MODE OG",
    honestTradeoff:
      "Adds ~1.5\"–2.0\" of overall vehicle height—measure 10-ft garage headers and sloped aprons before ordering—and lacks external compression click-knobs unless upgraded to Fox 2.5 Elite adjustables.",
    keySpecs: [
      "Full progressive rear leaf pack ordered to CAT-scale axle weight (4,800–7,500+ lb tiers)",
      "Front coilover spring + strut combo stops sway and nose dive",
      "True ~1.5\"–2.0\" body lift increases approach/breakover clearance",
      "Low-maintenance set-and-forget damping once dialled to build weight",
    ],
  },
  {
    slug: "van-compass-topo-20-transit",
    name: "Van Compass Stage 2 / Stage 4 Topo 2.0 Lift + Falcon 3.3 Rear Shocks (Ford Transit AWD)",
    shortName: "Van Compass Topo 2.0 (Transit AWD)",
    brand: "Van Compass",
    brandUrl: "https://vancompass.com/",
    partnerKey: "van-compass-topo-20-transit",
    sourceUrl:
      "https://vancompass.com/products/stage-4-ford-transit-topo-2-0-2013-present-single-rear-wheel",
    platformFit:
      "Ford Transit 350 & 350HD AWD (2020–Present; verify SRW vs. DRW SKU)",
    chassisKeys: ["transit-awd"],
    categoryLabel: "Ford Transit AWD Lift & Rear Damping",
    liftInchesMax: 2.0,
    liftLabel: "2.0\" lift + high-clearance rear shock brackets",
    dampingLabel:
      "Inverted Rally Strut option / Falcon 3.3 Fast Adjust rear dampers",
    partsLowUsd: 2312,
    partsHighUsd: 3850,
    partsDisplay: "$2,312–$3,850 parts",
    installedDisplay: "~$3,500–$4,600 installed (Stage 2) / $5,200+ (Stage 4)",
    summary:
      "Solves the Ford Transit's low factory ground clearance and soft rear rebound without overloading AWD front CV shaft angles. Adds 2.0\" of stance, relocates low-hanging rear shock mounts out of rock harm's way, and tames tall 81.5\"-interior Transit crosswind sway.",
    bestFor:
      "Ford Transit AWD Class B vans (Thor Palladium, Pleasure-Way Ontour 2.2, Grand Design Lineage VT, Entegra Expanse, Coachmen Beyond) needing forest-road clearance and firmer rear damping.",
    factoryCrossRef:
      "Direct upgrade path for all 5 verified Ford Transit AWD models (confirm SRW vs. 350HD DRW rear hardware)",
    honestTradeoff:
      "Ford Transit Intelligent AWD still has no two-speed low-range transfer case, and a 2.0\" lift pushes 9' 11\"–10' 1\" Transit roofs over 10' 2\"+, ruling out standard 10-ft shop doors.",
    keySpecs: [
      "Engineered around 2020+ Ford Transit AWD front CV-angle geometry",
      "High-clearance rear shock mount relocation eliminates low-hanging OEM stubs",
      "Available with 3-mode Falcon 3.3 Fast Adjust rear shocks for windy highway control",
      "Allows stepping up to larger LT all-terrain tires with proper fender trimming",
    ],
  },
  {
    slug: "sumosprings-damper-promaster",
    name: "SuperSprings SumoSprings (Front + Rear) + Heavy-Duty Strut & Shock Upgrade",
    shortName: "SumoSprings + HD Dampers (ProMaster FWD)",
    brand: "SuperSprings International",
    brandUrl: "https://superspringsinternational.com/",
    partnerKey: "sumosprings-promaster-kit",
    sourceUrl: "https://superspringsinternational.com/products/sumosprings/",
    platformFit:
      "Ram ProMaster 2500 / 3500 FWD (also fits Sprinter & Transit helper kits)",
    chassisKeys: ["promaster-fwd", "sprinter-2500-2wd", "transit-awd"],
    categoryLabel: "Value Anti-Sway & Bump-Stop Elimination",
    liftInchesMax: 0,
    liftLabel: "0\" lift (restores sagged static height only)",
    dampingLabel:
      "Progressive closed-cell urethane helper springs + HD Bilstein/Koni dampers",
    partsLowUsd: 850,
    partsHighUsd: 1650,
    partsDisplay: "$850–$1,650 parts",
    installedDisplay: "~$1,400–$2,400 installed",
    summary:
      "The highest-ROI ride fix for Ram ProMaster Class B vans. Replaces hard factory rubber jounce bumpers with progressive micro-cellular urethane SumoSprings that engage smoothly under load—stopping rear axle bottoming and crosswind roll with zero air lines to leak.",
    bestFor:
      "Ram ProMaster FWD vans (Winnebago Travato, Winnebago Solis 59P/59PX, Thor Tellaro, Thor Sequence, Coachmen Nova) slamming their rear bump stops or swaying on windy highways.",
    factoryCrossRef:
      "SumoSprings come standard from the factory on Coachmen Nova & Coachmen Galleria",
    honestTradeoff:
      "Adds zero ground clearance, cannot convert a front-wheel-drive ProMaster into a backcountry trail rig, and works best paired with upgraded rear shocks rather than worn 40,000-mile OEM dampers.",
    keySpecs: [
      "Maintenance-free micro-cellular urethane—no air compressors, bags, or leak risk",
      "Progressively stiffens body roll during crosswinds and sweeping highway exits",
      "Eliminates harsh metal-on-rubber rear bump-stop bang over railroad tracks",
      "Zero garage-door height penalty; straightforward 2–3 hour bolt-on install",
    ],
  },
  {
    slug: "method-901-703-hd-van-wheels",
    name: "Method Race Wheels MR901 Van Dually (DRW) & MR703 Bead Grip (SRW)",
    shortName: "Method MR901 (DRW) & MR703 (SRW) Wheels",
    brand: "Method Race Wheels",
    brandUrl: "https://www.methodracewheels.com/",
    partnerKey: "method-901-703-van-wheels",
    sourceUrl: "https://www.methodracewheels.com/products/703-matte-black",
    platformFit:
      "MR901: Sprinter 3500 / Transit 350HD DRW · MR703: Sprinter 2500 / Transit SRW / ProMaster",
    chassisKeys: [
      "sprinter-3500-drw",
      "sprinter-2500-awd",
      "sprinter-2500-2wd",
      "transit-awd",
      "promaster-fwd",
    ],
    categoryLabel: "Heavy-Duty Load-Rated Wheels & Sidewall Stability",
    founderTested: true,
    liftInchesMax: 0,
    liftLabel: "0\" lift (wheel width/offset widens stance slightly)",
    dampingLabel: "3,000–3,640 lb wheel load rating + Bead Grip (MR703)",
    partsLowUsd: 1436,
    partsHighUsd: 2154,
    partsDisplay: "$1,436–$2,154 (set of 4–6 wheels)",
    installedDisplay: "~$2,900–$4,400 w/ 4–6 LT Load-Range E AT tires",
    summary:
      "Suspensions only work as well as the tires and wheels connecting them to asphalt. Method's MR901 Van Dually ($359/wheel, 3,000–3,300 lb rating — installed on Mark's Sprinter 3500 EXT) and MR703 Bead Grip (up to 3,640 lb rating for SRW rigs) support heavy Class B axle loads without flex.",
    bestFor:
      "Sprinter 3500/Transit 350HD duallies upgrading narrow OEM steel wheels (MR901) or AWD single-rear-wheel rigs airing down LT tires on washboard gravel (MR703 Bead Grip).",
    factoryCrossRef:
      "Founder-tested MR901 Matte Black on Mark's 2013 Sprinter 3500 EXT Sportsmobile; MR703 popular on Revel, MODE & Transit Trail builds",
    honestTradeoff:
      "Always verify exact wheel load rating against your yellow door-jamb Rear GAWR, confirm hub-centric fitment and lug hardware (extended bolts/lug nuts), and budget for braided stainless valve-stem extensions on dually rear inner tires.",
    keySpecs: [
      "MR901 Van Dually: 16×5.5, 6×205 bolt pattern, 3,000–3,300 lb rating ($359/wheel)",
      "MR703 Trail Series: patented Bead Grip grooves for safer low-PSI dirt traction (up to 3,640 lb)",
      "Solid A356 aluminum with T6 heat treatment cuts unsprung flex vs. narrow stamped steel",
      "Pairs best with Load Range E 3PMSF all-terrain tires scaled to CAT-scale axle pressures",
    ],
  },
];

export interface SuspensionMatcherInput {
  chassis: SuspensionChassisKey;
  complaint: RideComplaintKey;
  weightBand: WeightBandKey;
  garageLimit: GarageLimitKey;
  includeWheels: boolean;
}

export interface SuspensionPlanResult {
  diagnosisHeadline: string;
  diagnosisBody: string;
  catScaleReminder: string;
  garageWarning: string | null;
  partsEstimateRange: string;
  installedEstimateRange: string;
  matchedKits: SuspensionKit[];
}

export function calculateSuspensionPlan(
  input: SuspensionMatcherInput
): SuspensionPlanResult {
  const bySlug = new Map(SUSPENSION_KITS.map((k) => [k.slug, k]));
  const orderedSlugs: string[] = [];

  if (input.chassis === "sprinter-3500-drw") {
    if (
      input.complaint === "washboard-trail" &&
      input.garageLimit === "rv-shop-12ft"
    ) {
      orderedSlugs.push(
        "van-compass-stage-43-sprinter",
        "agile-2wd-dually-highway-stack",
        "agile-rip-kit-sprinter-awd"
      );
    } else if (input.complaint === "rear-sag") {
      orderedSlugs.push(
        "agile-rip-kit-sprinter-awd",
        "agile-2wd-dually-highway-stack",
        "van-compass-stage-43-sprinter"
      );
    } else {
      orderedSlugs.push(
        "agile-2wd-dually-highway-stack",
        "van-compass-stage-43-sprinter"
      );
    }
  } else if (input.chassis === "sprinter-2500-2wd") {
    orderedSlugs.push(
      "agile-2wd-dually-highway-stack",
      "sumosprings-damper-promaster"
    );
  } else if (input.chassis === "sprinter-2500-awd") {
    if (input.complaint === "rear-sag" && input.garageLimit === "rv-shop-12ft") {
      orderedSlugs.push(
        "agile-rip-kit-sprinter-awd",
        "van-compass-stage-43-sprinter"
      );
    } else {
      orderedSlugs.push(
        "van-compass-stage-43-sprinter",
        "agile-rip-kit-sprinter-awd"
      );
    }
  } else if (input.chassis === "transit-awd") {
    if (
      input.garageLimit === "tight-10ft" &&
      input.complaint !== "washboard-trail"
    ) {
      orderedSlugs.push(
        "sumosprings-damper-promaster",
        "van-compass-topo-20-transit"
      );
    } else {
      orderedSlugs.push(
        "van-compass-topo-20-transit",
        "sumosprings-damper-promaster"
      );
    }
  } else {
    // promaster-fwd
    orderedSlugs.push("sumosprings-damper-promaster");
  }

  if (input.includeWheels) {
    orderedSlugs.push("method-901-703-hd-van-wheels");
  }

  const matchedKits = orderedSlugs
    .map((s) => bySlug.get(s))
    .filter((k): k is SuspensionKit => Boolean(k));

  const primary = matchedKits[0];
  const wheelsKit = input.includeWheels
    ? bySlug.get("method-901-703-hd-van-wheels")
    : undefined;

  const totalPartsLow =
    primary.partsLowUsd + (wheelsKit ? wheelsKit.partsLowUsd : 0);
  const totalPartsHigh =
    primary.partsHighUsd + (wheelsKit ? wheelsKit.partsHighUsd : 0);

  const installAdderLow = wheelsKit ? 1500 : 850;
  const installAdderHigh = wheelsKit ? 2800 : 1850;

  let diagnosisHeadline = "";
  let diagnosisBody = "";

  if (input.complaint === "crosswind-sway") {
    diagnosisHeadline =
      "Under-Damped High Center of Gravity (Lateral Sway & Semi Push)";
    diagnosisBody =
      "High-roof camper vans carry 180+ sq ft of side sail area with cabinetry, A/C, and solar 8–10 feet off the ground. Stock commercial monotube shocks allow rapid lateral weight transfer when semi-truck bow waves hit—heavy-duty valved dampers (Fox 2.5 or Falcon 3.3) plus front coilover support lock down lane tracking first.";
  } else if (input.complaint === "driveway-rock") {
    diagnosisHeadline =
      "Low-Speed Roll Oscillation ('Boat Rocking' & Driveway Head-Toss)";
    diagnosisBody =
      "When one wheel drops into a diagonal gutter or sloped apron, soft commercial struts cannot arrest rebound energy, whipping the cabin left-right-left. Pairing a stiffer front coilover rate with heavy-duty low-speed rebound damping stops the cabin after one single motion.";
  } else if (input.complaint === "rear-sag") {
    diagnosisHeadline =
      "Exhausted Rear Leaf Travel (Riding on the Bump Stops)";
    diagnosisBody =
      "Shocks alone cannot hold up a sagging tail. When permanent water tanks, 48V lithium banks, and hitch-mounted bikes eat up OEM leaf-spring arch, the rear axle slams hard rubber bump stops over every dip. Restore spring rate first via weight-matched leaf packs (Opti-Leaf / Agile RIP) or progressive SumoSprings.";
  } else {
    diagnosisHeadline =
      "High-Frequency Washboard Cavitation & Limited Ground Clearance";
    diagnosisBody =
      "Twenty miles of corrugated gravel overheats stock twin-tube dampers in minutes while over-inflated 70-PSI E-load tires bounce every cabinet latch loose. Pair CAT-scale aired-down LT tires (32–38 PSI off pavement) with external-reservoir adjustable shocks (Falcon 3.3) and upgraded rear spring travel.";
  }

  let garageWarning: string | null = null;
  if (input.garageLimit === "tight-10ft") {
    const liftedKit = matchedKits.find((k) => k.liftInchesMax >= 1.5);
    if (liftedKit) {
      garageWarning = `10-ft Garage Door Alert: ${liftedKit.shortName} adds up to ${liftedKit.liftInchesMax}" of ride height (and larger AT tires add another ~1"). Stock high-roof Sprinters and Transits already sit at 9' 6"–10' 4"—tape-measure your clear door header and sloped driveway breakover before ordering any lift kit.`;
    } else {
      garageWarning =
        "10-ft Door Safe Path: Your top match adds 0\" to ~0.75\" of static height—keeping roof-clearance impact minimal while still eliminating sway and head-toss.";
    }
  }

  const weightNote =
    input.weightBand === "heavy-dually"
      ? "At 10,400–11,030+ lbs with rear hitch gear, verify your Rear GAWR (often 7,720 lbs on Sprinter 3500 DRW) on a $14 CAT scale—and remember suspension upgrades NEVER raise legal GVWR."
      : input.weightBand === "full-class-b"
        ? "Weigh front and rear axles separately on a $14 truck-stop CAT scale loaded with full fuel, full water, and passengers before ordering leaf springs or setting LT tire PSI."
        : "Even lighter builds benefit from a $14 CAT-scale axle weigh-in so you don't accidentally over-spring the rear axle and create a stiff unloaded ride.";

  return {
    diagnosisHeadline,
    diagnosisBody,
    catScaleReminder: weightNote,
    garageWarning,
    partsEstimateRange: `$${totalPartsLow.toLocaleString()}–$${totalPartsHigh.toLocaleString()} parts`,
    installedEstimateRange: `~$${(totalPartsLow + installAdderLow).toLocaleString()}–$${(totalPartsHigh + installAdderHigh).toLocaleString()} installed (est. w/ alignment)`,
    matchedKits,
  };
}

export interface FactorySuspensionBenchmark {
  modelId: string;
  modelName: string;
  chassis: string;
  factorySetup: string;
  upgradeNote: string;
}

export const FACTORY_SUSPENSION_BENCHMARKS: FactorySuspensionBenchmark[] = [
  {
    modelId: "remote-vans-aegis",
    modelName: "Remote Vans Aegis Series",
    chassis: "Sprinter 2500 144\" AWD",
    factorySetup:
      "Factory-fitted Van Compass 4.3 Falcon shocks, Opti-Leaf pack, Baja brackets & Inverted Rally Struts",
    upgradeNote:
      "Turnkey rally suspension rolled into 20-yr RV financing under single warranty—no aftermarket shop visit needed.",
  },
  {
    modelId: "remote-vans-oasis",
    modelName: "Remote Vans Oasis Series",
    chassis: "Sprinter 2500 144\" AWD",
    factorySetup:
      "Factory-fitted Van Compass 4.3 adjustable shocks + Opti-Leaf rear springs",
    upgradeNote:
      "Bridges highway comfort and washboard trail compliance straight off the Cincinnati line.",
  },
  {
    modelId: "storyteller-overland-mode",
    modelName: "Storyteller Classic MODE OG",
    chassis: "Sprinter 2500 144\" AWD",
    factorySetup:
      "Stock Sprinter AWD suspension w/ heavy-duty wheels & AT tires (10.5\" published clearance)",
    upgradeNote:
      "Prime candidate for Van Compass Stage 4.3 or Agile RIP once you weigh your loaded gear.",
  },
  {
    modelId: "winnebago-revel",
    modelName: "Winnebago Revel (44E)",
    chassis: "Sprinter 2500 144\" AWD",
    factorySetup:
      "Factory Sprinter AWD dampers & rear leaf springs (optional KO2 AT wheels)",
    upgradeNote:
      "Most commonly upgraded Class B in North America—Agile RIP or Van Compass 4.3 transforms rear-heavy garage bounce.",
  },
  {
    modelId: "grand-design-lineage-vt",
    modelName: "Grand Design Lineage Series VT",
    chassis: "Ford Transit 350HD DRW AWD",
    factorySetup:
      "Factory Ford Transit 350HD DRW AWD touring suspension (10' 1\" exterior height)",
    upgradeNote:
      "Confirm 350HD DRW rear shock/helper compatibility before lifting—watch 10-ft shop clearance.",
  },
  {
    modelId: "coachmen-galleria",
    modelName: "Coachmen Galleria",
    chassis: "Sprinter 3500 EXT DRW",
    factorySetup:
      "Factory SumoSprings front & rear helpers standard on 11,030-lb 3500 EXT",
    upgradeNote:
      "Adding Agile-valved Fox 2.5 rear shocks + Bilstein front coilovers takes highway stability to the next level.",
  },
];

export const SUSPENSION_FAQS = [
  {
    question:
      "What actually fixes highway crosswind sway and driveway rocking on a Sprinter Class B?",
    answer:
      "Upgraded shock valving and front coilover support fix lateral sway and driveway head-toss while also curing factory front sag. On Mark Abplanalp's 24' 2\" 2013 Sprinter 3500 EXT Sportsmobile, pairing Agile Offroad Bilstein B6 front coilovers ($1,008.67 pair) with Agile-valved Fox 2.5 rear shocks ($549.99 pair) and load-rated Method 901 dually wheels delivered ~1.5\"–2.0\" higher front ride height, better camp-pullout ground clearance, smoother highway tracking, and zero side-to-side rocking.",
  },
  {
    question:
      "Do I need a full $6,000+ Agile RIP or Van Compass Stage 4.3 kit if I mostly drive pavement?",
    answer:
      "Usually no. Full leaf-pack and piggyback reservoir kits earn their keep on heavy AWD/4x4 vans that sag onto the rear bump stops or run long stretches of washboard dirt. For highway touring 2WD or 3500 dually vans with healthy leaf arch, a ~$1,558–$1,950 front coilover + Fox 2.5 rear shock stack (or SumoSprings + HD shocks on a ProMaster) solves 85%+ of sway and rocking at a third of the cost.",
  },
  {
    question:
      "Does upgrading van suspension increase my legal GVWR or payload capacity?",
    answer:
      "No. Heavy-duty leaf springs, front coilovers, SumoSprings, and Fox/Falcon dampers restore lost ride height and dramatically improve braking and crosswind control, but your legal Gross Vehicle Weight Rating (9,050 lbs on Sprinter 2500, 10,360 lbs on Transit 350HD, 11,030 lbs on Sprinter 3500) is permanently fixed by the chassis manufacturer's federal certification plate.",
  },
  {
    question:
      "How much roof height does a Van Compass Topo 2.0 or Agile RIP lift add for garage clearance?",
    answer:
      "Expect roughly 1.5 to 2.0 inches of height gain from an Agile RIP or Van Compass Topo 2.0 suspension lift, plus another 0.75 to 1.25 inches if you step up to taller LT all-terrain tires. Because stock high-roof Class B vans already measure 9' 4\" to 10' 4\", always tape-measure a 10-foot garage door header and driveway apron slope before ordering a lift.",
  },
  {
    question:
      "What is the best suspension upgrade for a Ram ProMaster Class B (Travato, Solis, Tellaro, Sequence)?",
    answer:
      "Front and rear SuperSprings SumoSprings paired with heavy-duty rear dampers ($850–$1,650 parts; ~$1,400–$2,400 installed). ProMasters run a solid beam rear axle that frequently bangs its hard factory bump stops under permanent camper weight; progressive micro-cellular urethane SumoSprings stop bottoming and tame crosswind roll with zero air-bag maintenance.",
  },
  {
    question:
      "What should I check before upgrading to Method 901 or Method 703 wheels on a Class B van?",
    answer:
      "First, confirm wheel load rating exceeds half of your door-jamb Rear GAWR (Method MR901 dually wheels are rated 3,000–3,300 lbs per wheel; MR703 SRW wheels reach up to 3,640 lbs). Second, confirm hub-centric bore and required lug hardware. Third, on 3500/350HD dual-rear-wheel setups, budget for braided stainless valve-stem extensions so you can actually check inner-dually PSI.",
  },
] as const;

export const SUSPENSION_CITATIONS = [
  {
    name: "Agile Offroad — Sprinter 3500 Tuned Fox 2.5 Rear Shocks & Coilover Systems",
    url: "https://agileoffroad.com/products/agile-fox-2-5-rear-shocks-mercedes-sprinter-3500-rv-class-c",
  },
  {
    name: "Agile Offroad — Sprinter Ride Improvement Package (RIP Kit) Engineering",
    url: "https://agileoffroad.com/",
  },
  {
    name: "Van Compass — Sprinter Stage 4.3 Falcon 3.3 & Opti-Leaf Suspension Systems",
    url: "https://vancompass.com/collections/sprinter",
  },
  {
    name: "Van Compass — Ford Transit AWD Topo 2.0 Lift & Falcon 3.3 Suspension",
    url: "https://vancompass.com/products/stage-4-ford-transit-topo-2-0-2013-present-single-rear-wheel",
  },
  {
    name: "SuperSprings International — SumoSprings Micro-Cellular Urethane Specifications",
    url: "https://superspringsinternational.com/products/sumosprings/",
  },
  {
    name: "Method Race Wheels — MR703 Bead Grip & MR901 Van Dually Load-Rated Wheels",
    url: "https://www.methodracewheels.com/products/703-matte-black",
  },
] as const;
