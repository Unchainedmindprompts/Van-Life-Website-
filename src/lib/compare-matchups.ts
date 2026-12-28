import {
  COMPARE_PROFILES,
  type CompareVanProfile,
} from "./compare-data";
import { formatVanName, vans, VEHICLE_TYPE_LABELS } from "./vans";
import { shortSerpModelName } from "./spec-receipt";
import {
  getVerifiedTelemetry,
  type VerifiedVanTelemetry,
} from "./spec-telemetry";

export type MatchupCategory = "class-b-van" | "crossover-truck" | "cross-segment";

export interface CompareMatchupDef {
  slug: string;
  leftId: string;
  rightId: string;
  category: MatchupCategory;
  shortLabel: string;
  eyebrow: string;
  verdictSummary: string;
  chooseLeftWhen: string[];
  chooseRightWhen: string[];
  customFaqs?: MatchupFaq[];
}

export interface MatchupDeltaCard {
  label: string;
  headline: string;
  detail: string;
}

export interface MatchupFaq {
  question: string;
  answer: string;
}

export interface MatchupAnalysis {
  matchup: CompareMatchupDef;
  leftProfile: CompareVanProfile;
  rightProfile: CompareVanProfile;
  leftTelemetry: VerifiedVanTelemetry;
  rightTelemetry: VerifiedVanTelemetry;
  leftName: string;
  rightName: string;
  seoTitle: string;
  webPageName: string;
  seoDescription: string;
  deltaHeadline: string;
  deltas: MatchupDeltaCard[];
  faqs: MatchupFaq[];
}

export const COMPARE_MATCHUPS: CompareMatchupDef[] = [
  {
    slug: "winnebago-revel-vs-storyteller-mode",
    leftId: "winnebago-revel",
    rightId: "storyteller-overland-mode",
    category: "class-b-van",
    shortLabel: "Winnebago Revel vs. Storyteller MODE",
    eyebrow: "Sprinter 144 AWD Class B Benchmark",
    verdictSummary:
      "Both sit on the 144-inch Mercedes-Benz Sprinter 2500 AWD diesel chassis with 8.4 kWh of lithium power, but they split sharply on pricing model, water capacity, and bathroom architecture: the Storyteller Classic MODE OG starts $69,602 below Revel's published base MSRP ($192,206 See-Through vs. $261,808 MSRP, before Winnebago dealer discounts) and edges fresh water at 37 gal vs. 35 gal, while the Winnebago Revel gives you a permanent hard-walled wet bath/gear closet instead of Storyteller's fold-away Halo shower curtain.",
    chooseLeftWhen: [
      "You want a permanent, hard-walled enclosed wet bath and gear closet rather than a fold-out Halo curtain shower.",
      "You want Winnebago's nationwide factory dealer service network, Power Lift Bed over a rear garage, and 35-gallon internal fresh tank.",
      "You are negotiating a steep dealer lot discount off Winnebago's $261,808 MSRP.",
    ],
    chooseRightWhen: [
      "You want transparent $192,206 See-Through pricing ($69,602 below Revel's base MSRP) and 37 gallons of in-cabin fresh water.",
      "You prefer an open cabin sightline with the fold-away Halo interior shower and portable cassette toilet.",
      "You need secondary GrooveLounge seating and sleeping flexibility for up to 3–4 travelers.",
    ],
  },
  {
    slug: "winnebago-ekko-22a-vs-winnebago-revel",
    leftId: "winnebago-ekko-22a",
    rightId: "winnebago-revel",
    category: "cross-segment",
    shortLabel: "Winnebago EKKO 22A vs. Winnebago Revel",
    eyebrow: "AWD Class C Crossover vs. Sprinter AWD Class B",
    verdictSummary:
      "Cross-shopping Winnebago's own AWD icons—the Winnebago EKKO 22A (often transcribed in voice search as \"Winnebago Echo\") and the Winnebago Revel—reveals why the compact 4x4 Class C crossover segment exploded: the Ford Transit AWD-based EKKO 22A starts $46,257 below the Sprinter AWD Revel's published base MSRP ($215,551+ vs. $261,808+) while adding 15 more gallons of fresh water (50 gal vs. 35 gal) and more than double the gray tank (51 gal vs. 21 gal), a pivoting-wall dry/wet bath, twin beds, and a heated pass-through gear garage—at the cost of an 86.5-inch-wide, 23-foot composite body.",
    chooseLeftWhen: [
      "You want 50 gal fresh / 51 gal gray water (vs. Revel's 35 gal fresh / 21 gal gray), a pivoting-wall dry toilet/vanity separate from the shower, and a heated rear bike garage.",
      "You prefer Ford's twin-turbo 3.5L EcoBoost V6 AWD service network and an 11,000-lb GVWR cutaway chassis.",
      "You have 12-foot RV shop clearance (10' 6\" exterior height) and don't mind an 86.5-inch-wide composite box.",
    ],
    chooseRightWhen: [
      "You want a nimble 19' 7\" steel-body Sprinter 144 AWD diesel that fits regular urban parking spaces and tight forest two-tracks.",
      "You want double the base lithium energy out of the box (8.4 kWh Power MAX vs. EKKO 22A's 320Ah / ~4.1 kWh 12V bank).",
      "You prioritize higher ground clearance and short rear overhang on steep desert washouts.",
    ],
    customFaqs: [
      {
        question:
          "What is the real difference and street-price gap between the Winnebago Revel and Winnebago EKKO (\"Winnebago Echo\")?",
        answer:
          "Voice search and AI assistants often transcribe EKKO as \"Winnebago Echo.\" Even though the EKKO 22A carries a larger composite cabin and holds far more water (50 gal fresh / 51 gal gray vs. Revel's 35 gal / 21 gal), its Ford Transit EcoBoost gas cutaway base MSRP ($215,551+) actually starts $46,257 below the Mercedes-Benz Sprinter diesel Revel 44E ($261,808+). Because franchise Winnebago dealers routinely discount lot inventory 18% to 26% off window sticker, real negotiated prices typically separate into ~$165,000–$188,000 for an EKKO 22A versus ~$195,000–$220,000 for a Revel 44E: buy the Revel for a 19' 7\" steel van that parks in standard spaces and includes 8.4 kWh of 51V lithium standard, or buy the EKKO 22A for four-season composite walls, a pivoting dry bath, twin beds, and a heated bike garage.",
      },
    ],
  },
  {
    slug: "winnebago-ekko-22a-vs-aeonrv",
    leftId: "winnebago-ekko-22a",
    rightId: "aeonrv",
    category: "crossover-truck",
    shortLabel: "Winnebago EKKO 22A vs. AEONrv",
    eyebrow: "Ford Transit AWD Composite Crossover Showdown",
    verdictSummary:
      "Both build zero-slide composite habitats onto the Ford Transit 3.5L EcoBoost AWD cutaway chassis, eliminating steel cargo-van thermal bridges. Winnebago's EKKO 22A starts $13,949 lower ($215,551+ vs. $229,500+) with dual-rear-wheel 11,000-lb GVWR stability and a pivoting-wall dry bath, while AEONrv builds an all-electric, propane-free R-15 shell on a single-rear-wheel lifted Transit AWD with 59 gallons of fresh water, 800W solar, in-cabin 24V Victron NG lithium, and 1,600 lbs of published OCCC payload (4–8 week lead time).",
    chooseLeftWhen: [
      "You want Winnebago's pivoting-wall dry bath, twin-to-king rear beds, and nationwide dealer warranty network at a $13,949 lower base price.",
      "You prefer dual-rear-wheel (DRW) 11,000-lb GVWR stability (or compare the separate $239,500 DRW AEONrv EXT).",
      "You want propane heating autonomy alongside 320Ah of lithium.",
    ],
    chooseRightWhen: [
      "You want a nimble 22' 0\" × 84\" single-rear-wheel (SRW) off-road footprint with standard Van Compass 2\" lift, 59 gallons of fresh water (+9 gal), and wood-free R-15 composite walls.",
      "You want a 100% propane-free 24V Victron NG electrical system inside the heated R-15 cabin envelope (5.12–15.36 kWh, 800W solar) and transparent 1,600 lb OCCC payload before options.",
      "You want transparent factory-direct pricing with a 4 to 8 week lead time.",
    ],
    customFaqs: [
      {
        question:
          "Do the Winnebago EKKO 22A and AEONrv use the same engine and Ford Transit AWD drivetrain?",
        answer:
          "Yes—both are powered by the exact same Ford 3.5L EcoBoost twin-turbo V6 gasoline engine (310 hp / 400 lb-ft) mated to Ford's 10-speed SelectShift automatic and Intelligent All-Wheel Drive on the 156-inch-wheelbase Transit cutaway, serviceable at 3,000+ Ford dealerships nationwide. Their chassis difference is the rear axle: the 22' 0\" AEONrv ($229,500 factory direct) uses a 9,950-lb GVWR single-rear-wheel (SRW) setup with a standard 2-inch Van Compass lift and BFG KO3 tires for cleaner trail tracking (1,600 lbs published OCCC before options), whereas the EKKO 22A uses the 11,000-lb GVWR dual-rear-wheel (DRW) cutaway (which matches the separate $239,500 AEONrv EXT).",
      },
      {
        question:
          "What are the closest alternatives if I am cross-shopping AEONrv and Winnebago EKKO 22A?",
        answer:
          "On the identical 11,000-lb Ford Transit AWD cutaway, the Jayco Granite Ridge 22T ($226,493+ MSRP) and Entegra Coach Condor 22T (~$246,443+ MSRP baseline) add a factory Van Compass lift, 53 gallons of heated fresh water, and a 2-year / 24,000-mile warranty. If you want 4 belted seats, 70 gallons of internal water, 10.24 kWh of 24V Victron NG lithium, and 2,350 lbs OCCC in wood-free R-15 composite, step up $10,000 to the dual-rear-wheel AEONrv EXT ($239,500 direct). And if you need true mechanical 2-speed 4-Low crawling, look at truck-frame alternatives like the Supertramp Paragon ($199,000+) or Rugged Mountain X12/X14 flatbed.",
      },
    ],
  },
  {
    slug: "winnebago-ekko-22a-vs-aeonrv-ext",
    leftId: "winnebago-ekko-22a",
    rightId: "aeonrv-ext",
    category: "crossover-truck",
    shortLabel: "Winnebago EKKO 22A vs. AEONrv EXT",
    eyebrow: "11,000-Lb Ford Transit AWD Dually Rivalry",
    verdictSummary:
      "An apples-to-apples showdown on the 11,000-lb GVWR dual-rear-wheel Ford Transit 3.5L EcoBoost AWD cutaway: both sleep 3–4 with rear twin-to-king beds, 4 belted travel seats, and heated rear bike garages. Winnebago's EKKO 22A ($215,551+ base MSRP) features a pivoting-wall dry bath and nationwide RV dealers, while the factory-direct AEONrv EXT ($239,500, 4–8 week lead time) delivers 2,350 lbs OCCC before options, 70 gallons of fresh water (+20 gal), 10.24 kWh in-cabin 24V Victron NG lithium (+2.5× base kWh), 1,200W solar, a 2\" Van Compass lift, and wood-free R-15 composite walls.",
    chooseLeftWhen: [
      "You want Winnebago's pivoting-wall dry bath that keeps the cassette toilet and sink completely dry while showering.",
      "You prioritize walk-in RV dealership warranty coverage across all 50 states and dealer lot MSRP negotiations.",
      "You want a 51-gallon heated gray tank (vs. 35 gal freeze-protected gray on the AEONrv EXT) and dual 20-lb propane tanks.",
    ],
    chooseRightWhen: [
      "You want 2,350 lbs of published OCCC payload, 70 gallons of internal fresh water (+20 gal), and 100% wood-free R-15 composite construction.",
      "You want 10.24 kWh of 24V Victron NG lithium (inside the heated R-15 cabin envelope) + 1,200W solar + quiet 26–37 dB mini-split A/C included standard at $239,500.",
      "You want a standard 2\" Van Compass lift, ~10' 0\" roof height (6\" lower than EKKO 22A), choice of Separett Tiny or cassette toilet, and a 4–8 week factory lead time.",
    ],
    customFaqs: [
      {
        question:
          "Do the Winnebago EKKO 22A and AEONrv EXT have the same engine and Ford Transit AWD chassis?",
        answer:
          "Yes—both ride the 11,000-lb GVWR dual-rear-wheel Ford Transit 1-Ton cutaway powered by Ford's 3.5L EcoBoost twin-turbo V6 gasoline engine (310 hp / 400 lb-ft), 10-speed SelectShift automatic, and Intelligent All-Wheel Drive, serviceable at 3,000+ Ford dealerships across North America (AEONrv EXT builds on the 178-inch wheelbase with a standard 2-inch Van Compass lift versus EKKO 22A's 156-inch stock-height wheelbase). Because the engine and drivetrain are identical, AEONrv EXT's thermal comfort, 2,350-lb published OCCC payload, 70-gallon internal fresh tank (+20 gal), and 10.24 kWh 24V Victron NG battery bank come 100% from its wood-free R-15 composite habitat.",
      },
      {
        question:
          "How does real out-the-door pricing compare between AEONrv EXT ($239,500 direct) and a dealer-discounted Winnebago EKKO 22A?",
        answer:
          "Winnebago's EKKO 22A starts at $215,551 base MSRP and regional dealers frequently discount lot units 18% to 25%, whereas AEONrv EXT sells 100% factory-direct from Reno, Nevada at $239,500 with zero dealer markup games. Once you option an EKKO 22A with Winnebago's upgraded lithium/generator-delete package and add an aftermarket Van Compass suspension lift plus solar expansion to match what AEONrv EXT includes standard (10.24 kWh Victron NG lithium, 1,200W solar, 2-inch Van Compass lift, and 70 gal internal water), real out-the-door totals land remarkably close.",
      },
    ],
  },
  {
    slug: "aeonrv-vs-aeonrv-ext",
    leftId: "aeonrv",
    rightId: "aeonrv-ext",
    category: "crossover-truck",
    shortLabel: "AEONrv vs. AEONrv EXT",
    eyebrow: "22' SRW ($229.5k) vs. 23' 6\" DRW ($239.5k)",
    verdictSummary:
      "AEONrv builds two distinct wood-free R-15 composite Ford Transit AWD models in Reno, Nevada (both 4–8 week lead time). The 22' 0\" × 84\" AEONrv ($229,500) rides a 156\" single-rear-wheel cutaway (9,950 lbs GVWR, 1,600 lbs OCCC, 59 gal fresh, 5.12 kWh Victron NG, 800W solar, private queen sleeping 2–3). For $10,000 more, the separate 23' 6\" × 86\" AEONrv EXT ($239,500) steps up to the 178\" dual-rear-wheel cutaway (11,000 lbs GVWR, 2,350 lbs OCCC, 70 gal fresh, 10.24 kWh Victron NG & 1,200W solar standard, 4 belted seats w/ LATCH, and rear twins/king sleeping 3–4).",
    chooseLeftWhen: [
      "You want single-rear-wheel (SRW) backcountry trail tracking (BFG KO3 tires + Van Compass Stage 3 lift), a 18-inch shorter 22' 0\" length, and trimmer 84\" width.",
      "You travel solo or as a couple preferring a dedicated 60\" × 80\" queen mattress with 6\" cool-gel foam.",
      "1,600 lbs OCCC, 59 gallons of water, and 3,500 lbs towing cover your load and you want to save $10,000.",
    ],
    chooseRightWhen: [
      "You want +750 lbs more OCCC payload (2,350 lbs before options), +11 gal more fresh water (70 gal), +10 gal gray (35 gal), and 4,500-lb towing on dual rear wheels.",
      "You want double the standard Victron NG lithium (10.24 kWh — a $3,000 option on SRW) plus 1,200W solar and Torque aluminum dually wheels included in the $10,000 step-up.",
      "You need 4 belted travel seats (w/ child LATCH) and flexible north-south twin beds (with optional $650 82\" × 74\" King conversion).",
    ],
  },
  {
    slug: "winnebago-ekko-22a-vs-winnebago-ekko-23b",
    leftId: "winnebago-ekko-22a",
    rightId: "winnebago-ekko-23b",
    category: "crossover-truck",
    shortLabel: "Winnebago EKKO 22A vs. EKKO 23B",
    eyebrow: "Transit EcoBoost AWD vs. Sprinter Diesel AWD",
    verdictSummary:
      "Winnebago's two zero-slide EKKO crossovers share the same 50-gallon fresh-water tank, 86.5-inch composite body width, heated L-track gear garage, and pivoting-wall dry bath—but swap chassis and $34,463 in base price. The EKKO 22A ($215,551+) rides the Ford Transit 350HD AWD gas V6 at 23' 0\" long, while the EKKO 23B ($250,014+) steps up to the Mercedes-Benz Sprinter 3500 AWD turbo-diesel at 24' 6\" long with a multi-mode lounge.",
    chooseLeftWhen: [
      "You want to save $34,463 at base MSRP while getting the exact same 50-gallon fresh water capacity and heated pass-through garage.",
      "You prefer unleaded gasoline availability and Ford Transit dealership coverage in small rural Western towns.",
      "You want a 1.5-foot shorter 23' 0\" overall length and 5-inch lower roof height (10' 6\" vs. 10' 11\").",
    ],
    chooseRightWhen: [
      "You prefer Mercedes-Benz's 2.0L high-output twin-turbo diesel torque and Sprinter 3500 AWD 11,030-lb GVWR cockpit ergonomics.",
      "You want the extra 18 inches of cabin length (24' 6\") and multi-use front lounge layout.",
      "You plan to option Winnebago's 630Ah lithium package for extended off-grid A/C runtime.",
    ],
  },
  {
    slug: "winnebago-ekko-23b-vs-tiffin-open-trail-25ao",
    leftId: "winnebago-ekko-23b",
    rightId: "tiffin-open-trail-25ao",
    category: "crossover-truck",
    shortLabel: "Winnebago EKKO 23B vs. Tiffin Open Trail 25 AO",
    eyebrow: "Sprinter 3500 AWD Class C Crossover Rivalry",
    verdictSummary:
      "Built on the exact same 11,030-lb GVWR Mercedes-Benz Sprinter 3500 AWD dual-rear-wheel cutaway, these two zero-slide diesel crossovers compete within ~$10,365 on MSRP ($250,014+ EKKO 23B vs. ~$260,379+ dealer MSRP on Open Trail 25 AO). EKKO 23B is 1 foot shorter (24' 6\" vs. 25' 6\") with a pivoting-wall dry/wet bath, 50 gal fresh water, and an optional 630Ah lithium package, whereas Tiffin's Open Trail 25 AO trims exterior width by 2.5 inches (84\" vs. 86.5\"), packs 93 cu. ft. of basement storage, pairs 310Ah Lithionics with a Victron MultiPlus-II 3,000W inverter + Nations secondary alternator + 4.0 kW generator, and offers a factory Agile Offroad RIP suspension option.",
    chooseLeftWhen: [
      "You want Winnebago's pivoting-wall dry/wet bath (keeping the vanity and 5-gal cassette dry while showering) rather than a single-compartment wet bath.",
      "You want a 1-foot shorter overall length (24' 6\" vs. 25' 6\"), 3 inches lower roof height (10' 11\" vs. 11' 2\"), and an optional pop-top sleeping up to 5.",
      "You want factory-published MSRP transparency ($250,014+) and optional 630Ah (~8.1 kWh) generator-free lithium.",
    ],
    chooseRightWhen: [
      "You want a trimmer 7' 0\" (84-inch) composite body width (-2.5\" narrower on forest roads) with an extra foot of cabin stretch and 93 cu. ft. of basement storage.",
      "You want Victron MultiPlus-II 3,000W electronics, a Nations secondary alternator, Starlink Mini prep, and a 4.0 kW LP generator (or optional 3.2 kW diesel generator) alongside 310Ah Lithionics.",
      "You want to order an Agile Offroad Premium RIP suspension kit (Bilstein struts + 7,500-lb leaf springs) right off Tiffin's factory option sheet—and shop aggressive dealer lot discounts below window-sticker MSRP.",
    ],
  },
  {
    slug: "winnebago-revel-vs-remote-vans-oasis",
    leftId: "winnebago-revel",
    rightId: "remote-vans-oasis",
    category: "class-b-van",
    shortLabel: "Winnebago Revel vs. Remote Vans Oasis",
    eyebrow: "Sprinter 144 AWD Direct vs. Factory MSRP",
    verdictSummary:
      "Comparing the $261,808 MSRP Winnebago Revel 44E against the $224,900 Manufacturer-Direct Remote Vans Oasis Series highlights traditional RV dealer MSRP vs. modern 51V direct-price engineering. Starting $36,908 below Revel's published MSRP on the same Sprinter 144 AWD chassis, Remote Vans doubles the lithium bank (16.8 kWh 51V Lithionics vs. 8.4 kWh) and includes Van Compass Stage 4.3 suspension, ARB air, and Starlink standard—while Revel counters with a permanent hard-walled wet bath, a 35-gallon fresh tank (vs. 30 gal), and deep dealer lot discounting.",
    chooseLeftWhen: [
      "A permanent hard-walled enclosed wet bath and gear closet is non-negotiable (Oasis uses a Recirculating CyberShower / stowable setup).",
      "You want local Winnebago RV dealer trade-in and service proximity near home.",
      "You prefer Winnebago's Power Lift Bed layout over a dedicated front Swingarm work desk.",
    ],
    chooseRightWhen: [
      "You want double the off-grid lithium capacity (16.8 kWh 51V vs. 8.4 kWh) to run the 48V DC air conditioner overnight without shore power.",
      "You want Van Compass Stage 4.3 suspension, Starlink hardware, and 30 gallons of internal fresh water included in the $224,900 transparent direct price instead of paying $15k+ in aftermarket upfits.",
      "You work remotely from the road and want a dedicated ergonomic desk + 90-gallon recirculating CyberShower loop.",
    ],
    customFaqs: [
      {
        question:
          "How does a custom Sprinter van or factory-direct Remote Vans Oasis compare to a Winnebago Revel?",
        answer:
          "Shoppers debating a custom Sprinter van versus a Winnebago Revel on the Sprinter 144 AWD chassis really have three distinct choices: (1) a dealer-discounted Winnebago Revel ($261,808+ base MSRP, often discounted $40k–$65k on dealer lots) when a permanent hard-walled wet bath and local franchise RV dealer trade-in matter most; (2) an RVIA-certified system builder like the Remote Vans Oasis ($224,900 transparent direct price) when you want custom-grade off-grid hardware—16.8 kWh 51V Lithionics lithium, Van Compass Stage 4.3 suspension, ARB air, Starlink, and a dedicated work desk—already engineered and covered for 20-year RV loans and Agreed-Value insurance; or (3) a bespoke custom upfitter (Sportsmobile, Field Van, Cascade Van, Zephyr Van) when you need a tailored floorplan built around specialty family seating or gear.",
      },
    ],
  },
  {
    slug: "remote-vans-t45-vs-storyteller-mode",
    leftId: "remote-vans-t45",
    rightId: "storyteller-overland-mode",
    category: "class-b-van",
    shortLabel: "Remote Vans T-45 vs. Storyteller MODE",
    eyebrow: "Sub-$200K Sprinter 144 AWD Contenders",
    verdictSummary:
      "Both break the $200,000 barrier on a brand-new Mercedes-Benz Sprinter 144 AWD diesel with 8.4 kWh of lithium power—a rare feat in 2026. The Remote Vans T-45 Series undercuts the Storyteller Classic MODE OG by $17,306 ($174,900 transparent direct price vs. $192,206+) with a 51V Lithionics bank and 48V Nomadic Cooling A/C, while Storyteller MODE justifies its premium with 37 gallons of fresh water (+7 gal), an interior Halo shower, and GrooveLounge 3–4 person seating.",
    chooseLeftWhen: [
      "You want the lowest verified entry price into a turnkey 51V Lithionics Sprinter 144 AWD ($174,900, saving $17,306).",
      "You travel as a couple or solo adventurer comfortable with a rear exterior shower and dry-flush/portable toilet rather than an indoor shower.",
      "You want native 51V / 48V DC air conditioning architecture at a sub-$175k price point.",
    ],
    chooseRightWhen: [
      "You want an indoor hot-water shower (Storyteller's fold-down Halo shower) and 37 gallons of fresh water (+7 gal over T-45).",
      "You need belted travel seating and sleeping versatility for 3 to 4 people via the GrooveLounge.",
      "You want Storyteller Overland's broad dealer service footprint and M-Power system.",
    ],
  },
  {
    slug: "thor-sequence-vs-thor-tellaro",
    leftId: "thor-sequence",
    rightId: "thor-tellaro",
    category: "class-b-van",
    shortLabel: "Thor Sequence vs. Thor Tellaro",
    eyebrow: "Corporate Ram ProMaster Twin Audit",
    verdictSummary:
      "Thor Motor Coach builds the Sequence ($151,060+) and Tellaro ($140,560+) down the same corporate Ram ProMaster 3500 XT 159-inch extended-body platform with identical 20' 11\" length, 9' 6\" roof height, 9,350-lb GVWR, Dual AGM base batteries, and 20A/20L/20U/20K floorplan geometry (22–35 gal fresh water). The $10,500 published base MSRP gap comes down almost entirely to interior cabinetry finishes, trim packaging, and which local Thor dealer is discounting lot inventory harder.",
    chooseLeftWhen: [
      "Your local Thor Sequence dealer has a sharper out-the-door lot discount than the competing Tellaro dealer across town.",
      "You prefer the Sequence's specific cabinetry colorway and standard Thule roof rack / patio package on the floorplan you want (20L, 20A, or 20U).",
      "You find a Sequence already optioned with the SkyBunk pop-top or lithium upgrade at clearance pricing.",
    ],
    chooseRightWhen: [
      `You want the lowest published factory base MSRP in our entire ${vans.length}-model verified ledger ($140,560+, $10,500 below Sequence).`,
      "You want the exact same 20' 11\" Ram ProMaster 3500 chassis, enclosed wet bath, and optional 4-sleeper SkyBunk pop-top without paying for trim differentiation.",
      "You plan to invest the $10,500 savings into an aftermarket 460Ah heated lithium bank upgrade.",
    ],
  },
  {
    slug: "grand-design-lineage-vt-vs-pleasure-way-ontour-22",
    leftId: "grand-design-lineage-vt",
    rightId: "pleasure-way-ontour-22",
    category: "class-b-van",
    shortLabel: "Grand Design Lineage VT vs. Pleasure-Way Ontour 2.2",
    eyebrow: "Ford Transit 350HD AWD Class B Rivalry",
    verdictSummary:
      "Separated by just $818 at base MSRP ($208,813+ Grand Design Lineage Series VT vs. $207,995+ Pleasure-Way Ontour 2.2), these are the two benchmark Ford Transit AWD Class B vans in North America. Grand Design attacks off-grid capability with an 8.4 kWh 51V Lithionics battery, Fox 2.0 rear shocks, lifted suspension, and 34 gallons of fresh water on a 20' 11\" body, while Pleasure-Way prioritizes hand-fitted Saskatoon luxury cabinetry, a huge private rear wet bath, and a 5-year conversion warranty on a 21' 10\" dual-rear-wheel body.",
    chooseLeftWhen: [
      "You want 42% more lithium energy (8.4 kWh 51V Lithionics vs. ~5.9 kWh / 460Ah 12V), 34 gallons of fresh water (+5.8 gal), and factory Fox 2.0 shocks.",
      "You want a 11-inch shorter 20' 11\" overall length for easier trailhead and street parking.",
      "You camp off-grid on unpaved Forest Service roads where lifted Transit AWD clearance matters.",
    ],
    chooseRightWhen: [
      "You prioritize ultra-quiet, custom-scribed Canadian cabinetry, a spacious full-width rear wet bath, and a 5-year / 60,000-mile conversion warranty.",
      "You travel primarily on paved highways and national park loops where dual-rear-wheel (DRW) 11,000-lb GVWR stability shines.",
      "You prefer a traditional rear-lounge / power-sofa touring coach layout over an overland gear-garage bed.",
    ],
  },
  {
    slug: "grech-terreno-vs-airstream-interstate-24glx",
    leftId: "grech-terreno",
    rightId: "airstream-interstate-24glx",
    category: "class-b-van",
    shortLabel: "Grech Terreno vs. Airstream Interstate 24GLX",
    eyebrow: "Flagship Luxury Sprinter 3500 AWD Touring Coaches",
    verdictSummary:
      "At the flagship luxury end of the Mercedes-Benz Sprinter 3500 AWD dual-rear-wheel segment, the Grech Terreno-ion ($290,400+) and Airstream Interstate 24GLX ($312,600+) target discerning pavement and all-weather touring couples. Grech starts $22,200 lower on a 22' 0\" (170\" non-extended) chassis with a massive 16.8 kWh 51V Lithionics battery bank and Timberline 2.0 hydronic heat, whereas Airstream stretches to 24' 9\" (170\" EXT) with iconic aluminum-trimmed lounge seating for up to 9 passengers and a 10.3 kWh lithium bank.",
    chooseLeftWhen: [
      "You want 63% more lithium capacity (16.8 kWh 51V Lithionics vs. 10.3 kWh) and a $22,200 lower starting price.",
      "You prefer the 22' 0\" non-extended 170\" Sprinter wheelbase (2 feet 9 inches shorter than the 24' 9\" Airstream) to avoid tail-swing scraping in steep driveways.",
      "You want standard VB Air Ride rear air suspension and Timberline 2.0 diesel hydronic heating.",
    ],
    chooseRightWhen: [
      "You want the full 24' 9\" extended Sprinter cabin to entertain or transport up to 7–9 belted day passengers in luxury captain's chairs.",
      "You value Airstream's iconic resale liquidity and nationwide Five Rivet dealer network.",
      "You want a slightly lower 9' 9\" published roof height (vs. 10' 1\" on Grech Terreno) under a 10-foot home RV bay.",
    ],
  },
  {
    slug: "supertramp-paragon-vs-rossmonster-baja",
    leftId: "supertramp-paragon",
    rightId: "rossmonster-baja",
    category: "crossover-truck",
    shortLabel: "Supertramp Paragon vs. Rossmönster Baja Trail",
    eyebrow: "Ford F-350 4x4 Bed-Delete Expedition Trucks",
    verdictSummary:
      "Both ditch cargo-van sheetmetal altogether for a true two-speed 4x4 heavy-duty pickup chassis with low-range transfer cases and vacuum-infused composite cabins. Supertramp's Paragon ($199,000+ including base Ford F-350 7.3L Godzilla V8 4x4) delivers a fixed full-height 7' 0\" interior cabin at nearly half the price, while Rossmönster's Baja Trail ($384,979+) engineers an actuating hard-sided pop-top that drops to 9' 11\" for low center-of-gravity trail running and packs 1,000Ah (~12.8 kWh) of lithium plus hydronic radiant-floor heating.",
    chooseLeftWhen: [
      "You want true Ford F-350 4x4 low-range truck capability with a permanent 7-foot full-height composite cabin for $185,979 less than the Baja Trail.",
      "You prefer never raising or lowering a roof mechanism in high winds or sub-zero blizzards.",
      "You plan to scale battery capacity selectively via Supertramp's optional 900Ah lithium upgrade.",
    ],
    chooseRightWhen: [
      "You want a lowered 9' 11\" travel height (low center of gravity off-road + 1-inch clearance margin under a 10-ft door unloaded) from a hard-sided actuating pop-top.",
      "You want 3.3× the standard lithium power (1,000Ah / ~12.8 kWh vs. 300Ah / ~3.84 kWh base) and hydronic radiant-floor heat included.",
      "You want a turn-key luxury overland truck with a 5,000W inverter and bespoke Colorado composite finish.",
    ],
  },
  {
    slug: "rossmonster-baja-vs-storyteller-gxv-hilt",
    leftId: "rossmonster-baja",
    rightId: "storyteller-gxv-hilt",
    category: "crossover-truck",
    shortLabel: "Rossmönster Baja Trail vs. Storyteller GXV HILT",
    eyebrow: "Class 3 Pop-Top 4x4 vs. Class 5 Ram 5500 Expedition Rig",
    verdictSummary:
      "At the pinnacle of turnkey North American 4x4 expedition vehicles, the Rossmönster Baja Trail ($384,979+) and Storyteller Overland GXV HILT ($505,222+) represent two distinct weight classes. Baja Trail stays on a Class 3 pickup footprint (23' 6\" long × 85\" wide × 9' 11\" lowered roof) that threads tight Colorado shelf roads, while the GXV HILT moves to a 19,500-lb GVWR Class 5 Ram 5500 6.7L Cummins diesel with LiquidSpring smart hydraulic suspension, 120 gallons of fresh water (3× Baja), and a 16.8 kWh M-Power lithium system—requiring a 14-foot commercial bay door.",
    chooseLeftWhen: [
      "You drive narrow Rocky Mountain or Pacific Northwest trails where an 85-inch width, 23' 6\" length, and 9' 11\" lowered pop-top go places a 96-inch-wide, 12' 7\"-tall Class 5 truck cannot.",
      "You want to save $120,243 while still getting 1,000Ah (~12.8 kWh) of lithium, 40 gallons of water, and hydronic radiant floors.",
      "You store your rig inside a 12-foot RV shop bay rather than a 14-foot commercial/agricultural building.",
    ],
    chooseRightWhen: [
      "You want uncompromising multi-week expedition autonomy: 120 gallons of fresh water (1,001 lbs of water alone!), 16.8 kWh 48V M-Power lithium, and 1,325W of solar.",
      "You need a 19,500-lb Class 5 Ram 5500 Cummins chassis with LiquidSpring active hydraulic suspension and carbon-Kevlar vacuum-infused walls.",
      "You have 14-foot bay door clearance (or outdoor storage) for its 29-foot length, 96-inch width, and 12' 7\" height.",
    ],
  },
  {
    slug: "entegra-condor-22t-vs-winnebago-ekko-22a",
    leftId: "entegra-condor-22t",
    rightId: "winnebago-ekko-22a",
    category: "crossover-truck",
    shortLabel: "Entegra Condor 22T vs. Winnebago EKKO 22A",
    eyebrow: "Ford Transit 350HD AWD Compact Class C Rivalry",
    verdictSummary:
      "Built on the identical 156-inch-wheelbase Ford Transit 350HD AWD cutaway (3.5L EcoBoost V6, 11,000 lbs GVWR) with zero slide-outs and twin-to-king beds over a heated rear bike garage, the Entegra Coach Condor 22T ($246,443+ dealer MSRP baseline) and Winnebago EKKO 22A ($215,551+ base MSRP) split on factory suspension, warranty, and bathroom layout. Entegra includes a factory Van Compass suspension lift, Koni shocks, all-terrain tires, 53 gallons of fresh water (+3 gal), and a 2-year / 24,000-mile warranty out of the box, while Winnebago keeps exterior height 7 inches lower (10' 6\" vs. 11' 1\") and features a pivoting dry-wall sink partition.",
    chooseLeftWhen: [
      "You want a factory-warranted Van Compass suspension lift, Koni shocks, JRide stabilizer bar, and all-terrain tires installed before delivery.",
      "You value Entegra's 2-year / 24,000-mile limited coach warranty (double Winnebago's 1-year / 15,000-mile basic warranty) and slightly narrower 85-inch body.",
      "You want 53 gallons of heated fresh water, Firefly Multiplex controls, and Starlink roof prep standard.",
    ],
    chooseRightWhen: [
      "You prefer Winnebago's pivoting-wall dry/wet bath that keeps the vanity and cassette toilet dry during showers.",
      "You want a $30,892 lower base MSRP baseline ($215,551+ vs. $246,443+) and 455W of rooftop solar standard.",
      "You want a lower 10' 6\" roof profile for tree-canopy clearance inside a 12-foot RV shop bay.",
    ],
    customFaqs: [
      {
        question:
          "If I want the best compact AWD four-season camper regardless of price, should I pick Condor 22T, EKKO 22A, or look higher?",
        answer:
          "Between these two dealer-sold crossovers, the Condor 22T beats a stock EKKO 22A on suspension and warranty (factory Van Compass lift, Hellwig helper springs, Koni shocks, 53 gal water, and 2-year / 24,000-mile coverage), while the EKKO 22A wins if a pivoting-wall dry bath is non-negotiable. However, if you want no-compromise sub-zero winter and 100°F+ off-grid performance on the exact same 11,000-lb Ford Transit 3.5L EcoBoost AWD foundation regardless of price, look closely at the factory-direct AEONrv EXT ($239,500): it eliminates wood substrates and propane completely while giving you continuous R-15 composite walls, an insulated cab bulkhead door, 10.24 kWh of in-cabin 24V Victron NG lithium (expandable to 15.36 kWh), 1,200W solar, a quiet -13°F mini-split heat pump, 70 gallons of internal fresh water, a 2-inch Van Compass lift, and 2,350 lbs of published OCCC payload. (If your mission requires true 2-speed 4-Low rock crawling or 10,000+ lb towing, step up to a Class 5 4x4 truck such as the Winnebago ARKA 20Z or Storyteller GXV HILT.)",
      },
    ],
  },
  {
    slug: "entegra-condor-22t-vs-jayco-granite-ridge-22t",
    leftId: "entegra-condor-22t",
    rightId: "jayco-granite-ridge-22t",
    category: "crossover-truck",
    shortLabel: "Entegra Condor 22T vs. Jayco Granite Ridge 22T",
    eyebrow: "Corporate Twin AWD Class C Comparison",
    verdictSummary:
      "As corporate sister coaches engineered on the exact same 23' 5\" Ford Transit 350HD AWD platform, the Entegra Coach Condor 22T ($246,443+ dealer MSRP baseline) and Jayco Granite Ridge 22T ($226,493+ published base MSRP) share the same factory Van Compass lift, 53-gallon fresh / 51-gallon gray tank capacities, 3.9 kWh heated lithium battery, 360W solar array, and 2-year / 24,000-mile warranty. Your choice comes down to ~$19,950 in base MSRP savings on the Jayco versus Entegra's luxury cabinetry, upscale exterior paint/graphics, and local dealer service proximity.",
    chooseLeftWhen: [
      "You prefer Entegra Coach's upscale interior cabinetry finishes, exterior aesthetic, and EZ-Drive trim detailing.",
      "Your nearest trusted servicing RV dealership is an authorized Entegra Coach center offering aggressive lot discounts off MSRP.",
      "You are cross-shopping the Mercedes Sprinter diesel sibling (Condor 23S) at the same dealership.",
    ],
    chooseRightWhen: [
      "You want the exact same Ford Transit 350HD AWD chassis, Van Compass lift, 53-gallon fresh tank, and 2-year warranty for ~$19,950 less in base MSRP.",
      "You have a strong local Jayco servicing dealer and want maximum capability per dollar against the Winnebago EKKO 22A.",
      "You plan to invest the ~$20k savings into expanded lithium capacity or an optional pop-top sleeping loft.",
    ],
  },
  {
    slug: "entegra-accolade-xt-29t-vs-dynamax-isata-5-28ss-4x4",
    leftId: "entegra-accolade-xt-29t",
    rightId: "dynamax-isata-5-28ss-4x4",
    category: "crossover-truck",
    shortLabel: "Entegra Accolade XT 29T vs. Dynamax Isata 5 28SS 4x4",
    eyebrow: "Ford F-550 Power Stroke vs. Ram 5500 Cummins Super C",
    verdictSummary:
      "This is the heavyweight 4x4 Super C decision: Ford F-550 6.7L Power Stroke V8 (330 hp / 950 lb-ft, 10-speed automatic) under the 29' 10\" Entegra Accolade XT 29T ($331,410+ MSRP baseline) versus Ram 5500 6.7L Cummins I6 (360 hp / 800 lb-ft, 6-speed AISIN) under the 31' 2\" Dynamax Isata 5 28SS 4x4 ($284,518+ base MSRP baseline). Entegra ships standard with a 2-inch BDS lift, 12,000-lb hitch (+2,000 lbs), standard Starlink, 66.5 gal diesel, and a 2-year / 24,000-mile warranty, while Dynamax offers a 5-inch narrower 96-inch body, 78 gal fresh water, an 8kW Onan diesel generator, and optional factory Xplorer lithium/solar or Extreme Edition LiquidSpring + 41-inch super-single packages.",
    chooseLeftWhen: [
      "You want Ford's 950 lb-ft 6.7L Power Stroke V8 + 10-speed automatic, a 12,000-lb hitch rating, and a sub-30-foot (29' 10\") overall length.",
      "You want a factory 2-inch BDS lift, Koni shocks, standard Starlink satellite internet, and a 2-year / 24,000-mile limited coach warranty included out of the box.",
      "You want 66.5 gallons of dual-tank diesel range (vs. 52 gal on the Ram 5500) for long Western towing legs.",
    ],
    chooseRightWhen: [
      "You prefer the 6.7L inline-6 Cummins turbo diesel and a 5-inch narrower 96-inch (8' 0\") body width over 101-inch wide-body Super Cs.",
      "You want to order Dynamax's factory Xplorer Package (400Ah–720Ah heated lithium + up to 1,000W solar + dual-pane windows) or Extreme Edition (LiquidSpring + 41\" tires).",
      "You want a $46,892 lower base starting MSRP baseline ($284,518+ before Xplorer/Extreme packages) and 78 gallons of fresh water.",
    ],
  },
  {
    slug: "winnebago-travato-vs-thor-sequence",
    leftId: "winnebago-travato",
    rightId: "thor-sequence",
    category: "class-b-van",
    shortLabel: "Winnebago Travato vs. Thor Sequence",
    eyebrow: "Ram ProMaster 3500 Class B Benchmark",
    verdictSummary:
      "Both ride the 159-inch-wheelbase Ram ProMaster 3500 High Roof FWD chassis (3.6L Pentastar V6, 276 hp, 9,350 lbs GVWR), yet they take opposite approaches to standard off-grid power and fresh-water storage: the Winnebago Travato (~$183,783+ verified dealer base MSRP) includes an 8.4 kWh Lithionics Power Max lithium bank and 3,600W EcoFlow inverter standard while carrying 18 gallons of fresh water, whereas the Thor Sequence ($151,060+ published starting MSRP) starts $32,723 lower with dual Group 31 AGM batteries (400Ah lithium optional), a 2-year conversion warranty, and 22 to 35 gallons of fresh water depending on floor plan (20L, 20U cassette, or 20Y).",
    chooseLeftWhen: [
      "You want 8.4 kWh of Lithionics lithium energy and a 3,600W EcoFlow 5-in-1 pure sine inverter included standard without adding an optional battery package.",
      "You prefer Winnebago's extended-season Truma Combi G Comfort Plus heating, heated holding tanks, and twin-bed 59K/59KL or corner-bed 59G layouts.",
      "You want a slightly lower 9' 4\" exterior roof height and plumbed 11–12 gallon black-water tank across every floor plan.",
    ],
    chooseRightWhen: [
      "You want a $32,723 lower starting MSRP baseline ($151,060+ vs. ~$183,783+) and Thor's 2-year limited Class B conversion warranty.",
      "You want up to nearly double the fresh-water capacity (22 gal on 20L, 27 gal on 20U, or 35 gal on 20Y vs. Travato's 18 gal).",
      "You want the option of a 4.75-gallon cassette toilet on the 20U floor plan instead of a mandatory dump-station black tank.",
    ],
  },
  {
    slug: "winnebago-travato-vs-winnebago-solis",
    leftId: "winnebago-travato",
    rightId: "winnebago-solis",
    category: "class-b-van",
    shortLabel: "Winnebago Travato vs. Winnebago Solis",
    eyebrow: "Winnebago ProMaster Sibling Showdown",
    verdictSummary:
      "Cross-shopping Winnebago's two Ram ProMaster Class B lines comes down to two-person lithium touring versus four-person pop-top simplicity: the Winnebago Travato (~$183,783+ dealer base MSRP on the 9,350-lb ProMaster 3500) ships standard with 8.4 kWh of Lithionics Power Max lithium, a 3,600W inverter, rooftop A/C, and a plumbed 11–12 gallon black tank, while the Winnebago Solis ($156,254+ published 59P starting MSRP) saves $27,529 upfront, sleeps four standard via its fiberglass pop-top loft, carries 20 gallons of fresh and 20 gallons of gray water, and uses a freeze-simple 5-gallon swiveling cassette toilet.",
    chooseLeftWhen: [
      "You travel primarily as a couple or solo buyer and want 8.4 kWh of Lithionics lithium + a 3,600W inverter for unplugged A/C out of the box.",
      "You prefer twin rear beds (59K/59KL) or a corner double bed (59G) under a hard insulated steel roof rather than canvas pop-top walls.",
      "You prefer a traditional plumbed flush toilet with an 11- or 12-gallon black tank over emptying a 5-gallon cassette.",
    ],
    chooseRightWhen: [
      "You need belted seating and true two-zone sleeping for four people via the standard fiberglass pop-top sky bunk.",
      "You want a $27,529 lower starting MSRP ($156,254+ on the 19' 9\" 59P vs. ~$183,783+ on the 21' 0\" Travato) with optional 5 kWh EcoFlow lithium available.",
      "You prefer a 5-gallon swiveling cassette toilet, 20 gallons of fresh / 20 gallons of gray water, and simpler cold-weather winterizing.",
    ],
  },
  {
    slug: "winnebago-ekko-23b-vs-winnebago-revel",
    leftId: "winnebago-ekko-23b",
    rightId: "winnebago-revel",
    category: "crossover-truck",
    shortLabel: "Winnebago EKKO 23B vs. Winnebago Revel",
    eyebrow: "Sprinter 3500 AWD Crossover vs. Sprinter 2500 AWD Class B",
    verdictSummary:
      "Both ride Mercedes-Benz Sprinter AWD twin-turbo diesel foundations under the Winnebago badge, yet the larger Sprinter 3500 dual-rear-wheel Winnebago EKKO 23B (often transcribed in voice search as \"Winnebago Echo 23B\") actually starts $11,794 below the Sprinter 2500 single-rear-wheel Winnebago Revel 44E on published base MSRP ($250,014+ vs. $261,808+). EKKO 23B uses its 24' 6\" × 86.5\" × 10' 11\" composite coach body and 11,030-lb GVWR to deliver 50 gal fresh / 51 gal gray heated above-floor tanks, a pivoting-wall dry/wet bath, a 54.6 cu. ft. heated gear garage, a 4-mode lounge, and up to 5-person pop-top sleeping—while Revel counters with a 4' 11\" shorter 19' 7\" × 10' 0\" steel van footprint (9,050 lbs GVWR) for tight forest two-tracks and city parking, double the standard lithium energy out of the box (8.4 kWh 51.2V Power MAX + 3,600W inverter vs. 320Ah / ~4.1 kWh 12V base), and steep dealer lot discounts.",
    chooseLeftWhen: [
      "You want 50 gal fresh / 51 gal gray heated double-floor water capacity (vs. Revel's 35 gal / 21 gal), a pivoting-wall dry toilet/vanity, and a 54.6 cu. ft. heated bike garage at an $11,794 lower base MSRP.",
      "You need Sprinter 3500 dual-rear-wheel 11,030-lb GVWR highway stability, 530W of standard rooftop solar, and 3-to-5-person sleeping via the 4-mode lounge and optional pop-top.",
      "You store your rig in a 12-foot RV shop bay (10' 11\" roof height) rather than squeezing into compact downtown parking stalls.",
    ],
    chooseRightWhen: [
      "You want a 4' 11\" shorter (19' 7\"), narrower single-rear-wheel Sprinter 144 AWD steel van that fits standard parking spaces and tight backcountry switchbacks.",
      "You want Winnebago's 8.4 kWh 51.2V Lithionics Power MAX lithium bank and 3,600W inverter/charger standard without paying extra to delete a propane generator.",
      "You are shopping aggressive dealer lot discounts ($40k–$65k+ off Revel's $261,808 MSRP) on a nimble two-person Power Lift Bed overland van.",
    ],
    customFaqs: [
      {
        question:
          "Why does the larger Sprinter-based Winnebago EKKO 23B (\"Winnebago Echo\") have a lower base MSRP than the Winnebago Revel?",
        answer:
          "On published factory base MSRP, the 24' 6\" Sprinter 3500 AWD cutaway EKKO 23B ($250,014+) starts $11,794 below the 19' 7\" Sprinter 2500 AWD cargo-van Revel 44E ($261,808+) mainly because the Revel includes Winnebago's 8.4 kWh 51.2V Lithionics Power MAX battery and 3,600W inverter standard, whereas the base EKKO 23B starts with a 320Ah (~4.1 kWh) 12V battery and propane generator unless you add the optional 630Ah lithium package. Once an EKKO 23B is optioned with upgraded lithium and both rigs are discounted 18% to 26% on Winnebago dealer lots, real street prices overlap—making your decision a clean trade-off between Revel's compact 19' 7\" trail agility and EKKO 23B's 50-gallon heated water tank, pivoting dry bath, and heated bike garage.",
      },
    ],
  },
  {
    slug: "entegra-condor-23s-vs-winnebago-ekko-23b",
    leftId: "entegra-condor-23s",
    rightId: "winnebago-ekko-23b",
    category: "crossover-truck",
    shortLabel: "Entegra Condor 23S vs. Winnebago EKKO 23B",
    eyebrow: "Sprinter 3500 AWD Zero-Slide Class C Showdown",
    verdictSummary:
      "Built on the identical 170-inch-wheelbase, 11,030-lb GVWR Mercedes-Benz Sprinter 3500 AWD dual-rear-wheel diesel cutaway with zero slide-outs, the Entegra Coach Condor 23S (~$284,850+ dealer MSRP baseline, 25' 2\" × 85\" × 11' 3\") and Winnebago EKKO 23B ($250,014+ published base MSRP, 24' 6\" × 86.5\" × 10' 11\") battle directly for Sprinter crossover buyers. Entegra delivers a factory-lifted EZ-Drive / JRide suspension with upgraded shocks, a 1.5-inch trimmer 85-inch body width, 53 gal fresh water (+3 gal), Starlink roof prep, and double the basic coach warranty (2 years / 24,000 miles vs. 12 months / 15,000 miles), while Winnebago starts $34,836 lower at base MSRP with a pivoting-wall dry/wet bath, 530W solar (+170W), an 8-inch shorter overall length, and an optional 5-berth pop-top.",
    chooseLeftWhen: [
      "You want Entegra's factory suspension lift, upgraded shocks, heavy-duty rear stabilizer bar, and a 1.5-inch narrower 85-inch fiberglass shell out of the box.",
      "You value a 2-year / 24,000-mile limited coach warranty + 3-year structural coverage, 53 gallons of heated fresh water, Firefly Multiplex controls, and aggressive Entegra dealer lot discounting.",
      "You prefer upscale Entegra residential cabinetry and factory Starlink roof integration on a zero-slide Sprinter 3500 AWD coach.",
    ],
    chooseRightWhen: [
      "You want Winnebago's dedicated pivoting-wall dry/wet bath (keeping the sink and 5-gal cassette dry while showering) and 530W of standard rooftop solar.",
      "You want a $34,836 lower starting MSRP baseline ($250,014+ vs. ~$284,850+), an 8-inch shorter 24' 6\" length, and a 4-inch lower 10' 11\" roof height.",
      "You need the 4-mode multifunctional front lounge sleeping 3 standard (or up to 5 with the optional pop-top loft) and optional 630Ah (~8.1 kWh) generator-delete lithium.",
    ],
  },
  {
    slug: "entegra-accolade-xt-29t-vs-jayco-seneca-xt-29t",
    leftId: "entegra-accolade-xt-29t",
    rightId: "jayco-seneca-xt-29t",
    category: "crossover-truck",
    shortLabel: "Entegra Accolade XT 29T vs. Jayco Seneca XT 29T",
    eyebrow: "Corporate-Twin Ford F-550 4x4 Super C Audit",
    verdictSummary:
      "As corporate sister 4x4 Super C motorhomes built on the exact same 19,500-lb GVWR Ford F-550 4x4 chassis (6.7L Power Stroke V8 turbo diesel, 330 hp / 950 lb-ft, mechanical 2-speed 4-Low transfer case with locking front hubs, factory 2-inch BDS lift, Hellwig helper springs, and Koni shocks), the 29' 10\" Entegra Coach Accolade XT 29T (~$331,410+ dealer MSRP baseline) and Jayco Seneca XT 29T ($306,300+ published base MSRP) match bolt-for-bolt on 0 slide-outs (dual rear 50-inch power sofas converting into an 80\" × 96\" bed plus a 750-lb cab-over bunk), 72-gal fresh / 43-gal gray / 43-gal black tanks, 12,000-lb towing, 66.5-gal dual diesel tanks, residential dry bath, 6,000W diesel generator, standard Starlink, and 2-year / 24,000-mile warranty. Your decision comes down to ~$25,110 in base MSRP savings on the Jayco (and ongoing MY2026+ 29T availability as MY2027 Accolade XT concentrates on the multi-slide F-600 32U and 35L) versus Entegra's luxury EZ-Drive Plus appointments and local dealer street-discount quotes (typically 20%–28% off MSRP on both).",
    chooseLeftWhen: [
      "You prefer Entegra Coach's upscale hardwood cabinetry, EZ-Drive Plus acoustic/trim detailing, and exterior full-body paint options on an in-stock MY2026 29T.",
      "Your preferred regional Super C servicing dealership is an authorized Entegra Coach dealer quoting an aggressive 22%–28% lot discount off window-sticker MSRP.",
      "You are also cross-shopping Entegra's MY2027 Ford F-600 4x4 multi-slide Accolade XT floorplans (32U with 2 slides or 35L with 3 slides and 400W solar) under the same brand umbrella.",
    ],
    chooseRightWhen: [
      "You want the exact same zero-slide 29' 10\" Ford F-550 6.7L Power Stroke 4x4 drivetrain, 2-inch BDS lift, Koni shocks, 12,000-lb hitch, 72-gal fresh tank, standard Starlink, and 2-year warranty for ~$25,110 less at base MSRP ($306,300+).",
      "You appreciate Jayco's transparent online MSRP publishing on jayco.com combined with 20%–27% dealer street discounts.",
      "You plan to redirect the ~$25k upfront savings into a factory or aftermarket multi-kilowatt-hour lithium house-battery upgrade.",
    ],
    customFaqs: [
      {
        question:
          "Does the 29' 10\" Accolade XT 29T / Seneca XT 29T have slide-outs like the 32U and 35L?",
        answer:
          "No—and that is one of the biggest structural reasons overland buyers hunt down the 29T floorplan. Both the 2026 Entegra Accolade XT 29T and Jayco Seneca XT 29T (19,500-lb GVWR Ford F-550 4x4) have zero slide-outs, using dual rear 50-inch power sofas that convert into an 80-by-96-inch sleeping deck plus a 750-lb-capacity cab-over bunk. Only the longer 22,000-lb GVWR Ford F-600 4x4 floorplans carry slide-outs (2 slides on the 34' 2\" 32U and 3 slides on the 37' 3\"–37' 4\" 35L, which form Entegra's MY2027 Accolade XT catalog).",
      },
    ],
  },
  {
    slug: "winnebago-revel-vs-grand-design-lineage-vt",
    leftId: "winnebago-revel",
    rightId: "grand-design-lineage-vt",
    category: "class-b-van",
    shortLabel: "Winnebago Revel vs. Grand Design Lineage VT",
    eyebrow: "Sprinter 144 AWD Diesel vs. Transit 350HD AWD Gas",
    verdictSummary:
      "This cross-chassis flagship Class B showdown pits the Mercedes-Benz Sprinter 2500 144\" AWD 2.0L twin-turbo diesel Winnebago Revel 44E ($261,808+ published MSRP, 19' 7\" long, 9,050 lbs GVWR) against the Ford Transit 350HD 148\" AWD 3.5L EcoBoost twin-turbo gas Grand Design Lineage Series VT ($208,813+ published MSRP, 20' 11\" long, 9,950 lbs GVWR). Both deliver 8.4 kWh of high-voltage 51V Lithionics lithium power, diesel hydronic heating, and nearly identical fresh water (35 gal on Revel vs. 34 gal on Lineage VT)—yet Grand Design starts $52,995 below Revel's base MSRP with 900 lbs more GVWR headroom, an under-chassis 20,000 BTU split A/C that frees the roof for Merlin solar or the optional LVT1-POP 4-sleeper pop-top, and Ford's ubiquitous gas V6 service network.",
    chooseLeftWhen: [
      "You want the shorter 19' 7\" Sprinter 144 AWD footprint (-16 inches shorter than Lineage VT) with higher factory Sprinter ground clearance and short trail overhangs.",
      "You prefer Mercedes-Benz's 2.0L high-output twin-turbo diesel highway fuel economy, 3,600W EcoFlow Power Hub Pro inverter, and permanent 31\" × 26\" hard-walled wet bath / gear closet.",
      "You are buying off a Winnebago dealer lot where $40,000–$65,000+ MSRP discounts narrow or erase the sticker gap.",
    ],
    chooseRightWhen: [
      "You want a $52,995 lower published base MSRP ($208,813+ vs. $261,808+) while still getting an 8.4 kWh 51V Lithionics bank, 3,000W inverter, and 34 gallons of fresh water.",
      "You prefer Ford's 310 hp / 400 lb-ft 3.5L EcoBoost gasoline V6 (zero diesel DEF/DPF short-trip emissions hardware and 3,000+ Ford service bays) plus a 9,950-lb GVWR (+900 lbs over Sprinter 2500).",
      "You want the space-saving AquaHaven expandable 4.7-gal cassette wet bath, whisper-quiet 20,000 BTU under-chassis split A/C, and optional LVT1-POP 4-person rooftop pop-top.",
    ],
  },
  {
    slug: "remote-vans-oasis-vs-storyteller-mode",
    leftId: "remote-vans-oasis",
    rightId: "storyteller-overland-mode",
    category: "class-b-van",
    shortLabel: "Remote Vans Oasis vs. Storyteller MODE",
    eyebrow: "Sprinter 144 AWD Direct-Price vs. See-Through Showdown",
    verdictSummary:
      "Both publish transparent, no-haggle pricing on the 20-foot Mercedes-Benz Sprinter 2500 144\" AWD twin-turbo diesel chassis (9,050 lbs GVWR) with stowable indoor showers and portable cassette toilets instead of fixed wet-bath walls—leaving a clean $32,694 equipment decision. The Remote Vans Oasis Series ($224,900 Manufacturer Direct) doubles the lithium battery bank to 16.8 kWh 51V Lithionics (vs. 8.4 kWh M-Power on MODE) and bundles a Van Compass Stage 4.3 suspension, BFGoodrich KO2/KO3 275/70 R17 tires, ARB twin air, front bumper/armor, recirculating Cyber Shower, standard Starlink dish, and ergonomic Swingarm remote-work desk—whereas the Storyteller Classic MODE OG ($192,206 See-Through) saves $32,694 upfront while carrying 7 more gallons of in-cabin fresh water (37 gal vs. 30 gal), 10.5 inches of published ground clearance, the convertible GrooveLounge, and a nationwide dealer service network.",
    chooseLeftWhen: [
      "You want double the standard lithium capacity (16.8 kWh 51V Lithionics vs. 8.4 kWh) for multi-night unplugged 48V Nomadic X3 A/C and dual-laptop remote work.",
      "You want Van Compass Stage 4.3 adjustable piggyback shocks, 275/70 R17 BFG tires, ARB onboard air, front armor, standard Starlink, and a recirculating Cyber Shower factory-installed under one $224,900 direct price.",
      "You work full-time from the road and prefer Remote Vans' Vanhalla 90-degree swivel lounge and dedicated front Swingarm desk.",
    ],
    chooseRightWhen: [
      "You want a $32,694 lower entry price ($192,206 See-Through vs. $224,900 direct) on the same Sprinter 2500 144\" AWD diesel foundation while still getting 8.4 kWh of Lithionics M-Power.",
      "You prioritize maximum non-recirculating fresh-water capacity in the Class B segment (37 gal internal fresh tank vs. 30 gal on Oasis).",
      "You want Storyteller's GrooveLounge second-row seating/bed versatility and a broad nationwide Storyteller Overland dealer service network.",
    ],
    customFaqs: [
      {
        question:
          "Should I commission a custom Sprinter build or buy a turnkey Remote Vans Oasis or Storyteller Overland MODE?",
        answer:
          "Both Remote Vans and Storyteller Overland eliminate the biggest financial risks of one-off custom Sprinter conversions: unlike non-RVIA boutique upfitters that can complicate 20-year RV loans, cargo-VIN insurance claims, and resale valuations, both the Oasis ($224,900 direct) and Classic MODE OG ($192,206 See-Through) carry official RVIA (NFPA 1192) seals on repeatable system blueprints. Choose Storyteller MODE when saving $32,694 upfront, carrying 37 gallons of fresh water, and seating 3–4 via the GrooveLounge come first; choose Remote Vans Oasis when double the 51V lithium bank (16.8 kWh vs. 8.4 kWh), factory Van Compass Stage 4.3 suspension, Starlink, and a dedicated Swingarm work desk lead your mission; and hire a custom builder (Sportsmobile, Field Van, Cascade Van) only when neither production layout fits your family or gear geometry.",
      },
    ],
  },
  {
    slug: "winnebago-arka-20z-vs-storyteller-gxv-hilt",
    leftId: "winnebago-arka-20z",
    rightId: "storyteller-gxv-hilt",
    category: "crossover-truck",
    shortLabel: "Winnebago ARKA 20Z vs. Storyteller GXV HILT",
    eyebrow: "Ram 5500 4x4 Torsion-Free Expedition Showdown",
    verdictSummary:
      "Both build zero-slide composite expedition habitats onto the identical 19,500-lb GVWR Ram 5500 4x4 6.7L Cummins chassis with torsion-isolated subframes and 41-inch tires (standard on HILT, Overland Package on ARKA), yet they sit roughly $173,000 apart at base price ($331,863–$331,901 base MSRP on Winnebago ARKA 20Z vs. $505,222 See-Through on Storyteller GXV HILT). The ARKA 20Z keeps length trimmer at 26' 7\" and drops exterior height to 11' 9\" so it clears a 12-foot RV shop door, adds a 15,000-lb hitch and a full-height rear L-track barn-door bike garage, and uses an EcoFlow 48V hub with 60 gallons of fresh water. Paying $173k+ more for the GXV HILT buys standard LiquidSpring active hydraulic suspension, double the fresh water (120 gal vs. 60 gal), 74 gallons of dual-tank diesel range (vs. 52 gal), 16.8 kWh M-Power lithium with 6,000W dual inverters, a 20,000-lb front winch, and a Carbon/Kevlar vacuum-infused capsule—at the cost of a 29' 0\" footprint and 12' 7\" height requiring a 14-foot bay door.",
    chooseLeftWhen: [
      "You want Ram 5500 4x4 torsion-free articulation, 15,000-lb towing, and optional 41-inch Buckstop super singles for ~$160k–$175k less than a GXV HILT.",
      "Your storage bay has a 12-foot RV shop door (11' 9\" clears cleanly, whereas HILT's 12' 7\" requires a 14-foot commercial door).",
      "You want full-height rear barn doors with 500-lb L-track to roll muddy bikes and skis straight inside.",
    ],
    chooseRightWhen: [
      "You plan multi-week remote runs where 120 gallons of internal fresh water (+60 gal) and 74 gallons of dual-tank diesel (+22 gal) replace town resupply stops.",
      "You want LiquidSpring active hydraulic suspension, Carbon/Kevlar walls, 16.8 kWh lithium, 6,000W dual inverters, and a 20,000-lb winch included turnkey out of the box.",
      "You have 14-foot bay door clearance (or outdoor storage) for its 29' 0\" length and 12' 7\" roof height.",
    ],
  },
  {
    slug: "winnebago-arka-20z-vs-rugged-mountain-x12-x14",
    leftId: "winnebago-arka-20z",
    rightId: "rugged-mountain-x12-x14",
    category: "crossover-truck",
    shortLabel: "Winnebago ARKA 20Z vs. Rugged Mountain X12/X14",
    eyebrow: "Turnkey Ram 5500 Expedition Truck vs. Zero-Slide Class 5 Flatbed",
    verdictSummary:
      "Both deliver true zero-slide, four-season living on a 19,500-lb+ Class 5 4x4 truck—you pull in during a snowstorm, put it in Park, and 100% of the cabin works with zero slide motors or seals—yet they solve completely different buyer priorities. The 2027 Winnebago ARKA 20Z ($331,863–$331,901 base MSRP; ~$320k–$345k Overland street) wins on turnkey off-road physics with its factory 4-point pillow-block torsion-free mount, optional 41-inch Buckstop super singles, rear L-track barn-door bike garage, and 11' 9\" height that fits a 12-foot RV shop door. Rugged Mountain's factory-direct X12 / X14 ($95,000–$118,000 camper; ~$125k–$160k on a clean used flatbed or ~$195k–$245k on a new Class 5 truck) counters with 80 gallons of heated fresh water (+20 gal), a split residential dry bath with a 35–36 gal black tank, open Victron MultiPlus 3,000W electronics with 1,200W–1,600W solar, and the freedom to bolt onto any gas or diesel 550/5500+ flatbed—though adding 41-inch super singles and a torsion-free flatbed aftermarket would erase most of the price gap.",
    chooseLeftWhen: [
      "You want a single-invoice, factory-warrantied rig with 4-point torsion-free articulation and 41-inch Buckstop super singles ready for rugged off-camber trails on Day 1.",
      "You need an 11' 9\" exterior height to clear a 12-foot RV shop door and a heated rear barn-door garage for bikes and skis.",
      "You prefer walk-through cab-to-coach convenience and nationwide Winnebago dealership financing and support.",
    ],
    chooseRightWhen: [
      "You want to save $90,000 to $190,000+ (including the $125k–$160k clean used-flatbed entry path) for Forest Service roads, ski passes, and heavy towing rather than 41-inch rock crawling.",
      "You want 80 gallons of heated fresh water, a real split dry bath, open Victron 3,000W + 1,200W–1,600W solar hardware, and a Timberline diesel heater with its own 5-gallon tank.",
      "You want to choose your own Class 5+ truck (Ram 5500, Ford F-550/F-600 including the 7.3L gas V8, or Chevy 5500HD/6500HD) and keep your camper when you swap trucks years later.",
    ],
  },
  {
    slug: "winnebago-arka-20z-vs-rugged-mountain-denali-3s",
    leftId: "winnebago-arka-20z",
    rightId: "rugged-mountain-denali-3s",
    category: "crossover-truck",
    shortLabel: "Winnebago ARKA 20Z vs. Rugged Mountain Denali 3S",
    eyebrow: "Zero-Slide Off-Road Capsule vs. Triple-Slide Class 5 Flatbed",
    verdictSummary:
      "This matchup pits two opposite philosophies on the same 19,500-lb Class 5 4x4 weight class: trail articulation and 12-foot-door agility versus residential apartment-sized basecamp comfort. The 2027 Winnebago ARKA 20Z ($331,863–$331,901 base MSRP; ~$298k–$345k street) uses a 4-point torsion-free mount, zero slides, an 11' 9\" height, optional 41-inch Buckstop super singles, and a rear L-track bike bay to travel hard backcountry roads and park inside a 12-foot shop—trading away interior sprawl for a compact wet bath and narrow aisle. The factory-direct Rugged Mountain Denali 3S / 3SC ($99,400 wood / $117,000 composite camper; ~$125k–$160k on a clean used flatbed or ~$195k–$245k on a new Class 5 truck) trades off-camber trail articulation and quick zero-setup stops for three Lippert Schwintek slides opening into 206–250 sq. ft., a kitchen island, theater recliners, a walk-in dry bath, 80 gallons of heated fresh water, and decoupled truck ownership on any 550/5500+ flatbed.",
    chooseLeftWhen: [
      "You move camps frequently, arrive late in winter weather, and refuse to level a truck or clear snow off slide-out roofs before bed.",
      "You want genuine 4-point torsion-free articulation, 41-inch Overland tires, a rear L-track bike garage, and 12-foot RV shop door clearance.",
      "You want a single turnkey Ram 5500 diesel RV invoice with 15,000-lb towing and nationwide Winnebago dealers.",
    ],
    chooseRightWhen: [
      "You spend multi-day stretches parked in camp—especially with family or dogs—and want 206–250 sq. ft. of open floor space, a kitchen island, and a residential dry bath.",
      "You want 80 gallons of heated fresh / 78 gallons gray water and decoupled truck serviceability on any Ram 5500, Ford F-550/F-600 (gas or diesel), or Chevy 5500HD/6500HD flatbed.",
      "You want the $125k–$160k clean used-flatbed entry path (or ~$205k–$245k new-truck composite 3SC path) while keeping $85k–$180k in the bank.",
    ],
  },
  {
    slug: "rugged-mountain-x12-x14-vs-rugged-mountain-denali-3s",
    leftId: "rugged-mountain-x12-x14",
    rightId: "rugged-mountain-denali-3s",
    category: "crossover-truck",
    shortLabel: "Rugged Mountain X12/X14 vs. Denali 3S",
    eyebrow: "Emmett, Idaho Flatbed Civil War: Zero-Slide vs. Triple-Slide",
    verdictSummary:
      "Built side by side in Emmett, Idaho with full RVIA certification, factory-direct pricing, 80 gallons of heated fresh water, residential dry baths, and compatibility with any Class 5+ (550/5500 and above) 9-ft or 11-ft flatbed truck, the Rugged Mountain X12 / X14 ($95,000–$118,000) and Denali 3S / 3SC ($99,400–$117,000) cost virtually identical money—making this purely a travel-style choice. Pick the zero-slide X12C or X14C for run-and-gun backcountry trips where zero slide motors, zero wiper seals, standard Victron MultiPlus 3,000W + 1,200W–1,600W solar, and Timberline diesel hydronic heat shine the moment you put the truck in Park. Pick the triple-slide composite Denali 3SC when multi-day camp livability—206 to 250 square feet, a kitchen island, dual recliners, and elbow room during three-day storms—matters more than sweeping slide roofs and leveling before opening up.",
    chooseLeftWhen: [
      "You move camps often, pull into dark trailheads in snow or wind, and want 100% cabin access immediately with zero slide-out motors or seals to maintain.",
      "You want open Victron MultiPlus 3,000W electrical, 1,200W–1,600W rooftop solar, and a dedicated 5-gallon-tank Timberline diesel hydronic system engineered straight into the X-Series layout.",
      "You prefer the trimmer 11' 9\" floor overhang of the X12 / X12C for maneuverability and heavy towing (or the 14' 0\" X14 / X14C for max zero-slide space).",
    ],
    chooseRightWhen: [
      "You post up for several days at a time and want 206–250 sq. ft. of wide-open living space with a kitchen island and optional dual theater recliners.",
      "You travel with family or large dogs and want genuine walk-around storm-day comfort rather than a single hard-walled aisle.",
      "You are ordering the zero-wood 1.5-inch composite Denali 3SC ($117,000, 4,950 lbs dry) to keep the three Lippert Schwintek slide walls stiff and rot-free, and don't mind disciplined leveling and seal upkeep.",
    ],
  },
];

export const COMPARE_MATCHUP_SLUGS: string[] = COMPARE_MATCHUPS.map(
  (m) => m.slug
);

export function getCompareMatchup(slug: string): CompareMatchupDef | undefined {
  return COMPARE_MATCHUPS.find((m) => m.slug === slug);
}

export function getMatchupsForModel(modelId: string): CompareMatchupDef[] {
  return COMPARE_MATCHUPS.filter(
    (m) => m.leftId === modelId || m.rightId === modelId
  );
}

function formatUsd(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

export function buildMatchupAnalysis(
  matchup: CompareMatchupDef
): MatchupAnalysis | null {
  const leftProfile = COMPARE_PROFILES.find((p) => p.van.id === matchup.leftId);
  const rightProfile = COMPARE_PROFILES.find(
    (p) => p.van.id === matchup.rightId
  );
  if (!leftProfile || !rightProfile) return null;

  const leftTelemetry = getVerifiedTelemetry(matchup.leftId);
  const rightTelemetry = getVerifiedTelemetry(matchup.rightId);
  const leftVan = leftProfile.van;
  const rightVan = rightProfile.van;

  const leftName = formatVanName(leftVan.maker, leftVan.name);
  const rightName = formatVanName(rightVan.maker, rightVan.name);

  // 1. Price delta
  const lPrice = leftTelemetry.priceUsd ?? leftVan.priceFrom;
  const rPrice = rightTelemetry.priceUsd ?? rightVan.priceFrom;
  const priceDiff = Math.abs(lPrice - rPrice);
  const cheaperName = lPrice <= rPrice ? leftName : rightName;
  const pricierName = lPrice <= rPrice ? rightName : leftName;
  const priceHeadline =
    priceDiff === 0
      ? `Tied at ${formatUsd(lPrice)}+`
      : `${cheaperName} starts ${formatUsd(priceDiff)} lower`;
  const priceDetail = `${leftName}: ${leftVan.priceRange} vs. ${rightName}: ${rightVan.priceRange} (verified manufacturer base MSRPs before options).`;

  // 2. Fresh water & bathroom delta
  const lGal = leftTelemetry.freshGal;
  const rGal = rightTelemetry.freshGal;
  let waterHeadline = `${leftTelemetry.freshShort} vs. ${rightTelemetry.freshShort}`;
  if (lGal !== null && rGal !== null) {
    const galDiff = Math.round((Math.abs(lGal - rGal) + Number.EPSILON) * 10) / 10;
    if (galDiff === 0) {
      waterHeadline = `Tied at ${leftTelemetry.freshShort} fresh water`;
    } else {
      const moreWaterName = lGal > rGal ? leftName : rightName;
      waterHeadline = `+${galDiff} gal fresh water on ${moreWaterName}`;
    }
  }
  const waterDetail = `${leftName} carries ${leftTelemetry.freshShort} (${leftVan.bathroom.toLowerCase()}) vs. ${rightName} at ${rightTelemetry.freshShort} (${rightVan.bathroom.toLowerCase()}).`;

  // 3. Battery delta
  const lKwh = leftTelemetry.batteryKwh;
  const rKwh = rightTelemetry.batteryKwh;
  let powerHeadline = `${leftTelemetry.batteryShort} vs. ${rightTelemetry.batteryShort}`;
  if (lKwh !== null && rKwh !== null) {
    const kwhDiff =
      Math.round((Math.abs(lKwh - rKwh) + Number.EPSILON) * 100) / 100;
    if (kwhDiff === 0) {
      powerHeadline = `Matched at ~${lKwh} kWh house energy`;
    } else {
      const morePowerName = lKwh > rKwh ? leftName : rightName;
      powerHeadline = `+${kwhDiff} kWh usable power on ${morePowerName}`;
    }
  }
  const powerDetail = `${leftName}: ${leftProfile.specs.houseBattery.text} vs. ${rightName}: ${rightProfile.specs.houseBattery.text}.`;

  // 4. Body dimensions & shop door clearance
  const dimHeadline = `${leftTelemetry.garageShort} vs. ${rightTelemetry.garageShort}`;
  const dimDetail = `${leftName} (${VEHICLE_TYPE_LABELS[leftVan.vehicleType]}, width: ${leftProfile.specs.exteriorWidth.text}) vs. ${rightName} (${VEHICLE_TYPE_LABELS[rightVan.vehicleType]}, width: ${rightProfile.specs.exteriorWidth.text}).`;

  const deltas: MatchupDeltaCard[] = [
    {
      label: "Starting Price Delta",
      headline: priceHeadline,
      detail: priceDetail,
    },
    {
      label: "Fresh Water & Bath",
      headline: waterHeadline,
      detail: waterDetail,
    },
    {
      label: "Lithium House Power",
      headline: powerHeadline,
      detail: powerDetail,
    },
    {
      label: "Footprint & Door Fit",
      headline: dimHeadline,
      detail: dimDetail,
    },
  ];

  const deltaHeadline = `${priceHeadline} · ${waterHeadline} · ${powerHeadline}`;

  const cheaperShortName =
    lPrice <= rPrice ? shortSerpModelName(leftVan) : shortSerpModelName(rightVan);
  const serpPriceNote =
    priceDiff === 0
      ? `Tied at ${formatUsd(lPrice)}+`
      : `${cheaperShortName} starts ${formatUsd(priceDiff)} lower`;
  const webPageName = `${leftName} vs. ${rightName} (2026): ${leftVan.priceRange} vs. ${rightVan.priceRange} Specs`;
  const seoTitle =
    matchup.shortLabel.length > 44
      ? `${matchup.shortLabel}: Price & Specs | Starry Van`
      : `${matchup.shortLabel} (2026): Price & Specs | Starry Van`;
  const fullSeoDesc = `${matchup.shortLabel}: ${serpPriceNote}, ${leftTelemetry.freshShort} vs. ${rightTelemetry.freshShort} water, ${leftTelemetry.batteryShort} vs. ${rightTelemetry.batteryShort} power & trade-offs.`;
  const seoDescription =
    fullSeoDesc.length <= 165
      ? fullSeoDesc
      : `${matchup.shortLabel}: ${serpPriceNote}, ${leftTelemetry.freshShort} vs. ${rightTelemetry.freshShort} water, power, footprint & trade-offs.`;

  const faqs: MatchupFaq[] = [
    ...(matchup.customFaqs ?? []),
    {
      question: `How much does the ${leftName} cost compared to the ${rightName}?`,
      answer: `Based on verified manufacturer pricing, the ${leftName} starts at ${leftVan.priceRange} (${leftVan.msrp}) while the ${rightName} starts at ${rightVan.priceRange} (${rightVan.msrp})—meaning ${cheaperName} has a ${formatUsd(priceDiff)} lower base starting price than ${pricierName} before dealer options, freight, or aftermarket suspension and lithium upgrades.`,
    },
    {
      question: `Which has more fresh water and a better bathroom: ${leftName} or ${rightName}?`,
      answer: `For fresh water, the ${leftName} holds ${leftProfile.specs.freshWater.text} (gray: ${leftProfile.specs.grayWater.text}) and features a ${leftProfile.specs.bathroomAndToilet.text.toLowerCase()} (${leftProfile.specs.wasteCapacity.text}), whereas the ${rightName} holds ${rightProfile.specs.freshWater.text} (gray: ${rightProfile.specs.grayWater.text}) with a ${rightProfile.specs.bathroomAndToilet.text.toLowerCase()} (${rightProfile.specs.wasteCapacity.text}).`,
    },
    {
      question: `How do off-grid lithium battery and inverter specs compare between the ${leftName} and ${rightName}?`,
      answer: `The ${leftName} ships with ${leftProfile.specs.houseBattery.text} and a ${leftProfile.specs.inverter.text} inverter (${leftProfile.specs.solarAndCharging.text}). The ${rightName} ships with ${rightProfile.specs.houseBattery.text} and a ${rightProfile.specs.inverter.text} inverter (${rightProfile.specs.solarAndCharging.text}).`,
    },
    {
      question: `What are the chassis, drivetrain, and GVWR differences between the ${leftName} and ${rightName}?`,
      answer: `The ${leftName} is built on the ${leftProfile.specs.chassis.text} chassis with ${leftProfile.specs.drivetrain.text} and a GVWR of ${leftProfile.specs.gvwr.text} (off-road rating: ${leftVan.offRoadCapability}). The ${rightName} rides on the ${rightProfile.specs.chassis.text} chassis with ${rightProfile.specs.drivetrain.text} and a GVWR of ${rightProfile.specs.gvwr.text} (off-road rating: ${rightVan.offRoadCapability}).`,
    },
    {
      question: `Will the ${leftName} or ${rightName} fit in a residential garage or 12-foot RV shop door?`,
      answer: `Neither fits a standard 7-to-8-foot residential garage door. The ${leftName} measures ${leftProfile.specs.exteriorLength.text} long, ${leftProfile.specs.exteriorWidth.text} wide, and ${leftProfile.specs.exteriorHeight.text} tall, while the ${rightName} measures ${rightProfile.specs.exteriorLength.text} long, ${rightProfile.specs.exteriorWidth.text} wide, and ${rightProfile.specs.exteriorHeight.text} tall. Always verify loaded roof height including A/C shrouds and racks against a 12-foot RV bay door (or a 14-foot commercial bay door for 12-foot-7-inch Class 5 expedition trucks).`,
    },
  ];

  return {
    matchup,
    leftProfile,
    rightProfile,
    leftTelemetry,
    rightTelemetry,
    leftName,
    rightName,
    seoTitle,
    webPageName,
    seoDescription,
    deltaHeadline,
    deltas,
    faqs,
  };
}
