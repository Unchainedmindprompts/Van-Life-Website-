/**
 * Verified Pacific Northwest & Inland West Custom Van Builders & Specialty Outfitters.
 *
 * Guardrails:
 * 1. Every specification traces strictly to verified public disclosures from the builder/outfitter.
 * 2. Where a shop publishes house battery capacity in amp-hours (`Ah`) without stating system voltage,
 *    we preserve their exact `Ah` figure and label our `12.8V` kWh translation transparently.
 * 3. Where exterior roof height is omitted from web spec sheets, we explicitly record
 *    `Not published on web spec sheets` rather than guessing.
 * 4. JSON-LD on `/builders/[slug]` types each shop as `AutomotiveBusiness` (never `Organization`),
 *    preserving `#organization` as the sole `Organization` node site-wide.
 */

export type BuilderState = "Idaho" | "Washington" | "Oregon";

export type BuilderServiceModel =
  | "Authorized Outfitter"
  | "Turnkey & Model Series"
  | "Bring-Your-Own-Van Conversion"
  | "Modular Upfits";

export interface BuilderTier {
  name: string;
  pricing: string;
  includesChassis: string;
  summary: string;
}

export interface BuilderCompareMatchup {
  title: string;
  subtitle: string;
  href: string;
}

export interface BuilderProfile {
  slug: string;
  name: string;
  role: string;
  primaryState: BuilderState;
  statesServed: BuilderState[];
  cityDisplay: string;
  address: {
    streetAddress?: string;
    addressLocality: string;
    addressRegion: "ID" | "WA" | "OR";
    postalCode?: string;
    addressCountry: "US";
  };
  telephone?: string;
  websiteUrl: string;
  serviceModels: BuilderServiceModel[];
  visualModelId: string;
  fallbackChassis: string;
  chassisPlatforms: string[];
  startingPriceHeadline: string;
  priceRangeSchema: string;
  pricingContext: string;
  rviaNote: string;
  powerBadgeShort: string;
  powerNumericKwh: number | null;
  specs: {
    housePower: string;
    powerNormalizationNote: string;
    waterAndBath: string;
    heatingAndInsulation: string;
    exteriorRoofHeight: string;
  };
  overview: string;
  whyBuyersCrossShop: string[];
  tiers: BuilderTier[];
  linkedVerifiedModelIds: string[];
  compareMatchups: BuilderCompareMatchup[];
  verifiedDate: string;
}

export const BUILDERS: BuilderProfile[] = [
  {
    slug: "yozzy-overland",
    name: "Yozzy Overland",
    role: "Authorized Regional Outfitter & Upfitter",
    primaryState: "Idaho",
    statesServed: ["Idaho", "Washington"],
    cityDisplay: "Post Falls, ID",
    address: {
      streetAddress: "4089 N. Huetter Rd",
      addressLocality: "Post Falls",
      addressRegion: "ID",
      postalCode: "83854",
      addressCountry: "US",
    },
    telephone: "(208) 262-7216",
    websiteUrl: "https://www.yozzyoverland.com",
    serviceModels: ["Authorized Outfitter", "Turnkey & Model Series", "Modular Upfits"],
    visualModelId: "remote-vans-aegis",
    fallbackChassis: "Mercedes-Benz Sprinter 144\" AWD",
    chassisPlatforms: [
      "Mercedes-Benz Sprinter 144\" AWD (Remote Vans T-45, Friday, Oasis & Aegis)",
      "Custom Off-Grid Solar, Lithium & Suspension Upfits (Sprinter / Transit / ProMaster)",
    ],
    startingPriceHeadline: "Remote Vans from $174,900 Direct + Custom Upfits",
    priceRangeSchema: "$174,900–$247,900+ (Turnkey Remote Vans) & Custom Upfits",
    pricingContext:
      "Authorized Inland Northwest regional dealer for Remote Vans ($174,900 T-45, $194,900 Friday, $224,900 Oasis, and $247,900 Aegis Manufacturer Direct pricing) alongside itemized off-grid electrical, solar, suspension, and four-season upfit work.",
    rviaNote:
      "Turnkey Remote Vans series are 100% RVIA-accredited (eligible for 15–20 year RV loans and Agreed-Value motorhome insurance) with 5-year / 2,000-cycle Lithionics battery coverage; custom Bring-Your-Own-Van shop upfits are quoted per vehicle and should be added to an Agreed-Value RV policy.",
    powerBadgeShort: "8.4–16.8 kWh 51V Lithionics",
    powerNumericKwh: 16.8,
    specs: {
      housePower:
        "8.4 kWh (T-45) to 16.8 kWh (Friday, Oasis & Aegis) 51V Lithionics NEVERDIE + 48V 100A second alternator + 3,000W inverter; custom LiFePO4, Victron & solar banks sized per rig",
      powerNormalizationNote:
        "Remote Vans publishes battery capacity directly in true kWh at 51V (no Ah guesswork required).",
      waterAndBath:
        "Remote Vans lineup: 30 gal fresh / 24 gal heated gray + stowable Cyber Shower (recirculating on Friday, Oasis & Aegis) and portable Thetford cassette toilet",
      heatingAndInsulation:
        "Rixen hydronic diesel/electric cabin & water heat (dual blowers on Oasis & Aegis), heated 24 gal gray tank loop, and Kilmat + Solarcore + Havelock wool insulation stack",
      exteriorRoofHeight:
        "Not published on Remote Vans web spec sheets (high-roof Sprinter 144\" AWD w/ Nomadic X2/X3 48V A/C & rack — plan for a 12-ft RV shop door)",
    },
    overview:
      "Located on Huetter Road in Post Falls, Idaho—right between Coeur d'Alene and Spokane—Yozzy Overland was founded by off-grid solar and lithium veteran John Yozamp. Serving North Idaho, Eastern Washington, and Western Montana, the shop combines regional representation for the full four-model Remote Vans Sprinter 144 AWD lineup with hands-on off-grid solar arrays, high-output lithium battery banks, inverters, tuned suspension, and four-season overland upfitting.",
    whyBuyersCrossShop: [
      "Inspect and compare the Remote Vans 51V Lithionics lineup locally in North Idaho rather than flying to Cincinnati or buying sight-unseen.",
      "Work directly with an off-grid electrical specialist when upgrading an existing Sprinter, Transit, or ProMaster with lithium, solar, or suspension.",
      "Cross-shop turnkey $174,900–$247,900 Remote Vans directly against Coeur d'Alene / Spokane Winnebago Revel and Storyteller MODE dealer inventory.",
    ],
    tiers: [
      {
        name: "Remote Vans T-45 & Friday Series (Sprinter 144\" AWD)",
        pricing: "$174,900 (T-45) · $194,900 (Friday) Direct",
        includesChassis: "Turnkey (AWD Sprinter included)",
        summary:
          "T-45 enters below $175k with 8.4 kWh 51V Lithionics and 48V Nomadic X2 A/C; Friday steps up to 16.8 kWh, recirculating Cyber Shower, and factory Starlink Mini.",
      },
      {
        name: "Remote Vans Oasis & Aegis Series (Sprinter 144\" AWD)",
        pricing: "$224,900 (Oasis) · $247,900 (Aegis) Direct",
        includesChassis: "Turnkey (AWD Sprinter included)",
        summary:
          "Adds Van Compass 4.3 piggyback shocks, 275/70 R17 KO2/KO3 tires, ARB twin onboard air, Nomadic X3 48V A/C, and Starlink Standard (Oasis) or Rally Struts, skid plates & Starlink High-Performance (Aegis).",
      },
      {
        name: "Custom Off-Grid Solar, Lithium & Overland Upfitting",
        pricing: "Quoted per scope",
        includesChassis: "Bring-your-own-van / upfit service",
        summary:
          "Custom LiFePO4 battery banks, inverters, rooftop solar arrays, suspension upgrades, and cold-climate overland accessories installed in Post Falls.",
      },
    ],
    linkedVerifiedModelIds: [
      "remote-vans-t45",
      "remote-vans-friday",
      "remote-vans-oasis",
      "remote-vans-aegis",
    ],
    compareMatchups: [
      {
        title: "Oasis ($224.9k Direct) vs. Winnebago Revel ($261.8k MSRP)",
        subtitle: "16.8 kWh + Van Compass 4.3 vs. Enclosed Wet Bath",
        href: "/compare?vans=remote-vans-oasis,winnebago-revel",
      },
      {
        title: "T-45 ($174.9k) vs. MODE ($192.2k) vs. Friday ($194.9k)",
        subtitle: "All 3 Sub-$200k AWD Sprinter 144 Contenders",
        href: "/compare?vans=remote-vans-t45,storyteller-overland-mode,remote-vans-friday",
      },
    ],
    verifiedDate: "2026-12-02",
  },
  {
    slug: "zephyr-van",
    name: "Zephyr Van",
    role: "Welded-Aluminum Custom Sprinter Builder",
    primaryState: "Idaho",
    statesServed: ["Idaho", "Washington"],
    cityDisplay: "Coeur d'Alene, ID",
    address: {
      streetAddress: "3896 N Schreiber Way",
      addressLocality: "Coeur d'Alene",
      addressRegion: "ID",
      postalCode: "83815",
      addressCountry: "US",
    },
    telephone: "(406) 851-9229",
    websiteUrl: "https://zephyrvan.com",
    serviceModels: ["Turnkey & Model Series", "Bring-Your-Own-Van Conversion"],
    visualModelId: "remote-vans-oasis",
    fallbackChassis: "Mercedes-Benz Sprinter 144\" & 170\" AWD",
    chassisPlatforms: [
      "Mercedes-Benz Sprinter 144\" AWD",
      "Mercedes-Benz Sprinter 170\" AWD",
    ],
    startingPriceHeadline: "Turnkey Custom AWD Sprinters from $189,000",
    priceRangeSchema: "$189,000+",
    pricingContext:
      "Published starting turnkey price from $189,000 for off-grid Mercedes-Benz Sprinter 144\" and 170\" AWD builds constructed in Coeur d'Alene, Idaho, with personalized framing powder-coat, alder/maple hardwood, quartz, and exterior armor options.",
    rviaNote:
      "Boutique Coeur d'Alene custom Sprinter builder; if paying cash or financing a two-step build, ensure your finished conversion carries an itemized build sheet bound onto a written Agreed-Value motorhome insurance policy (never a standard cargo-VIN personal auto policy) prior to Coeur d'Alene pickup.",
    powerBadgeShort: "400–660Ah Victron Li (~5.1–8.4 kWh)",
    powerNumericKwh: 8.4,
    specs: {
      housePower:
        "400Ah to 660Ah Victron Smart Lithium battery systems (~5.1 kWh to ~8.4 kWh at 12.8V nominal) + 3,000VA Victron inverter/charger + Cerbo GX Touch + 200W–600W solar & secondary alternator charging",
      powerNormalizationNote:
        "Zephyr Van publishes battery banks in amp-hours (400Ah–660Ah Victron Smart Lithium); confirm 12.8V vs. 24V/48V nominal bus voltage on your build sheet.",
      waterAndBath:
        "24–30 gal internal fresh water w/ filtration & Isotemp marine hot water + 10 gal gray water tank, indoor/outdoor shower options & Laveo dry-flush toilet",
      heatingAndInsulation:
        "Espar D2 fuel-fired diesel heater + Mercedes factory Acoustic Package + sound-deadening mats + 3M Thinsulate cabin insulation & off-grid Nomadic Cooling A/C",
      exteriorRoofHeight:
        "Not published on web spec sheets (high-roof Sprinter 144\" / 170\" AWD w/ Nomadic Cooling A/C, roof rack & Van Compass Stage 3 lift — plan for a 12-ft RV shop door)",
    },
    overview:
      "Headquartered on North Schreiber Way in Coeur d'Alene, Idaho—minutes off I-90 in the Spokane / North Idaho corridor—Zephyr Van builds welded structural aluminum tube-frame Mercedes-Benz Sprinter 144\" and 170\" AWD conversions starting at $189,000. Pairing powder-coated aluminum cabinetry skeletons with handcrafted alder and maple woodwork, engineered quartz countertops, Lonseal marine vinyl floors, Victron Smart Lithium power, Flarespace body flares, and Van Compass suspension, Zephyr offers boutique North Idaho craftsmanship without stapled RV-grade particleboard.",
    whyBuyersCrossShop: [
      "Welded structural aluminum tube-frame cabinetry eliminates squeaks, staples, and dead lumber weight while keeping warm alder/maple hardwood faces.",
      "Turnkey AWD Sprinter builds starting at $189,000 compete head-on with discounted Winnebago Revel stickers and Storyteller MODE.",
      "In-person Coeur d'Alene, Idaho design consultation, physical finish sample packets, and face-to-face delivery walkthrough.",
    ],
    tiers: [
      {
        name: "Turnkey Custom Off-Grid AWD Sprinter (144\" & 170\")",
        pricing: "From $189,000 turnkey",
        includesChassis: "Turnkey (AWD Sprinter included)",
        summary:
          "Welded aluminum cabinetry framing, alder/maple hardwood, quartz counters, Victron Smart Lithium (400Ah–660Ah) + 3,000VA inverter, Nomadic A/C, Espar D2 diesel heat, and 24–30 gal filtered water.",
      },
      {
        name: "Overland Suspension, Flarespace & Exterior Armor Options",
        pricing: "Configured per build",
        includesChassis: "Integrated during Coeur d'Alene build",
        summary:
          "Van Compass suspension packages, Flarespace sleeping flares, Owl Vans / Backwoods Adventure Mods carriers & bumpers, Baja Designs lighting, and all-terrain wheel/tire packages.",
      },
    ],
    linkedVerifiedModelIds: [
      "remote-vans-friday",
      "remote-vans-oasis",
      "winnebago-revel",
      "storyteller-overland-mode",
    ],
    compareMatchups: [
      {
        title: "Friday ($194.9k) vs. MODE ($192.2k) vs. Revel ($261.8k MSRP)",
        subtitle: "Benchmark $189k+ CDA Custom Sprinter Against Factory AWD Rivals",
        href: "/compare?vans=remote-vans-friday,storyteller-overland-mode,winnebago-revel",
      },
    ],
    verifiedDate: "2026-12-21",
  },
  {
    slug: "outside-van",
    name: "Outside Van",
    role: "Semi-Custom & Custom Sprinter Builder",
    primaryState: "Oregon",
    statesServed: ["Oregon"],
    cityDisplay: "Portland, OR",
    address: {
      streetAddress: "19509 NE Riverside Pkwy",
      addressLocality: "Portland",
      addressRegion: "OR",
      postalCode: "97230",
      addressCountry: "US",
    },
    telephone: "(800) 971-8830",
    websiteUrl: "https://www.outsidevan.com",
    serviceModels: ["Turnkey & Model Series", "Bring-Your-Own-Van Conversion"],
    visualModelId: "winnebago-revel",
    fallbackChassis: "Mercedes-Benz Sprinter 144\" & 170\" AWD",
    chassisPlatforms: [
      "Mercedes-Benz Sprinter 144\" AWD",
      "Mercedes-Benz Sprinter 170\" AWD",
    ],
    startingPriceHeadline: "Model Series from $235,000 Turnkey",
    priceRangeSchema: "$235,000+",
    pricingContext:
      "Fox Factory Vehicles subsidiary offering repeatable Model Series builds (Syncline, Overnight, Approach) starting at $235,000 alongside custom Sprinter commissions.",
    rviaNote:
      "RVIA-certified builder backed by Fox Factory Vehicles manufacturing scale in Portland—turnkey Model Series qualify for 15–20 year RV loans and Agreed-Value motorhome insurance; confirm two-step BYOV underwriting on client-supplied chassis.",
    powerBadgeShort: "7.44–13.2 kWh Lithium",
    powerNumericKwh: 13.2,
    specs: {
      housePower:
        "7.44 kWh (620Ah) to 13.2 kWh (1,030Ah) lithium house power systems with 48V or undermount air conditioning",
      powerNormalizationNote:
        "Outside Van publishes both kWh and Ah (7.44 kWh / 620Ah up to 13.2 kWh / 1,030Ah).",
      waterAndBath:
        "20 gal fresh / 22 gal grey tank configuration on Model Series layouts (verify interior vs. exterior shower per floor plan)",
      heatingAndInsulation:
        "Hydronic diesel cabin and hot-water heating with full acoustic and thermal insulation",
      exteriorRoofHeight:
        "Not published on web spec sheets (high-roof Sprinter AWD w/ roof rack & A/C — measure exact rig; 12-ft RV shop door recommended)",
    },
    overview:
      "Operating out of a large production facility on NE Riverside Parkway in Portland, Oregon as a Fox Factory Vehicles subsidiary, Outside Van is one of the longest-running adventure Sprinter names in the Pacific Northwest. Alongside custom builds, its repeatable Model Series—including Syncline, Overnight, and Approach—targets AWD Sprinter 144\" and 170\" buyers starting at $235,000.",
    whyBuyersCrossShop: [
      "Repeatable Model Series layouts starting at $235,000 bridge the gap between factory production lines and multi-year one-off custom queues.",
      "Published kWh lithium figures (7.44 kWh to 13.2 kWh) pair cleanly with 48V or undermount A/C packages.",
      "Direct Pacific Northwest factory pickup and service support in Portland, Oregon.",
    ],
    tiers: [
      {
        name: "Model Series (Syncline, Overnight, Approach)",
        pricing: "From $235,000",
        includesChassis: "Turnkey (Sprinter 144\" / 170\" AWD)",
        summary:
          "Pre-engineered AWD Sprinter adventure builds with 7.44–13.2 kWh lithium, 20 gal fresh / 22 gal grey water, hydronic diesel heat, and 48V or undermount A/C.",
      },
      {
        name: "Custom Sprinter Conversions",
        pricing: "Custom quote ($250,000+ typical turnkey)",
        includesChassis: "Turnkey or client-supplied chassis",
        summary:
          "Tailored gear-garage, seating, suspension, and off-grid power configurations engineered in Portland.",
      },
    ],
    linkedVerifiedModelIds: [
      "remote-vans-aegis",
      "winnebago-revel",
      "storyteller-overland-mode",
    ],
    compareMatchups: [
      {
        title: "Remote Vans Aegis ($247.9k) vs. Oasis ($224.9k) vs. Revel ($261.8k)",
        subtitle: "Compare Factory $225k–$262k AWD Sprinters Against $235k+ Outside Van",
        href: "/compare?vans=remote-vans-aegis,remote-vans-oasis,winnebago-revel",
      },
    ],
    verifiedDate: "2026-12-02",
  },
  {
    slug: "cascade-van",
    name: "Cascade Van",
    role: "RVIA-Certified Custom Sprinter Builder",
    primaryState: "Oregon",
    statesServed: ["Oregon"],
    cityDisplay: "Bend, OR",
    address: {
      addressLocality: "Bend",
      addressRegion: "OR",
      addressCountry: "US",
    },
    websiteUrl: "https://www.cascadevan.com",
    serviceModels: ["Turnkey & Model Series", "Bring-Your-Own-Van Conversion"],
    visualModelId: "winnebago-revel",
    fallbackChassis: "Mercedes-Benz Sprinter 144\" & 170\" AWD",
    chassisPlatforms: [
      "Mercedes-Benz Sprinter 144\" AWD",
      "Mercedes-Benz Sprinter 170\" AWD",
    ],
    startingPriceHeadline: "$88,500+ Build-Only · ~$207,500 Turnkey",
    priceRangeSchema: "$88,500–$136,500+ (conversion) / ~$207,500 turnkey",
    pricingContext:
      "Base Sprinter conversion packages span $88,500+ to $136,500+ excluding the base van, with completed turnkey AWD Sprinter builds around $207,500.",
    rviaNote:
      "RVIA-certified builder—simplifies 15-to-20-year recreational vehicle loan underwriting, Agreed-Value motorhome insurance, and future resale liquidity compared with non-certified custom shops.",
    powerBadgeShort: "368–900Ah Li (~4.7–11.5 kWh @ 12.8V)",
    powerNumericKwh: 11.5,
    specs: {
      housePower:
        "368Ah to 900Ah Expion360 lithium battery options (published in Ah; ~4.7 kWh to ~11.5 kWh assuming 12.8V nominal LiFePO4)",
      powerNormalizationNote:
        "Cascade Van publishes battery capacity in amp-hours (368Ah–900Ah Expion lithium); multiply by nominal system voltage (12.8V vs. 24V/48V) on your build sheet to confirm exact kWh.",
      waterAndBath:
        "20 gal fresh / 11 gal grey published on the Mt. Bachelor build (verify cassette/shower configuration per floor plan)",
      heatingAndInsulation:
        "Published R-10 cabin insulation, Rixen hydronic cabin & hot-water heating, and optional 12V holding-tank heating mats",
      exteriorRoofHeight:
        "Not published on web spec sheets (confirm clearance height with roof rack, fan, and A/C before ordering)",
    },
    overview:
      "Based in Bend, Oregon—one of the West's highest-altitude four-season trail towns—Cascade Van builds RVIA-certified Mercedes-Benz Sprinter 144\" and 170\" AWD conversions. Because Cascade maintains RVIA certification and publishes both conversion-only packages ($88,500+ to $136,500+) and turnkey pricing (~$207,500), Central Oregon shoppers frequently cross-shop Cascade directly against Storyteller MODE and Winnebago Revel.",
    whyBuyersCrossShop: [
      "RVIA certification simplifies 20-year RV loan financing and recreational insurance compared with non-certified custom shops.",
      "High-desert Bend engineering with published R-10 insulation, Rixen hydronic heat, and optional 12V tank heat pads.",
      "Clear visibility into both conversion-only pricing ($88.5k–$136.5k+) and turnkey (~$207.5k) totals.",
    ],
    tiers: [
      {
        name: "Sprinter Conversion Packages (Chassis Excluded)",
        pricing: "$88,500+ to $136,500+",
        includesChassis: "Conversion only (excludes Sprinter chassis)",
        summary:
          "RVIA-certified Sprinter 144\" & 170\" interior, Expion lithium (368Ah–900Ah), R-10 insulation, and Rixen hydronic heat installed on a client-supplied or dealer-sourced Sprinter.",
      },
      {
        name: "Turnkey AWD Sprinter Builds (e.g. Mt. Bachelor)",
        pricing: "Around $207,500",
        includesChassis: "Turnkey (chassis + conversion)",
        summary:
          "Complete turnkey Sprinter AWD package (~$207.5k benchmark) with 20 gal fresh / 11 gal grey water on Mt. Bachelor and configurable lithium tiers.",
      },
    ],
    linkedVerifiedModelIds: [
      "storyteller-overland-mode",
      "remote-vans-friday",
      "winnebago-revel",
    ],
    compareMatchups: [
      {
        title: "MODE ($192.2k) vs. Friday ($194.9k) vs. Revel ($261.8k MSRP)",
        subtitle: "Benchmark ~$207.5k Turnkey Sprinter Against Factory AWD Rivals",
        href: "/compare?vans=storyteller-overland-mode,remote-vans-friday,winnebago-revel",
      },
    ],
    verifiedDate: "2026-12-02",
  },
  {
    slug: "benchmark-vehicles",
    name: "Benchmark Vehicles",
    role: "Bespoke Expedition Sprinter Builder",
    primaryState: "Oregon",
    statesServed: ["Oregon"],
    cityDisplay: "Portland, OR",
    address: {
      addressLocality: "Portland",
      addressRegion: "OR",
      addressCountry: "US",
    },
    telephone: "(503) 446-5599",
    websiteUrl: "https://benchmarkvehicles.com",
    serviceModels: ["Turnkey & Model Series", "Bring-Your-Own-Van Conversion"],
    visualModelId: "coachmen-galleria",
    fallbackChassis: "Mercedes-Benz Sprinter 144\" / 170\" & 3500 Kasten",
    chassisPlatforms: [
      "Mercedes-Benz Sprinter 144\" & 170\" AWD",
      "Mercedes-Benz Sprinter 3500 Chassis-Cab (Kasten Composite Box)",
    ],
    startingPriceHeadline: "$265,000–$325,000+ Expedition Tier",
    priceRangeSchema: "$265,000–$325,000+",
    pricingContext:
      "Ultra-custom expedition Sprinter 144\"/170\" conversions and Kasten 3500 box-truck builds, with pre-owned and Kasten examples in the $265,000–$325,000+ tier.",
    rviaNote:
      "Bespoke low-volume expedition commissions; confirm RV lender appraisal requirements early if financing above $250,000, and bind a written Agreed-Value motorhome policy (never a standard cargo-VIN auto policy) before pickup.",
    powerBadgeShort: "640Ah Lithionics (~8.2+ kWh)",
    powerNumericKwh: 8.2,
    specs: {
      housePower:
        "640Ah Lithionics lithium battery bank (published in Ah; ~8.2 kWh at 12.8V nominal—verify exact voltage architecture on build sheet)",
      powerNormalizationNote:
        "Benchmark publishes 640Ah Lithionics in amp-hours; ask whether the specific commission runs 12V (~8.2 kWh) or high-voltage 48V/51V.",
      waterAndBath:
        "35 gal internal fresh water capacity with custom wet-bath or expedition shower configurations",
      heatingAndInsulation:
        "Havelock wool insulation, Espar hydronic diesel cabin & water heat, and hydronic heated cabin floors",
      exteriorRoofHeight:
        "Not published on web spec sheets (varies by suspension lift, tire diameter, roof rack, and Kasten composite body)",
    },
    overview:
      "Portland's Benchmark Vehicles builds no-compromise expedition rigs on AWD Mercedes-Benz Sprinter 144\" and 170\" cargo shells as well as its slab-sided Kasten composite module on the Sprinter 3500 chassis-cab. With 35-gallon fresh tanks, 640Ah Lithionics banks, Havelock wool, Espar hydronic heated floors, and expedition suspension, Benchmark operates in the $265,000–$325,000+ tier alongside flagship factory Sprinters.",
    whyBuyersCrossShop: [
      "Heated hydronic floors, 35-gallon internal water capacity, and true sub-freezing expedition plumbing.",
      "Access to both Sprinter 144\"/170\" cargo bodies and the square-walled Sprinter 3500 Kasten composite expedition habitat.",
      "Crafted in Portland for buyers cross-shopping $248k–$312k top-tier Class B coaches.",
    ],
    tiers: [
      {
        name: "Bespoke AWD Sprinter 144\" & 170\" Commissions",
        pricing: "$265,000–$325,000+ tier",
        includesChassis: "Turnkey / bespoke commission",
        summary:
          "Full custom expedition Sprinter builds featuring 640Ah Lithionics power, 35 gal fresh water, Havelock wool, and Espar hydronic heated floors.",
      },
      {
        name: "Kasten 3500 Chassis-Cab Expedition Habitat",
        pricing: "$300,000+ bespoke tier",
        includesChassis: "Sprinter 3500 chassis-cab + composite module",
        summary:
          "Insulated composite box habitat mounted on a dual-rear-wheel Sprinter 3500 chassis for maximum four-season volume and payload.",
      },
    ],
    linkedVerifiedModelIds: [
      "remote-vans-aegis",
      "grech-terreno",
      "airstream-interstate-24glx",
    ],
    compareMatchups: [
      {
        title: "Aegis ($247.9k) vs. Terreno-ion ($290.4k) vs. Interstate ($312.6k)",
        subtitle: "Compare $250k–$315k Factory Flagships Against Bespoke Builds",
        href: "/compare?vans=remote-vans-aegis,grech-terreno,airstream-interstate-24glx",
      },
    ],
    verifiedDate: "2026-12-02",
  },
  {
    slug: "peace-vans",
    name: "Peace Vans",
    role: "Custom & Semi-Custom Van Builder",
    primaryState: "Washington",
    statesServed: ["Washington"],
    cityDisplay: "Seattle, WA",
    address: {
      addressLocality: "Seattle",
      addressRegion: "WA",
      addressCountry: "US",
    },
    websiteUrl: "https://www.peacevans.com",
    serviceModels: ["Bring-Your-Own-Van Conversion", "Turnkey & Model Series"],
    visualModelId: "winnebago-revel",
    fallbackChassis: "Mercedes-Benz Sprinter & Metris",
    chassisPlatforms: [
      "Mercedes-Benz Sprinter (Wynoochee Series)",
      "Mercedes-Benz Metris Pop-Top Campers",
    ],
    startingPriceHeadline: "$99,995–$124,995 Build · ~$160k–$195k+ w/ Van",
    priceRangeSchema: "$99,995–$124,995 conversion ($160,000–$195,000+ w/ Sprinter)",
    pricingContext:
      "Sprinter Wynoochee conversions run $99,995–$124,995 build-only (est. $160,000–$195,000+ including chassis), plus compact Mercedes Metris camper tiers from $14,995–$58,995.",
    rviaNote:
      "Established Seattle SODO conversion and restoration shop; confirm turnkey vs. client-supplied chassis loan terms upfront, and move client-supplied Sprinter VINs from personal auto policies onto Agreed-Value motorhome coverage at completion.",
    powerBadgeShort: "5.0 kWh Lithium",
    powerNumericKwh: 5.0,
    specs: {
      housePower:
        "5 kWh lithium house battery system on Sprinter Wynoochee builds",
      powerNormalizationNote:
        "Peace Vans publishes Sprinter Wynoochee house capacity directly in kWh (5 kWh).",
      waterAndBath:
        "20.5 gal fresh / 11 gal gray water on Sprinter Wynoochee conversions",
      heatingAndInsulation:
        "Four-season diesel cabin heating with Pacific Northwest marine/alpine insulation focus",
      exteriorRoofHeight:
        "Sprinter roof height in inches not published on web spec sheets (Metris pop-top tiers fit standard residential garages when closed)",
    },
    overview:
      "Headquartered in Seattle's SODO district, Peace Vans grew from one of North America's best-known classic VW camper shops into a modern Mercedes-Benz Sprinter and Metris conversion builder. Its Sprinter Wynoochee line ($99,995–$124,995 conversion-only, or roughly $160,000–$195,000+ with chassis) publishes clean 5 kWh lithium and 20.5 gal fresh / 11 gal gray specs.",
    whyBuyersCrossShop: [
      "Transparent $99,995–$124,995 Sprinter conversion pricing puts completed rigs right in the $160k–$195k sweet spot.",
      "Direct kWh battery reporting (5 kWh) and dedicated Seattle SODO service bays.",
      "One of the few shops also supporting compact garage-friendly Mercedes Metris pop-top conversions ($14,995–$58,995).",
    ],
    tiers: [
      {
        name: "Sprinter Wynoochee Conversions",
        pricing: "$99,995–$124,995 build-only (~$160k–$195k+ w/ van)",
        includesChassis: "Conversion price shown; chassis sourced separately or bundled",
        summary:
          "5 kWh lithium, 20.5 gal fresh / 11 gal gray water, four-season diesel heat, and thoughtfully crafted PNW lounge/galley cabinetry.",
      },
      {
        name: "Mercedes-Benz Metris Camper Tiers",
        pricing: "$14,995–$58,995 conversion",
        includesChassis: "Conversion only (on client Metris)",
        summary:
          "Compact daily-driver pop-top and weekender conversions sized to clear standard 7-to-8-foot home garage doors.",
      },
    ],
    linkedVerifiedModelIds: [
      "remote-vans-t45",
      "storyteller-overland-mode",
      "remote-vans-friday",
    ],
    compareMatchups: [
      {
        title: "T-45 ($174.9k) vs. MODE ($192.2k) vs. Friday ($194.9k)",
        subtitle: "Compare ~$160k–$195k Wynoochee Against Sub-$200k Factory AWD Sprinters",
        href: "/compare?vans=remote-vans-t45,storyteller-overland-mode,remote-vans-friday",
      },
    ],
    verifiedDate: "2026-12-02",
  },
  {
    slug: "freedom-vans",
    name: "Freedom Vans",
    role: "Custom & Semi-Custom Multi-Chassis Builder",
    primaryState: "Washington",
    statesServed: ["Washington"],
    cityDisplay: "Bellingham, WA",
    address: {
      addressLocality: "Bellingham",
      addressRegion: "WA",
      addressCountry: "US",
    },
    websiteUrl: "https://freedomvans.co",
    serviceModels: ["Bring-Your-Own-Van Conversion"],
    visualModelId: "transit-awd",
    fallbackChassis: "Mercedes Sprinter & Ford Transit AWD",
    chassisPlatforms: [
      "Mercedes-Benz Sprinter 144\", 170\" & 170\" EXT",
      "Ford Transit 148\" & 148\" Extended (AWD)",
    ],
    startingPriceHeadline: "From $75,465 SWB · $87,275 LWB (Build-Only)",
    priceRangeSchema: "$75,465–$87,275+ conversion (excludes base van)",
    pricingContext:
      "Semi-custom short-wheelbase conversions start at $75,465 and long-wheelbase conversions start at $87,275 excluding the base Sprinter or Transit van.",
    rviaNote:
      "Client-supplied or dealer-delivered Bring-Your-Own-Van conversion model ($58,000–$82,000+ base Transit/Sprinter + build quote); non-RVIA two-step builds typically require cash/HELOC for the conversion and a written Agreed-Value motorhome policy rather than standard cargo-VIN auto insurance.",
    powerBadgeShort: "400Ah LiFePO4 (~5.1 kWh @ 12.8V)",
    powerNumericKwh: 5.1,
    specs: {
      housePower:
        "400Ah LiFePO4 house bank standard on semi-custom packages (~5.1 kWh at 12.8V nominal)",
      powerNormalizationNote:
        "Freedom Vans publishes 400Ah LiFePO4; at 12.8V nominal that equals ~5.12 kWh (~4.35 kWh at 85% usable depth of discharge).",
      waterAndBath:
        "30 gal fresh water / 5–10 gal gray water depending on layout and sink/shower selection",
      heatingAndInsulation:
        "Four-season insulation package + Webasto diesel air heater + optional heated lithium batteries and heated water lines",
      exteriorRoofHeight:
        "Not published on web spec sheets (note: high-roof Ford Transit 148\" EXT delivers 81.5\" bare interior standing room before flooring/ceiling)",
    },
    overview:
      "Based in Bellingham, Washington near the North Cascades and Mt. Baker ski area, Freedom Vans builds both semi-custom and full-custom conversions across Mercedes-Benz Sprinter (144\", 170\", 170\" EXT) and Ford Transit (148\", 148\" Extended) platforms—making it a top Washington stop for tall buyers who want the high-roof Ford Transit AWD shell.",
    whyBuyersCrossShop: [
      "Supports high-roof Ford Transit 148\" EXT AWD builds (the tallest interior standing-height cargo shell in North America) as well as all three Sprinter lengths.",
      "Clear semi-custom starting conversion prices ($75,465 SWB / $87,275 LWB) with 400Ah LiFePO4 (~5.1 kWh) and 30 gal fresh water.",
      "Mt. Baker / North Cascades proximity shows in four-season Webasto heating and optional heated battery/plumbing upgrades.",
    ],
    tiers: [
      {
        name: "Semi-Custom Short-Wheelbase (Sprinter 144\" / Transit 148\")",
        pricing: "From $75,465 (build-only)",
        includesChassis: "Conversion only (excludes base van)",
        summary:
          "400Ah LiFePO4 (~5.1 kWh), 30 gal fresh / 5–10 gal gray water, four-season insulation, and Webasto heater.",
      },
      {
        name: "Semi-Custom Long-Wheelbase (Sprinter 170\" / Transit 148\" EB)",
        pricing: "From $87,275 (build-only)",
        includesChassis: "Conversion only (excludes base van)",
        summary:
          "Extended cabinetry, gear-garage storage, and optional cold-climate heated batteries and water lines.",
      },
    ],
    linkedVerifiedModelIds: [
      "remote-vans-t45",
      "storyteller-overland-mode",
      "coachmen-galleria",
    ],
    compareMatchups: [
      {
        title: "T-45 ($174.9k) vs. Solis 59P ($156.3k) vs. MODE ($192.2k)",
        subtitle: "Compare ~$145k–$175k All-In Build + Chassis Against Factory Vans",
        href: "/compare?vans=remote-vans-t45,winnebago-solis,storyteller-overland-mode",
      },
    ],
    verifiedDate: "2026-12-02",
  },
  {
    slug: "wandervans",
    name: "Wandervans",
    role: "Modular & Semi-Custom Upfitter",
    primaryState: "Idaho",
    statesServed: ["Idaho", "Washington"],
    cityDisplay: "Boise, ID & Spokane, WA",
    address: {
      addressLocality: "Boise",
      addressRegion: "ID",
      addressCountry: "US",
    },
    websiteUrl: "https://www.wandervans.com",
    serviceModels: ["Modular Upfits", "Bring-Your-Own-Van Conversion"],
    visualModelId: "transit-awd",
    fallbackChassis: "Ford Transit, Mercedes Sprinter & Ram ProMaster",
    chassisPlatforms: [
      "Ford Transit",
      "Mercedes-Benz Sprinter",
      "Ram ProMaster",
    ],
    startingPriceHeadline: "Modular Kits from $25,000 Installed",
    priceRangeSchema: "$25,000+ conversion (excludes base van)",
    pricingContext:
      "Installed modular conversion kits start from $25,000 on your Transit, Sprinter, or ProMaster, with itemized add-ons for lithium power, Webasto heating, and bathroom modules.",
    rviaNote:
      "Modular stage-by-stage upfit model lets owners pay cash per module on a new or pre-owned cargo van without a 20-year RV loan; remember to document installed modules on an Agreed-Value camper policy so standard auto caps do not leave upfits uninsured.",
    powerBadgeShort: "Itemized Modular Lithium",
    powerNumericKwh: null,
    specs: {
      housePower:
        "Itemized modular lithium battery and solar packages selected per build budget (request exact Ah & voltage on quote)",
      powerNormalizationNote:
        "Electrical capacity scales per modular option tier rather than a single fixed base pack.",
      waterAndBath:
        "Configurable modular galley water pods and optional shower / portable toilet packages",
      heatingAndInsulation:
        "Optional Webasto fuel-fired cabin heater and insulation packages",
      exteriorRoofHeight:
        "Not published on web spec sheets (determined by your base Transit, Sprinter, or ProMaster roof height plus fan/A/C choice)",
    },
    overview:
      "Operating shops in both Boise, Idaho and Spokane, Washington, Wandervans offers the lowest-cost professionally installed entry point in the Inland Northwest. Starting around $25,000 installed on a client-supplied Ford Transit, Mercedes-Benz Sprinter, or Ram ProMaster, its modular system lets weekenders and families add Webasto heat, lithium power, bunks, and water/toilet modules à la carte.",
    whyBuyersCrossShop: [
      "Spokane, WA and Boise, ID install locations make modular upfits accessible across both North Idaho/Eastern WA and Southern Idaho.",
      "Pair a $45,000–$60,000 pre-owned Transit AWD or ProMaster with a $25,000–$45,000 modular kit to stay well under $110,000 all-in.",
      "Works across all three major North American cargo shells (Transit, Sprinter, and ProMaster).",
    ],
    tiers: [
      {
        name: "Base Installed Modular Conversion Kit",
        pricing: "From $25,000 installed",
        includesChassis: "Conversion only (excludes base van)",
        summary:
          "Core bed, storage, wall/floor finish, and starter electrical architecture installed in Boise or Spokane.",
      },
      {
        name: "Four-Season & Off-Grid Option Modules",
        pricing: "Itemized add-ons",
        includesChassis: "Installed on base kit",
        summary:
          "Add upgraded lithium banks, Webasto cabin heating, galley water systems, and shower/toilet options as budget allows.",
      },
    ],
    linkedVerifiedModelIds: [
      "thor-tellaro",
      "winnebago-solis",
      "remote-vans-t45",
    ],
    compareMatchups: [
      {
        title: "Tellaro ($140.6k) vs. Sequence ($151.1k) vs. Solis 59P ($156.3k)",
        subtitle: "Compare Modular Build + Cargo Van Total Against Entry Factory Vans",
        href: "/compare?vans=thor-tellaro,thor-sequence,winnebago-solis",
      },
    ],
    verifiedDate: "2026-12-02",
  },
  {
    slug: "custom-crafted-vans",
    name: "Custom Crafted Vans",
    role: "Boutique Luxury Sprinter Builder",
    primaryState: "Idaho",
    statesServed: ["Idaho"],
    cityDisplay: "Boise, ID",
    address: {
      addressLocality: "Boise",
      addressRegion: "ID",
      addressCountry: "US",
    },
    websiteUrl: "https://www.customcraftedvans.com",
    serviceModels: ["Bring-Your-Own-Van Conversion", "Turnkey & Model Series"],
    visualModelId: "coachmen-galleria",
    fallbackChassis: "Mercedes-Benz Sprinter 144\", 170\" & 170\" EXT",
    chassisPlatforms: [
      "Mercedes-Benz Sprinter 144\"",
      "Mercedes-Benz Sprinter 170\" & 170\" EXT (including Pop-Top Family Layouts)",
    ],
    startingPriceHeadline: "$100k–$200k Build · $150k–$250k Turnkey",
    priceRangeSchema: "$100,000–$200,000 conversion ($150,000–$250,000 turnkey)",
    pricingContext:
      "Custom conversions span $100,000–$200,000 build-only, landing in the $150,000–$250,000 complete turnkey range with chassis.",
    rviaNote:
      "Boutique Treasure Valley custom shop; verify turnkey vs. client-chassis draw schedules early and secure itemized build invoices for Agreed-Value motorhome insurance underwriting prior to delivery.",
    powerBadgeShort: "810Ah Lithium (~10.4 kWh @ 12.8V)",
    powerNumericKwh: 10.4,
    specs: {
      housePower:
        "810Ah lithium battery bank published on luxury builds (published in Ah; ~10.4 kWh assuming 12.8V nominal LiFePO4)",
      powerNormalizationNote:
        "Custom Crafted Vans publishes 810Ah in amp-hours; confirm nominal voltage (12.8V = ~10.4 kWh; 24V/48V higher) on your build proposal.",
      waterAndBath:
        "33 gal fresh water tank and full enclosed interior wet bath options",
      heatingAndInsulation:
        "Espar diesel cabin heating and full custom thermal/acoustic insulation",
      exteriorRoofHeight:
        "Not published on web spec sheets (note: pop-top + rooftop A/C Sprinter 170\" EXT builds typically require a 12-ft RV shop door)",
    },
    overview:
      "Run by a husband-and-wife craftsman team in Boise's Treasure Valley, Custom Crafted Vans specializes in residential-grade woodwork, full enclosed wet baths, and family pop-top floor plans across Mercedes-Benz Sprinter 144\", 170\", and 170\" EXT shells—delivering 810Ah lithium banks and 33-gallon fresh tanks in the $150,000–$250,000 turnkey window.",
    whyBuyersCrossShop: [
      "Rare combination of a custom Sprinter 170\" / 170\" EXT family pop-top layout WITH a full enclosed wet bath and 33 gal fresh water.",
      "Boutique Idaho craftsmanship in the $150,000–$250,000 turnkey band—undercutting $290k–$312k factory 170\" luxury coaches.",
      "Large 810Ah (~10.4 kWh @ 12.8V) lithium capacity with Espar diesel heating.",
    ],
    tiers: [
      {
        name: "Custom Sprinter Conversion (Client Chassis)",
        pricing: "$100,000–$200,000",
        includesChassis: "Conversion only (excludes Sprinter chassis)",
        summary:
          "Bespoke cabinetry, wet bath, 33 gal fresh water, Espar diesel heater, and up to 810Ah lithium tailored to 144\", 170\", or 170\" EXT Sprinters.",
      },
      {
        name: "Complete Turnkey Luxury & Family Pop-Top Sprinter",
        pricing: "$150,000–$250,000",
        includesChassis: "Turnkey (chassis + custom build)",
        summary:
          "Full vehicle + conversion package in Boise, Idaho for couples or families needing 4+ berths and an enclosed shower.",
      },
    ],
    linkedVerifiedModelIds: [
      "coachmen-galleria",
      "airstream-interstate-24glx",
      "winnebago-solis",
    ],
    compareMatchups: [
      {
        title: "Galleria (~$236.8k) vs. Terreno-ion ($290.4k) vs. Interstate ($312.6k)",
        subtitle: "Compare $150k–$250k Boise Custom 170\" Against Factory Luxury Coaches",
        href: "/compare?vans=coachmen-galleria,grech-terreno,airstream-interstate-24glx",
      },
    ],
    verifiedDate: "2026-12-02",
  },
  {
    slug: "rugged-mountain-rv",
    name: "Rugged Mountain Custom RV",
    role: "Factory-Direct RVIA 4-Season Flatbed & Truck Camper Builder",
    primaryState: "Idaho",
    statesServed: ["Idaho", "Washington", "Oregon"],
    cityDisplay: "Emmett, ID",
    address: {
      streetAddress: "1050 Cascade Rd., Bldg. #4",
      addressLocality: "Emmett",
      addressRegion: "ID",
      postalCode: "83617",
      addressCountry: "US",
    },
    telephone: "(208) 602-9004",
    websiteUrl: "https://ruggedmountaincustomrv.com",
    serviceModels: ["Turnkey & Model Series"],
    visualModelId: "rugged-mountain-denali-3s",
    fallbackChassis: "Class 5 Ram 5500 / Ford F-550 4x4 Flatbed",
    chassisPlatforms: [
      "Any Class 5+ (550/5500 & above) 4x4 Flatbed — Ram 5500, Ford F-550, 22,000-lb Ford F-600 & Chevy 5500HD / 6500HD w/ 9-ft or 11-ft Flatbed (Denali 3S / 3SC & Zero-Slide X12 / X14 / X12C / X14C)",
      "1-Ton DRW 4x4 Pickup Beds & Flatbeds (Granite Series & Denali 1S)",
    ],
    startingPriceHeadline: "X12/X14 & Denali Flatbed Campers $92,150–$118,000 Direct",
    priceRangeSchema: "$92,150–$118,000 factory-direct camper (~$125k–$160k used flatbed / ~$195k–$245k new truck)",
    pricingContext:
      "100% factory-direct Emmett, Idaho manufacturer pricing (zero RV dealer middlemen): zero-slide X12 ~$95,000, X14 $101,000, composite X14C $118,000; triple-slide Denali 3S $99,400, 3S XL $102,900, and composite 3SC $117,000. Smart-Entry used commercial flatbed rigs start ~$125,000–$160,000 all-in; brand-new Class 5+ trucks total ~$195,000–$245,000.",
    rviaNote:
      "Official RVIA-certified manufacturer in Emmett, Idaho—every Denali, Granite, and X-Series unit carries an RVIA seal complying with NFPA 1192 standards, simplifying truck-camper RV loan financing and Agreed-Value recreational insurance policies.",
    powerBadgeShort: "314Ah–1,570Ah Li (~4.0–20.1 kWh)",
    powerNumericKwh: 16.1,
    specs: {
      housePower:
        "314Ah 12V (~4.02 kWh) SOK lithium base on Denali 3SC, expandable factory-direct up to 1,256Ah–1,570Ah (~16.1–20.1 kWh) lithium + optional 3,000W inverter & pre-wired for up to 1,200W solar",
      powerNormalizationNote:
        "Rugged Mountain quotes battery tiers in amp-hours (314Ah base up to 1,570Ah custom off-grid banks; ~4.0 kWh to ~20.1 kWh at 12.8V nominal).",
      waterAndBath:
        "80 gal fresh / 78 gal gray / 36 gal black water tanks on Denali 3S & 3SC + full enclosed residential dry bath w/ separate walk-in shower & porcelain toilet",
      heatingAndInsulation:
        "Return-air-conditioned four-season basement warming tanks and plumbing naturally without forced-air hot spots, available 1.5\" full-composite zero-wood shell (3SC), and dual-pane windows",
      exteriorRoofHeight:
        "Combined mounted truck-plus-camper roof height not published on web spec sheets (unmounted Denali 3S box is 9' 6\" H; mounted on a Class 5 4x4 flatbed deck, plan for a 14-ft commercial bay door)",
    },
    overview:
      "Located in Emmett, Idaho just northwest of Boise, family-owned Rugged Mountain Custom RV dropped third-party RV dealerships to build four-season, RVIA-certified truck campers 100% factory-direct. Its flagship triple-slide Denali 3S ($99,400) and zero-wood 1.5-inch full-composite Denali 3SC ($117,000, 4,950 lbs dry) pair with a Class 5 Ram 5500 or Ford F-550 4x4 flatbed (~$195k–$245k all-in) to deliver 206+ sq. ft. of open living space, 80 gallons of heated fresh water, and decoupled commercial-truck serviceability.",
    whyBuyersCrossShop: [
      "Factory-direct Idaho pricing ($99.4k Denali 3S / $117k composite 3SC) + Class 5 4x4 flatbed (~$195k–$245k total) undercuts $285k–$335k+ Super C motorhomes.",
      "Official RVIA certification unlocks RV financing and straightforward Agreed-Value camper insurance without mega-dealer markups.",
      "80 gal fresh / 78 gal gray / 36 gal black heated tanks, 206+ sq. ft. triple-slide comfort, and any Ram or Ford truck center can service the unmodified truck.",
    ],
    tiers: [
      {
        name: "Denali 1S, 3S & 3S XL Flatbed Series (Engineered Wood Frame)",
        pricing: "$92,150 (1S) · $99,400 (3S) · $102,900 (3S XL) Direct",
        includesChassis: "Camper only (mounts on Class 5 4x4 flatbed)",
        summary:
          "RVIA four-season flatbed campers (5,538 lbs dry on 3S) featuring 80 gal fresh / 78 gal gray / 36 gal black conditioned-basement tanks, dry bath, and single or triple slide-outs.",
      },
      {
        name: "Denali 3SC Full-Composite Triple-Slide Flatbed Camper",
        pricing: "$117,000 Direct",
        includesChassis: "Camper only (mounts on Class 5 4x4 flatbed)",
        summary:
          "1.5-inch full-composite panel + aluminum extrusion zero-wood construction cutting dry weight by 588 lbs to 4,950 lbs, standard 314Ah lithium (expandable to 1,570Ah), and 1,200W solar pre-wire.",
      },
    ],
    linkedVerifiedModelIds: [
      "rugged-mountain-denali-3s",
      "rugged-mountain-x12-x14",
      "winnebago-arka-20z",
      "supertramp-paragon",
      "dynamax-isata-5-28ss-4x4",
      "entegra-accolade-xt-29t",
    ],
    compareMatchups: [
      {
        title: "Winnebago ARKA 20Z vs. Rugged Mountain X12 / X14",
        subtitle: "Zero-Slide Ram 5500 Expedition Truck vs. Decoupled Class 5+ Flatbed",
        href: "/compare/winnebago-arka-20z-vs-rugged-mountain-x12-x14",
      },
      {
        title: "Rugged Mountain X12 / X14 vs. Denali 3S / 3SC",
        subtitle: "Zero-Slide Victron & Timberline vs. Triple-Slide 250 Sq. Ft.",
        href: "/compare/rugged-mountain-x12-x14-vs-rugged-mountain-denali-3s",
      },
      {
        title: "Denali 3S ($99.4k Camper) vs. Isata 5 ($284.5k) vs. Accolade XT ($331.4k)",
        subtitle: "Compare Class 5 Flatbed Camper + Truck Total Against 4x4 Super Cs",
        href: "/compare?vans=rugged-mountain-denali-3s,dynamax-isata-5-28ss-4x4,entegra-accolade-xt-29t",
      },
    ],
    verifiedDate: "2026-12-26",
  },
];

export const BUILDER_SLUGS = BUILDERS.map((b) => b.slug);

export function getBuilderBySlug(slug: string): BuilderProfile | undefined {
  return BUILDERS.find((b) => b.slug === slug);
}
