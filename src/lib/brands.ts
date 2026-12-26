import { vans, type VanModel } from "./vans";
import { getModelPage, type ModelPageContent } from "./model-pages";
import { MARKET, type MarketModel } from "./market";
import { COMPARE_MATCHUPS, type CompareMatchupDef } from "./compare-matchups";
import { posts, type BlogPost } from "./posts";

export interface BrandFaq {
  question: string;
  answer: string;
}

export interface BrandHubProfile {
  slug: string;
  entityKey: string;
  name: string;
  marketBrandName: string;
  headquarters: string;
  channelType:
    | "Factory-Direct System Builder"
    | "Boutique Dealer & Direct System Builder"
    | "See-Through MSRP Dealer Network"
    | "National RV Dealer Network"
    | "Luxury Touring Sprinter Specialist"
    | "4x4 Truck Camper & Expedition Builder";
  rviaStatus: string;
  priceBandHeadline: string;
  chassisPlatforms: string;
  overview: string;
  buyingPosture: string;
  verifiedDate: string;
  linkedBuilderSlug?: string;
  linkedBuilderLabel?: string;
  websiteUrl: string;
  /** Optional model slug used to power Feel-Felt-Found premier builder comparisons on mass-market showroom brands. */
  pivotModelSlug?: string;
  faqs: BrandFaq[];
}

export const BRAND_HUBS: BrandHubProfile[] = [
  {
    slug: "winnebago",
    entityKey: "org:winnebago",
    name: "Winnebago",
    marketBrandName: "Winnebago",
    headquarters: "Forest City, Iowa",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$147,668 – $331,901+ Factory MSRP",
    chassisPlatforms: "Mercedes-Benz Sprinter AWD · Ford Transit AWD Cutaway · Ram ProMaster · Ram 5500 4x4 (ARKA 20Z)",
    overview:
      "Winnebago Industries builds the highest-volume Class B camper van, compact AWD Class C, and Class 5 4x4 expedition lineup in North America—spanning the Ram ProMaster Solis and Travato, the AWD Sprinter 144 Revel, the AWD cutaway EKKO 22A and EKKO 23B, and the Ram 5500 4x4 torsion-isolated ARKA 20Z.",
    buyingPosture:
      "High factory MSRPs are routinely discounted on regional RV dealer lots, so buyers should always benchmark net out-the-door quotes against transparent factory-direct builders like Remote Vans, AEONrv, Rugged Mountain Custom RV, and Storyteller Overland.",
    verifiedDate: "2026-12-26",
    websiteUrl: "https://www.winnebago.com",
    pivotModelSlug: "winnebago-revel",
    faqs: [
      {
        question: "Do Winnebago Revel, EKKO, Travato, and Solis models sell below factory MSRP?",
        answer:
          "Yes. Unlike direct or see-through priced builders, Winnebago distributes through traditional franchise RV dealerships where in-stock units routinely trade 18% to 26% below window-sticker MSRP depending on model year and lot age.",
      },
      {
        question: "Which Winnebago camper vans are best suited for sub-freezing winter camping?",
        answer:
          "The Winnebago EKKO 22A and 23B lead Winnebago's cold-weather lineup with heated double-floor tank compartments and 50-gallon fresh water capacity, followed by the redesigned MY2026 Revel 44E with its internal 35-gallon fresh tank and hydronic heating.",
      },
    ],
  },
  {
    slug: "remote-vans",
    entityKey: "org:remote-vans",
    name: "Remote Vans",
    marketBrandName: "Remote Vans",
    headquarters: "Cincinnati, Ohio (PNW Fulfillment: Post Falls, Idaho)",
    channelType: "Boutique Dealer & Direct System Builder",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$174,900 – $237,900 Transparent See-Through Pricing",
    chassisPlatforms: "Mercedes-Benz Sprinter 2500 144\" High Roof AWD",
    overview:
      "Remote Vans engineers repeatable AWD Mercedes-Benz Sprinter 144 system vans—the T-45, Friday, Oasis, and Aegis—standardizing 51.2V Lithionics UL-listed lithium banks (up to 16.8 kWh), 48V Nomadic rooftop A/C, Starlink hardware, and Van Compass suspension.",
    buyingPosture:
      "Remote Vans publishes transparent national see-through pricing with zero fake MSRP inflation, backed by official RVIA certification for straightforward 20-year RV financing and Agreed-Value motorhome insurance.",
    verifiedDate: "2026-12-22",
    linkedBuilderSlug: "yozzy-overland",
    linkedBuilderLabel: "Yozzy Overland (Post Falls, ID — Official PNW Dealer & Upfitter)",
    websiteUrl: "https://remotevans.com",
    faqs: [
      {
        question: "Are Remote Vans RVIA certified for 20-year RV financing and insurance?",
        answer:
          "Yes. Every Remote Vans T-45, Friday, Oasis, and Aegis carries an official RVIA seal meeting NFPA 1192 standards, qualifying for standard 15-to-20-year recreational vehicle loans and written Agreed-Value RV insurance.",
      },
      {
        question: "Where can Pacific Northwest and Inland Northwest buyers inspect or service Remote Vans?",
        answer:
          "Yozzy Overland in Post Falls, Idaho serves as an authorized Pacific Northwest Remote Vans partner for walkthroughs, delivery, and aftermarket overland outfitting alongside select boutique overland dealers.",
      },
    ],
  },
  {
    slug: "sportsmobile",
    entityKey: "org:sportsmobile",
    name: "Sportsmobile",
    marketBrandName: "Sportsmobile",
    headquarters: "Huntington, Indiana",
    channelType: "Factory-Direct System Builder",
    rviaStatus: "Direct Single-Invoice System Builder",
    priceBandHeadline: "$165,000 – $265,000+ Turnkey Custom Configurations",
    chassisPlatforms: "Mercedes-Benz Sprinter 144 / 170 / 170 EXT AWD & 3500 DRW · Ford Transit AWD",
    overview:
      "Founded in 1961, Sportsmobile is America's longest-running custom 4x4 camper van system builder—renowned for its patented Penthouse electric/manual pop-top, heavy-duty cabinetry, PEX-and-brass water plumbing, and balanced axle weight distribution.",
    buyingPosture:
      "Sportsmobile sells factory-direct without mega-dealer markups, tailoring floorplans, seating, lithium banks, and internal heated water tanks around actual CAT-scale payload and GVWR limits.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://sportsmobile.com",
    faqs: [
      {
        question: "What is the difference between Sportsmobile and Field Van?",
        answer:
          "Sportsmobile West (Fresno, California) rebranded independently as Field Van while Sportsmobile Indiana (Huntington, Indiana) retained the Sportsmobile name; both share decades of Penthouse pop-top and heavy-duty 4x4 system-building heritage.",
      },
      {
        question: "How do buyers insure a turnkey Sportsmobile conversion for full replacement value?",
        answer:
          "Whether paying cash or financing, owners should bind a specialty Agreed-Value motorhome policy (such as Roamly or National General) documenting the full conversion invoice rather than relying on a standard 17-digit cargo-VIN auto policy.",
      },
    ],
  },
  {
    slug: "field-van",
    entityKey: "org:field-van",
    name: "Field Van",
    marketBrandName: "Field Van",
    headquarters: "Fresno, California & Reno, Nevada",
    channelType: "Factory-Direct System Builder",
    rviaStatus: "RVIA Certified Member Builder",
    priceBandHeadline: "$178,000 – $275,000+ Semi-Custom & Turnkey Builds",
    chassisPlatforms: "Mercedes-Benz Sprinter AWD · Ford Transit AWD · Ford E-Series Cutaway",
    overview:
      "Formerly Sportsmobile West, Field Van builds RVIA-certified semi-custom and full-custom 4x4 adventure vans in Fresno, California and Reno, Nevada—including the repeatable Classic 4x4 and modular SHYFT series.",
    buyingPosture:
      "Field Van combines West Coast custom fabrication and Penthouse pop-top engineering with RVIA certification, making it straightforward for buyers to secure long-term RV financing and Agreed-Value coverage.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://fieldvan.com",
    faqs: [
      {
        question: "Is Field Van RVIA certified?",
        answer:
          "Yes. Field Van operates as an RVIA-certified manufacturer out of its Fresno, California and Reno, Nevada facilities, simplifying 15-to-20-year RV loan underwriting and motorhome insurance.",
      },
      {
        question: "What platforms does Field Van build on?",
        answer:
          "Field Van builds primarily on the Mercedes-Benz Sprinter 144 and 170 AWD, Ford Transit 148 AWD, and heavy-duty 4x4 Ford E-Series cutaway chassis.",
      },
    ],
  },
  {
    slug: "aeonrv",
    entityKey: "org:aeonrv",
    name: "AEONrv",
    marketBrandName: "AEONrv",
    headquarters: "Reno, Nevada",
    channelType: "Factory-Direct System Builder",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$229,500 (AEONrv) – $239,500 (AEONrv EXT) Factory Direct",
    chassisPlatforms: "Ford Transit AWD 1-Ton SRW (156\" WB) & DRW (178\" WB) Cutaways",
    overview:
      "Built in Reno, Nevada, AEONrv builds two distinct all-electric, wood-free R-15 composite AWD Ford Transit crossovers: the 22' 0\" single-rear-wheel AEONrv ($229,500 · 9,950 lbs GVWR · 1,600 lbs OCCC · 59 gal fresh · 5.12 kWh Victron NG / 800W solar) and the 23' 6\" dual-rear-wheel AEONrv EXT ($239,500 · 11,000 lbs GVWR · 2,350 lbs OCCC · 70 gal fresh · 10.24 kWh Victron NG / 1,200W solar · 4 belted seats), both upgradeable to 15.36 kWh inside the heated R-15 cabin envelope with a 4–8 week lead time.",
    buyingPosture:
      "AEONrv sells 100% factory-direct with transparent online configurator pricing and a 4 to 8 week build lead time—eliminating regional RV dealership markups while out-insulating and out-carrying mass-market cutaway crossovers like the Winnebago EKKO and Entegra Condor.",
    verifiedDate: "2026-12-23",
    websiteUrl: "https://www.aeonrv.com",
    faqs: [
      {
        question: "What is the difference between the AEONrv and AEONrv EXT?",
        answer:
          "They are two separate models: the $229,500 AEONrv rides a 156\" single-rear-wheel Transit AWD (22' 0\" × 84\", 9,950 lbs GVWR, 1,600 lbs OCCC, 59 gal fresh, 5.12 kWh lithium, 800W solar, queen bed sleeping 2–3), while the $239,500 AEONrv EXT rides a 178\" dual-rear-wheel Transit AWD (23' 6\" × 86\", 11,000 lbs GVWR, 2,350 lbs OCCC, 70 gal fresh, 10.24 kWh lithium & 1,200W solar standard, 4 belted seats, and rear twins/king sleeping 3–4).",
      },
      {
        question: "How does AEONrv compare to the Winnebago EKKO 22A?",
        answer:
          "Both use the Ford Transit AWD EcoBoost cutaway, but AEONrv builds a 100% wood-free, propane-free R-15 structural composite box with standard 2-inch Van Compass lift, in-cabin 24V Victron NG lithium (5.12 kWh on AEONrv; 10.24 kWh + 1,200W solar + 70 gal water + 2,350 lbs OCCC on the $239,500 AEONrv EXT), and factory-direct pricing with a 4–8 week lead time.",
      },
      {
        question: "Does AEONrv carry an RVIA seal?",
        answer:
          "Yes. AEONrv is an RVIA-certified manufacturer in Reno, Nevada, allowing buyers to finance directly through national RV lenders and bind full Agreed-Value motorhome policies.",
      },
    ],
  },
  {
    slug: "storyteller-overland",
    entityKey: "org:storyteller-overland",
    name: "Storyteller Overland",
    marketBrandName: "Storyteller Overland",
    headquarters: "Birmingham, Alabama",
    channelType: "See-Through MSRP Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$192,206 – $448,336 See-Through Pricing",
    chassisPlatforms: "Mercedes-Benz Sprinter 144 AWD · Ram 5500 4x4 Cummins (GXV HILT)",
    overview:
      "Storyteller Overland helped pioneer high-output 48V M-Power (Lithionics) lithium systems in production AWD Sprinter 144 camper vans with its MODE lineup, alongside the carbon-kevlar Ram 5500 4x4 GXV HILT expedition truck.",
    buyingPosture:
      "Storyteller enforces national See-Through pricing across its dealer network on current-year MODE vans ($192,206 on the Classic MODE OG) and backs builds with RVIA certification.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://storytelleroverland.com",
    pivotModelSlug: "storyteller-overland-mode",
    faqs: [
      {
        question: "Is Storyteller Overland RVIA certified?",
        answer:
          "Yes. Both the Storyteller Overland Sprinter 144 MODE lineup and the GXV HILT expedition truck carry RVIA certification meeting NFPA 1192 standards.",
      },
      {
        question: "How many people can ride and sleep in a Storyteller MODE?",
        answer:
          "The Storyteller MODE seats four belted passengers using its convertible two-person GrooveLounge bench and sleeps two adults plus one to two smaller campers across the rear DreamWeaver bed and folded lounge.",
      },
    ],
  },
  {
    slug: "thor-motor-coach",
    entityKey: "org:thor-motor-coach",
    name: "Thor Motor Coach",
    marketBrandName: "Thor Motor Coach",
    headquarters: "Elkhart, Indiana",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$139,860 – $223,860 Factory MSRP",
    chassisPlatforms: "Ram ProMaster 3500 · Ford Transit 350HD AWD · Mercedes-Benz Sprinter AWD",
    overview:
      "Thor Motor Coach offers a broad factory Class B catalog covering the Ram ProMaster Sequence, Tellaro, Rize, and Scope, the Ford Transit AWD Palladium and Talavera, and the Sprinter AWD Sanctuary and Tranquility.",
    buyingPosture:
      "Thor models frequently advertise high window-sticker MSRPs followed by 22%–30% dealer lot markdowns; buyers should inspect cabinet fasteners, plumbing fittings, and usable lithium kWh carefully against repeatable system builders.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://www.thormotorcoach.com",
    pivotModelSlug: "thor-sequence",
    faqs: [
      {
        question: "What is the difference between the Thor Sequence and Thor Tellaro?",
        answer:
          "The Thor Sequence and Thor Tellaro are sister Ram ProMaster 3500 Class B lineups sharing identical floorplans (20A, 20J, 20K, 20L), water tanks, and chassis specs, differentiated mainly by interior trim packages and dealer distribution channels.",
      },
      {
        question: "Which Thor Class B van rides on the Ford Transit AWD chassis?",
        answer:
          "The Thor Palladium and sister Thor Talavera ride on the 310-hp Ford Transit 350HD AWD twin-turbo V6 platform.",
      },
    ],
  },
  {
    slug: "entegra-coach",
    entityKey: "org:entegra-coach",
    name: "Entegra Coach",
    marketBrandName: "Entegra Coach",
    headquarters: "Middlebury, Indiana",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$188,895 – $307,443 Factory MSRP",
    chassisPlatforms: "Ford Transit AWD · Mercedes-Benz Sprinter AWD · Ford F-550/F-600 4x4 Super Duty",
    overview:
      "Jayco's luxury division, Entegra Coach builds across all three StarryVan wings: the Ford Transit AWD Expanse Class B van, the zero-slide AWD Condor 22T (Transit) and 23S (Sprinter) compact Class C crossovers, and the Ford F-550 4x4 Accolade XT Super C.",
    buyingPosture:
      "Entegra pairs a 2-year/24,000-mile limited coach warranty with aggressive dealer discounting off MSRP—making real street-price checks essential when cross-shopping against Winnebago EKKO, AEONrv, or Rugged Mountain flatbed builds.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://www.entegracoach.com",
    pivotModelSlug: "entegra-condor-22t",
    faqs: [
      {
        question: "What is the difference between the Entegra Condor 22T and Condor 23S?",
        answer:
          "The Condor 22T rides on the gas twin-turbo Ford Transit 350HD AWD cutaway with a 12V 360Ah lithium package, whereas the Condor 23S moves onto the turbo-diesel Mercedes-Benz Sprinter 3500 AWD cutaway with a 48V 210Ah (~10.75 kWh) smart lithium system.",
      },
      {
        question: "Is the Entegra Accolade XT a true 4x4 Super C?",
        answer:
          "Yes. The Accolade XT 29T rides on a heavy-duty Ford F-550 4x4 6.7L Power Stroke turbo-diesel chassis with a mechanical 2-speed transfer case and 12,000-lb towing rating.",
      },
    ],
  },
  {
    slug: "jayco",
    entityKey: "org:jayco",
    name: "Jayco",
    marketBrandName: "Jayco",
    headquarters: "Middlebury, Indiana",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$226,493 – $302,168 Factory MSRP",
    chassisPlatforms: "Ford Transit 350HD AWD · Mercedes-Benz Sprinter AWD · Ford F-550 4x4",
    overview:
      "Jayco manufactures the Solstice (Transit AWD), Swift (ProMaster), and Terrain (Sprinter AWD) Class B camper vans alongside the zero-slide AWD Granite Ridge 22T/23S compact Class C crossovers and the Ford F-550 4x4 Seneca XT Super C.",
    buyingPosture:
      "Jayco's Granite Ridge and Seneca XT are structural corporate twins to Entegra's Condor and Accolade XT, backed by Jayco's 2+3 year warranty and typically discounted 20%+ off factory MSRP at regional dealerships.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://www.jayco.com",
    pivotModelSlug: "jayco-granite-ridge-22t",
    faqs: [
      {
        question: "Is the Jayco Granite Ridge 22T identical to the Entegra Condor 22T?",
        answer:
          "Mechanically and structurally, yes—both share the same Middlebury, Indiana assembly line, Ford Transit 350HD AWD cutaway, dimensions, tank capacities, and JRide suspension upgrades, differing only in exterior graphics and interior decor.",
      },
      {
        question: "What chassis underpins the Jayco Seneca XT 29T?",
        answer:
          "The Jayco Seneca XT 29T rides on the Ford F-550 4x4 chassis cab powered by the 6.7L Power Stroke V8 turbo-diesel with a 19,500-lb GVWR.",
      },
    ],
  },
  {
    slug: "coachmen",
    entityKey: "org:coachmen",
    name: "Coachmen",
    marketBrandName: "Coachmen",
    headquarters: "Middlebury, Indiana",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$163,404 – $241,134 Factory MSRP",
    chassisPlatforms: "Ram ProMaster 3500 · Ford Transit 350HD AWD · Mercedes-Benz Sprinter 3500 AWD",
    overview:
      "Coachmen RV builds one of the few factory Class B lineups covering all three full-size North American van chassis: the Ram ProMaster Nova, the Ford Transit 350HD AWD Beyond, and the extended-body Mercedes-Benz Sprinter 3500 Galleria.",
    buyingPosture:
      "Coachmen vans offer hardwood cabinet doors and optional Li3 (600Ah / ~7.2 kWh) lithium packages at heavy dealer-lot discounts off MSRP, though extended 24-foot overhangs require extra ground-clearance care off pavement.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://coachmenrv.com",
    pivotModelSlug: "coachmen-galleria",
    faqs: [
      {
        question: "Which Coachmen Class B camper vans offer all-wheel drive?",
        answer:
          "Both the Coachmen Beyond (Ford Transit 350HD AWD) and the Coachmen Galleria (Mercedes-Benz Sprinter 3500 AWD dually) offer factory all-wheel drive, whereas the Coachmen Nova is front-wheel drive on the Ram ProMaster 3500.",
      },
      {
        question: "Will a Coachmen Galleria or Beyond fit through a 10-foot residential garage door?",
        answer:
          "Check physical roof-appliance height carefully: the Coachmen Beyond publishes at 9' 11\" (leaving minimal driveway-angle margin under a 10-ft door), while the Sprinter-based Galleria requires a 12-foot RV bay door.",
      },
    ],
  },
  {
    slug: "grech-rv",
    entityKey: "org:grech-rv",
    name: "Grech RV",
    marketBrandName: "Grech RV",
    headquarters: "Riverside, California",
    channelType: "Luxury Touring Sprinter Specialist",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$254,900 – $279,900 Factory MSRP",
    chassisPlatforms: "Mercedes-Benz Sprinter 2500/3500 AWD (144\", 170\" & 170\" EXT)",
    overview:
      "Rooted in executive luxury shuttle manufacturing in Riverside, California, Grech RV builds the Strada-ion, Terreno-ion, and Turismo-ion AWD Sprinter touring coaches featuring standard 12.6 kWh Lithionics lithium, VB Air Suspension on 3500 models, and a 3-year/36,000-mile coach warranty.",
    buyingPosture:
      "Grech RV targets paved-highway luxury touring rather than high-clearance backcountry trails; buyers wanting gravel-road clearance and custom gear garages at a $230k–$275k budget often cross-shop Sportsmobile, Field Van, and Cascade Van.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://grechrv.com",
    pivotModelSlug: "grech-terreno",
    faqs: [
      {
        question: "What is the difference between the Grech Strada, Terreno, and Turismo?",
        answer:
          "The Turismo rides on the shorter 144-inch Sprinter 2500 wheelbase, the Terreno uses the non-extended 170-inch Sprinter 3500 dually, and the flagship Strada stretches onto the 24-foot 170-inch Extended Sprinter 3500.",
      },
      {
        question: "How much lithium battery capacity comes standard on Grech RV '-ion' models?",
        answer:
          "Grech RV's standard Lithionics -ion package provides 12,672 Wh (~12.6 kWh) of UL-listed 51V/12V lithium power paired with a 3,000W inverter.",
      },
    ],
  },
  {
    slug: "airstream",
    entityKey: "org:airstream",
    name: "Airstream",
    marketBrandName: "Airstream",
    headquarters: "Jackson Center, Ohio",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$213,800 – $265,000+ Factory MSRP",
    chassisPlatforms: "Mercedes-Benz Sprinter 2500/3500 AWD · Ram ProMaster 3500",
    overview:
      "Best known for riveted aluminum travel trailers, Airstream builds a luxury touring Class B lineup on Mercedes-Benz Sprinter AWD (Interstate 24GL/24GT/24X/19X) and Ram ProMaster (Rangeline) chassis.",
    buyingPosture:
      "Airstream touring coaches emphasize high resale brand recognition and plush highway comfort, though low fiberglass lower body kits and modest 2.5–3.2 kWh base batteries trail off-grid system builders at similar $240k+ outlays.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://www.airstream.com",
    pivotModelSlug: "airstream-interstate-24glx",
    faqs: [
      {
        question: "Is the Airstream Interstate built for off-road trails?",
        answer:
          "While the Interstate 19X and 24X add all-terrain tires and protective body coatings over the highway-focused 24GL/GT, extended 24-foot Sprinter 3500 overhangs and low ground effects still favor graded forest roads over technical 4x4 trails.",
      },
      {
        question: "Which Airstream camper van uses a domestic gas chassis instead of a Sprinter?",
        answer:
          "The Airstream Rangeline rides on the front-wheel-drive Ram ProMaster 3500 3.6L Pentastar V6 gas platform.",
      },
    ],
  },
  {
    slug: "pleasure-way",
    entityKey: "org:pleasure-way",
    name: "Pleasure-Way",
    marketBrandName: "Pleasure-Way",
    headquarters: "Saskatoon, Saskatchewan, Canada",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA / CSA Certified",
    priceBandHeadline: "$175,500 – $235,000+ Factory MSRP",
    chassisPlatforms: "Ford Transit AWD · Mercedes-Benz Sprinter · Ram ProMaster",
    overview:
      "Founded in Saskatoon, Canada, Pleasure-Way hand-fits custom-scribed maple cabinetry across its Ford Transit AWD Ontour 2.0 and Ontour 2.2, Sprinter Plateau, and wide-body Ford E-350 Lexor Class B motorhomes.",
    buyingPosture:
      "Pleasure-Way's carpentry fit-and-finish and 5-year coach warranty stand above typical mass-market Elkhart staples, though standard 200Ah–300Ah 12V lithium banks remain smaller than 48V off-grid system builders.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://pleasureway.com",
    pivotModelSlug: "pleasure-way-ontour-22",
    faqs: [
      {
        question: "What chassis is the Pleasure-Way Ontour 2.2 built on?",
        answer:
          "The Pleasure-Way Ontour 2.2 rides on the extended 22-foot Ford Transit 350HD AWD dual-rear-wheel chassis powered by Ford's 3.5L EcoBoost twin-turbo V6.",
      },
      {
        question: "Is the Pleasure-Way Tofino pop-top still in new production?",
        answer:
          "No. Pleasure-Way discontinued the Ram ProMaster-based Tofino pop-top, though clean pre-owned 2019–2023 units remain popular on the used Class B market.",
      },
    ],
  },
  {
    slug: "grand-design",
    entityKey: "org:grand-design",
    name: "Grand Design",
    marketBrandName: "Grand Design",
    headquarters: "Middlebury, Indiana",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$185,000 – $232,000+ Factory MSRP",
    chassisPlatforms: "Ford Transit 350HD AWD · Mercedes-Benz Sprinter Cutaway (Lineage M/F)",
    overview:
      "Winnebago Industries subsidiary Grand Design entered the motorized market with its Lineage Series—led by the Ford Transit 350HD AWD Lineage Series VT Class B van featuring a 48V Lithionics power architecture and Fox/Van Compass suspension tuning.",
    buyingPosture:
      "The Lineage Series VT brings high-end 48V hardware into a dealer-discounted Ford Transit AWD Class B, making real wet-weight OCCC payload verification critical on dual-rear-wheel Transit builds.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://www.granddesignrv.com",
    pivotModelSlug: "grand-design-lineage-vt",
    faqs: [
      {
        question: "What battery system comes in the Grand Design Lineage Series VT?",
        answer:
          "The Lineage Series VT integrates a 48V Lithionics UL-listed lithium battery architecture designed to run its rooftop air conditioner off-grid without a built-in generator.",
      },
      {
        question: "What chassis does the Grand Design Lineage Series VT use?",
        answer:
          "The Lineage Series VT Class B camper van is built on the Ford Transit 350HD AWD twin-turbo V6 gas platform.",
      },
    ],
  },
  {
    slug: "tiffin",
    entityKey: "org:tiffin",
    name: "Tiffin Motorhomes",
    marketBrandName: "Tiffin Motorhomes",
    headquarters: "Red Bay, Alabama",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$226,000 – $265,000+ Factory MSRP",
    chassisPlatforms: "Mercedes-Benz Sprinter 3500 AWD Dual-Rear-Wheel Cutaway & Van",
    overview:
      "Longtime Red Bay, Alabama motorhome builder Tiffin competes in the compact overland category with its GH1 Sprinter AWD Class B van and its zero-slide 25.5-foot Open Trail 25 AO Sprinter 3500 AWD Class C crossover.",
    buyingPosture:
      "Tiffin's Red Bay service reputation attracts longtime Class A owners downsizing into AWD crossovers, where the Open Trail 25 AO competes head-to-head with the Winnebago EKKO 23B, Entegra Condor 23S, and wood-free AEONrv.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://tiffinmotorhomes.com",
    pivotModelSlug: "tiffin-open-trail-25ao",
    faqs: [
      {
        question: "How long is the Tiffin Open Trail 25 AO compared to the Winnebago EKKO 23B?",
        answer:
          "Both ride on the Mercedes-Benz Sprinter 3500 AWD cutaway without slide-outs, measuring right around 25 feet 6 inches bumper-to-bumper with 11,030-lb GVWR limits.",
      },
      {
        question: "Will the Tiffin Open Trail 25 AO fit under a 10-foot residential garage door?",
        answer:
          "No. At roughly 10' 8\" to 11' 0\" exterior roof height, the Open Trail 25 AO requires a 12-foot RV shop door.",
      },
    ],
  },
  {
    slug: "supertramp-campers",
    entityKey: "org:supertramp-campers",
    name: "Supertramp Campers",
    marketBrandName: "Supertramp Campers",
    headquarters: "Golden, Colorado",
    channelType: "4x4 Truck Camper & Expedition Builder",
    rviaStatus: "Factory-Direct Composite Truck Camper Builder",
    priceBandHeadline: "$72,000+ Camper Only · $210,000 – $295,000+ Turnkey 4x4",
    chassisPlatforms: "Full-Size & Heavy-Duty 4x4 Pickups / Flatbeds (F-250/F-350/F-450 & Ram 3500/5500)",
    overview:
      "Golden, Colorado's Supertramp Campers builds vacuum-infused 100% composite monocoque pop-top and hard-side 4x4 truck campers—including the Flagship LT, Paragon hard-side, and full-flatbed Megatron expedition rig—featuring 10-second electric actuator roofs and heated four-season plumbing.",
    buyingPosture:
      "Supertramp offers unibody composite weight savings and true 2-speed 4WD low-range truck capability factory-direct out of Golden, Colorado—cross-shopped closely against Rugged Mountain's RVIA Denali 3S flatbed and Rossmönster's Baja Trail.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://supertrampcampers.com",
    faqs: [
      {
        question: "What is the difference between the Supertramp Paragon and Supertramp Megatron?",
        answer:
          "The Paragon is a full hard-side composite slide-in truck camper engineered for 1-ton 4x4 pickups, while the Megatron is a dedicated full-width composite flatbed expedition cabin built for Class 4 and Class 5 4x4 chassis cabs.",
      },
      {
        question: "Are Supertramp Campers sold through RV dealerships or factory direct?",
        answer:
          "Supertramp Campers sells factory-direct from its Golden, Colorado manufacturing headquarters.",
      },
    ],
  },
  {
    slug: "rossmonster",
    entityKey: "org:rossmonster",
    name: "Rossmönster",
    marketBrandName: "Rossmönster",
    headquarters: "Longmont, Colorado",
    channelType: "4x4 Truck Camper & Expedition Builder",
    rviaStatus: "RVIA Certified Member Builder",
    priceBandHeadline: "$230,000 – $430,000+ Turnkey 4x4 Expedition Trucks",
    chassisPlatforms: "Ford F-350 / F-550 4x4 · Ram 3500 / 5500 4x4 · Mercedes-Benz Sprinter AWD",
    overview:
      "Based in Longmont, Colorado, Rossmönster builds bespoke AWD Sprinter vans alongside its integrated-cab Baja (actuating pop-top, sub-10-ft lowered height) and Skye hard-side 4x4 overland trucks.",
    buyingPosture:
      "With its actuating roof lowered to 9' 11\", the Rossmönster Baja Trail solves the garage-clearance problem that forces fixed-roof Super Cs into 14-foot commercial bays, while carrying RVIA certification.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://rossmonster.com",
    pivotModelSlug: "rossmonster-baja",
    faqs: [
      {
        question: "Can a Rossmönster Baja 4x4 truck fit under a 10-foot or 12-foot garage door?",
        answer:
          "With its electric actuating pop-top lowered, the Rossmönster Baja Trail sits right around 9' 11\" to 10' 3\" depending on tire and suspension spec—fitting easily inside a standard 12-foot RV bay.",
      },
      {
        question: "Does Rossmönster build on heavy-duty 4x4 truck frames or van chassis?",
        answer:
          "Both—Rossmönster builds custom Sprinter AWD vans as well as integrated-pass-through Baja and Skye expedition trucks on Ford Super Duty and Ram Heavy Duty 4x4 frames.",
      },
    ],
  },
  {
    slug: "dynamax",
    entityKey: "org:dynamax",
    name: "Dynamax",
    marketBrandName: "Dynamax",
    headquarters: "Elkhart, Indiana",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$287,910+ Factory MSRP",
    chassisPlatforms: "Ram 5500 SLT 4x4 6.7L Cummins Turbo-Diesel",
    overview:
      "Forest River division Dynamax leads the heavy-duty Super C motorhome market with its Ram 5500 4x4 Cummins-powered Isata 5 28SS 4x4—delivering a 19,500-lb GVWR, 2-speed 4-Low transfer case, and 10,000-lb hitch rating.",
    buyingPosture:
      "Before committing $240k–$300k to a slide-out 4x4 Super C like the Dynamax Isata 5 28SS, off-pavement buyers should weigh slide-out mechanism twist on uneven 4x4 ruts and 12' 6\"+ roof height against zero-slide RVIA Class 5 flatbed rigs like the Rugged Mountain Denali 3S.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://dynamaxcorp.com",
    pivotModelSlug: "dynamax-isata-5-28ss-4x4",
    faqs: [
      {
        question: "Will a Dynamax Isata 5 28SS 4x4 fit through a 12-foot residential RV shop door?",
        answer:
          "No. At 12' 6\" exterior roof height, the Dynamax Isata 5 28SS 4x4 will strike a standard 12-foot RV garage header and requires a 14-foot commercial bay door.",
      },
      {
        question: "What engine and drivetrain power the Dynamax Isata 5 28SS 4x4?",
        answer:
          "It rides on the Ram 5500 SLT 4x4 chassis cab powered by the 6.7L Cummins inline-6 turbo-diesel paired with an Aisin 6-speed heavy-duty automatic and mechanical 2-speed transfer case.",
      },
    ],
  },
  {
    slug: "renegade-rv",
    entityKey: "org:renegade-rv",
    name: "Renegade RV",
    marketBrandName: "Renegade RV",
    headquarters: "Bristol, Indiana",
    channelType: "National RV Dealer Network",
    rviaStatus: "RVIA Certified (NFPA 1192)",
    priceBandHeadline: "$245,000 – $650,000+ Factory MSRP",
    chassisPlatforms: "Mercedes-Benz Sprinter 3500 AWD · Ford F-550/F-600 4x4 · Freightliner M2/S2RV",
    overview:
      "REV Group subsidiary Renegade RV builds the Sprinter-based Vienna Class C alongside heavy-duty Super C motorhomes like the Ford F-550/F-600 4x4 Veracruz and Freightliner Verona/Classic.",
    buyingPosture:
      "Buyers comparing Renegade's Ford F-550 Veracruz against the Entegra Accolade XT, Jayco Seneca XT, or Dynamax Isata 5 4x4 should check overall 12' 6\"+ roof clearance and slide-out wall weight before taking a 19,500-lb Super C off pavement.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://www.renegaderv.com",
    pivotModelSlug: "dynamax-isata-5-28ss-4x4",
    faqs: [
      {
        question: "Which Renegade RV model competes directly in the 4x4 Super C class?",
        answer:
          "The Renegade Veracruz rides on the Ford F-550/F-600 4x4 Power Stroke diesel chassis, competing directly with the Entegra Accolade XT 29T, Jayco Seneca XT 29T, and Ram 5500-based Dynamax Isata 5 28SS 4x4.",
      },
      {
        question: "What is a zero-slide 4x4 alternative to a full Super C motorhome?",
        answer:
          "Buyers wanting heavy-duty Class 5 4x4 payload and mechanical 4-Low without slide-out flex or $300,000+ motorhome pricing often pair a Ram 5500 or Ford F-550 4x4 flatbed with an RVIA-certified Rugged Mountain Denali 3S camper.",
      },
    ],
  },
  {
    slug: "earthroamer",
    entityKey: "org:earthroamer",
    name: "EarthRoamer",
    marketBrandName: "EarthRoamer",
    headquarters: "Dacono, Colorado",
    channelType: "4x4 Truck Camper & Expedition Builder",
    rviaStatus: "Bespoke Carbon-Fiber Expedition Manufacturer",
    priceBandHeadline: "$700,000 – $1,000,000+ Turnkey Factory Direct",
    chassisPlatforms: "Ford F-550 4x4 (LTi) · Chevrolet Silverado 6500HD 4x4 (SX)",
    overview:
      "Dacono, Colorado's EarthRoamer created the luxury carbon-fiber vacuum-infused 4x4 expedition vehicle category with its Ford F-550 LTi and Chevy 6500HD SX—combining massive 24V/48V lithium banks, solar arrays, and triple-digit fresh water capacity.",
    buyingPosture:
      "While EarthRoamer sets the seven-figure ceiling of North American overland rigs, buyers shopping in the $200,000 to $450,000 tier achieve 90% of the same Class 5 4x4 backcountry capability via the Storyteller GXV HILT, Rossmönster Baja, Supertramp Megatron, or a Ram 5500 + Rugged Mountain Denali 3S flatbed setup.",
    verifiedDate: "2026-12-22",
    websiteUrl: "https://earthroamer.com",
    pivotModelSlug: "storyteller-gxv-hilt",
    faqs: [
      {
        question: "What are the closest $200k–$450k alternatives to an EarthRoamer LTi?",
        answer:
          "In the sub-$450,000 tier, the Storyteller GXV HILT ($448,336 on Ram 5500), Rossmönster Baja Trail ($230k–$430k), Supertramp Megatron flatbed, and a turnkey Class 5 4x4 truck with an RVIA Rugged Mountain Denali 3S (~$195k–$220k combined) deliver true 2-speed 4WD low-range off-grid capability.",
      },
      {
        question: "Does EarthRoamer sell through RV dealers?",
        answer:
          "No. EarthRoamer sells new and factory-reconditioned LTi and SX expedition vehicles exclusively factory-direct from Dacono, Colorado.",
      },
    ],
  },
];

export const BRAND_HUB_SLUGS: string[] = BRAND_HUBS.map((b) => b.slug);

const BRAND_BY_SLUG = new Map<string, BrandHubProfile>(
  BRAND_HUBS.map((b) => [b.slug, b])
);

export function getBrandHubBySlug(slug: string): BrandHubProfile | undefined {
  return BRAND_BY_SLUG.get(slug);
}

export interface ResolvedBrandHubData {
  brand: BrandHubProfile;
  verifiedModels: { van: VanModel; mp: ModelPageContent }[];
  unverifiedMarketModels: MarketModel[];
  matchups: CompareMatchupDef[];
  relatedPosts: BlogPost[];
}

export function resolveBrandHubData(slug: string): ResolvedBrandHubData | null {
  const brand = getBrandHubBySlug(slug);
  if (!brand) return null;

  const verifiedModels = vans
    .filter(
      (v) =>
        v.maker.toLowerCase() === brand.name.toLowerCase() ||
        v.maker.toLowerCase() === brand.marketBrandName.toLowerCase() ||
        (brand.slug === "tiffin" && v.maker.toLowerCase().includes("tiffin")) ||
        (brand.slug === "rugged-mountain-rv" &&
          v.maker.toLowerCase().includes("rugged mountain"))
    )
    .map((van) => {
      const mp = getModelPage(van.id);
      return mp ? { van, mp } : null;
    })
    .filter((x): x is { van: VanModel; mp: ModelPageContent } => x !== null);

  const verifiedIds = new Set(verifiedModels.map((m) => m.van.id));

  const marketEntry = MARKET.find(
    (m) =>
      m.brand.toLowerCase() === brand.marketBrandName.toLowerCase() ||
      m.brand.toLowerCase() === brand.name.toLowerCase()
  );

  const unverifiedMarketModels = (marketEntry?.models ?? []).filter(
    (m) => !verifiedIds.has(m.id) && !m.verified
  );

  const matchups = COMPARE_MATCHUPS.filter(
    (m) => verifiedIds.has(m.leftId) || verifiedIds.has(m.rightId)
  );

  const relatedPosts = posts.filter((p) => {
    const tags = [...(p.about ?? []), ...(p.mentions ?? [])];
    if (tags.includes(brand.entityKey)) return true;
    return verifiedModels.some((vm) => tags.includes(`model:${vm.van.id}`));
  });

  return {
    brand,
    verifiedModels,
    unverifiedMarketModels,
    matchups,
    relatedPosts,
  };
}
