export interface FAQ {
  question: string;
  answer: string;
}

export interface ContentBlock {
  type:
    | "h2"
    | "h3"
    | "p"
    | "ul"
    | "ol"
    | "callout"
    | "faq-group"
    | "image"
    | "table";
  id?: string;
  heading?: string;
  text?: string;
  items?: string[];
  faqs?: FAQ[];
  src?: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
  headers?: string[];
  rows?: string[][];
}

export interface PostContent {
  slug: string;
  intro: string;
  blocks: ContentBlock[];
  relatedSlugs: string[];
}

export const postContent: Record<string, PostContent> = {
  "diesel-vs-gas-camper-van-dpf-def-mountain-passes": {
    slug: "diesel-vs-gas-camper-van-dpf-def-mountain-passes",
    intro:
      "If you have never owned a modern diesel vehicle, nobody on a dealership lot is going to warn you that using a $200,000 turbo-diesel camper van for 3-mile grocery runs, school drop-offs, and 10-minute gym commutes can trigger five-figure emissions headaches—while driving that exact same diesel across 300-mile interstate stretches and 10,000-foot Western mountain passes delivers effortless low-RPM torque, 16-to-19+ MPG range, superior towing stability, and the strongest resale value in the Class B market. Choosing between turbo-diesel and gasoline is not about which fuel is 'better' in a vacuum; it comes down to matching your real weekly duty cycle to how modern emissions hardware and turbochargers actually work.",
    relatedSlugs: [
      "promaster-vs-sprinter-vs-transit-class-b",
      "best-sprinter-awd-camper-vans",
      "best-transit-based-class-b-vans",
      "best-ram-promaster-class-b-vans",
    ],
    blocks: [
      {
        type: "callout",
        text: "**Author perspective:** I drive a 24' 2\" **2013 Mercedes-Benz Sprinter 3500 170\" EXT Sportsmobile** turbo-diesel based in Post Falls, Idaho. When our Sprinter leaves the 12-foot RV bay, it is almost always warming up properly and running real highway miles across Idaho, Montana, Washington, Utah, or Arizona—the exact duty cycle modern turbo-diesels love. Most expensive diesel horror stories come from buyers who treat a heavy emissions-equipped diesel like a suburban hybrid commuter without understanding **DPF**, **DEF**, and **active regeneration**.",
      },
      {
        type: "h2",
        heading: "Plain-English Diesel 101: What DPF, DEF, and 'Regen' Actually Do",
        text: "Every new diesel Class B van and 4x4 expedition truck sold in North America—including all 11 MY2023+ Mercedes-Benz Sprinter builds in our [verified spec engine](/compare) and heavy-duty 6.7L Cummins or Power Stroke 4x4 trucks—carries two separate exhaust after-treatment systems mandated by federal clean-air standards. First-time buyers constantly mix them up, so separate them clearly:",
      },
      {
        type: "ul",
        heading: "The Three Emissions Terms Every Buyer Must Know",
        items: [
          "**DPF (Diesel Particulate Filter — traps physical soot):** A ceramic honeycomb filter in the exhaust stream that catches microscopic carbon soot particles so the tailpipe blows clean. That trapped soot does not magically vanish—it has to be burned off into microscopic ash at roughly `1,000°F to 1,150°F`.",
          "**Regeneration ('Regen' — burning soot out of the DPF):** On sustained highway drives, exhaust heat naturally burns off soot (**passive regen**). When soot builds up, the engine computer injects extra fuel late in the cycle to superheat the exhaust for `15 to 30 continuous minutes` (**active regen**). If you constantly shut the key off 8 minutes into town errands, active regens abort mid-cycle—clogging the DPF, diluting engine oil with unburned diesel fuel, fouling EGR valves, and eventually triggering limp mode.",
          "**DEF (Diesel Exhaust Fluid — neutralizes NOx gas, separate from soot):** A clear solution of `32.5%` high-purity urea and `67.5%` deionized water stored in a dedicated tank and misted into the Selective Catalytic Reduction (SCR) catalyst to turn nitrogen oxides into harmless nitrogen and water vapor. DEF begins freezing around `12°F (-11°C)` (tanks have electric heaters that thaw once driving, though filler necks can crust if overfilled in deep winter) and degrades if left sitting stagnant in hot sun for over a year. If DEF runs empty or a NOx/DEF level sensor faults, federal rules force an on-dash **'Starts Remaining' countdown** that eventually prevents engine restart until serviced.",
        ],
      },
      {
        type: "h2",
        heading: "How the North American Market Splits: You Cannot Buy a New Gas Sprinter or Diesel Transit",
        text: "Many first-time buyers assume you can check either a 'gas' or 'diesel' option box on any cargo van. In today's North American factory market, **choosing your fuel and choosing your van chassis are practically the same decision**: Mercedes-Benz discontinued the U.S. 2.0L gasoline Sprinter after MY2022 (making every new 2025–2027 Sprinter `100%` 2.0L twin-turbo diesel), while Ford discontinued the 3.2L Power Stroke diesel Transit after MY2019 (making every new Ford Transit AWD and Ram ProMaster `100%` gasoline). Only heavy-duty 4x4 pickup platforms like the Ford F-350 Super Duty ([Supertramp Paragon](/models/supertramp-paragon), [Rossmönster Baja](/models/rossmonster-baja)) let you pick between a `7.3L` gas V8 and a `6.7L` Power Stroke turbo-diesel.",
      },
      {
        type: "table",
        caption:
          "Verified Powertrain Duty-Cycle Matrix Across All 27 StarryVan Class B & 4x4 Models",
        headers: [
          "Powertrain & Chassis",
          "Output & Peak Torque",
          "Short-Trip Town Errands",
          "10,000-Ft Mountain Passes & Towing",
          "Loaded MPG & 5-Yr Resale",
        ],
        rows: [
          [
            "Mercedes Sprinter 2.0L Twin-Turbo Diesel (OM654 AWD)",
            "211 hp · 332 lb-ft @ 1,400 RPM (9G-TRONIC)",
            "Poor if unmitigated (DPF soot loads on cold 10-min drives)",
            "Excellent — twin turbos hold boost at altitude; calm low-RPM pulling; up to 5,000–7,500 lb tow rating",
            "16–19+ MPG highway · Highest Class B resale demand",
          ],
          [
            "Ford Transit 3.5L EcoBoost Twin-Turbo V6 Gas (AWD)",
            "310 hp · 400 lb-ft @ 2,500 RPM (10-speed)",
            "Excellent — zero DPF, zero DEF, fast warm-up on 87/91 octane",
            "Very strong — twin turbochargers compensate for thin 10,000-ft mountain air without diesel emissions gear",
            "12–14.5 MPG highway · Strong AWD resale, 3,000+ Ford service bays",
          ],
          [
            "Ford Transit 3.5L PFDI V6 Naturally Aspirated Gas (AWD)",
            "275 hp · 260 lb-ft @ 4,000 RPM (10-speed)",
            "Excellent — simple port/direct injection gas V6; zero DEF or turbo heat",
            "Moderate — loses ~3% hp per 1,000 ft (~30% down at 10,000 ft); high-RPM downshifts on steep grades",
            "12–14 MPG highway · Easy small-town serviceability",
          ],
          [
            "Ram ProMaster 3.6L Pentastar V6 Gas (FWD)",
            "276 hp · 250 lb-ft @ 4,400 RPM (9-speed)",
            "Excellent — thrives as a second vehicle for daily errands & school runs",
            "Modest — ~30% natural-aspiration altitude loss + FWD weight transfer on steep gravel climbs",
            "12.5–15 MPG highway · Lowest upfront MSRP ($140.5k–$183.8k)",
          ],
          [
            "6.7L Cummins (Ram 5500) / 6.7L Power Stroke (Ford F-350) 4x4",
            "360–500 hp · 800–1,200 lb-ft low-RPM diesel torque",
            "Poor for 2-mile grocery hops (massive oil/coolant thermal mass + DPF)",
            "Unmatched — effortless grade climbing, exhaust braking on steep descents, heavy trailer towing",
            "10–14 MPG (14,000–19,500 lb rigs) · Benchmark expedition resale",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Why Highway Explorers, Mountain-Pass Drivers & Tow Rigs Should Lean Turbo-Diesel",
        text: "When your van spends 85% of its life doing what a camper van is actually built for—rolling out of the driveway for 2-to-8-hour highway stretches, climbing Western passes, and exploring forest roads—**turbo-diesel pays back its higher upfront sticker and slightly pricier pump fuel in four concrete ways**:",
      },
      {
        type: "ol",
        heading: "Four Real-World Advantages of Turbo-Diesel on Road Trips",
        items: [
          "**Low-RPM Torque Over High-Altitude Passes:** Naturally aspirated gasoline V6 engines ([Ram ProMaster](/blog/best-ram-promaster-class-b-vans) `3.6L` and base Transit `3.5L PFDI`) lose roughly **3% of their power for every 1,000 feet of elevation**—meaning a 9,300-lb van crossing 10,600-foot Wolf Creek Pass or 11,158-foot Eisenhower Tunnel is down nearly 30% on power and has to rev at `4,800–5,400 RPM` up the grade. A twin-turbo Sprinter (`332 lb-ft` right off idle at `1,400 RPM`) compresses thin mountain air and pulls the same grade calmly at `2,200–2,800 RPM`.",
          "**25%–35% Better Loaded Fuel Economy & Longer Tank Range:** Pushing a 10-foot-tall brick through 70-mph headwinds drops heavy gas Class B vans and crossovers into the `11–14 MPG` range. Sprinter `2.0L` twin-turbo diesels routinely return `16–19+ MPG` loaded—stretching a 24.5-gallon tank well past `380–440 miles` between remote Western fuel stops.",
          "**Superior Towing & Downhill Thermal Control:** If you tow an enclosed gear trailer, drift boat, side-by-side, or pair of motorcycles, diesel's heavier cooling stack and low-end torque curve keep transmission and oil temperatures stable on long summer climbs.",
          "**Stronger 5-to-10-Year Resale Value:** On the pre-owned Class B market, buyers shopping 60,000-to-120,000-mile overland vans overwhelmingly pay a premium for highway-driven Mercedes-Benz Sprinter AWD diesels ([Winnebago Revel](/models/winnebago-revel), [Storyteller MODE](/models/storyteller-overland-mode), [Remote Vans](/models/remote-vans-t45), [Grech Terreno](/models/grech-terreno)) and Cummins/Power Stroke 4x4 trucks ([GXV HILT](/models/storyteller-gxv-hilt), [Rossmönster Baja](/models/rossmonster-baja)). You pay more on day one, and you recover more when you sell.",
        ],
      },
      {
        type: "callout",
        text: "**The secret high-altitude gas middle ground:** What if you drive 3-mile town errands all week (making diesel DPF clogs a real risk) *and* climb 10,000-foot Colorado or Idaho ski passes on weekends? Look closely at **Ford Transit 3.5L EcoBoost Twin-Turbo Gas AWD** models ([Grand Design Lineage VT](/models/grand-design-lineage-vt), [Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22), [Coachmen Beyond](/models/coachmen-beyond), [Winnebago EKKO 22A](/models/winnebago-ekko-22a), [AEONrv](/models/aeonrv)). Because the EcoBoost V6 is **twin-turbocharged**, its turbos compensate for thin mountain altitude almost like a diesel (`400 lb-ft` of torque) while running regular gasoline with **zero DPF, zero DEF, and 3,000+ small-town Ford dealers**.",
      },
      {
        type: "h2",
        id: "dpf-regen-routine",
        heading: "The Short-Trip Survival Protocol: How to Mix In Highway Regen Drives If You Own a Diesel",
        text: "Plenty of owners buy a Sprinter AWD because they love the layout, ground clearance, and resale—and still need to run occasional short errands around town, commute a few miles to trailheads, or move the van during winter. **Short trips do not ruin a modern diesel as long as you intentionally schedule complete highway DPF regenerations.** Follow this five-step protocol so soot never stacks up:",
      },
      {
        type: "ol",
        heading: "5 Rules for Mixing Short Drives With Healthy DPF Regeneration",
        items: [
          "**Run a 30-to-45-Minute Steady Highway Drive Every 150–250 Short-Trip Miles (or Every 2 Weeks):** An active DPF regeneration cannot start until coolant and exhaust catalysts reach full operating temperature, and the burn cycle itself takes `15 to 25 uninterrupted minutes`. Once every two weeks of town errands, take the van onto an open highway at a steady `55–70 MPH` (above `2,000 RPM`, not stop-and-go traffic) for at least `30–45 continuous minutes`.",
          "**Keep Your Diesel Tank Above 1/4 Full (Critical ECU Lockout Rule):** Most modern diesel ECUs—including Mercedes-Benz Sprinters—**refuse to initiate an active DPF regen when fuel drops into the low-fuel reserve (`< 1/4 tank`)**. Owners who drive around town for weeks on `1/8 tank` unknowingly block every regen opportunity until a check-engine DPF code trips.",
          "**Learn the Signs of an Active Regen—and Finish the Loop Before Shutting Off:** During an active regen you will notice a slightly elevated idle (`~850–900 RPM` instead of `~650 RPM`), a deeper throatier exhaust note, cooling fans running louder, and instant MPG dropping slightly. If you pull into your driveway and hear/see an active regen underway, **take one extra 10-minute highway loop** rather than killing the ignition mid-burn.",
          "**Add an OBD-II DPF Soot Monitor ($160–$350 Insurance):** Mercedes hides DPF soot percentage on many base clusters unless you scroll deep into service menus—or until a warning light trips. Plugging a compact **ScanGauge III** or **Banks iDash** into the OBD-II port shows live `DPF Soot Load %` (`0%–100%`) and `Regen Active ON/OFF` so you know to the minute when a highway burn starts and completes.",
          "**Shorten Oil Intervals to 7,500–10,000 Miles With Strict Low-Ash Oil (`MB 229.52`) + Run Diesel Heaters Hot Monthly:** Short trips increase fuel dilution in engine oil, so never stretch a short-tripped Sprinter to a 20,000-mile oil interval—change it every `7,500–10,000 miles` (or annually) using strictly **MB-Approval 229.52 low-SAPS synthetic oil** (conventional high-ash oil permanently plugs the DPF with non-burnable metallic ash). Bonus rule: run your diesel cabin/water heater (Espar or Timberline) on **max high heat for 30 minutes once a month** so short cycling doesn't carbon-foul its glow screen either.",
        ],
      },
      {
        type: "h2",
        heading: "Bottom-Line Decision Rule: Which Powertrain Fits Your Life?",
        text: "Run your exact travel pattern, chassis preference, pet A/C needs, and budget through our [11-question Find My Van matcher](/find-my-van) or compare any three rigs side by side in our [comparison workbench](/compare):",
      },
      {
        type: "ul",
        heading: "Quick Buyer Match Checklist",
        items: [
          "**Choose Turbo-Diesel** ([Sprinter AWD lineup](/blog/best-sprinter-awd-camper-vans) or 6.7L Cummins/Power Stroke [4x4 trucks](/blog/best-compact-4x4-class-c-rvs)) when your van is a dedicated road-trip machine logging 2+ hour highway legs, crossing high Western mountain passes, towing toys, or maximizing 5-to-10-year resale—and you are happy to run a 35-minute highway regen loop whenever town errands pile up.",
          "**Choose Twin-Turbo EcoBoost Gasoline** ([Ford Transit AWD lineup](/blog/best-transit-based-class-b-vans), [Winnebago EKKO 22A](/models/winnebago-ekko-22a), [AEONrv](/models/aeonrv)) when you want high-altitude turbo mountain power *plus* worry-free 3-mile town errands, zero DEF freeze anxiety, and 3,000+ small-town Ford service bays.",
          "**Choose Naturally Aspirated V6 / V8 Gasoline** ([Ram ProMaster lineup](/blog/best-ram-promaster-class-b-vans) or `7.3L` V8 Ford F-350 [Supertramp Paragon](/models/supertramp-paragon)) when you prioritize mechanical simplicity, short-trip immunity, wide interior living space or heavy-duty 4WD Low range, and straightforward domestic service anywhere on the map.",
        ],
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Why are short trips bad for a diesel Sprinter camper van?",
            answer:
              "Modern diesel engines use a Diesel Particulate Filter (DPF) that traps soot and requires sustained exhaust temperatures around 1,000 to 1,150 degrees Fahrenheit for 15 to 30 continuous minutes to burn that soot clean (regeneration). Constant 5-to-15-minute town errands never let the exhaust get hot enough, causing aborted regens, clogged DPF fault codes, fuel-diluted engine oil, and EGR valve soot buildup.",
          },
          {
            question: "How often should I take a diesel camper van on the highway if I drive short trips?",
            answer:
              "Schedule a 30-to-45-minute uninterrupted highway drive at 55 to 70 MPH every 150 to 250 short-trip miles (or roughly every two weeks of local driving), and keep your diesel tank above one-quarter full so the engine computer does not lock out active DPF regeneration.",
          },
          {
            question: "Can you buy a brand-new gasoline Mercedes-Benz Sprinter or diesel Ford Transit in the U.S.?",
            answer:
              "No. Mercedes-Benz discontinued the U.S. 2.0L gasoline Sprinter after the 2022 model year—every new 2023-and-newer U.S. Sprinter is a 2.0L 4-cylinder turbo-diesel. Conversely, Ford discontinued the North American 3.2L diesel Transit after 2019, so every new Ford Transit AWD and Ram ProMaster camper van runs on gasoline.",
          },
          {
            question: "Which gasoline camper van handles 10,000-foot mountain passes best?",
            answer:
              "The Ford Transit 3.5L EcoBoost Twin-Turbo V6 (310 hp, 400 lb-ft of torque) handles high-altitude mountain passes dramatically better than naturally aspirated gas V6 engines because its twin turbochargers compress thin mountain air—avoiding the ~30% power loss that naturally aspirated engines suffer at 10,000 feet, all without a DPF or DEF system.",
          },
          {
            question: "Do diesel Class B camper vans hold better resale value than gas vans?",
            answer:
              "Yes. While turbo-diesel Sprinter Class B vans cost more upfront than gas Ram ProMaster builds, highway-maintained AWD diesel Sprinters command stronger resale demand and slower percentage depreciation past 60,000 to 100,000 miles—paired with 16 to 19+ MPG loaded highway fuel economy versus 11 to 14 MPG on comparable heavy gas rigs.",
          },
          {
            question: "Does DEF freeze in winter camping, and will it strand the van?",
            answer:
              "Diesel Exhaust Fluid (DEF) begins freezing around 12 degrees Fahrenheit (-11 degrees Celsius), which is normal—every Sprinter and modern diesel truck includes an internal electric DEF tank heater that thaws fluid once the engine runs. Avoid topping the DEF tank to the very brim in sub-zero weather (give it expansion room), use fresh ISO 22241 DEF, and never let the DEF tank run empty to avoid an EPA restart-lockout countdown.",
          },
        ],
      },
    ],
  },
  "best-compact-4x4-class-c-rvs": {
    slug: "best-compact-4x4-class-c-rvs",
    intro:
      "A zero-slide 4x4 Class C crossover exists to solve three hard physical ceilings of a ~79-inch-wide steel Class B cargo van—18-to-37-gallon water tanks, cramped single-room wet baths, and stamped-steel thermal bridges—without taking on the heavy mechanisms and leaky seals of a slide-out campground Class C. Across the eight composite models in our primary-source-verified ledger, the market splits straight down the frame rails: four build onto 9,950-to-11,030-lb AWD cutaway van chassis with no low-range transfer case ($215,551 to ~$260,379), and four bolt torsion-isolated composite habitats onto true two-speed 4x4 heavy-duty pickup truck frames ($199,000 to $505,222, including one currently on production hiatus).",
    relatedSlugs: [
      "best-sprinter-awd-camper-vans",
      "best-transit-based-class-b-vans",
      "best-class-b-vans-for-winter",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    blocks: [
      {
        type: "callout",
        text: "**Editorial scope & author disclosure:** StarryVan deliberately excludes 2WD campground Class Cs with slide-out rooms. We track only **zero-slide AWD composite crossovers and 4x4 bed-delete expedition trucks** that Class B buyers cross-shop when they outgrow cargo-van water, payload, or winter insulation. I own a 24' 2\" **2013 Mercedes-Benz Sprinter 3500 170\" EXT Sportsmobile** stored inside a 12-foot residential RV bay in Post Falls, Idaho; I do not own any of the eight factory crossovers below. Every dimension, tank volume, kWh figure, price conflict, and omitted spec is audited directly from each builder's published datasheets, brochures, and window stickers.",
      },
      {
        type: "h2",
        heading: "The Core Engineering Split: AWD Van Cutaways vs. 2-Speed 4x4 Truck Frames",
        text: "Marketing departments blur the words *AWD*, *4x4*, *B+*, and *Expedition RV* together, so separate the drivetrain physics first. **Group 1 (AWD Cutaway Crossovers)**—the [Winnebago EKKO 22A](/models/winnebago-ekko-22a), [AEONrv](/models/aeonrv), [Winnebago EKKO 23B](/models/winnebago-ekko-23b), and [Tiffin Open Trail 25 AO](/models/tiffin-open-trail-25ao)—start as commercial Ford Transit or Mercedes-Benz Sprinter cab-chassis cutaways. They drive like refined modern vans on 80-mph interstates and walk confidently up snowy ski-area passes and washboard BLM gravel, **but none of the four has a two-speed low-range transfer case (`4-Low`)**. **Group 2 (4x4 Bed-Delete Expedition Trucks)**—the [Supertramp Paragon](/models/supertramp-paragon), [Rossmönster Baja Trail](/models/rossmonster-baja), [Supertramp Megatron](/models/supertramp-megatron), and [Storyteller GXV HILT](/models/storyteller-gxv-hilt)—sit on heavy-duty Ford F-350, Ford F-550, or Class 5 Ram 5500 frames with true mechanical low-range gearing, solid front axles, and frame-flex isolation.",
      },
      {
        type: "table",
        caption:
          "All 8 Verified Zero-Slide 4x4 & AWD Composite Crossovers and Expedition Trucks (Normalized Specs)",
        headers: [
          "Model & Drivetrain Class",
          "Verified Footprint (L × W × H) & GVWR",
          "Fresh / Gray Water & Full Water Weight",
          "Bathroom & Usable House Lithium",
          "Verified Starting Price",
        ],
        rows: [
          [
            "[Winnebago EKKO 22A](/models/winnebago-ekko-22a) · Transit 350HD DRW AWD",
            "23' 0\" × 86.5\" × 10' 6\" · 11,000 lbs GVWR",
            "50 gal fresh (417 lbs) / 51 gal gray",
            "Pivoting dry/wet bath (5 gal cassette) · 320Ah (~4.1 kWh; 640Ah opt)",
            "$215,551+ (Winnebago MSRP)",
          ],
          [
            "[AEONrv](/models/aeonrv) · Transit 350 SRW AWD (EXT DRW opt)",
            "22' 0\" × 84\" × ~10' 0\" · 9,950 lbs GVWR (1,450–1,650 lb pub. OCCC)",
            "59 gal fresh (492 lbs) / 25 gal gray",
            "Wet bath (4.75 gal cassette or Separett) · 5.12 kWh 24V (up to 15.36 kWh)",
            "$229,500+ (Factory direct)",
          ],
          [
            "[Winnebago EKKO 23B](/models/winnebago-ekko-23b) · Sprinter 3500 DRW AWD",
            "24' 6\" × 86.5\" × 10' 11\" · 11,030 lbs GVWR",
            "50 gal fresh (417 lbs) / 51 gal gray",
            "Pivoting dry/wet bath (5 gal cassette) · 320Ah (~4.1 kWh; 630Ah opt)",
            "$250,014+ (Winnebago MSRP)",
          ],
          [
            "[Tiffin Open Trail 25 AO](/models/tiffin-open-trail-25ao) · Sprinter 3500XD DRW AWD",
            "25' 6\" × 84\" × 11' 2\" · 11,030 lbs GVWR",
            "48 gal fresh (400 lbs) / 48 gal gray",
            "Wet bath (4.5 gal cassette) · 310Ah (~4.0 kWh) + 4kW Gen + Victron 3kW",
            "~$260,379+ (Dealer MSRP; no web MSRP)",
          ],
          [
            "[Supertramp Paragon](/models/supertramp-paragon) · Ford F-350 7.3L V8 4x4 (4-Low)",
            "Ext. dims & GVWR not published · 7' 0\" int. height",
            "40 gal fresh (334 lbs) / up to 20 gal gray",
            "Wet bath + garage shower (portable cassette) · 300Ah (~3.84 kWh; 900Ah opt)",
            "$199,000+ (Turnkey truck + habitat)",
          ],
          [
            "[Rossmönster Baja Trail](/models/rossmonster-baja) · Ford F-350 Lariat 4x4 (4-Low)",
            "23' 6\" × 85\" × 9' 11\" lowered pop-top · GVWR not pub.",
            "40 gal fresh (334 lbs) / 11 gal gray",
            "Interior shower w/ cassette (Infinity opt) · 1,000Ah (~12.8 kWh) + 5kW inv.",
            "$384,979+ (Adventure Ready)",
          ],
          [
            "[Supertramp Megatron](/models/supertramp-megatron) · EOG Ford F-550 4x4 [Hiatus]",
            "Ext. dims & GVWR not published (5,000 lb pub. payload · 41\" tires)",
            "Up to 60 gal fresh (500 lbs) / 25 gal gray",
            "Full wet bath · 12V/24V lithium (Ah not published on page)",
            "$495,975+ (Orders paused)",
          ],
          [
            "[Storyteller GXV HILT](/models/storyteller-gxv-hilt) · Ram 5500 Cummins 4x4 (4-Low)",
            "29' 0\" × 96\" × 12' 7\" · 19,500 lbs GVWR (14-ft door req.)",
            "120 gal fresh (1,001 lbs!) / 40 gal gray",
            "28\"×42\" wet/dry bath (4.75 gal cassette) · 16.8 kWh 48V M-Power + 1,325W solar",
            "$505,222 See-Through ($707,311 MSRP)",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Group 1: The 4 AWD Cutaway Crossovers ($215,551 to ~$260,379)",
        text: "If 85% of your miles are highway passes, ski-resort parking lots, and graded national-forest gravel—and you are stepping out of a Class B because you want **48 to 59 gallons of internal water**, a heated gear garage for mountain bikes or skis, and foam-core walls that don't sweat in 10°F weather—this is the sweet spot.",
      },
      {
        type: "h3",
        heading: "Winnebago EKKO 22A ($215,551+): The category benchmark with a pivoting dry bath",
        text: "Built on the 11,000-lb GVWR Ford Transit 350HD AWD dual-rear-wheel cutaway (3.5L EcoBoost V6 gas), the [Winnebago EKKO 22A](/models/winnebago-ekko-22a) actually starts **$46,257 below** Winnebago's own Sprinter Class B [Revel](/models/winnebago-revel) ($261,808+ published MSRP) while carrying 15 extra gallons of fresh water (`50 gal` vs. `35 gal`), a heated pass-through rear bike garage, twin-to-king beds, and a **pivoting-wall dry/wet bath** that swings the sink wall over the 5-gallon cassette toilet so your toilet and vanity stay completely dry while showering ([see EKKO 22A vs. Revel](/compare/winnebago-ekko-22a-vs-winnebago-revel)). **Skip the EKKO 22A if:** you drive narrow, brush-lined single-lane trails where an `86.5-inch` dual-rear-wheel box and rear garage overhang drag or catch branches, or if you want generator-free 48V overnight A/C out of the box (base lithium is `320Ah` / `~4.1 kWh` 12V).",
      },
      {
        type: "h3",
        heading: "AEONrv ($229,500+): Single-rear-wheel lifted Transit AWD, R-15 walls & 59 gal water",
        text: "[AEONrv](/models/aeonrv) attacks the two biggest complaints overland buyers level against the EKKO 22A: dual rear wheels and propane dependence ([compare EKKO 22A vs. AEONrv](/compare/winnebago-ekko-22a-vs-aeonrv)). Built on a lifted **single-rear-wheel (SRW)** Ford Transit 350 AWD cutaway (`22' 0\"` long × `84\"` wide, `9,950-lb` GVWR), AEONrv vacuum-bonds a 100% wood-free, thermal-bridge-free **R-15 closed-cell foam** cabin, eliminates propane entirely with a `24V` Victron electrical bus (`5.12 kWh` standard, expandable to `15.36 kWh` at `+$3,000` per `5.12 kWh` module), carries **`59` gallons of internal fresh water**, and is one of only two models in our entire 27-rig pool to publish transparent payload right on its spec page (`1,450–1,650 lbs` on SRW; up to `2,350 lbs` on the `$239,500` DRW EXT). **Skip AEONrv if:** you rely on a local walk-in RV dealership in every state rather than factory-direct + marine/Victron service centers, or if you want a separate dry toilet wall rather than a single-room wet bath.",
      },
      {
        type: "h3",
        heading: "Winnebago EKKO 23B ($250,014+): Sprinter 3500 AWD diesel torque + optional 5-berth pop-top",
        text: "The [Winnebago EKKO 23B](/models/winnebago-ekko-23b) transplants the EKKO's `50-gallon` fresh tank, heated double-floor basement, heated gear garage, and pivoting dry bath onto the `11,030-lb` GVWR **Mercedes-Benz Sprinter 3500 AWD** 2.0L high-output twin-turbo diesel cutaway, stretching `18` inches longer (`24' 6\"` long × `10' 11\"` tall). With the optional pop-top and generator-delete `630Ah` (`~8.1 kWh`) Lithionics upgrade, it sleeps up to five ([compare EKKO 22A vs. EKKO 23B](/compare/winnebago-ekko-22a-vs-winnebago-ekko-23b)). **Skip the EKKO 23B if:** you don't want diesel DEF/DPF emissions complexity or would rather pocket `$34,463` on the shorter, gas-powered EKKO 22A.",
      },
      {
        type: "h3",
        heading: "Tiffin Open Trail 25 AO (~$260,379+ Dealer MSRP): 84-inch body, 93 cu. ft. storage & Agile RIP option",
        text: "Riding the same `11,030-lb` Sprinter 3500XD AWD diesel cutaway, the MY2027 [Tiffin Open Trail 25 AO](/models/tiffin-open-trail-25ao) stretches to `25' 6\"` long × `11' 2\"` tall while keeping exterior body width down to `7' 0\"` (`84\"`—2.5 inches trimmer than EKKO). Per Tiffin's MY2027 official PDF spec brochure, the `25 AO` carries `48 gal` fresh / `48 gal` gray in-house tanks, a `4.5-gal` Thetford C220 indexable cassette toilet, `93 cu. ft.` of basement storage, `310Ah` (`~4.0 kWh`) Lithionics lithium with a Victron MultiPlus-II `3,000W` inverter, Nations secondary alternator, `4.0 kW` LP generator (or optional `3.2 kW` diesel generator), Starlink Mini prep, and a factory-orderable **Agile Offroad Premium RIP suspension kit** ([compare EKKO 23B vs. Open Trail 25 AO](/compare/winnebago-ekko-23b-vs-tiffin-open-trail-25ao)). **Skip the Open Trail 25 AO if:** `25' 6\"` length and `11' 2\"` height are too large for your driveway or trailheads, or if you dislike opaque RV dealer pricing (Tiffin publishes no MSRP online; window stickers run `~$260k–$270k+`, though lot units frequently discount heavily).",
      },
      {
        type: "h2",
        heading: "Group 2: The 4 True 4x4 Bed-Delete Expedition Trucks ($199,000 to $505,222)",
        text: "When graded gravel turns into deeply rutted two-track ledges, diagonal washouts, and 12,000-foot Colorado shelf roads, unibody van front subframes and cutaway rear overhangs run out of articulation and departure angle. True bed-delete composite trucks solve both—at radically different price tiers.",
      },
      {
        type: "h3",
        heading: "Supertramp Paragon ($199,000+): Turnkey F-350 7.3L V8 4x4 below the price of a Revel",
        text: "The [Supertramp Campers Paragon](/models/supertramp-paragon) is one of the most disruptive value plays in North American overland manufacturing: a **$199,000 turnkey starting price** that *includes* a brand-new Regular Cab Ford F-350 4x4 7.3L Godzilla V8 truck (Extended Cab `+$3,200`, Crew Cab `+$5,100`) mated to a vacuum-infused monocoque composite habitat with a fixed **`7' 0\"` interior standing height**, `40 gal` fresh water, `32\"×26\"` enclosed wet bath, and `300Ah` (`~3.84 kWh`) base lithium expandable to `900Ah` (`+$10,000`). That undercuts a Sprinter Class B [Winnebago Revel](/models/winnebago-revel) (`$261,808+` published MSRP) by `$62,808` while giving you a solid front axle and two-speed `4-Low` transfer case. **Skip the Paragon if:** you require full published exterior dimensions and GVWR figures before ordering—Supertramp currently omits exterior length, width, roof height, and GVWR from its public web spec sheet.",
      },
      {
        type: "h3",
        heading: "Rossmönster Baja Trail ($384,979+): 9' 11\" hard-sided actuating pop-top & 12.8 kWh radiant luxury",
        text: "Built in Longmont, Colorado on a Ford F-350 Lariat 4x4, the [Rossmönster Baja Trail](/models/rossmonster-baja) solves the top-heavy sway of tall expedition boxes with an **actuating hard-sided composite pop-top** that lowers driving height to **`9' 11\"`** (`23' 6\"` long × `85\"` wide)—keeping center of gravity low off-road while opening to `6' 6\"` interior headroom at camp ([compare Paragon vs. Baja Trail](/compare/supertramp-paragon-vs-rossmonster-baja)). Standard spec packs **`1,000Ah` (`~12.8 kWh`)** of lithium, a `5,000W` inverter, `40 gal` fresh water, and **hydronic radiant-floor heating**. **Skip the Baja Trail if:** you refuse to raise/lower a roof in severe sleet or 50-mph desert gusts, or if `$384,979+` overshoots your budget when fixed-roof AWD crossovers cost `$155k` less.",
      },
      {
        type: "h3",
        heading: "Storyteller GXV HILT ($505,222 See-Through) & Supertramp Megatron ($495,975+, Paused): Class 5 Titans",
        text: "Stepping up to `19,500-lb` GVWR **Class 5** commercial chassis (Ram 5500 6.7L Cummins on the [Storyteller GXV HILT](/models/storyteller-gxv-hilt); Elevation Off Grid Ford F-550 on `41-inch` tires on the [Supertramp Megatron](/models/supertramp-megatron)) moves you out of camper-van scale into true expedition trucks ([compare Baja Trail vs. GXV HILT](/compare/rossmonster-baja-vs-storyteller-gxv-hilt)). The GXV HILT pairs LiquidSpring active hydraulic suspension and a carbon/Kevlar vacuum-infused capsule with **`120` gallons of fresh water** (`1,001 lbs` of water alone!), **`16.8 kWh` M-Power 48V lithium**, and `1,325W` of solar. Note that Supertramp's Megatron is currently on **production hiatus (not accepting new orders)** while Supertramp scales Paragon production. **Skip Class 5 trucks if:** you want to park in standard downtown lots (`96\"` wide × `29' 0\"` long on HILT) or store inside a `12-foot` residential RV shop—at **`12' 7\"` tall**, the GXV HILT strictly requires a **14-foot commercial or agricultural bay door**.",
      },
      {
        type: "h2",
        heading: "4 Expensive Brochure Traps to Audit Before You Buy a 4x4 Class C",
        text: "Before signing a buyer's order on any crossover or expedition truck, run these four primary-source checks:",
      },
      {
        type: "ul",
        items: [
          "**Trap 1 — Assuming 'All-Wheel Drive' includes a 4-Low transfer case:** Neither Ford Transit Intelligent AWD (EKKO 22A, AEONrv) nor Mercedes-Benz Sprinter 2.0L AWD (EKKO 23B, Open Trail 25 AO) has low-range gearing. For steep, technical rock ledges requiring 4-Low crawl control, you need a truck-frame build (Paragon, Baja, or custom [Field Van Classic 4x4](/blog/field-van-vs-sportsmobile) E-350 cutaway w/ Atlas II transfer case).",
          "**Trap 2 — The 10-ft, 12-ft & 14-ft Shop Door Trap:** None of these 8 rigs fits a 7–8 ft residential garage. Fixed-roof crossovers (`10' 0\"` to `11' 2\"`) require a **12-ft RV shop door** (even Rossmönster's `9' 11\"` lowered pop-top leaves only `1 inch` under a 10-ft header before driveway apron slope!), and the `12' 7\"` Storyteller GXV HILT crashes into a 12-ft door and demands a **14-ft commercial bay** ([full garage & shop fit guide](/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth)).",
          "**Trap 3 — Full Water Tanks Eat 334 to 1,001 Pounds of Payload:** `50` to `120` gallons sounds effortless until you multiply by `8.34 lbs/gal` (`417 lbs` on EKKO, `492 lbs` on AEONrv, `1,001 lbs` on GXV HILT). Test your exact passenger + water + e-bike weight in our [Real Payload (OCCC) Calculator](/systems/payload-calculator).",
          "**Trap 4 — Window-Sticker MSRP vs. See-Through / Lot Pricing & Warranty Conflicts:** Storyteller's GXV HILT carries a `$707,311.15` window-sticker MSRP alongside a `$505,222` See-Through direct price; Tiffin omits MSRP entirely online while dealers discount heavily off `~$260k+` stickers; and AEONrv's public website shows a documented discrepancy between 3-year and 10-year Victron battery warranty mentions across subpages (confirm exact written battery term on your purchase contract).",
        ],
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "What is the difference between an AWD Class C crossover and a true 4x4 expedition truck?",
            answer: "AWD Class C crossovers like the Winnebago EKKO 22A, EKKO 23B, AEONrv, and Tiffin Open Trail 25 AO build composite cabins onto Ford Transit or Mercedes-Benz Sprinter commercial van cutaways—giving car-like highway manners and automatic all-wheel-drive snow/gravel traction, but zero low-range transfer case (no 4-Low). Expedition trucks like the Supertramp Paragon, Rossmönster Baja Trail, and Storyteller GXV HILT build onto heavy-duty Ford F-350, F-550, or Class 5 Ram 5500 truck frames with solid front axles, two-speed 4WD low-range transfer cases, and torsion-free subframes.",
          },
          {
            question: "Which compact 4x4 or AWD Class C RV has no slide-outs and a dry bath?",
            answer: "The Winnebago EKKO 22A ($215,551+, Ford Transit AWD) and Winnebago EKKO 23B ($250,014+, Sprinter 3500 AWD) both eliminate slide-outs completely and feature a pivoting-wall dry/wet bath that swings the sink wall over the 5-gallon cassette toilet to form an isolated 24-by-30-inch shower stall—keeping the toilet and vanity dry.",
          },
          {
            question: "Which compact AWD Class C RV has the best winter insulation and largest water tank?",
            answer: "Among van-cutaway AWD crossovers, the AEONrv ($229,500+) leads fresh-water capacity at 59 gallons inside a heated, thermal-bridge-free R-15 vacuum-bonded closed-cell foam cabin, followed closely by the Winnebago EKKO 22A and 23B at 50 gallons in a heated double-floor basement and Tiffin Open Trail 25 AO at 48 gallons in-house. Stepping up to Class 5 expedition trucks, the Storyteller GXV HILT carries 120 gallons of internal fresh water.",
          },
          {
            question: "What is the lowest-priced 4x4 composite truck or AWD Class C crossover in 2026?",
            answer: "In our verified ledger, the lowest turnkey starting price is the Supertramp Campers Paragon at $199,000+ (which includes a Regular Cab Ford F-350 7.3L V8 4x4 truck and 7-foot-interior composite habitat with 40 gallons of fresh water). Among van-cutaway AWD crossovers, the Winnebago EKKO 22A starts lowest at $215,551+ manufacturer base MSRP.",
          },
          {
            question: "Will a Winnebago EKKO, AEONrv, or Storyteller GXV HILT fit in a 12-foot RV garage?",
            answer: "The AEONrv (~10 feet tall), Winnebago EKKO 22A (10 feet 6 inches), Winnebago EKKO 23B (10 feet 11 inches), Tiffin Open Trail 25 AO (11 feet 2 inches), and lowered Rossmönster Baja Trail (9 feet 11 inches) clear a 12-foot RV shop door with high-lift tracks, though none clears a standard 7-to-8-foot home garage. At 12 feet 7 inches tall, the Storyteller Overland GXV HILT will NOT clear a 12-foot RV door and requires a 14-foot commercial or agricultural bay door.",
          },
          {
            question: "Is the Supertramp Campers Megatron still available to order?",
            answer: "No. As verified on supertrampcampers.com/megatron/, the Ford F-550-based Supertramp Megatron ($495,975+) is currently on production hiatus and not accepting new customer orders while Supertramp focuses production on the F-350-based Paragon and slide-in truck campers.",
          },
        ],
      },
    ],
  },

  "best-sprinter-awd-camper-vans": {
    slug: "best-sprinter-awd-camper-vans",
    intro:
      "Every new factory Mercedes-Benz Sprinter camper van sold in North America today runs the same 2.0L high-output twin-turbo four-cylinder diesel and 9G-TRONIC automatic—yet the nine verified Sprinter Class B models in our ledger split across two completely different weight and travel classes. Six sit on the nimble 144-inch-wheelbase single-rear-wheel Sprinter 2500 AWD ($174,900 to $261,808 published starting figures, capped at a tight 9,050-lb GVWR), while three stretch onto the 170-inch and 170-inch-extended dual-rear-wheel Sprinter 3500/3500XD (~$236,822 to ~$312,600, 11,030-lb GVWR). Pick the wrong wheelbase or misunderstand that 1,980-lb GVWR gap, and no interior floorplan will fix it.",
    relatedSlugs: [
      "promaster-vs-sprinter-vs-transit-class-b",
      "best-transit-based-class-b-vans",
      "storyteller-overland-mode-suspension",
      "field-van-vs-sportsmobile",
    ],
    blocks: [
      {
        type: "callout",
        text: "**Firsthand Sprinter owner perspective & verification standard:** I own and maintain a **2013 Mercedes-Benz Sprinter 3500 170\" EXT Sportsmobile** (`24' 2\"` bumper-to-bumper, dual rear wheels, upgraded with [Agile Bilstein B6 front coilovers, tuned Fox 2.5 rear shocks, and Method 901 dually wheels](/systems/van-suspension)). Thirteen model years with an extended Sprinter dually teaches you two truths fast: dual rear wheels track noticeably steadier in 40-mph Wyoming crosswinds than single-rear-wheel 2500s, and a 24-foot body overhangs standard parking spaces by four feet. Every specification on the nine factory 2026–2027 models below is audited directly from manufacturer datasheets and window stickers.",
      },
      {
        type: "table",
        caption:
          "All 9 Verified Mercedes-Benz Sprinter Class B Camper Vans Compared (Sorted by Verified Starting Price)",
        headers: [
          "Model & Wheelbase Class",
          "Length × Roof Height & GVWR",
          "Fresh / Gray Water & Bath Setup",
          "Normalized House Power (Usable kWh)",
          "Verified Starting Price",
        ],
        rows: [
          [
            "[Remote Vans T-45 Series](/models/remote-vans-t45) · 144\" 2500 AWD",
            "20' 0\" L · Roof ht not pub. · 9,050 lbs",
            "30 gal fresh / 24 gal heated gray · Stowable Cyber Shower + portable cassette",
            "8.4 kWh 51V Lithionics + 48V DC A/C",
            "$174,900 (Mfr. direct price)",
          ],
          [
            "[Storyteller Classic MODE OG](/models/storyteller-overland-mode) · 144\" 2500 AWD",
            "20' 0\" L × 10' 0\" H · 9,050 lbs",
            "37 gal in-cabin fresh / 24 gal gray · Fold-away Halo shower + 2.6 gal cassette",
            "8.4 kWh M-Power (Lithionics) + aux alt.",
            "$192,206 (See-Through MSRP)",
          ],
          [
            "[Remote Vans Friday Series](/models/remote-vans-friday) · 144\" 2500 AWD",
            "20.8 ft L · Roof ht not pub. · 9,050 lbs",
            "30 gal fresh / 24 gal heated gray · Recirculating Cyber Shower + cartridge",
            "16.8 kWh 51V Lithionics (100% usable)",
            "$194,900 Direct ($272,900 sticker)",
          ],
          [
            "[Remote Vans Oasis Series](/models/remote-vans-oasis) · 144\" 2500 AWD",
            "20' 0\" L · Roof ht not pub. · 9,050 lbs",
            "30 gal fresh / 24 gal heated gray · Cyber Shower + VC 4.3 suspension + Starlink",
            "16.8 kWh 51V Lithionics + Swingarm desk",
            "$224,900 (Mfr. direct price)",
          ],
          [
            "[Coachmen Galleria](/models/coachmen-galleria) · 170\" EXT 3500 DRW",
            "24' 3\" L × 9' 6\" H · 11,030 lbs",
            "26 gal fresh / 24–26 gal gray · Enclosed wet bath (12–26 gal black tank)",
            "330Ah AGM (~2.1 kWh; 640Ah Li opt) · RWD std / AWD opt!",
            "~$236,822+ (Dealer sticker)",
          ],
          [
            "[Remote Vans Aegis Series](/models/remote-vans-aegis) · 144\" 2500 AWD",
            "21.5 ft L · Roof ht not pub. · 9,050 lbs",
            "30 gal fresh / 24 gal heated gray · Cyber Shower + VC 4.3 + full exterior armor",
            "16.8 kWh 51V Lithionics + Starlink",
            "$247,900 Direct ($346,900 sticker)",
          ],
          [
            "[Winnebago Revel 44E](/models/winnebago-revel) · 144\" 2500 AWD",
            "19' 7\" L × 10' 0\" H · 9,050 lbs",
            "35 gal fresh / 21 gal gray · Permanent 31\"×26\" enclosed wet bath (5 gal cassette)",
            "8.4 kWh 51.2V Power MAX (16.8 kWh opt)",
            "$261,808+ (Winnebago MSRP)",
          ],
          [
            "[Grech RV Terreno-ion AWD](/models/grech-terreno) · 170\" 3500XD DRW AWD",
            "22' 10\" L × 10' 1\" H · 11,030 lbs",
            "26 gal fresh / 27 gal gray · Porcelain macerator wet bath (13 gal; all 3 tanks heated)",
            "16.8 kWh 51V Lithionics + VB Air Ride",
            "$290,400+ (Grech base MSRP)",
          ],
          [
            "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx) · 170\" EXT 3500 DRW AWD",
            "24' 9\" L × 9' 9\" H · 11,030 lbs",
            "23 gal fresh / 24 gal gray · Wet bath w/ macerator (11 gal black; fresh/gray heated)",
            "10.3 kWh heated Li (17.2 kWh opt) + Air Ride",
            "~$312,600 (Optioned dealer sticker)",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Class 1: The Six 144-Inch Sprinter 2500 AWD Overland Vans ($174,900 to $261,808)",
        text: "At `19' 7\"` to `21.5 ft` bumper-to-bumper, a 144-inch Sprinter fits a regular grocery-store stall, makes U-turns on narrow Forest Service spurs without three-point drama, and climbs rutted trailhead approaches that would drag a 24-foot extended tail. Within our six verified 144\" dossiers, every buyer decision comes down to **hard-walled wet bath vs. open cabin + water + 51V lithium**:",
      },
      {
        type: "h3",
        heading: "Winnebago Revel ($261,808+ MSRP) vs. Storyteller Classic MODE OG ($192,206)",
        text: "This is the single most cross-shopped rivalry in the Sprinter world ([read our full Revel vs. Storyteller MODE dossier](/compare/winnebago-revel-vs-storyteller-mode)). Both carry `8.4 kWh` of Lithionics-powered lithium and near-identical internal fresh water (`35 gal` on the redesigned Revel `44E` vs. `37 gal` on the MODE) on the identical `9,050-lb` Sprinter 2500 AWD chassis. **Winnebago's Revel** is the *only* 144-inch Sprinter in our verified pool with a **permanent hard-walled `31\"×26\"` enclosed wet bath** and 5-gallon swiveling cassette toilet (note: dealer lot sale prices routinely discount `$40k–$65k+` off Winnebago's `$261,808` published MSRP). **Storyteller's Classic MODE OG** publishes transparent `$192,206` See-Through pricing (`$69,602` below Revel's MSRP), replaces the permanent bathroom closet with a fold-away **Halo interior shower** to keep cabin sightlines wide open, adds GrooveLounge 3–4 traveler seating, and carries **`37` gallons of in-cabin fresh water** (`24 gal` gray vs. Revel's `21 gal` gray). **Skip Revel if** you dislike negotiating steep RV dealer MSRP markups or want open front-to-rear sightlines; **skip MODE if** showering behind a drop-down curtain in the main aisle is a dealbreaker.",
      },
      {
        type: "h3",
        heading: "The 4 Remote Vans Tiers ($174,900 to $247,900 Direct): Double the 51V Lithium + Bundled Upfits",
        text: "Cincinnati-based Remote Vans (represented in the Inland Northwest by [Yozzy Overland in Post Falls, ID](/builders/yozzy-overland)) publishes transparent direct prices alongside higher RVIA window-sticker MSRPs across four 144\" AWD builds, all carrying `30 gal` internal fresh water, `24 gal` heated gray tanks, Rixen hydronic diesel/electric heat, Vanhalla 2-to-4-person swing seating, and a stowable recirculating **Cyber Shower**:",
      },
      {
        type: "ul",
        items: [
          "**[Remote Vans T-45 Series](/models/remote-vans-t45) ($174,900 Direct):** The ONLY brand-new factory Sprinter 144 AWD in our verified ledger under `$175,000`—packing `8.4 kWh` of `51V` Lithionics lithium and a `48V` Nomadic Cooling A/C for `$17,306` less than a Storyteller MODE ([compare T-45 vs. MODE](/compare/remote-vans-t45-vs-storyteller-mode)). *Skip if:* you want Van Compass suspension or front exterior armor included.",
          "**[Remote Vans Friday Series](/models/remote-vans-friday) ($194,900 Direct / $272,900 Window Sticker):** Steps straight up to a massive **`16.8 kWh` 51V Lithionics** bank (`2×` Revel and MODE) under `$195,000` for multi-night off-grid A/C without idling. *Skip if:* you need upgraded rally dampers included off the lot.",
          "**[Remote Vans Oasis Series](/models/remote-vans-oasis) ($224,900 Direct):** Starts `$36,908` below a base Winnebago Revel's published `$261,808` MSRP while including **`16.8 kWh` 51V lithium** (`2×` Revel base), **Van Compass Stage 4.3 suspension**, **Starlink**, and a Swingarm work desk standard—saving `$15,000+` in immediate aftermarket shop bills ([compare Revel vs. Oasis](/compare/winnebago-revel-vs-remote-vans-oasis)). *Skip if:* you require a hard-walled bathroom door.",
          "**[Remote Vans Aegis Series](/models/remote-vans-aegis) ($247,900 Direct / $346,900 Window Sticker):** Adds full overland front bumper/winch/aux-lighting armor, roof rack, ladder, rear carriers, upgraded dual-blower Rixen hydronic heat, and Van Compass Stage 4.3 onto the `16.8 kWh` platform. *Skip if:* heavy exterior armor eats payload margin you need for four adult passengers.",
        ],
      },
      {
        type: "h2",
        heading: "Class 2: The Three 170-Inch Sprinter 3500 DRW Luxury Touring Coaches (~$236,822 to ~$312,600)",
        text: "Moving from a `9,050-lb` Sprinter 2500 to an **`11,030-lb` GVWR Sprinter 3500 / 3500XD dual-rear-wheel (DRW)** chassis buys `1,980 lbs` of extra gross weight capacity, rock-solid crosswind stability, plumbed porcelain/macerator bathrooms, and full rear lounges—in exchange for four rear tires and `22' 10\"` to `24' 9\"` parking lengths:",
      },
      {
        type: "ul",
        items: [
          "**[Grech RV Terreno-ion AWD](/models/grech-terreno) ($290,400+ Base MSRP):** Smartly built on the **non-extended 170\" wheelbase (`22' 10\"` physical length, marketed as `22-ft` Tour class)**—eliminating the tail-dragging rear overhang of `24+ ft` EXT vans while packing **`16.8 kWh` 51V Lithionics**, VB Air Ride rear suspension, Timberline 2.0 diesel hydronic heat, and **12V heating pads on all three tanks** (`26` fresh / `27` gray / `13` black) ([compare Grech Terreno vs. Airstream Interstate](/compare/grech-terreno-vs-airstream-interstate-24glx)). *Skip if:* you want 7–9 day-trip passenger seats.",
          "**[Airstream Interstate 24GLX](/models/airstream-interstate-24glx) (~$312,600 Dealer Sticker):** Full `24' 9\"` `170\" EXT` highway flagship seating up to 9 belted day passengers, with `10.3 kWh` self-heating lithium (`17.2 kWh` optional), heated fresh/gray tanks, Timberline diesel hydronic heat, Air Ride suspension, and a `9' 9\"` roof height. *Skip if:* you camp off pavement or park in urban garages where `24' 9\"` length and low ground clearance scrape.",
          "**[Coachmen Galleria](/models/coachmen-galleria) (~$236,822+ Dealer Sticker):** Four `24' 3\"` `170\" EXT` floorplans (`24A`, `24FL`, `24Q`, `24RB`) offering the lowest entry price into a 170\" Sprinter coach. **Critical trap:** RWD and `330Ah` AGM (`~2.1 kWh`) are standard—**AWD, Polar Package Plus tank heat, and 640Ah Lithionics are paid options**. Verify the build sheet line by line before comparing its price to an AWD-standard Grech or Airstream.",
        ],
      },
      {
        type: "h2",
        heading: "3 Sprinter Engineering Traps Dealers Rarely Mention (Including 2023+ AWD vs. Legacy V6 4x4)",
        text: "Whether you are ordering a new 2026–2027 Sprinter or cross-shopping a used 2020–2022 build on [our Spec Checker](/for-sale#spec-checker), keep three chassis realities straight:",
      },
      {
        type: "ol",
        items: [
          "**2023–Present 2.0L AWD Is NOT the 2015–2022 3.0L V6 Selectable 4x4:** Classified ads constantly label 2024–2026 Sprinters '4x4.' In 2023, Mercedes retired the 3.0L V6 turbo-diesel (`188 hp` / 7-speed / push-button low-range 4x4) and replaced it with the smoother, stronger **2.0L high-output twin-turbo 4-cylinder diesel (`208–211 hp` / `332 lb-ft` / 9-speed automatic)** paired with seamless **torque-on-demand AWD** (up to 50:50 split, zero low-range transfer case). For snow, ice, and steep gravel, the new 2.0L AWD + 9-speed shifts and pulls far better; for slow boulder crawling, neither replaces a 2-speed truck transfer case.",
          "**The 9,050-lb Sprinter 2500 Payload Wall:** Four 185-lb adults (`740 lbs`) + `30–37` gallons of fresh water (`250–309 lbs`) + two e-bikes on a hitch rack (`160 lbs`) + `220 lbs` of food/gear = **`1,370+ lbs`**, which pushes almost every fully armored 144\" Sprinter 2500 over its `9,050-lb` federal GVWR. Run your crew's real math in our [Payload & Wet-Weight Calculator](/systems/payload-calculator) before buying a 4-sleeper 2500.",
          "**Stock Mercedes Struts Wallow Near Max Weight—and Lift Kits Risk 10-Ft Doors:** Heavy high-roof Sprinters rock violently across angled driveway aprons on stock dampers. Models that bundle Van Compass Stage 4.3 (`Oasis`, `Aegis`) or VB Air (`Grech`, `Airstream`) solve this from day one; on stock-damped rigs, budget `$2,800–$5,800` for tuned shocks ([see our Sprinter Suspension Ledger](/systems/van-suspension))—and remember that a 2-inch suspension lift + KO2 tires pushes a `10' 0\"` Revel or MODE right past a 10-foot residential RV door into **12-foot bay territory**.",
        ],
      },
      {
        type: "callout",
        text: "**Outgrowing Cargo-Van Width or Want Custom Layout Authorship?** If you love the Sprinter 3500 AWD diesel powertrain but want `48–50` gallons of fresh water and an `84\"–86.5\"` insulated composite box, compare the [Winnebago EKKO 23B vs. Tiffin Open Trail 25 AO](/compare/winnebago-ekko-23b-vs-tiffin-open-trail-25ao). Prefer a custom 144\" or 170\" Sprinter tailored to your exact bike/ski garage? Read our [Field Van vs. Sportsmobile comparison](/blog/field-van-vs-sportsmobile) and [Pacific Northwest Custom Builders Directory](/builders).",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "What is the best sub-$200,000 Mercedes-Benz Sprinter AWD camper van in 2026?",
            answer: "Three verified Sprinter 144 AWD models start under $200,000: the Remote Vans T-45 Series at $174,900 direct (8.4 kWh 51V Lithionics, 30 gal fresh water, stowable Cyber Shower), the Storyteller Overland Classic MODE OG at $192,206 See-Through MSRP (8.4 kWh M-Power, class-leading 37 gal in-cabin fresh water, interior Halo shower), and the Remote Vans Friday Series at $194,900 direct (doubling lithium capacity to 16.8 kWh 51V).",
          },
          {
            question: "Do 2026 Mercedes-Benz Sprinter AWD camper vans have 4x4 low-range gearing?",
            answer: "No. Since model year 2023, factory Mercedes-Benz Sprinter AWD vans use a 2.0L high-output twin-turbo diesel (208 to 211 hp), 9-speed automatic transmission, and automatic torque-on-demand all-wheel drive without a two-speed low-range transfer case. Only older 2015 to 2022 V6 4x4 Sprinters carried a selectable low-range button.",
          },
          {
            question: "Should I buy a 144-inch Sprinter 2500 or a 170-inch Sprinter 3500 camper van?",
            answer: "Choose the 144-inch Sprinter 2500 AWD (19 feet 7 inches to 21.5 feet long, 9,050-pound GVWR) if you camp on unpaved Forest Service roads, park in standard 20-foot urban spaces, and travel as a couple or light-packing trio. Choose the 170-inch or 170-inch-extended Sprinter 3500/3500XD dual-rear-wheel platform (22 feet to 24 feet 9 inches long, 11,030-pound GVWR) if you prioritize highway crosswind stability, a plumbed porcelain flush bathroom, nearly 2,000 pounds of higher gross weight rating, or multi-passenger lounge seating.",
          },
          {
            question: "Is AWD standard on every factory Sprinter Class B motorhome?",
            answer: "Eight of the nine verified Sprinter Class B models in our ledger include AWD standard (Winnebago Revel, Storyteller MODE, all four Remote Vans tiers, Grech Terreno-ion AWD, and Airstream Interstate 24GLX AWD). The one exception is the Coachmen Galleria, which ships rear-wheel drive standard with AWD as an optional upgrade across all four floor plans.",
          },
          {
            question: "Which Sprinter AWD camper van has a permanent enclosed wet bath?",
            answer: "In the short 144-inch Sprinter 2500 AWD class, the Winnebago Revel ($261,808+ published MSRP) is the only verified model with a permanent hard-walled enclosed wet bath (31 by 26 inches with a 5-gallon cassette toilet), whereas Storyteller MODE and Remote Vans use stowable showers to preserve open cabin space. In the 170-inch Sprinter 3500 class, all three verified models—Grech Terreno, Airstream Interstate 24GLX, and Coachmen Galleria—include permanent enclosed wet baths with plumbed black tanks.",
          },
          {
            question: "Which Sprinter camper vans have 16.8 kWh 51V lithium for overnight off-grid air conditioning?",
            answer: "Four verified Sprinter models include a 16.8 kWh 51V Lithionics battery bank as standard equipment: the Remote Vans Friday ($194,900 direct), Remote Vans Oasis ($224,900 direct), Remote Vans Aegis ($247,900 direct), and the 170-inch Grech RV Terreno-ion AWD ($290,400+ MSRP). The Winnebago Revel (8.4 kWh base) also offers an optional second Power MAX battery to reach 16.8 kWh.",
          },
        ],
      },
    ],
  },

  "best-ram-promaster-class-b-vans": {
    slug: "best-ram-promaster-class-b-vans",
    intro:
      "Every factory Ram ProMaster Class B camper van in North America makes the exact same foundational trade: you give up all-wheel drive altogether—every ProMaster runs a 3.6L Pentastar V6 gasoline engine driving the front wheels on a 159-inch wheelbase—in exchange for the widest cargo box in the Class B segment (~60 inches between wheel wells, wide enough for medium-height adults to sleep crosswise without fiberglass body flares) and starting MSRPs $35,000 to $70,000 below diesel AWD Sprinters. Across our five verified factory ProMaster dossiers ($140,560 to ~$183,783), the brochure traps sit in badge-engineered twins, floorplan-split toilets, and 1990s Dual AGM battery banks hiding behind $150k+ price tags.",
    relatedSlugs: [
      "promaster-vs-sprinter-vs-transit-class-b",
      "best-class-b-vans-under-175k",
      "solis-vs-sequence",
      "revel-vs-travato",
    ],
    blocks: [
      {
        type: "callout",
        text: "**Verification standard:** Every dimension, GVWR, tank split, and electrical baseline across the five Ram ProMaster models below is checked directly against Thor Motor Coach, Winnebago, Coachmen, and Ram Commercial published specifications. Where Coachmen (`Nova`) and Winnebago (`Travato`) omit base MSRPs from their public consumer pages, we label dealer baseline figures openly rather than presenting them as manufacturer MSRPs.",
      },
      {
        type: "table",
        caption:
          "All 5 Verified Ram ProMaster 159\" FWD Class B Camper Vans Side by Side",
        headers: [
          "Model",
          "Length × Height & GVWR",
          "Fresh / Gray Water (Full Water Lbs)",
          "Enclosed Wet Bath & Toilet System",
          "Standard House Battery (Usable kWh) & Price",
        ],
        rows: [
          [
            "[Thor Motor Coach Tellaro](/models/thor-tellaro)",
            "20' 11\" × 9' 6\" · 9,350 lbs",
            "22 gal (20L), 27 gal (20U), 35 gal / 292 lbs (20Y) · 13–28 gal gray",
            "Wet bath · 4.75 gal cassette (20U) or gravity black tank (20L/20Y)",
            "Dual Group 31 AGM (~1.5 kWh usable) · **$140,560+ Mfr. MSRP**",
          ],
          [
            "[Thor Motor Coach Sequence](/models/thor-sequence)",
            "20' 11\" × 9' 6\" · 9,350 lbs",
            "22 gal (20L), 27 gal (20U), 35 gal / 292 lbs (20Y) · 13–28 gal gray",
            "Wet bath · 4.75 gal cassette (20U) or gravity black tank (20L/20Y)",
            "Dual 100Ah AGM (~1.5 kWh; 400Ah Li opt) · **$151,060+ Mfr. MSRP**",
          ],
          [
            "[Winnebago Solis 59P / 59PX](/models/winnebago-solis)",
            "19' 9\" (59P) / 21' 0\" (59PX) × 9' 0\"–9' 5\" · 8,900 / 9,350 lbs",
            "20 gal fresh (167 lbs) / 20 gal gray",
            "Wet bath · Fixed 5 gal swiveling cassette (both 59P & 59PX)",
            "Dual Group 31 AGM (~1.5 kWh; 5 kWh EcoFlow opt) · **$156,254+ Mfr. MSRP**",
          ],
          [
            "[Coachmen Nova](/models/coachmen-nova)",
            "20' 11\" × 9' 4\" · 9,350 lbs",
            "27 gal fresh (225 lbs) / 20–23 gal gray",
            "Fiberglass wet bath · Plumbed flush black tank (19 gal 20C/20D; 10 gal 20RB)",
            "Triple AGM 345Ah (~2.2 kWh usable) + Rockwool R-15 · **~$178,801+ Dealer**",
          ],
          [
            "[Winnebago Travato 59K / 59KL / 59G](/models/winnebago-travato)",
            "21' 0\" × 9' 4\" · 9,350 lbs",
            "18 gal fresh (150 lbs) / 13–14 gal gray",
            "Wet bath · Foot-pedal flush black tank (11 gal 59G; 12 gal 59K/59KL)",
            "**8.4 kWh Lithionics Power Max** (2nd pack opt) · **~$183,783+ Dealer**",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Why the ProMaster Shell Works So Well on Paved Loops (and Where FWD Physics Hit a Wall)",
        text: "Underneath the RV cabinetry, Stellantis's commercial Ram ProMaster gives converters three packaging wins that neither Sprinter nor Transit can match at `$140k–$160k`. First, because the engine, transmission, and driven transaxle all sit up front—with **zero rear driveshaft or rear differential pumpkin** underneath the cargo floor—the load floor sits low to the curb (`6' 3\"` finished standing height inside a compact `9' 0\"–9' 6\"` overall roof height) and leaves clean under-floor space alongside alighter curb weight (~`1,350–1,750 lbs` typical yellow-sticker payload on a `9,350-lb` GVWR 3500; verify in our [Payload Calculator](/systems/payload-calculator)). Second, its nearly vertical walls create **`~60 inches` of width between the wheel wells** (`~12 inches` wider than a Sprinter), letting designers tuck a crosswise bed across the tail so a `20' 11\"` van feels like a 22-foot coach.",
      },
      {
        type: "p",
        text: "Where front-wheel drive hits a hard physics wall is **rearward weight transfer on steep, loose climbs**. On plowed winter interstates with 3PMSF snow-rated tires, FWD tracks predictably because engine mass sits over the front tires. Point that same heavily loaded camper van up a steep, loose washboard gravel Forest Service spur or wet grass campsite, however, and gravity shifts `60%+` of the van's water, batteries, and cabinetry weight onto the *unpowered* rear beam axle—unloading the front tires into wheelspin where an AWD Transit or Sprinter walks up effortlessly ([read our 4x4 vs. FWD traction guide](/blog/4x4-van-is-it-worth-it)).",
      },
      {
        type: "h2",
        heading: "Model-by-Model Verdict & Explicit Dealbreakers Across All 5 ProMasters",
        text: "All five verified ProMaster models include an **enclosed wet bath**—a sharp contrast to adventure Sprinters that omit permanent bathroom walls—yet they target four distinct buyer profiles:",
      },
      {
        type: "h3",
        heading: "1. Thor Tellaro ($140,560+) & Thor Sequence ($151,060+): Corporate twins—buy the discount, not the decal",
        text: "Here is the single biggest money-saving secret in the sub-`$165k` Class B market ([read our Thor Sequence vs. Thor Tellaro dossier](/compare/thor-sequence-vs-thor-tellaro)): Thor Motor Coach builds the [Tellaro](/models/thor-tellaro) and [Sequence](/models/thor-sequence) down the same corporate Ram ProMaster 3500 XT `20' 11\"` platform with identical `9' 6\"` exterior height, `9,350-lb` GVWR, Truma Combi Eco heat, tank heat pads, and identical floorplan geometry (`20L` twin beds, `20A`/`20K` rear sofa/bath, `20U` multi-sleeper, `20Y`). The `$10,500` published base MSRP difference reflects trim packaging and dealer network territories—meaning a Sequence sitting at `22%` off MSRP at Dealer A can beat a Tellaro at `12%` off across town. **Critical floorplan check:** fresh water jumps from `22 gal` (`20L`) to `27 gal` (`20U`) to `35 gal` (`20Y`), and **only the `20U` uses a `4.75-gal` cassette toilet** (`20L` and `20Y` use gravity-flush black tanks). **Skip base AGM units if:** you want to run the roof A/C off-grid—standard Dual Group 31 AGMs deliver only `~1.5 kWh` usable before 50% voltage sag (either option Thor's `400Ah` Re(Li)able lithium or budget `$3,000–$4,500` for an [Epoch 12V 460Ah drop-in lithium retrofit](/systems/off-grid-power-kits)).",
      },
      {
        type: "h3",
        heading: "2. Winnebago Solis 59P ($156,254+): The undisputed 4-sleeper family value king",
        text: "The [Winnebago Solis 59P](/models/winnebago-solis) (`19' 9\"` long × **`9' 0\"` tall**—the lowest exterior roof height in our entire 33-model verified pool because the base `59P` omits a tall rooftop A/C shroud in favor of its standard fiberglass **pop-top sleeping loft**; the `21' 0\"` `59PX` measures `9' 5\"` with A/C and gear space) is purpose-built for families ([compare Solis vs. Sequence](/blog/solis-vs-sequence)). It sleeps **four standard** (two below, two upstairs on FROLI springs), seats up to **six on travel days**, keeps water lines inside the heated envelope, and uses a zero-dump-station **5-gallon swiveling cassette toilet** on every build. **Skip the Solis 59P if:** you camp primarily in humid 95°F Southern summers without opting for air conditioning + Winnebago's optional `5 kWh` EcoFlow lithium kit, or if you want plush luxury cabinetry rather than rugged, hose-out family vinyl.",
      },
      {
        type: "h3",
        heading: "3. Coachmen Nova (~$178,801+ Dealer MSRP): Rockwool R-15 insulation & solid highway touring",
        text: "Where Thor publishes no insulation R-value at all on Sequence or Tellaro, the [Coachmen Nova](/models/coachmen-nova) (`20' 11\"` × `9' 4\"`) publishes **Rockwool R-15 insulation standard**, keeps fresh (`27 gal`) and black tanks (`19 gal` on `20C`/`20D`, `10 gal` on `20RB`) above the floor, and pairs molded fiberglass wet-bath construction with Hardwood cabinetry. **Skip the Coachmen Nova if:** you want modern lithium power included at `~$178.8k`—the standard `345Ah` triple-AGM bank still yields only `~2.2 kWh` usable, and at `$189,560+` you are within `$11,000` of stepping into a **Ford Transit AWD** [Thor Palladium](/models/thor-palladium) with `400Ah` (`~5.1 kWh`) lithium.",
      },
      {
        type: "h3",
        heading: "4. Winnebago Travato (~$183,783+ Dealer Base): The 8.4 kWh lithium pavement tourer",
        text: "The [Winnebago Travato](/models/winnebago-travato) (`21' 0\"` × `9' 4\"`, `59G` corner bed/bath or `59K`/`59KL` twin-bed rear bath) is America's best-selling pavement Class B for good reason—especially in **lithium-equipped Power Max trim (`8.4 kWh` Lithionics**, second pack optional), which gives you genuine generator-free off-grid A/C and alternation charging on a ProMaster platform ([read Revel vs. Travato](/blog/revel-vs-travato)). **Skip the Travato if:** long-boondocking water autonomy is a priority (`18 gallons` of fresh water is the smallest tank in our entire 33-model pool), or if your out-the-door sticker climbs past `$190,000`—because at `$174,900` to `$192,206`, you can buy a brand-new **Mercedes-Benz Sprinter 144 AWD** ([Remote Vans T-45](/models/remote-vans-t45) or [Storyteller MODE](/models/storyteller-overland-mode)) with `30–37` gallons of water and equal `8.4 kWh` lithium!",
      },
      {
        type: "h2",
        heading: "3 ProMaster Buyer Traps to Check Before Signing a Dealer Worksheet",
        text: "Protect your resale value and payload margin with three quick pre-purchase checks:",
      },
      {
        type: "ul",
        items: [
          "**Trap 1 — Paying $185,000+ for FWD When AWD Starts at $174,900–$189,560:** A Ram ProMaster makes tremendous financial sense when negotiated well under `$155,000–$165,000` out the door. Once a heavily optioned ProMaster sticker crosses `$185,000`, cross-shop the AWD [Thor Palladium](/models/thor-palladium) (`$189,560+` Ford Transit AWD w/ wet bath) and [Remote Vans T-45](/models/remote-vans-t45) (`$174,900` Sprinter AWD) before signing.",
          "**Trap 2 — Assuming Dual AGM Batteries Run Off-Grid Air Conditioning:** Two Group 31 AGM batteries (`~200Ah` @ `12V` = `2.4 kWh` gross, **`~1.2–1.5 kWh` usable**) will run a refrigerator, LED lights, and Truma furnace fan overnight, **never** a rooftop air conditioner. Use our [48V & 12V Power Sizer](/systems/off-grid-power-kits) to budget a heated LiFePO4 upgrade if buying an AGM base rig.",
          "**Trap 3 — Rear Axle Sag & Crosswind Push:** While lighter than a Sprinter, a loaded `21-foot` ProMaster 3500 still rides close to its rear leaf bump stops with full tanks and hitch bikes; progressive [SumoSprings + heavy-duty Koni/Bilstein dampers](/systems/van-suspension) (`~$1,200–$2,400`) dramatically tighten highway lane changes.",
        ],
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Does Ram make an AWD or 4x4 ProMaster camper van in 2026 or 2027?",
            answer: "No. Every Ram ProMaster sold in North America—including all five verified factory Class B models (Thor Tellaro, Thor Sequence, Winnebago Solis, Coachmen Nova, and Winnebago Travato)—is front-wheel drive only, powered by Ram's 3.6L Pentastar V6 gasoline engine. Buyers requiring factory all-wheel drive must step into a Ford Transit AWD or Mercedes-Benz Sprinter AWD.",
          },
          {
            question: "What is the real difference between the Thor Sequence and Thor Tellaro?",
            answer: "Structurally and mechanically, they are corporate twins built by Thor Motor Coach on the same 20-foot-11-inch Ram ProMaster 3500 High Roof chassis (9,350-pound GVWR, 9-foot-6-inch height, Dual AGM base batteries, Truma Combi Eco heat, and matching 20A/20L/20U/20Y floorplan geometry). Tellaro carries a $140,560+ published base MSRP versus $151,060+ on Sequence; differences are primarily interior cabinetry colorways, trim bundles, and dealer territories—so shop out-the-door lot discounts across both.",
          },
          {
            question: "Which Ram ProMaster Class B camper van sleeps four people?",
            answer: "The Winnebago Solis 59P ($156,254+ MSRP) and 59PX include a standard fiberglass pop-top roof loft that sleeps four (two upstairs, two below) and seats up to six on travel days. The Thor Tellaro, Thor Sequence, and Coachmen Nova sleep two in standard high-roof trim and sleep four when ordered with their optional factory pop-top Sky Bunk.",
          },
          {
            question: "Which Ram ProMaster Class B van has the best factory lithium battery system?",
            answer: "The Winnebago Travato in Power Max lithium configuration (~$183,783+ dealer baseline) leads factory ProMaster electrical capacity with an 8.4 kWh Lithionics lithium system (expandable with an optional second pack) capable of generator-free off-grid air conditioning. Winnebago Solis offers an optional 5 kWh Winnebago x EcoFlow lithium upgrade, and Thor Sequence/Tellaro offer an optional 400Ah (~5.1 kWh) Re(Li)able lithium package over their standard Dual AGM batteries.",
          },
          {
            question: "Why do tall or broad-shouldered sleepers like the Ram ProMaster cargo box?",
            answer: "Because the Ram ProMaster has the squarest sidewalls in the Class B market—roughly 60 inches between the wheel wells and over 75 inches at mattress height, compared to ~48 inches between wheel wells in a Mercedes-Benz Sprinter—converters can orient beds crosswise across the back of the van without needing aftermarket fiberglass body flares.",
          },
          {
            question: "Which Ram ProMaster camper vans use a cassette toilet instead of a black tank?",
            answer: "The Winnebago Solis uses a 5-gallon swiveling cassette toilet on every floor plan (both 59P and 59PX) with zero black-water tank. On the Thor Tellaro and Thor Sequence, toilet architecture splits by floor plan: only the 20U floor plan uses a 4.75-gallon cassette toilet, while the 20L and 20Y use gravity-flush black tanks. Both the Winnebago Travato and Coachmen Nova use plumbed flush black tanks on all floor plans.",
          },
        ],
      },
    ],
  },

  "field-van-vs-sportsmobile": {
    slug: "field-van-vs-sportsmobile",
    intro:
      "Field Van and Sportsmobile builds look unmistakably related because Field Van operated for 31 years (1989–2020) as Sportsmobile West, the Fresno, California West Coast licensee of Sportsmobile, before concluding its license and launching independently as Field Van in July 2021. Today they are two completely separate companies with zero shared ownership, different shop footprints, different ways of quoting prices, different Ford E-350 Classic 4x4 policies, and materially different warranty contracts. Every specification, address, price, and warranty rule below was verified directly against fieldvan.com, Field Van's MY2026 SHYFT window stickers, Field Van's written Limited Warranty Policy PDF, and sportsmobile.com on December 3, 2026.",
    relatedSlugs: [
      "sportsmobile-review",
      "sportsmobile-vs-factory-class-b",
      "off-grid-power-systems-class-b",
    ],
    blocks: [
      {
        type: "callout",
        text: "Author disclosure: I own a 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile (bought as the second owner with 54,000 miles and driven for thirteen model years with zero conversion failures). I have no personal ownership or shop experience with Field Van—every Field Van specification, price, and warranty rule below is audited directly from Field Van's published web pages, MY2026 window stickers, and written Limited Warranty Policy PDF on December 3, 2026. Where I do add personal perspective, it is from owning a pre-owned Sportsmobile and working directly with the crew at Sportsmobile Southwest when I lived in the Phoenix area.",
      },
      {
        type: "h2",
        heading: "How did Sportsmobile West become Field Van?",
        text: "To understand why pre-2021 classified ads and forum threads constantly conflate the two brands, look at the timeline. Sportsmobile was founded in 1961 in El Paso, Texas by Charles and Curtis Borskey (originally as Sportswagon), moved to Indiana in 1964 under the Sportsmobile name, opened its Huntington, Indiana factory in 1976, and opened Austin, Texas in 1984—completing more than 10,000 conversions over six decades. In 1989, Alan and Liz Feld opened Sportsmobile West in Fresno, California as Sportsmobile's independent West Coast licensee.",
      },
      {
        type: "p",
        text: "In September 2020, when that licensing agreement reached expiration, the Feld family elected not to renew and to move forward independently. Led by President Jonathan (Jonny) Feld, the 75-plus-employee Fresno factory at 3631 S Bagley Ave officially launched under the Field Van name in July 2021 (Field Van's written Limited Warranty Policy PDF carries V 1.0 · 2021-07-01) and simultaneously opened a second showroom and service center in Reno, Nevada at 2355 Market St. That split explains why 2017–2020 California vans badged Sportsmobile were built by the Feld family's Fresno shop (now Field Van), whereas Indiana and Texas builds came out of Sportsmobile's own plants—and why the two companies today have zero shared ownership.",
      },
      {
        type: "h2",
        heading: "Head-to-Head Ledger: Field Van vs. Sportsmobile (Verified Dec 2026)",
        text: "Every figure in the comparison table below traces directly to each converter's primary documentation checked on December 3, 2026:",
      },
      {
        type: "table",
        caption:
          "Field Van vs. Sportsmobile — Verified Lineage, Locations, Chassis, Pricing & Warranty Ledger (Dec 3, 2026)",
        headers: [
          "Attribute",
          "Field Van (Fresno & Reno)",
          "Sportsmobile (IN, TX & AZ)",
        ],
        rows: [
          [
            "Corporate Lineage",
            "Founded 1989 as Sportsmobile West (Feld family); independent as Field Van since July 2021",
            "Founded 1961 by Charles & Curtis Borskey; continuous Sportsmobile brand since 1964",
          ],
          [
            "Active Shop Locations",
            "Fresno, CA (3631 S Bagley Ave — HQ/Factory/Service) & Reno, NV (2355 Market St — Showroom/Service)",
            "Huntington, IN (250 Court St), Austin, TX (9805 Gray Blvd — Principal Office) & Gold Canyon, AZ (5818 S Kings Ranch Rd — Sportsmobile Southwest)",
          ],
          [
            "Sales Model",
            "Factory-direct in CA & NV + external dealer launch for SHYFT (Warner Vans in West Valley City, UT) + spec/demo units",
            "Strictly 100% factory-direct at IN, TX & AZ (zero third-party dealers) + small New Stock & consignment pre-owned",
          ],
          [
            "Modern Van Chassis",
            "Sprinter (144\", 170\", 170\" EXT, incl. eSprinter), Ford Transit, Ram ProMaster, Chevy Express / GMC Savana, Mercedes Metris; converts customer vans back to MY1997",
            "Sprinter (144\" RB, 170\" EB/LB), Ford Transit (regular/extended/long + Trail Ready), Ram ProMaster, Chevy Express 4x4",
          ],
          [
            "Ford E-Series Cutaway Classic 4x4",
            "Actively published & built (Ford Classic 4x4 & FAV on E-350 7.3L V8 cutaway w/ custom fiberglass body, 6\" lift, Dynatrac ProRock 60, Atlas II transfer case, ARB front locker, Fox shocks)",
            "Absent from current published lineup on sportsmobile.com (launched 2015; contact shop directly regarding special orders)",
          ],
          [
            "Layout Architecture",
            "6 named series (SHYFT, Summit, Tide, Canyon, Meadow, FAV) + blank-canvas Range Series custom program w/ dedicated project manager",
            "Numbered body-code library (RB-50, EB-110S, etc.) + DYO (Design Your Own) custom floor plans with no revision fee",
          ],
          [
            "Published Complete / Conversion Pricing",
            "MY2026 SHYFT Nationwide Transparent Price: $192,950 (Transit 148 T350 AWD, $248,075 MSRP) & $199,950 (Sprinter 144 2500 AWD, $257,075 MSRP); spec builds on lot $154,195–$263,000",
            "Conversion-only ranges: $50,000 base 144 2WD, $77,000 equipped AWD, $75k–$120k (Sprinter/ProMaster), $80k–$125k (Transit) + chassis; worked Sprinter EB AWD complete example $164,400 (pictured builds $145k–$190k)",
          ],
          [
            "Standalone Pop-Top Pricing",
            "$14,000 electric pop-top (most vans) / $14,500 (ProMaster 136\" Low Roof) + $725 bed, $575 crossbars, $1,500 Raptor Liner (2–3 day install)",
            "Starts at $13,000 installed (manual or electric dual U-tube Penthouse Pop Top w/ bed, 200-lb rack rating)",
          ],
          [
            "Conversion Warranty",
            "5 years (60 months) / Unlimited Miles transferable retail workmanship warranty (drops to 12 months for LLC/business/full-time residential use; 36 mo / 36k mi on 4x4 conversion)",
            "3 years / 36,000 miles on conversion craftsmanship + Lifetime Leak Warranty on Penthouse fiberglass pop-top",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Why their builds look similar—and where Field Van pushes further into modular & overland options",
        text: "Step inside a late-model Field Van and a classic Sportsmobile and the shared structural DNA jumps right out. Both use heavy-gauge steel roof reinforcement around pop-top cutouts rather than relying on thin cargo sheet metal. Both bolt cabinetry directly into structural wall ribs instead of stapling luan panels together, favor forward or doorway galleys paired with opposing or gaucho lounge benches, and deliberately rely on serviceable off-the-shelf marine and RV components—Victron inverters and chargers, Isotherm refrigerators, and Elwell Timberline or hydronic diesel heating—rather than locking owners into proprietary multiplex touchscreens that fail five years out.",
      },
      {
        type: "image",
        src: "/images/sportsmobile-interior-door.jpg",
        alt: "Inside Mark Abplanalp's 2013 Sportsmobile Sprinter 170 EXT from the sliding door showing the forward galley on the left, lounge bench opposite, and rear bed",
        caption:
          "Shared structural DNA in the author's 2013 Sportsmobile EB 170: doorway galley, bolted cabinetry, serviceable off-the-shelf RV components, and zero conversion failures after 13 model years.",
      },
      {
        type: "p",
        text: "Where the two companies diverge today is product strategy. Sportsmobile sticks closely to its proven custom-middle formula: start from a numbered body-code plan (RB, EB, or LB), customize cabinetry and systems through its DYO (Design Your Own) drafting process with no design-revision fee, and scale electrical from a 200Ah AGM baseline up to 24V/48V lithium banks (up to 1,600Ah) and roughly 500W of solar—a sizing tradeoff you can benchmark directly in our [48V & 12V Off-Grid Power Kits Sizer](/systems/off-grid-power-kits).",
      },
      {
        type: "p",
        text: "Field Van, by contrast, has expanded into six named lifestyle series plus heavy overland fabrication. Its flagship MY2026 SHYFT pairs FMVSS-tested sliding and layflat bench seating for up to seven passengers (sleeping up to five with a painted electric pop-top) with 324Ah (~4.15 kWh) of Expion360 12.8V lithium, a Victron 3,000W MultiPlus inverter/charger with Ekrano GX monitoring, 21 gallons of fresh water and 14 gallons of gray water, Timberline diesel heat and hot water, Aluminess side steps and ladder, and BFGoodrich KO3 tires. Alongside SHYFT sit the Summit Series (the short-wheelbase S1 bestseller and 170 dually bath S3), Tide (removable seats and beds for cargo-to-camper switching), Canyon (center aisle plus side couch), Meadow (enclosed-bath touring), the E-350 cutaway FAV and Ford Classic 4x4, and the blank-canvas Range Series with a dedicated project manager. Field Van's service bay also explicitly upfits outside rigs—including Winnebago Revels, Storyteller MODEs, and DIY builds—with exterior armor and suspension upgrades (compare aftermarket ride packages in our [Van Suspension & Anti-Sway Ledger](/systems/van-suspension)).",
      },
      {
        type: "h2",
        heading: "How Pricing Actually Compares: Conversion-Only vs. Transparent Window Stickers",
        text: "The easiest way to misread Field Van vs. Sportsmobile pricing is comparing a conversion-only quote against a complete turnkey window sticker. Sportsmobile leads with conversion-only pricing excluding the base vehicle and TT&L: $50,000 for a base 144 2WD conversion, $77,000 for an equipped AWD conversion, and stated conversion bands of $75,000–$120,000 on Sprinter or ProMaster and $80,000–$125,000 on Ford Transit. On its worked complete Sprinter EB High-Roof AWD example ($78,400 van + $78,500 EB-110S conversion + $7,500 options), the turnkey total comes to $164,400 before tax, title, and license, with pictured complete builds spanning $145,000 (ProMaster) to $190,000 (Sprinter 170).",
      },
      {
        type: "p",
        text: "Field Van publishes turnkey Nationwide Transparent Pricing on its official MY2026 SHYFT window stickers (destination included): $192,950 on the Ford Transit 148 T350 AWD (against a $248,075 MSRP) and $199,950 on the Mercedes-Benz Sprinter 144 2500 AWD (against a $257,075 MSRP). Its VIN-specific spec and demo inventory spans from $154,195 (Tide 2 144 4x4 pop-top) up to $214,995–$263,000 for loaded Sprinter 3500XD dually Summit S3 builds, while custom Range Series and Ford Classic 4x4 projects are quoted individually. Set both alongside factory AWD Class B rivals in our [side-by-side comparison tool](/compare): the [Remote Vans T-45](/models/remote-vans-t45) starts at $174,900 direct, the [Storyteller Classic MODE OG](/models/storyteller-overland-mode) at $192,206, the [Grand Design Lineage Series VT](/models/grand-design-lineage-vt) at $208,813 (sleeps four with optional LVT1-POP), and the [Winnebago Revel](/models/winnebago-revel) at $261,808 published MSRP (frequently discounted on dealer lots). Once you add the van to a Sportsmobile conversion, both converters land squarely in the same $165k–$245k band as upper-tier factory AWD coaches.",
      },
      {
        type: "h2",
        heading: "Warranty Fine Print & Second-Owner Support (Including My Experience at Sportsmobile Southwest)",
        text: "Paper warranty headlines only tell half the story—read the actual clauses before signing a deposit, especially if you register vehicles in an LLC or plan to buy used.",
      },
      {
        type: "ul",
        heading: "Field Van vs. Sportsmobile written warranty differences",
        items: [
          "Field Van 5-Year / Unlimited-Mile Retail Workmanship Warranty (Field-Van-Warranty-Policy.pdf): Longer headline duration (60 months, zero mileage cap) and formally transferable to a second owner via Field Van's written Warranty Transfer Form.",
          "Field Van LLC, Business Tax Deduction & Full-Time Clause (Pages 5–6): If the van is purchased, registered, or titled in an LLC, corporation, or partnership (including Montana LLC registrations), used for residential, full-time, commercial, or rental purposes, or claimed as a business tax deduction, coverage drops from 60 months to 12 months (unlimited miles).",
          "Field Van 4x4 Conversion & Claim Rules (Page 6): Field Van's proprietary 4x4 conversion system carries 36 months / 36,000 miles (whichever comes first). Buyers must return the Customer Performance Checkout within 10 days of delivery, report defects within 10 days of discovery, and cover transport costs to Fresno, CA (or an authorized center); batteries, furnaces, refrigerators, and awnings carry their own OEM component warranties.",
          "Sportsmobile 3-Year / 36,000-Mile Warranty + Lifetime Penthouse Leak Warranty (sportsmobile.com/faqs/): Shorter general conversion term (3 years / 36,000 miles), but pairs it with a Lifetime Warranty Against Leaks on the fiberglass Penthouse Pop Top—a standout protection on a cut-roof camper.",
        ],
      },
      {
        type: "image",
        src: "/images/suspension/sprinter-3500-after-agile-coilover-method-901-golden-hour.webp",
        alt: "Mark Abplanalp's pre-owned 2013 Mercedes-Benz Sprinter 3500 170 EXT Sportsmobile at golden hour after suspension and Method 901 wheel upgrades",
        caption:
          "Long-term second-owner ownership: Mark's 2013 Sprinter 3500 EXT Sportsmobile (bought pre-owned at 54,000 miles) supported by the welcoming crew at Sportsmobile Southwest in Gold Canyon, AZ.",
      },
      {
        type: "p",
        text: "Because so many shoppers search for pre-owned Sportsmobiles or Field Vans on the used market, how a shop treats a second owner after the original warranty expires matters as much as the paper contract. I bought my 2013 Sprinter 170 EXT Sportsmobile pre-owned with 54,000 miles. When I lived in the Phoenix area, I dealt directly with the crew at Sportsmobile Southwest in Gold Canyon, Arizona. Even though I hadn't ordered a new build from them, they were consistently welcoming, generous with technical guidance, and happy to answer every question I brought them. I have not used Field Van's service departments in Fresno or Reno personally, so I cannot report firsthand shop-floor interactions there—what Field Van does publish on its Owners page is a formal online Service Ticket portal, downloadable Owner's Manual, and a formal Ownership and Warranty Transfer process.",
      },
      {
        type: "h2",
        heading: "Which Shop Fits Your Build? (Geography, Platform & Use Case)",
        text: "Because both converters build structurally sound, serviceable campers rather than stapled showroom trailers, the smartest way to choose is by geography, chassis requirement, seating count, and registration structure.",
      },
      {
        type: "ul",
        heading: "When Field Van makes the strongest case",
        items: [
          "West Coast, Sierra, and Mountain West buyers closest to Fresno, CA, Reno, NV, or the SHYFT dealer launch at Warner Vans in West Valley City, UT",
          "Families needing crash-tested 7-passenger seating and 5-person sleeping in the SHYFT at a published $192,950–$199,950 turnkey window sticker",
          "Hardcore overland buyers who specifically want a new Ford E-350 7.3L V8 Cutaway Classic 4x4 or FAV with Dynatrac ProRock 60 solid axles and an Atlas II transfer case",
          "Owners converting an older van (Field Van converts customer vans back to MY1997 and Mercedes Metris platforms) or recreational private-name drivers logging heavy annual mileage who maximize the 5-year / unlimited-mile workmanship term",
        ],
      },
      {
        type: "ul",
        heading: "When Sportsmobile makes the strongest case",
        items: [
          "Midwest, South, and Southwest buyers closest to Huntington, IN, Austin, TX, or Sportsmobile Southwest in Gold Canyon, AZ",
          "Buyers who prefer transparent conversion-only pricing ($50,000 base / $77,000 AWD conversion) and zero revision fees in a DYO floor plan",
          "Pop-top shoppers prioritizing Sportsmobile's Lifetime Leak Warranty on the manual or electric Penthouse Pop Top ($13,000+ installed standalone)",
          "Buyers registering their van in an LLC or planning full-time travel, where Sportsmobile's 3-year / 36,000-mile conversion warranty avoids a drop to 12-month commercial coverage",
        ],
      },
      {
        type: "p",
        text: "Shopping in Idaho, Washington, or Oregon and weighing both California/Arizona converters against local shops? Compare eight verified regional custom outfitters in our [Pacific Northwest Custom Builders Directory](/builders) (including Yozzy Overland, Outside Van, and Benchmark Vehicles), benchmark turnkey rigs in our [Verified Vans For Sale marketplace](/for-sale), or run all 19 verified factory AWD and FWD models side by side in our [Comparison Workbench](/compare).",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Are Field Van and Sportsmobile the same company?",
            answer:
              "No. Field Van operated for 31 years (1989–2020) as Sportsmobile West, the Fresno, California licensee owned by the Feld family. When that licensing agreement expired in September 2020, the Feld family elected not to renew and launched independently as Field Van in July 2021. Today the two companies have zero shared ownership.",
          },
          {
            question: "Where are Field Van and Sportsmobile located today?",
            answer:
              "Field Van operates its headquarters, factory, and service center in Fresno, California (3631 S Bagley Ave) and a showroom and service center in Reno, Nevada (2355 Market St), plus an external SHYFT dealer partnership with Warner Vans in West Valley City, Utah. Sportsmobile operates strictly factory-direct from Huntington, Indiana (250 Court St), Austin, Texas (9805 Gray Blvd), and Gold Canyon, Arizona (5818 S Kings Ranch Rd — Sportsmobile Southwest).",
          },
          {
            question: "How much does a Field Van cost compared to a Sportsmobile?",
            answer:
              "Field Van publishes MY2026 SHYFT turnkey Nationwide Transparent Prices of $192,950 on a Ford Transit 148 T350 AWD ($248,075 MSRP) and $199,950 on a Sprinter 144 2500 AWD ($257,075 MSRP), with spec builds on lot ranging $154,195 to $263,000. Sportsmobile quotes conversion-only bands of $50,000 base 2WD, $77,000 equipped AWD, and $75,000–$125,000 before the van; its worked complete Sprinter EB AWD example totals $164,400 plus TT&L, with pictured complete builds from $145,000 to $190,000. Standalone pop-tops start at $13,000 at Sportsmobile and $14,000–$14,500 at Field Van.",
          },
          {
            question: "Who still builds the Ford E-Series Classic 4x4 camper van?",
            answer:
              "Field Van actively publishes and builds the Ford Classic 4x4 and FAV on the Ford E-350 7.3L V8 cutaway chassis with a custom fiberglass body, 6-inch lift, Dynatrac ProRock 60 axle, Atlas II transfer case, ARB front locker, and Fox shocks. On sportsmobile.com, the Classic 4x4 is absent from the current published lineup (buyers must contact Sportsmobile directly regarding special orders).",
          },
          {
            question: "How do Field Van's 5-year warranty and Sportsmobile's 3-year warranty differ in the fine print?",
            answer:
              "Field Van's written Limited Warranty Policy covers 5 years (60 months) / unlimited miles for private recreational buyers and is formally transferable, but drops to 12 months if the van is titled in an LLC or business, used full-time/residentially, or claimed as a business tax deduction—and its 4x4 conversion carries 36 months / 36,000 miles. Sportsmobile covers conversions for 3 years / 36,000 miles and adds a Lifetime Leak Warranty on its Penthouse fiberglass pop-top.",
          },
          {
            question: "Do Sportsmobile and Field Van support second-hand / pre-owned owners?",
            answer:
              "Yes. Author Mark Abplanalp bought his 2013 Sprinter 170 EXT Sportsmobile as the second owner with 54,000 miles and experienced welcoming, generous support from the Sportsmobile Southwest crew in Gold Canyon, Arizona. While the author has no firsthand shop experience with Field Van, Field Van publishes a formal online Service Ticket portal, Owner's Manual, and official Ownership & Warranty Transfer form on fieldvan.com.",
          },
        ],
      },
    ],
  },
  "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth": {
    slug: "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    intro:
      "Every week a prospective Class B buyer asks some version of the same question: *'It's just a van—can I park it inside my home garage so HOA rules, hail, and winter winterizing disappear?'* For a standard residential garage with a `7-foot` (`84-inch`) or `8-foot` (`96-inch`) sectional door, the answer across every high-roof Class B motorhome in our verified pool is an immediate, unforgiving **no**. Even purpose-built 'RV garages' routinely ambush Sprinter and ProMaster owners in two places brochures never mention: `10-foot` doors that clip rooftop air-conditioner shrouds when backing across an angled driveway apron, and nominal `'30-foot'` builder floor-plan callouts that shrink to barely `26 feet` of clear interior depth once concrete stem walls, 2x6 framing, and overhead door tracks take their cut. On December 1, 2026, I backed my own **`24 ft 2 in` `2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile`** into two newly completed residential RV shop bays to document exact roof, track, width, depth, `50A` shore-power, and heated winter-storage math.",
    relatedSlugs: [
      "off-grid-power-systems-class-b",
      "best-class-b-vans-for-winter",
      "sportsmobile-vs-factory-class-b",
      "cost-of-owning-a-class-b-van",
    ],
    blocks: [
      {
        type: "callout",
        text: "The three-number garage rule for Class B buyers: (1) **Standard `7 ft` and `8 ft` doors fail 100%** of high-roof Sprinter, Transit, and ProMaster Class B vans. (2) **`10 ft` (`120 in`) doors are tight**—fine for many 2WD ProMasters on flat slabs, risky for lifted 4x4/AWD Sprinters with rooftop A/C, solar racks, and sloped driveways. (3) **`12 ft 0 in` (`144 in`) door height + high-lift ceiling tracks + at least `6 to 10 feet` of interior depth beyond bumper-to-bumper van length** is the stress-free indoor benchmark.",
      },
      {
        type: "h2",
        heading: "Real Class B roof heights across 14 benchmarked models (9' 0\" to 10' 1\")—and who still omits them",
        text: "Across the fourteen factory Class B models in our [verified comparison pool](/compare), ten models publish official manufacturer exterior heights ranging from **`9' 0\"` (`108 inches`)** on the [Winnebago Solis](/models/winnebago-solis) 59P and **`9' 4\"` (`112 inches`)** on the [Winnebago Travato](/models/winnebago-travato) and [Coachmen Nova](/models/coachmen-nova) up to **`10' 0\"` (`120 inches`)** on the AWD [Winnebago Revel](/models/winnebago-revel) and [Storyteller Overland Classic MODE OG](/models/storyteller-overland-mode) and **`10' 1\"` (`121 inches`)** on the [Grech Terreno-ion AWD](/models/grech-terreno). Meanwhile, all four [Remote Vans](/models/remote-vans-friday) models (`T-45`, `Friday`, `Oasis`, and `Aegis`) still leave overall roof-appliance exterior height unpublished on their manufacturer spec sheets—because optional tire sizes, Van Compass suspension packages, roof racks, Starlink dishes, and 48V Nomadic rooftop A/C units shift final height by several inches across trims.",
      },
      {
        type: "p",
        text: "Following our strict verification standard on [About Starry Van](/about), Table 1 below lists the exact published exterior length and manufacturer exterior-height status from our `data/facts/` ledger across fourteen benchmarked Class B models alongside my measured `24 ft 2 in` Sprinter `170 EXT` Sportsmobile—never guessing a number a manufacturer leaves blank, while showing clearly how every model stacks up against `7-foot`, `8-foot`, `10-foot`, and `12-foot` doors.",
      },
      {
        type: "table",
        caption:
          "Table 1 — Verified Class B Exterior Lengths & Published Heights Across 14 Benchmarked Models vs. Standard Garage Doors ([Compare Models](/compare))",
        headers: [
          "Model",
          "Chassis & Drive",
          "Verified Exterior Length",
          "Published Exterior Height",
          "7' / 8' Home Door",
          "10' Door / 12' RV Door Verdict",
        ],
        rows: [
          [
            "[Winnebago Revel](/models/winnebago-revel)",
            "Sprinter 2500 144\" High Roof · AWD",
            "19' 7\"",
            "10' 0\" (120\" — Winnebago spec)",
            "No (Exceeds 8' by 24\")",
            "10' zero margin (clip risk) · 12' clears easily",
          ],
          [
            "[Winnebago Solis](/models/winnebago-solis)",
            "ProMaster 2500/3500 159\" Pop-Top · FWD",
            "19' 9\" (59P) / 21' (59PX)",
            "9' 0\" (59P) / 9' 5\" (59PX) — Winnebago spec",
            "No (High-roof + pop-top)",
            "10' clears flat slab (closed top) · 12' ideal",
          ],
          [
            "[Storyteller Overland MODE](/models/storyteller-overland-mode)",
            "Sprinter 2500 144\" High Roof · AWD",
            "20' 0\"",
            "10' 0\" (120\" — Storyteller spec)",
            "No (Exceeds 8' by 24\")",
            "10' zero margin w/ rack/A/C · 12' required",
          ],
          [
            "[Remote Vans T-45](/models/remote-vans-t45)",
            "Sprinter 2500 144\" High Roof · AWD",
            "20 ft (Sprinter 144\" body)",
            "Not published by Remote Vans (Nomadic X2 A/C)",
            "No (High-roof AWD + A/C)",
            "10' high clip risk · 12' recommended",
          ],
          [
            "[Remote Vans Oasis](/models/remote-vans-oasis)",
            "Sprinter 2500 144\" High Roof · AWD",
            "20 ft (window sticker)",
            "Not published by Remote Vans (VC 4.3 + X3 A/C)",
            "No (Lifted AWD + roof A/C)",
            "10' high clip risk · 12' strongly recommended",
          ],
          [
            "[Remote Vans Friday](/models/remote-vans-friday)",
            "Sprinter 2500 144\" High Roof · AWD",
            "20.8 ft",
            "Not published by Remote Vans (Nomadic X2 A/C)",
            "No (High-roof AWD + A/C)",
            "10' tight w/ AWD stance · 12' recommended",
          ],
          [
            "[Thor Tellaro](/models/thor-tellaro)",
            "ProMaster 3500 XT 159\" High Roof · FWD",
            "20'-11\" (all floor plans)",
            "9' 6\" w/ roof A/C (114\" — Thor spec)",
            "No (Exceeds 8' by 18\")",
            "10' leaves 6\" static (verify Sky Bunk) · 12' clears easily",
          ],
          [
            "[Thor Sequence](/models/thor-sequence)",
            "ProMaster 3500 159\" High Roof · FWD",
            "20'-11\" (all floor plans)",
            "9' 6\" w/ roof A/C (114\" — Thor spec)",
            "No (Exceeds 8' by 18\")",
            "10' leaves 6\" static · 12' clears easily",
          ],
          [
            "[Coachmen Nova](/models/coachmen-nova)",
            "ProMaster 3500 159\" High Roof · FWD",
            "20' 11\"",
            "9' 4\" (112\" — Coachmen spec)",
            "No (Exceeds 8' by 16\")",
            "10' leaves 8\" static margin · 12' leaves 32\" margin",
          ],
          [
            "[Winnebago Travato](/models/winnebago-travato)",
            "ProMaster 3500 159\" High Roof · FWD",
            "21' 0\"",
            "9' 4\" (112\" — Winnebago spec)",
            "No (Exceeds 8' by 16\")",
            "10' leaves 8\" static margin · 12' clears easily",
          ],
          [
            "[Remote Vans Aegis](/models/remote-vans-aegis)",
            "Sprinter 2500 144\" High Roof · AWD",
            "21.5 ft",
            "Not published by Remote Vans (275/70R17 + rack + X3 A/C)",
            "No (Lifted AWD + roof rack)",
            "10' high clip risk · 12' strongly recommended",
          ],
          [
            "[Grech Terreno](/models/grech-terreno)",
            "Sprinter 3500XD 170\" High Roof · AWD",
            "22' 10\" (22-ft Tour class)",
            "10' 1\" AWD / 9' 10\" RWD (121\" AWD — Grech spec)",
            "No (Exceeds 8' by 25\")",
            "10' FAILS on AWD (10' 1\") · 12' required",
          ],
          [
            "[Sportsmobile Sprinter 170 EXT](/blog/sportsmobile-review) (Author's Van)",
            "Sprinter 3500 EXT 170\" High Roof",
            "24 ft 2 in (measured bumper-to-bumper)",
            "Custom build-dependent (high-roof 3500 + A/C shroud)",
            "No (High-roof Sprinter)",
            "Tested Dec 1, 2026 inside 12' 0\" (144\") RV bays",
          ],
          [
            "[Coachmen Galleria](/models/coachmen-galleria)",
            "Sprinter 3500 EXT 170\" High Roof · RWD/AWD",
            "24' 3\"",
            "9' 6\" (114\" — Coachmen spec)",
            "No (Exceeds 8' by 18\")",
            "10' leaves only 6\" static (less if AWD) · 12' ideal",
          ],
          [
            "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx)",
            "Sprinter 3500 EXT 170\" High Roof · AWD",
            "24 ft 9 in",
            "9' 9\" w/ roof A/C (117\" — Airstream spec)",
            "No (Exceeds 8' by 21\")",
            "10' leaves 3\" static (apron risk!) · 12' ideal",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Why 7-ft and 8-ft doors always fail—and why 10-ft doors still trap AWD Sprinters",
        text: "Standard tract and custom suburban homes almost universally frame `7 ft 0 in` (`84\"`) or `8 ft 0 in` (`96\"`) garage doors—and the bottom rubber weatherseal of an open sectional door frequently hangs 1.5 to 3 inches *below* the nominal header unless the opener travel limit is dialed tight. Even a bare, unconverted high-roof cargo van stands roughly `9 feet` tall before anyone cuts a hole for a Maxxair fan or rooftop air conditioner. Look at our verified ProMaster baselines: `9' 0\"` to `9' 5\"` on the [Winnebago Solis](/models/winnebago-solis), `9' 4\"` (`112\"`) on the [Winnebago Travato](/models/winnebago-travato) and [Coachmen Nova](/models/coachmen-nova), and `9' 6\"` (`114\"`) on the [Thor Sequence](/models/thor-sequence) and [Tellaro](/models/thor-tellaro). Every single one smashes into an 8-foot header by a foot to a foot and a half.",
      },
      {
        type: "p",
        text: "What catches smart buyers off guard is the **`10-foot` (`120-inch`) door trap**. On flat concrete, `114` to `117 inches` (`9' 6\"` on the [Coachmen Galleria](/models/coachmen-galleria), `9' 9\"` on the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx)) under a `120-inch` header leaves just three to six inches of breathing room—and AWD Sprinter adventure builds break the 10-foot line outright before you even pull onto a sloped apron! Look at the published AWD Sprinter specs in Table 1: **`10' 0\"` (`120\"`)** on both the [Winnebago Revel](/models/winnebago-revel) and [Storyteller Overland MODE](/models/storyteller-overland-mode), and **`10' 1\"` (`121\"`)** on the [Grech Terreno-ion AWD](/models/grech-terreno). Add three real-world variables covered in our [4x4 & AWD premium guide](/blog/4x4-van-is-it-worth-it) and [Sprinter suspension deep dive](/blog/storyteller-overland-mode-suspension): (1) Van Compass / Agile lifts and `275/70 R17` all-terrain tires push Remote Vans and custom overland rigs even taller; (2) sectional door bottom panels often hang down into the opening; and (3) **driveway breakover geometry**. Whenever your driveway slopes upward toward the street or upward into the slab, there is a moment while backing in when the rear tires sit on the higher incline while the front axle sits lower—pitching the center and rear roof of a 144-inch or 170-inch wheelbase van *upward* by two to five inches right beneath the header! Specifying a **`12 ft 0 in` (`144-inch`) door** erases apron-angle math completely, leaving roughly two feet of daylight above the tallest Class B roof rack.",
      },
      {
        type: "h2",
        heading: "December 1, 2026 physical fit test: Bay A ('22×36') vs. Bay B ('20×30')",
        text: "Height gets you past the header; **clear interior depth** decides whether the door can actually close behind your rear bumper. Architectural plans and builder spec sheets quote garages by *nominal exterior footprint* (`'20×30'`, `'22×36'`, `'24×40'`). Van owners live inside the *net drywall-to-closed-door interior envelope*. On December 1, 2026, I drove my **`24 ft 2 in` (`290-inch`) `2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile`**—the same long-body Sprinter footprint class as the `24' 3\"` [Coachmen Galleria](/models/coachmen-galleria) and just seven inches shorter than the `24 ft 9 in` [Airstream Interstate 24GLX](/models/airstream-interstate-24glx)—into two newly finished residential RV shop bays (`Bay A` and `Bay B`) and measured every interior wall, door track, and threshold directly.",
      },
      {
        type: "image",
        src: "/images/garage-fit-test/sprinter-170-ext-inside-35ft-heated-shop.webp",
        width: 2880,
        height: 1920,
        alt: "2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile 3500 parked inside Bay A with 35 ft 0 in of clear interior depth, 21 ft 0 in clear width, and LED shop lighting",
        caption: "Inside Bay A (advertised nominal '22×36' RV bay): 35 ft 0 in of clear drywall-to-door depth swallows our 24 ft 2 in Sprinter 170 EXT with 10 ft 10 in of spare length to walk around both bumpers.",
      },
      {
        type: "table",
        caption:
          "Table 2 — December 1, 2026 Physical RV Bay Fit Test: 24 ft 2 in Sprinter 170 EXT in Two Residential RV Bays",
        headers: [
          "Measured Dimension",
          "Bay A (Nominal '22×36' RV Shop)",
          "Bay B (Nominal '20×30' RV Shop)",
          "Real-World Impact on a Class B Owner",
        ],
        rows: [
          [
            "Door Opening Height",
            "12 ft 0 in (144\")",
            "12 ft 0 in (144\")",
            "Both bays clear rooftop A/C shrouds, solar panels, side ladders & sloped driveway pitch without a spotter",
          ],
          [
            "Clear Drywall-to-Door Depth",
            "35 ft 0 in (420\")",
            "26 ft 5 in (317\")",
            "Bay B loses 3 ft 7 in (43\") of its nominal '30-ft' callout to stem walls, 2x6 framing & inner door track hardware",
          ],
          [
            "Clear Interior Width",
            "21 ft 0 in (252\")",
            "21 ft 0 in (252\")",
            "Full-width swing on cab doors, sliding side door & 180° rear cargo doors simultaneously",
          ],
          [
            "Interior Ceiling Height",
            "14 ft 3 in (171\")",
            "14 ft 3 in (171\")",
            "2 ft 3 in above the 12-ft door header—enables high-lift sectional door tracks hugging the ceiling",
          ],
          [
            "Spare Depth w/ 24' 2\" Sprinter 170 EXT",
            "10 ft 10 in (130\" spare)",
            "2 ft 3 in (27\" total front + rear)",
            "Bay A fits van + hitch bike rack + front workbench; Bay B fits bare van ONLY (rear hitch racks must come off!)",
          ],
          [
            "Spare Depth w/ ~20'–21' 144\" / ProMaster Van",
            "14 ft 0 in to 15 ft 5 in spare",
            "5 ft 5 in to 6 ft 10 in spare",
            "Short 19'7\"–21' vans ([Revel](/models/winnebago-revel), [MODE](/models/storyteller-overland-mode), [Travato](/models/winnebago-travato)) fit comfortably in Bay B even with a bike rack",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Where did 3 feet 7 inches go? The 'nominal 30-foot' shop depth lesson",
        text: "Look closely at the second row of Table 2, because that single field-test finding will save extended-Sprinter buyers from a heartbreaking closing-day surprise. `Bay B` is marketed on builder plans as a nominal `'20×30'` RV garage. If you own a `24 ft 2 in` Sprinter `170 EXT`, a `24' 3\"` [Coachmen Galleria](/models/coachmen-galleria), or a `24 ft 9 in` [Airstream Interstate 24GLX](/models/airstream-interstate-24glx), `'30 feet'` sounds like nearly six feet of comfortable cushion. Yet when we measured directly from the finished back drywall of `Bay B` to the inside face of the closed sectional door panels and vertical steel track brackets, **usable clear interior depth measured exactly `26 ft 5 in` (`317 inches`)**—a **`3 ft 7 in` (`43-inch`)** discrepancy from nominal exterior framing callouts once foundation stem-wall ledges, insulated wall thickness, front return walls, and inner door stiffeners are accounted for.",
      },
      {
        type: "p",
        text: "Inside `26 ft 5 in`, our `24 ft 2 in` Sprinter `170 EXT` fits with **`2 ft 3 in` (`27 inches`) of combined front-plus-rear clearance**—roughly `13 inches` off the back wall and `14 inches` behind the rear bumper. You can park the bare van indoors and shut the door, *provided* you strip off any swing-away hitch bike carrier, rear cargo box, or protruding bumper step first, and you cannot squeeze around both ends with an armload of camping bins while the door is down. Step into `Bay A` (`35 ft 0 in` clear interior depth inside a nominal `'22×36'` footprint) and ownership transforms overnight: **`10 ft 10 in` of spare depth** lets you leave a two-bike hitch rack mounted year-round, roll a tool chest across the nose, open the rear barn doors 90 degrees to load skis, and walk a full 360-degree circle around the van behind a closed, locked door. Meanwhile, if you drive a `19' 7\"` [Winnebago Revel](/models/winnebago-revel), a `20'` [Storyteller MODE](/models/storyteller-overland-mode), or a `20' 11\"` [Thor Tellaro](/models/thor-tellaro) / [Sequence](/models/thor-sequence), even `Bay B`'s `26 ft 5 in` clear depth leaves a generous `5.5 to 6.8 feet` to spare!",
      },
      {
        type: "h2",
        heading: "The overhead track trap: why high-lift tracks and jackshaft openers matter",
        text: "Getting through a `12-foot` door opening is only half the vertical story. Look up inside most standard garages and you will see horizontal steel door tracks suspended on perforated angle-iron drops right at the door-header elevation (`12 ft 0 in`), plus a center chain-drive or belt-drive trolley rail hanging several inches lower down the middle of the bay. When you raise the garage door over a parked `9.5-to-10.5-foot` Class B camper van, a standard horizontal track parks a 16-foot-wide steel ceiling directly over your rooftop air conditioner, solar panels, and Maxxair vent—making it impossible to climb your side ladder to brush pine needles off solar glass, service a vent seal, or raise a [Sportsmobile Penthouse Pop Top](/blog/sportsmobile-vs-factory-class-b) (`$13,000` installed standalone) or [Winnebago Solis](/models/winnebago-solis) pop-top loft indoors to air out wet canvas after a rainy trip.",
      },
      {
        type: "image",
        src: "/images/garage-fit-test/high-lift-rv-door-tracks-sprinter-ac-clearance.webp",
        width: 2880,
        height: 1920,
        alt: "Driver-side rear view of the 2013 Sprinter 170 EXT Sportsmobile inside the RV shop showing the side ladder, rooftop A/C shroud, and high-lift sectional door tracks hugging the 14 ft 3 in ceiling",
        caption: "Look above the Sprinter's side ladder and black rooftop A/C shroud: high-lift vertical-extension tracks carry the open sectional door up near the 14 ft 3 in ceiling instead of hanging flat at 12 ft.",
      },
      {
        type: "p",
        text: "Notice in the photo above how `Bay A` and `Bay B` were rigged instead: **high-lift vertical track extensions** carry the sectional door panels nearly two feet above the `12-foot` header before curving horizontally along the **`14 ft 3 in` (`171-inch`) ceiling**, paired with a **wall-mounted torsion-bar jackshaft opener** that eliminates the center overhead trolley rail altogether. That extra `27 inches` of vertical track rise lets you climb the van's side ladder safely indoors, lift hinged roof components, and swing long kayaks or ski boxes without whacking an opener rail.",
      },
      {
        type: "h2",
        heading: "50-Amp NEMA 14-50 shop power: stepping down safely to 30-Amp Class B inlets",
        text: "A well-built residential RV bay usually includes a dedicated **`50-amp`, `125/250V` `NEMA 14-50R`** four-prong wall receptacle—the same heavy-duty outlet installed for Class A diesel pushers, fifth-wheels, and Level 2 EV chargers. Because virtually every Class B camper van in our verified ledger uses a **`30-amp`, `120V` `NEMA TT-30`** shore inlet (`3,600W` peak / `2,880W` continuous), owners sometimes wonder whether a `50A` `14-50R` shop outlet is 'too big' or wrong voltage for their van.",
      },
      {
        type: "image",
        src: "/images/garage-fit-test/50-amp-nema-14-50-rv-outlet-shore-power.webp",
        width: 2432,
        height: 1706,
        alt: "Wall-mounted 50-amp 125/250V NEMA 14-50R four-prong RV shore power receptacle inside the residential RV shop bay",
        caption: "A dedicated 50A 125/250V NEMA 14-50R shop receptacle gives you maximum flexibility—feeding any 30A Class B shore cord via a UL-listed 14-50P to TT-30R dogbone adapter.",
      },
      {
        type: "p",
        text: "In fact, wiring a `50A` `NEMA 14-50R` outlet on the shop wall is the smartest future-proof choice you can make. Inside a four-wire `14-50R` receptacle sit two `120V` hot legs (`L1` and `L2`, reading `240V` across each other, but `120V` each to neutral), a dedicated neutral, and an equipment ground. Plugging in a **UL-listed `NEMA 14-50P` (male) to `NEMA TT-30R` (female) RV dogbone adapter** connects a single `120V` hot leg, neutral, and ground cleanly to your Class B's `30A` shore cord (and adding a portable `30A` EMS surge protector inline guards against voltage sags). Unlike plugging into a shared `15A` household garage circuit—where turning on a battery charger and fridge or A/C trips the GFI breaker—a dedicated shop `14-50R` circuit lets a `3,000W` Victron or Xantrex inverter/charger bulk-charge a `16.8 kWh` Lithionics bank ([Remote Vans](/models/remote-vans-aegis), [Grech Terreno](/models/grech-terreno)) at full `30A` speed while pre-chilling your refrigerator and cabin the night before a summer trip. See our [off-grid Class B power systems guide](/blog/off-grid-power-systems-class-b) for full charger current-limit settings.",
      },
      {
        type: "h2",
        heading: "45–55°F mini-split climate control: ending winterization flushes & LiFePO4 freeze lockouts",
        text: "Paid outdoor RV storage lots start around `$160/month` in national storage marketplaces (documented in our [Class B ownership cost guide](/blog/cost-of-owning-a-class-b-van)), and outdoor storage in snow country forces an ugly ritual after every single November-through-March ski weekend: draining the [fresh water tank](/blog/class-b-fresh-water-capacity-compared), blowing out PEX lines with compressed air, pumping pink RV antifreeze through the water pump, Truma/hydronic heat exchanger, shower mixing valve, and [cassette or macerator toilet](/blog/class-b-vans-with-cassette-toilets), and watching cold-soaked lithium batteries sit below their **`32°F` (`0°C`) LiFePO4 BMS charge-cutoff threshold**.",
      },
      {
        type: "image",
        src: "/images/garage-fit-test/minisplit-heated-cooled-rv-storage-bay.webp",
        width: 2880,
        height: 1836,
        alt: "Wall-mounted Samsung WindFree ductless mini-split heat pump keeping the insulated RV shop bay heated in winter and cooled in summer",
        caption: "Holding an insulated RV shop bay between 45°F and 55°F with a high-efficiency ductless mini-split eliminates pink antifreeze flushes between winter ski weekends and keeps LiFePO4 cells in their ideal storage temperature band.",
      },
      {
        type: "p",
        text: "Hanging a high-efficiency cold-climate **ductless mini-split heat pump** inside an insulated RV bay changes four-season Class B ownership completely. Set the shop thermostat to a modest **`45–55°F`** all winter: every water line, pump diaphragm, macerator impeller, and holding tank stays safely above freezing so your van sits trip-ready for spontaneous powder weekends—check our [winter Class B hardware comparison](/blog/best-class-b-vans-for-winter) for what protects the van once you leave the shop—and your LiFePO4 house bank stays right in its electrochemical sweet spot (`40–65°F` at ~50–80% storage SOC) with zero BMS low-temp charge lockouts. Come July and August, setting the same mini-split to `75°F` dehumidifies the bay, stops UV clear-coat oxidation and roof-sealant cracking, and ages E-load tires far more gently than baking on `130°F` asphalt.",
      },
      {
        type: "h2",
        heading: "Pre-purchase & shop-planning dimension checklist",
        text: "Whether you are matching a Class B van to a garage you already own or reviewing blueprints for a detached RV shop, run these six physical checks before signing anything—then compare exact model lengths in our [side-by-side spec engine](/compare), narrow candidates with the [11-question Find My Van quiz](/find-my-van), or scan all 113 models in our [Class B market index](/market):",
      },
      {
        type: "ol",
        heading: "6 critical dimensions to verify before buying or building",
        items: [
          "Lowest hanging point in the open door doorway (not framed rough header): Open the garage door completely and measure from the concrete threshold up to whichever hangs lowest—the wood trim stop, weatherseal lip, or hanging bottom door panel.",
          "Driveway apron breakover slope: Check whether your driveway pitches up or down across the garage threshold; allow at least `4 to 6 inches` of extra vertical roof clearance beyond static flat-ground height on 159-inch and 170-inch wheelbases.",
          "Net clear interior depth (back drywall to inner door face/tracks): Never trust nominal `'24-ft'` or `'30-ft'` plan labels—as `Bay B` proved (`26 ft 5 in` clear inside a `'20×30'`), subtract stem walls and door tracks, then add `24 to 36 inches` if you run a swing-away hitch bike carrier.",
          "Overhead track & opener rail elevation: Specify high-lift vertical tracks hugging a `14 ft+` ceiling plus a wall-mounted jackshaft opener if you want safe roof-ladder access or indoor pop-top airing.",
          "Mirror-to-mirror doorway width & door-swing bay width: High-roof Sprinter and ProMaster towing mirrors span roughly `8 feet` wide unfolded; a `10 ft` wide door works with careful alignment, while a `12 ft` wide door inside a `20–21 ft` wide bay lets both cab doors and the sliding camp door open fully.",
          "Dedicated 30A (`TT-30R`) or 50A (`14-50R` + UL dogbone) shore circuit & `45°F+` freeze protection: Skip 15A extension cords and winter antifreeze purges by pairing dedicated RV shore power with thermostatically controlled shop heat.",
        ],
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Will any Class B camper van fit inside a standard 7-foot or 8-foot residential garage?",
            answer:
              "No high-roof Class B motorhome in our verified Class B pool fits through a 7-foot (84-inch) or 8-foot (96-inch) residential garage door. Even the lowest published exterior heights in our ledger—9 ft 0 in (108 inches) on the Winnebago Solis 59P and 9 ft 4 in (112 inches) on the Winnebago Travato and Coachmen Nova—exceed an 8-foot header by 12 to 16 inches. Only specialized low-roof pop-top camper conversions (such as certain custom Sportsmobile low-roof builds or compact minivan campers) clear 7-to-8-foot doors.",
          },
          {
            question: "Is a 10-foot garage door tall enough for a Mercedes-Benz Sprinter Class B van?",
            answer:
              "Usually not on AWD adventure builds—and razor-thin even on lower touring models. Winnebago Revel and Storyteller Overland Classic MODE OG publish 10 ft 0 in (120 inches) exterior height, leaving zero margin under a 10-foot header, and the Grech Terreno-ion AWD reaches 10 ft 1 in (121 inches). Even the Airstream Interstate 24GLX (9 ft 9 in) and Coachmen Galleria (9 ft 6 in) leave only 3 to 6 inches statically, which can vanish on an angled driveway apron or with door weatherseal drop. A 12 ft 0 in (144-inch) RV garage door is the safe, stress-free standard for every Sprinter Class B van.",
          },
          {
            question: "Does a 24-foot Sprinter 170 EXT fit inside a nominal '30-foot' RV garage?",
            answer:
              "Barely, and without rear hitch accessories. In our December 1, 2026 physical RV bay fit test, a newly built nominal '20×30' RV bay measured 26 ft 5 in of clear drywall-to-door interior depth once stem walls, framing, and door tracks took 3 ft 7 in—leaving just 2 ft 3 in of total front-and-rear margin for our 24 ft 2 in Sprinter 170 EXT. A nominal '36-foot' bay (35 ft 0 in clear depth) gave 10 ft 10 in of spare room for rear bike racks and workbenches.",
          },
          {
            question: "Can I plug a 30-amp Class B camper van into a 50-amp NEMA 14-50 garage outlet?",
            answer:
              "Yes. Use a UL-listed 50A NEMA 14-50P male to 30A 125V NEMA TT-30R female RV dogbone adapter (ideally paired with a 30A RV EMS surge protector). The adapter connects one 120V hot leg, neutral, and ground safely so your van's 30A shore charger can run at full capacity.",
          },
          {
            question: "What temperature should I keep a heated RV garage for winter Class B van storage?",
            answer:
              "Holding an insulated RV bay between 45°F and 55°F with a mini-split or unit heater keeps all fresh/gray/black plumbing, water pumps, and macerators safely above freezing without winterizing antifreeze, while keeping LiFePO4 lithium batteries well above their ~32°F BMS low-temperature charge lockout.",
          },
        ],
      },
    ],
  },
  "sportsmobile-vs-factory-class-b": {
    slug: "sportsmobile-vs-factory-class-b",
    intro:
      "Pick a factory Class B if you want a fixed floor plan, a complete price on a sticker, and a specific van you can walk through before you buy. Pick Sportsmobile if no factory floor plan fits the way you travel and you want the layout, the systems and the options chosen around your own list. That is the short answer, and the price figures behind it need careful reading, because the two sides quote money in opposite ways. Sportsmobile publishes conversion prices that exclude the van itself: on its pricing page, re-checked on November 5, 2026, stated conversion ranges run $75,000 to $120,000 for Sprinter and ProMaster and $80,000 to $125,000 for Transit, plus tax, title and license, and its worked complete example, a Sprinter extended body diesel all wheel drive van at $78,400 plus an $86,000 conversion total, comes to $164,400 plus tax, title and license. The factory side publishes complete van prices: starting figures in our verified pool run from $140,560 for the [Thor Tellaro](/models/thor-tellaro) to $290,400 for the Grech Terreno. Sportsmobile sells factory direct, per client, from three locations, with no dealer network. Factory vans sell through dealers. Our full [Sportsmobile review](/blog/sportsmobile-review) covers the company on its own; this article is the head to head buying decision.",
    relatedSlugs: [
      "field-van-vs-sportsmobile",
      "sportsmobile-review",
      "how-much-does-a-class-b-van-cost",
      "promaster-vs-sprinter-vs-transit-class-b",
    ],
    blocks: [
      {
        type: "ul",
        heading: "Sportsmobile vs. factory Class B at a glance, from the verified ledger",
        items: [
          "What you buy: Sportsmobile builds a conversion to your plan on a van it usually supplies through preferred dealers. A factory Class B is a finished production model, in fixed floor plans, sold as a complete van",
          "Chassis choice: Sportsmobile converts the Mercedes-Benz Sprinter in regular body 144 inch, extended body 170 inch and long body 170 inch forms, the Ford Transit in regular, extended and long body lengths, the Ram ProMaster in regular, extended and long body lengths, and the Chevy Express for 4x4 builds. Factory models each sit on one chassis only, and our verified pool of twelve splits seven Sprinter and five ProMaster, with no verified Transit model",
          "Conversion price: Sportsmobile Sprinter 144 regular body low roof two wheel drive base level conversion at $50,000, well equipped all wheel drive conversions at $77,000 on the 144 and the 170, stated conversion ranges of $75,000 to $120,000 for Sprinter and ProMaster and $80,000 to $125,000 for Transit, all excluding the van and plus tax, title and license, per Sportsmobile pricing page re-checked November 5, 2026",
          "Complete custom example: Sportsmobile worked example totals $164,400 plus tax, title and license, built as a $78,400 Sprinter extended body diesel all wheel drive van plus an $86,000 conversion total ($78,500 plan conversion plus $7,500 in Sportsmobile options), per the same pricing page",
          "Factory starting price: $140,560 for the Thor Tellaro to $290,400 for the Grech Terreno in manufacturer published starting figures for a complete van, with two dealer priced lines in between, the Coachmen Nova at $178,801 and the Winnebago Travato at $183,783, labeled dealer figures because their makers publish no starting price",
          "Floor plans: Sportsmobile builds to the plan you choose with its designers, including its Penthouse pop top, which also sells on its own from $13,000 installed. Factory lines offer one to four fixed floor plans per model, and no factory maker in the verified pool will move a wall for you",
          "Warranty on the build: Sportsmobile covers its conversion for 3 years or 36,000 miles, with appliances, 4x4 and the chassis covered by their own manufacturers. Factory build warranties in the verified pool include 12 months or 24,000 miles at Winnebago, 1 year or 15,000 miles at Storyteller Overland, 1 year or 20,000 miles at Remote Vans, and 3 years or 36,000 miles at Grech",
          "Where you buy and get service: Sportsmobile sells and services at Huntington, Indiana, Austin, Texas, and Gold Canyon, Arizona, delivers nationwide, and states that its appliances can be serviced by most RV service facilities and the van at any authorized dealer. Factory vans buy and service through each maker dealer network",
          "Lead time and deposit: Sportsmobile does not publish a deposit amount or a lead time; both are quoted per build, per our ledger. A factory van on a dealer lot has no build wait at all, and a factory order is quoted by the dealer for that model",
        ],
      },
      {
        type: "table",
        caption:
          "Sportsmobile Custom Conversion vs. Verified Factory Class B Comparison",
        headers: [
          "Decision Factor",
          "Sportsmobile Custom Build",
          "Verified Factory Class B Comparison Set (12 Models)",
        ],
        rows: [
          [
            "Chassis Options",
            "Mercedes-Benz Sprinter (144\", 170\", 170\" EXT), Ford Transit (RB/EB/LB), Ram ProMaster (RB/EB/LB), Chevy Express 4x4",
            "Single fixed chassis per model: 7 Sprinter diesel models, 5 ProMaster 159\" FWD gas models ([Compare all 12](/compare))",
          ],
          [
            "Published Price Basis",
            "Conversion only (excludes base van): $75,000–$120,000 (Sprinter/ProMaster), $80,000–$125,000 (Transit), $50,000 RB 2x4 base, $77,000 well-equipped AWD",
            "Complete turnkey van before options: $140,560 ([Thor Tellaro](/models/thor-tellaro)) to $290,400 ([Grech Terreno](/models/grech-terreno)); dealer bases on unpublished lines",
          ],
          [
            "Complete Van Benchmark",
            "$164,400 + TT&L worked Sprinter EB diesel AWD example ($78,400 van + $78,500 EB-110S conversion + $7,500 options); $180,000 pictured Transit build",
            "[Storyteller MODE](/models/storyteller-overland-mode) $192,206 · [Remote Vans Friday](/models/remote-vans-friday) $194,900 · [Winnebago Revel](/models/winnebago-revel) $261,808 MSRP ([Compare](/compare?vans=winnebago-revel,storyteller-overland-mode,remote-vans-friday))",
          ],
          [
            "Layout & Pop-Top",
            "Per-client custom floor plan; Penthouse Pop Top available standalone from $13,000 installed (40\"x78\" Sprinter/Transit/Chevy, 53\"x78\" ProMaster)",
            "1 to 4 fixed floor plans per model; standard pop-top on [Winnebago Solis](/models/winnebago-solis), optional Sky Bunk on [Thor Tellaro](/models/thor-tellaro)",
          ],
          [
            "Conversion Warranty",
            "3 years / 36,000 miles on conversion (lifetime leak warranty on Penthouse top); chassis & appliances covered by OEMs",
            "1 yr / 15,000 mi ([Storyteller](/models/storyteller-overland-mode)), 1 yr / 20,000 mi ([Remote Vans](/models/remote-vans-aegis)), 12 mo / 24,000 mi ([Winnebago](/models/winnebago-revel)), 2 yr ([Airstream](/models/airstream-interstate-24glx)), 3 yr / 36,000 mi ([Grech](/models/grech-terreno))",
          ],
          [
            "Sales & Service Model",
            "Factory-direct at Huntington IN, Austin TX, Gold Canyon AZ; lead time & deposit quoted per build; OEM dealer chassis service",
            "Third-party RV dealer networks nationwide; immediate lot walk-throughs when in stock; conversion warranty routed via brand dealers",
          ],
        ],
      },
      {
        type: "h2",
        heading: "The split: who chose the layout, and how the price is built",
        text: "Every other difference in this comparison follows from two starting differences. The first is authorship. A factory van is a product: the maker chose the bed position, the bathroom, the tank sizes and the systems, built the same van many times, and printed the result in a brochure you can check line by line, which is exactly what our verified pool of twelve models is. A Sportsmobile is a commission at production scale: you choose the chassis, the plan and the options with its designers, and the van that comes out is the one you specified. The second difference is the price shape. A factory starting price is a complete van price, before options. A Sportsmobile conversion price is only the conversion, and the van, the options, and tax, title and license sit on top of it. Buyers who compare a conversion range against a factory sticker without adding the van are making the single most common mistake in this decision, and the price section below does that math in the open. If your chassis choice is still open, our [chassis model finder](/blog/promaster-vs-sprinter-vs-transit-class-b) places every verified factory model on its chassis, and Sportsmobile is the one route in this article that offers the same builder on all three main chassis.",
      },
      {
        type: "h2",
        heading: "The Sportsmobile side: four chassis, your plan, factory direct",
        text: "Sportsmobile converts four chassis families, per our verified ledger. The Sprinter line covers the regular body 144 inch, the extended body 170 inch and the long body 170 inch, on factory all wheel drive and diesel. The Transit line covers regular, extended and long body lengths with factory all wheel drive and a Trail Ready package. The ProMaster line covers regular, extended and long body lengths, and the Chevy Express serves 4x4 builds. No factory maker in the verified pool offers that spread under one roof: Winnebago splits across Sprinter and ProMaster by model, Thor and Coachmen split by model, and the rest sit on a single chassis each. The buying model is factory direct and per client, with no third party dealer network. Sportsmobile usually supplies the base van through preferred dealers who know how to order a van for conversion, with freight and preparation included, and if you finance the van and the conversion together, the vehicle must be purchased through Sportsmobile. It also keeps a small New Stock inventory of completed vans at its own locations, which is the one way to buy a Sportsmobile without a build. Locations are Huntington, Indiana, Austin, Texas, and Gold Canyon, Arizona, with production, service and sales at all three (West Coast buyers also cross-shop former Fresno licensee [Field Van](/blog/field-van-vs-sportsmobile)). Our [Sportsmobile review](/blog/sportsmobile-review) covers the company history, the Classic question, and the ownership record in full.",
      },
      {
        type: "h2",
        heading: "The Penthouse option: the custom part many buyers actually want",
        text: "For some buyers, the custom decision is really one component. The Sportsmobile Penthouse Pop Top is a paint matched fiberglass top with convertible car top vinyl sidewalls and a dual U tube elevating system, manual or powered, with a roof rack rated at 200 lbs. Sportsmobile publishes a starting price of $13,000 for the top with bed, installed, and sells it on its own, by appointment, on an existing van, without a full conversion. The penthouse bed measures 40 inches by 78 inches on Sprinter, Transit and Chevy vans and 53 inches by 78 inches on the ProMaster. The top carries a 3 year, 36,000 mile warranty plus a lifetime warranty against leaks. Compare that route honestly against the factory pop tops in our [sleep four guide](/blog/class-b-vans-that-sleep-four): the Winnebago Solis builds its pop top into a rated four sleeper from the factory, and the Thor Tellaro reaches four only with its optional Sky Bunk. If a second berth is the whole reason you are looking at custom, price all three routes before you commission a full build.",
      },
      {
        type: "h2",
        heading: "The factory side: twelve verified models, fixed plans, complete prices",
        text: "The factory alternative is not one van. It is the twelve model pool this site verifies figure by figure, and its strength is that every claim about it can be checked before you buy. At the lower end, the [Thor Tellaro](/models/thor-tellaro) starts at $140,560, the [Thor Sequence](/models/thor-sequence) at $151,060, and the [Winnebago Solis](/models/winnebago-solis) 59P at $156,254, all manufacturer figures on the ProMaster. In the middle, the [Storyteller Overland MODE](/models/storyteller-overland-mode) starts at $192,206 and the [Remote Vans Friday](/models/remote-vans-friday) at $194,900, both manufacturer figures on the Sprinter. Above $200,000, the [Remote Vans Aegis](/models/remote-vans-aegis) starts at $247,900 direct, the [Winnebago Revel](/models/winnebago-revel) at $261,808 published MSRP, and the Grech Terreno at $290,400. Two lines carry dealer figures instead, because their makers publish no starting price: the [Coachmen Nova](/models/coachmen-nova) at $178,801 and the [Winnebago Travato](/models/winnebago-travato) at $183,783, with the [Coachmen Galleria](/models/coachmen-galleria) also dealer priced from $236,822. The Airstream Interstate has no published starting price at all; its $312,600 figure in our ledger is a sticker on an optioned dealer unit, not a starting price, and our [cost guide](/blog/how-much-does-a-class-b-van-cost) keeps it out of the starting bands for that reason. What a factory price buys you is certainty about the product: a named floor plan, published tank and sleeping figures, and, on a dealer lot, the exact van itself to inspect before money changes hands.",
      },
      {
        type: "h2",
        heading: "Price: do the custom math in the open, van first",
        text: "Sportsmobile pricing page, re-checked on November 5, 2026, publishes its numbers in layers, and each layer matters. The entry point is a $50,000 base level conversion for a Sprinter 144 regular body low roof two wheel drive van. Well equipped all wheel drive conversions sit at $77,000 on both the Sprinter 144 and the Sprinter 170 extended body, at $75,000 on the Transit 250 extended body, and at $65,000 on the ProMaster 2500 extended body. The stated conversion ranges are $75,000 to $120,000 for Sprinter and ProMaster and $80,000 to $125,000 for Transit. Every one of those figures excludes the van itself and is plus tax, title and license. The page then does the complete math once, in its worked example: a Sprinter extended body high roof diesel all wheel drive van at $78,400, made of a $76,900 van plus $1,500 in dealer options, plus an EB-110S plan conversion at $78,500, plus $7,500 in Sportsmobile options, for an $86,000 conversion total and a $164,400 complete total, plus tax, title and license. The same page shows pictured complete builds at $145,000 for a ProMaster, $160,000 for a Sprinter 144, $180,000 for a Transit, and $190,000 for a Sprinter 170. Read against the factory bands, a complete Sportsmobile at those pictured totals lands inside the factory market, roughly between the Solis and the Revel on price, not underneath it. Custom does not mean cheap, and on Sportsmobile own published figures it does not mean overpriced either. It means the money is split between a van you could price at any dealer and a conversion you specified yourself.",
      },
      {
        type: "h2",
        heading: "Systems: chosen on a custom build, fixed on a factory van",
        text: "A custom build turns the systems page into a set of choices. Sportsmobile standard electrical, per its FAQ in our ledger, is a 200 Ah AGM battery system, with lithium systems up to 1,600 Ah offered, 24 volt and 48 volt systems available, and solar up to about 500 watts depending on the roof. A buyer who works from the van, runs air conditioning off the battery, or camps for long stretches can size the system to that use at build time, and pay for exactly that capacity. A factory van fixes those decisions at the model level: each verified model publishes its own battery, charging and solar specification, and your choice is which model specification fits, not what the specification is. Neither route is automatically better. A sized to order system is only an advantage if your use is genuinely different from what the factory models assume, and a factory specification has the advantage of being the same system the maker has built and serviced many times. Our [ownership cost guide](/blog/cost-of-owning-a-class-b-van) covers what these systems cost to live with after the purchase, on both sides of this decision.",
      },
      {
        type: "h2",
        heading: "Warranty and service: one builder, or a dealer network",
        text: "Sportsmobile covers its conversion for 3 years or 36,000 miles, re-confirmed on its FAQ page on November 5, 2026, and appliances, 4x4 systems and the chassis are covered by their own manufacturers. That headline term is longer than most of the factory build warranties in the verified pool: Winnebago publishes 12 months or 24,000 miles on the Revel and the Solis, Storyteller Overland publishes 1 year or 15,000 miles on the MODE, and Remote Vans publishes 1 year or 20,000 miles, while Grech matches Sportsmobile at 3 years or 36,000 miles on its conversion. One older figure is logged and should be ignored: older Sportsmobile Texas marketing claimed 50 months or 50,000 miles, and the current manufacturer FAQ publishes 3 years or 36,000 miles, which is the term that governs. Service geography cuts the other way. Sportsmobile has three locations of its own, states that the van can be serviced at any authorized dealer for its chassis, and states that its appliances can be serviced by most RV service facilities, because it fits name brand appliances. A factory van adds its maker dealer network on top of the same chassis and appliance routes, which matters most to buyers who travel far from Indiana, Texas and Arizona and want a selling dealer who knows their exact model.",
      },
      {
        type: "h2",
        heading: "Who should not go custom, and who should not go factory",
        text: "Do not commission a custom build if a factory floor plan already fits you, if you want to inspect the exact van before you buy, or if your timeline is a trip this season rather than a build quoted per job: Sportsmobile publishes no deposit amount and no lead time, so both numbers only exist once you talk to the builder, and that uncertainty is part of the custom price. Do not buy a factory van if the thing you need is the thing no factory floor plan offers, such as a bed, desk, garage or seating arrangement in a position no production model puts it, a battery system sized well beyond factory specifications, or a Transit or Chevy Express build in a shape the factory Transit lines do not cover. In that case the fixed plan is not a saving, it is a compromise you will pay to work around for as long as you own the van. The honest middle cases are the Penthouse route, a factory van plus the one custom component you actually need, and Sportsmobile own New Stock inventory, a completed custom van you can inspect like a factory van.",
      },
      {
        type: "callout",
        text: "The decision in one line: if a verified factory floor plan fits your trips, buy the complete van at a published price and spend the difference on travel. If no factory floor plan fits, a Sportsmobile built to your plan, at a published conversion range plus the price of the van, is the established custom route, and its own worked example puts a complete, well equipped Sprinter at $164,400 plus tax, title and license.",
      },
      {
        type: "h2",
        heading: "Sources and how the figures were checked",
        text: "Sportsmobile figures come from Sportsmobile own pricing examples page and FAQ page, both re-checked on November 5, 2026, and from our verified Sportsmobile ledger records, which were built from the same manufacturer pages on October 14, 2026. The pricing page re-check confirmed the $50,000 base level Sprinter 144 conversion, the $77,000 well equipped all wheel drive conversions, the $75,000 to $120,000 conversion ranges for Sprinter and ProMaster, the $80,000 to $125,000 Transit conversion range, the pictured complete build totals, and the $164,400 worked example with its $78,400 van and $86,000 conversion total. The FAQ re-check confirmed the 3 year, 36,000 mile conversion warranty, van supply through preferred dealers with purchase through Sportsmobile required when financing, nationwide delivery, and service at any authorized dealer for the van and most RV facilities for the appliances. Factory figures come from the verified ledger for the twelve model pool, with starting prices as published by each manufacturer, dealer figures labeled where a maker publishes no starting price, and the Airstream Interstate $312,600 figure treated as an optioned dealer sticker, never as a starting price. Where sources disagree, this article follows the manufacturer figure and logs the disagreement, including the older Sportsmobile Texas warranty claim of 50 months or 50,000 miles, which the current manufacturer FAQ supersedes at 3 years or 36,000 miles.",
      },
      {
        type: "ul",
        heading: "Sources",
        items: [
          "Sportsmobile pricing examples page, Sprinter 144 base level conversion $50,000, well equipped all wheel drive conversions $77,000, conversion ranges $75,000 to $120,000 for Sprinter and ProMaster and $80,000 to $125,000 for Transit, pictured complete builds at $145,000, $160,000, $180,000 and $190,000, and the worked example at $164,400 plus tax, title and license ($78,400 van plus $86,000 conversion total): sportsmobile.com, re-checked November 5, 2026",
          "Sportsmobile FAQ page, conversion warranty 3 years or 36,000 miles, van supplied through preferred dealers and purchase through Sportsmobile required when financing, nationwide delivery, no trades, service at any authorized dealer and most RV service facilities, standard 200 Ah AGM with lithium up to 1,600 Ah and solar up to about 500 watts: sportsmobile.com, re-checked November 5, 2026",
          "Sportsmobile Sprinter and Transit model pages, Sprinter regular body 144 inch, extended body 170 inch and long body 170 inch, Transit and ProMaster in regular, extended and long body lengths, Chevy Express 4x4 builds, factory direct per client sales from Huntington, Indiana, Austin, Texas, and Gold Canyon, Arizona, as recorded in the Starry Van fact ledger, data/facts/sportsmobile-sprinter.json",
          "Sportsmobile Penthouse record, top with bed from $13,000 installed, bed 40 inches by 78 inches on Sprinter, Transit and Chevy and 53 inches by 78 inches on ProMaster, roof rack rated 200 lbs, 3 year, 36,000 mile warranty plus lifetime warranty against leaks, as recorded in the Starry Van fact ledger, data/facts/sportsmobile-penthouse.json",
          "Factory starting prices and build warranties for the twelve verified models, from each manufacturer page as recorded in the Starry Van fact ledger: Thor Tellaro from $140,560, Thor Sequence from $151,060, Winnebago Solis 59P at $156,254, Storyteller Overland MODE at $192,206 with a 1 year, 15,000 mile warranty, Remote Vans Friday at $194,900 with a 1 year, 20,000 mile warranty, Remote Vans Aegis at $247,900, Winnebago Revel at $261,808 published MSRP with a 12 month, 24,000 mile warranty, and Grech Terreno at $290,400 with a 3 year, 36,000 mile warranty, with the Coachmen Nova at $178,801, the Winnebago Travato at $183,783 and the Coachmen Galleria from $236,822 recorded as dealer figures",
        ],
      },
      {
        type: "h2",
        heading: "Make the call with your own short list",
        text: "Start with the [match quiz](/find-my-van) if you have not yet settled whether a factory floor plan can fit you, because that answer decides whether custom is a need or a preference. Run the factory models that come closest, the [Thor Tellaro](/models/thor-tellaro), the [Winnebago Solis](/models/winnebago-solis), the [Storyteller Overland MODE](/models/storyteller-overland-mode) and the [Winnebago Revel](/models/winnebago-revel), through the [comparison tool](/compare), and browse the [full market index](/market) before you decide, because the factory field is wider than any one maker. Then read our [Sportsmobile review](/blog/sportsmobile-review) for the company in full and our [factory cost guide](/blog/how-much-does-a-class-b-van-cost) for the complete starting price bands, write down the exact factory floor plan that comes closest, and take the list of what it gets wrong for you to Sportsmobile for a per build quote, including the deposit and lead time it does not publish. That list, priced both ways, is the decision.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Is a Sportsmobile cheaper than a factory Class B van?",
            answer: "Not on a like for like complete price. Sportsmobile publishes conversion prices that exclude the van: stated ranges of $75,000 to $120,000 for Sprinter and ProMaster and $80,000 to $125,000 for Transit, plus the van, plus tax, title and license. Its worked complete example, a Sprinter extended body diesel all wheel drive van at $78,400 plus an $86,000 conversion total, comes to $164,400 plus tax, title and license. Factory starting prices for a complete van run from $140,560 for the Thor Tellaro to $290,400 for the Grech Terreno, so a complete Sportsmobile lands inside the factory price market, not underneath it.",
          },
          {
            question: "What does a Sportsmobile conversion cost on its own?",
            answer: "Per Sportsmobile pricing page, re-checked on November 5, 2026, a base level conversion for a Sprinter 144 regular body low roof two wheel drive van is $50,000, well equipped all wheel drive conversions are $77,000 on the Sprinter 144 and 170, $75,000 on the Transit 250 extended body, and $65,000 on the ProMaster 2500 extended body, and the stated conversion ranges are $75,000 to $120,000 for Sprinter and ProMaster and $80,000 to $125,000 for Transit. All conversion figures exclude the van itself and are plus tax, title and license.",
          },
          {
            question: "Which chassis can Sportsmobile build on?",
            answer: "Four chassis families, per Sportsmobile model pages as recorded in our ledger: the Mercedes-Benz Sprinter in regular body 144 inch, extended body 170 inch and long body 170 inch forms with factory all wheel drive and diesel, the Ford Transit in regular, extended and long body lengths with factory all wheel drive, the Ram ProMaster in regular, extended and long body lengths, and the Chevy Express for 4x4 builds. Factory Class B models in our verified pool each sit on one chassis only, seven on the Sprinter and five on the ProMaster.",
          },
          {
            question: "How long does a Sportsmobile build take, and what deposit does it need?",
            answer: "Sportsmobile does not publish a lead time or a deposit amount. Our ledger records both as not published by the manufacturer and quoted per build, so the only accurate figures are the ones Sportsmobile quotes for your specific plan and chassis. A factory van on a dealer lot has no build wait, which is one of the clearest practical differences between the two routes.",
          },
          {
            question: "What warranty does a Sportsmobile carry compared with a factory van?",
            answer: "Sportsmobile covers its conversion for 3 years or 36,000 miles, per its FAQ page re-checked on November 5, 2026, with appliances, 4x4 systems and the chassis covered by their own manufacturers. Factory build warranties in the verified pool are shorter at most makers: 12 months or 24,000 miles at Winnebago, 1 year or 15,000 miles at Storyteller Overland, and 1 year or 20,000 miles at Remote Vans, with Grech matching Sportsmobile at 3 years or 36,000 miles. Older Sportsmobile Texas marketing claimed 50 months or 50,000 miles; the current manufacturer term is 3 years or 36,000 miles.",
          },
          {
            question: "Can I buy just the Sportsmobile Penthouse top without a full conversion?",
            answer: "Yes. Sportsmobile sells its Penthouse Pop Top on its own, installed by appointment on an existing van, from $13,000 for the top with bed. The bed measures 40 inches by 78 inches on Sprinter, Transit and Chevy vans and 53 inches by 78 inches on the ProMaster, the roof rack is rated at 200 lbs, and the top carries a 3 year, 36,000 mile warranty plus a lifetime warranty against leaks.",
          },
          {
            question: "Where do I buy and service a Sportsmobile?",
            answer: "Sportsmobile sells factory direct, per client, with no third party dealer network, from Huntington, Indiana, Austin, Texas, and Gold Canyon, Arizona, and it delivers nationwide. It usually supplies the base van through preferred dealers, and purchase through Sportsmobile is required if you finance the van and conversion together. For service, Sportsmobile states that the van can be serviced at any authorized dealer, its appliances can be serviced by most RV service facilities, and its three locations also service its conversions.",
          },
        ],
      },
    ],
  },
  "revel-vs-travato": {
    slug: "revel-vs-travato",
    intro:
      "Pick the Revel if your trips leave the pavement. Pick the Travato if your trips are long paved miles between campgrounds, family driveways and national park roads. That is the short answer, and the figures behind it are clean, including one figure that does not exist. The redesigned Power MAX [Winnebago Revel](/models/winnebago-revel) is a single-floor-plan adventure van on the all-wheel-drive Mercedes-Benz Sprinter 144, starting at $261,808 on Winnebago's current Revel Series page (with dealer lot sale prices routinely discounted well below MSRP), carrying a 35-gallon internal fresh water tank, 8.4 kWh 51.2V Power MAX lithium, and a 5-gallon cassette toilet. The [Winnebago Travato](/models/winnebago-travato) is a four-floor-plan road-trip van on the front-wheel-drive Ram ProMaster 159. Winnebago publishes no Travato price at all (showing 0 USD on its product page), so the Travato starting figure in this article is a verified dealer figure, $183,783 from Lichtsinn RV, labeled as a dealer figure every time it appears. The Travato carries 18 gallons of fresh water on every floor plan and uses a flush toilet running to a black tank, not a cassette. Both Winnebago model pages were re-verified against our fact ledger on December 10, 2026.",
    relatedSlugs: [
      "solis-vs-sequence",
      "class-b-fresh-water-capacity-compared",
      "class-b-vans-with-cassette-toilets",
    ],
    blocks: [
      {
        type: "ul",
        heading: "Revel vs. Travato at a glance, from the verified ledger",
        items: [
          "Chassis: Revel on the Mercedes-Benz Sprinter 2500, 144 inch wheelbase, all-wheel drive, 2.0L high-output turbo-diesel at 208–211 hp. Travato on the Ram ProMaster 3500, 159 inch wheelbase, front-wheel drive, 3.6L Pentastar V6 gasoline at 276 hp (9-speed automatic)",
          "Starting price: Revel 44E from $261,808 published starting MSRP on winnebago.com/models/revel-series/revel (re-verified December 10, 2026; dealer lot sale prices often discount $40,000 to $65,000+ below MSRP). Travato from $183,783, a dealer base from Lichtsinn RV, because Winnebago publishes no Travato price",
          "Floor plans: Revel 1 (44E). Travato 4 (59G, 59GL, 59K and 59KL)",
          "Sleeps: Travato rated at two on every floor plan in Winnebago brochure. Winnebago publishes no sleeping capacity for the Revel; dealer spec sheets list two in the power lift bed, and an optional front cab air mattress adds a third berth",
          "Length & height: Revel 19 ft 7 in long by 10 ft 0 in exterior height. Travato 21 ft 0 in long by 9 ft 4 in exterior height. Interior height is 6 ft 3 in on both vans",
          "Fresh water: Revel 35 gallons standard molded interior tank on current redesigned MY2025–2026 44E (up from 21 gallons on pre-2024.5 Revels; sibling Revel Sport carries 24 gallons). Travato 18 gallons on every floor plan",
          "Gray water: Revel 21 gallons insulated. Travato 14 gallons on the 59G and 13 gallons on the 59K and 59KL in Winnebago brochure, with a logged 12 gallon conflict for the 59KL noted below",
          "Bathroom: Revel wet bath at 31 in by 26 in with a swiveling cassette toilet, cassette 5 gallons, and no black tank. Travato wet bath with a foot pedal flush toilet running to a black tank, 11 gallons on the 59G and 12 gallons on the 59K and 59KL, and no cassette",
          "Fuel and weight: Revel 24.5 gallons of diesel capacity and 9,050 lbs GVWR. Travato 24 gallons of gasoline capacity and 9,350 lbs GVWR",
          "Power: Both lines now share Winnebago Power MAX 8.4 kWh Lithionics lithium (optional second battery to 16.8 kWh) paired with the 3,600W (7,200W surge) Winnebago x EcoFlow Power Hub Pro inverter/charger and alternator charging (pre-2024.5 used Revels carried 320 Ah 12V lithium with a 2,000W inverter)",
        ],
      },
      {
        type: "table",
        caption:
          "Verified Specification Matrix: Winnebago Revel vs. Winnebago Travato ([Compare Side-by-Side](/compare?vans=winnebago-revel,winnebago-travato))",
        headers: [
          "Specification",
          "[Winnebago Revel (44E)](/models/winnebago-revel)",
          "[Winnebago Travato (59G / 59GL / 59K / 59KL)](/models/winnebago-travato)",
        ],
        rows: [
          [
            "Starting Price",
            "$261,808 (Winnebago published MSRP; lot prices often discounted $40k–$65k+)",
            "Unpublished MSRP ($183,783 verified dealer base; $216,037 59KL window-sticker base)",
          ],
          [
            "Chassis & Wheelbase",
            "Mercedes-Benz Sprinter 2500, 144\" wheelbase",
            "Ram ProMaster 3500, 159\" wheelbase",
          ],
          [
            "Drivetrain & Engine",
            "AWD, 2.0L high-output turbo-diesel (208–211 hp / 332 lb-ft), 9-speed auto",
            "FWD, 3.6L Pentastar V6 gasoline (276 hp / 250 lb-ft), 9-speed auto",
          ],
          [
            "Exterior Length & Height",
            "19' 7\" length · 10' 0\" exterior height",
            "21' 0\" length · 9' 4\" exterior height",
          ],
          [
            "Interior Height & GVWR",
            "6' 3\" interior height · 9,050 lbs GVWR · 24.5 gal diesel",
            "6' 3\" interior height · 9,350 lbs GVWR · 24 gal gasoline",
          ],
          [
            "Floor Plans & Sleeping",
            "1 floor plan (44E power lift bed) · Sleeps 2 (dealer spec; 3 w/ optional cab air mattress)",
            "4 floor plans (59G, 59GL, 59K, 59KL) · Sleeps 2 (Winnebago brochure)",
          ],
          [
            "Fresh & Gray Water",
            "35 gal fresh (molded interior) · 21 gal gray",
            "18 gal fresh (all plans) · 14 gal gray (59G) / 13 gal gray (59K, 59KL)",
          ],
          [
            "Bathroom & Toilet Type",
            "31\" x 26\" enclosed wet bath · 5 gal swiveling cassette toilet (no black tank)",
            "Enclosed wet bath · Foot-pedal flush toilet to 11 gal (59G) or 12 gal (59K/59KL) black tank",
          ],
          [
            "House Power & Inverter",
            "8.4 kWh 51.2V Power MAX Lithionics lithium (16.8 kWh opt) · 3,600W EcoFlow Power Hub Pro",
            "8.4 kWh Lithionics lithium (Winnebago Power Max; 2nd battery optional) · 3,600W EcoFlow hub",
          ],
          [
            "Heating & Cold-Weather Gear",
            "Hydronic heating, insulated gray tank, dual-pane windows, winterization package",
            "Truma Combi G Comfort Plus furnace/water heater, heated tanks, thermal window covers",
          ],
        ],
      },
      {
        type: "h2",
        heading: "The split: same badge, different chassis, different trip",
        text: "Unlike our [Solis vs. Sequence](/blog/solis-vs-sequence) comparison, where both vans share one chassis, this pair splits at the chassis itself, and almost every other difference follows from that split. The Revel sits on the short Sprinter, at a 144 inch wheelbase, with all wheel drive and a diesel engine, and it is built around a power lift bed over a gear garage. The Travato sits on the longer ProMaster, at a 159 inch wheelbase, with front wheel drive and a gasoline engine, and it is built around fixed beds and paved road travel. If you have not settled the chassis question yet, our [chassis model finder](/blog/promaster-vs-sprinter-vs-transit-class-b) places every verified model on its chassis. A buyer choosing between these two Winnebagos is really choosing the trip first and the van second.",
      },
      {
        type: "h2",
        heading: "Sleeping: both are two person vans, stated two different ways",
        text: "Plan on two sleepers in either van, but read the small print, because the two ratings come from different places. Winnebago brochure rates every Travato floor plan at two, and Winnebago Travato page, re-checked on November 4, 2026, says the van sleeps up to two. Dealer listings often say three for the Travato, counting the optional front cab air mattress, and the manufacturer figure of two is the figure to plan around. For the Revel, Winnebago does not publish a sleeping capacity in its specifications. Dealer spec sheets list two, in the power lift bed, and Winnebago offers an optional front cab air mattress, at 30 in by 65 in, that adds a third berth. Neither van is a family van, and neither belongs on a sleep four short list. Buyers who need to sleep three or four as a standard rating should start with the Solis instead, in our [sleep four guide](/blog/class-b-vans-that-sleep-four).",
      },
      {
        type: "h2",
        heading: "The Winnebago Revel: one floor plan, built around the gear garage",
        text: "The Revel comes in one floor plan, the 44E, at 19 ft 7 in long and 10 ft 0 in tall. Its defining layout is the power lift bed at the rear, which rises so bikes and other gear can travel in the gear garage underneath it, with six removable cargo tie-down anchors. The wet bath, at 31 in by 26 in, carries a shower with a wall surround and the swiveling cassette toilet. On Winnebago's current `winnebago.com/models/revel-series/revel` page (re-verified December 10, 2026), the redesigned Power MAX Revel 44E publishes a **$261,808 starting MSRP**, a **35-gallon custom-molded interior fresh water tank** (up from 21 gallons on pre-2024.5 Revels and Winnebago's retired legacy `PROD670` query page; note that the entry sibling Revel Sport carries 24 gallons), 21 gallons of gray water, a 5-gallon cassette, 24.5 gallons of diesel fuel, 9,050 lbs GVWR, an **8.4 kWh 51.2V Winnebago Power MAX Lithionics battery** (expandable to 16.8 kWh) with dual-alternator charging, a **3,600W Winnebago × EcoFlow Power Hub Pro inverter/charger**, 210W solar, and a 12-month, 24,000-mile basic warranty. Read the full [Revel model page](/models/winnebago-revel) for complete payload and lot-discount guidance.",
      },
      {
        type: "h2",
        heading: "The Winnebago Travato, floor plan by floor plan",
        text: "The Travato comes in four floor plans, the 59G, 59GL, 59K and 59KL, all at 21 ft long and all rated at two sleepers. The floor plan choice in this line is mostly a bed and bathroom layout choice, not a capacity choice, because the water figures barely move: fresh water is 18 gallons on every floor plan in Winnebago 2026 Travato brochure, gray water is 14 gallons on the 59G and 13 gallons on the 59K and 59KL, and the black tank is 11 gallons on the 59G and 12 gallons on the 59K and 59KL. One gray water conflict is logged in our ledger: a Winnebago point of purchase sheet and a 2026 59KL window sticker list 12 gallons for the 59KL gray tank, where the brochure lists 13. This article displays the brochure figure, 13, with the disagreement stated rather than averaged. Read the full [Travato model page](/models/winnebago-travato) for the model guide, including how the base price climbs by floor plan, to a $216,037 manufacturer window sticker base for the 59KL.",
      },
      {
        type: "h2",
        heading: "Water: the redesigned Revel carries nearly double the fresh water (35 vs. 18 gal)",
        text: "On fresh water, the redesigned Revel 44E wins decisively: **35 gallons** of internal fresh water against **18 gallons** on every Travato floor plan (note: if you are cross-shopping a pre-2024.5 used Revel, those earlier units carried 21 gallons of fresh water). Gray water also favors the Revel at 21 gallons insulated against 14 gallons on the Travato 59G and 13 gallons on the 59K and 59KL. Because shower and galley water has to go somewhere, the Revel's 21-gallon gray tank becomes the limiting factor before its 35-gallon fresh tank runs dry—though you can stretch off-grid stays cleanly while emptying its 5-gallon cassette without moving the van. The Travato black tank, at 11 or 12 gallons by floor plan, is emptied at a dump station through a hose on the same stop as its gray water. Our [fresh water capacity comparison](/blog/class-b-fresh-water-capacity-compared) puts both vans in the full verified table.",
      },
      {
        type: "h2",
        heading: "Bathroom and toilet: cassette against black tank",
        text: "Both vans give you an enclosed wet bath with a shower. The toilet is one of the clearest differences between them, and it is a difference buyers live with every day they own the van. The Revel uses a swiveling cassette toilet with a 5 gallon cassette, emptied by carrying the cassette to a dump point or a regular toilet. There is no black tank to rinse and no dump hose to handle for toilet waste. The Travato uses a foot pedal flush toilet running to a black tank, 11 gallons on the 59G and 12 gallons on the 59K and 59KL, emptied at a dump station. Neither answer is better in the abstract. A cassette suits buyers who camp away from dump stations and want to empty waste without moving the van. A black tank suits buyers who prefer a flush and forget routine between dump stations and a larger waste capacity per fill. Our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets) and our [bathroom guide](/blog/class-b-van-bathrooms-wet-bath-dry-bath) work through that decision across the full pool. In this pair, the choice is fixed by the model: any Revel has the cassette, and no Travato does.",
      },
      {
        type: "h2",
        heading: "Power and heat: identical 8.4 kWh Power MAX architecture on current models",
        text: "On current 2026 Power MAX models, Winnebago standardized both the Revel 44E and lithium-equipped Travato (59KL / Power Max trim) onto the **8.4 kWh Lithionics lithium system** paired with the **Winnebago × EcoFlow Power Hub Pro 5-in-1 power management controller** (3,600W pure sine wave inverter, 7,200W surge, alternator + solar MPPT charging, optional second battery to 16.8 kWh). Caution when shopping used units: pre-2024.5 Revels carried a smaller 320 Ah 12V lithium pack (~4.1 kWh) with a 2,000W inverter, and non-lithium 59G/59K Travato trims rely on AGM batteries plus an Onan gas generator. Heat still splits cleanly by fuel: the diesel Revel runs a diesel/electric hydronic heating system, while the gas Travato runs a Truma Combi G Comfort Plus gasoline/electric furnace and water heater.",
      },
      {
        type: "h2",
        heading: "Winter use: real hardware on both sides, an extended season rating on both",
        text: "Neither van carries a published four-season rating that can be compared across brands, and this site rates both as extended season rather than true four-season, for reasons stated on their model pages. The Revel winter hardware is a hydronic heating system, an insulated gray water holding tank, an interior 35-gallon fresh tank, a winterization package with valve and siphon tube, and tinted dual-pane windows. That same page carries Winnebago's own caution: it recommends following the winter use guidelines and winterization procedures in the owner manual whenever camping in freezing conditions. The Travato winter hardware, per the brochure, is the Truma Combi G Comfort Plus, heated tanks, insulation and thermal window covers, and Winnebago markets the Travato for extended-season camping. The drivetrain gap matters here too: the Revel is all-wheel drive, and the Travato is front-wheel drive, with no all-wheel drive offered at any price. Our [winter guide](/blog/best-class-b-vans-for-winter) judges both vans on this hardware rather than on labels.",
      },
      {
        type: "h2",
        heading: "Price: published MSRP vs. real dealer lot discounts",
        text: "On starting figures, the labels matter more than ever. The Travato starts at $183,783 (Lichtsinn RV's published dealer base for the 59K/59G line, rising to a $216,037 manufacturer window-sticker base on the lithium 59KL), because Winnebago publishes no Travato price online. The redesigned Power MAX Revel 44E publishes a **$261,808 starting MSRP** directly on Winnebago's Revel Series page—an apparent ~$78,000 gap over the base AGM Travato (~$45,771 over the lithium 59KL sticker base). In real showroom negotiations, however, new Revel 44E units on national dealer lots routinely advertise **$40,000 to $65,000+ below MSRP**, bringing real-world Revel transaction prices much closer to an optioned lithium Travato than the $261,808 sticker implies. What the Revel premium buys is the Mercedes-Benz Sprinter AWD diesel platform, 35 gallons of internal fresh water, the cassette toilet, and the power-lift bed gear garage. What the Travato buys is a 17-inch-longer cabin, four distinct floor plans, domestic gasoline service in every small town, and a lower entry price.",
      },
      {
        type: "callout",
        text: "The decision in one line: travelers who leave the pavement, carry bikes inside the gear garage, and want 35 gallons of fresh water plus a dump-anywhere cassette toilet start with the Revel. Travelers who drive long paved miles, want four floor plans to choose from, and prefer domestic V6 gas maintenance start with the Travato.",
      },
      {
        type: "h2",
        heading: "Sources and how the figures were checked",
        text: "Revel figures come from Winnebago's official Revel Series page (`winnebago.com/models/revel-series/revel`), re-verified on December 10, 2026: $261,808 starting MSRP, 19 ft 7 in length, 10 ft 0 in exterior height, 6 ft 3 in interior height, 35 gallons fresh water, 21 gallons gray water, 5-gallon cassette, 24.5 gallons diesel fuel, 9,050 lbs GVWR, 144-inch wheelbase, 31-by-26-inch wet bath, 8.4 kWh Power MAX Lithionics lithium, 3,600W EcoFlow Power Hub Pro inverter, 210W solar, hydronic heat, and 12-month / 24,000-mile basic warranty (superseding Winnebago's stale legacy `PROD670` query page, which still carried pre-redesign $223,495 and 21-gallon figures). Travato figures come from the Winnebago 2026 Travato brochure and Lichtsinn RV's $183,783 dealer base recorded in our fact ledger.",
      },
      {
        type: "ul",
        heading: "Sources",
        items: [
          "Winnebago Revel Series page, starting MSRP $261,808, Mercedes-Benz AWD Sprinter 144 chassis, 2.0L high-output turbo-diesel, 19 ft 7 in length, 10 ft 0 in height, 35 gallons fresh water, 21 gallons gray water, 5-gallon cassette, 8.4 kWh Power MAX Lithionics battery, 3,600W EcoFlow Power Hub Pro inverter, hydronic heat, and 12-month / 24,000-mile basic warranty: winnebago.com/models/revel-series/revel, re-verified December 10, 2026",
          "Winnebago Revel ledger record, including resolved legacy PROD670 page discrepancies ($223,495 / 21 gallons pre-redesign vs. $261,808 / 35 gallons current Power MAX 44E): Starry Van fact ledger, data/facts/winnebago-revel.json",
          "Winnebago Travato page, Ram ProMaster chassis, sleeps up to two, and no published price (price shown as 0 USD): winnebago.com, re-checked November 4, 2026",
          "Winnebago 2026 Travato brochure, ProMaster 3500 with 159 in wheelbase, front-wheel drive, 3.6L Pentastar V6 gasoline (276 hp OEM / 280 hp brochure), sleeps two, fresh water 18 gallons on every floor plan, gray water 14 gallons (59G) and 13 gallons (59K and 59KL), black water 11 gallons (59G) and 12 gallons (59K and 59KL), fuel 24 gallons, GVWR 9,350 lbs, length 21 ft, 8.4 kWh Lithionics lithium and Truma Combi G Comfort Plus heat",
          "Lichtsinn RV, Travato dealer base of $183,783, labeled as a dealer figure because Winnebago publishes no Travato price, as recorded in the Starry Van fact ledger, data/facts/winnebago-travato.json",
        ],
      },
      {
        type: "h2",
        heading: "Make the call with your own short list",
        text: "Start with the [match quiz](/find-my-van) if the chassis and toilet questions are still open, because those two answers settle this pair faster than any price check. Run both vans through the [comparison tool](/compare), and browse the [full market index](/market) before you decide, because these are two Winnebago answers, not the whole field: the Revel Sprinter rivals and the Travato ProMaster rivals answer some of these same questions differently, and our [Solis vs. Sequence](/blog/solis-vs-sequence) comparison covers the other dedicated pair on the ProMaster. Then read the two model guides, [Winnebago Revel](/models/winnebago-revel) and [Winnebago Travato](/models/winnebago-travato), and take the floor plan specific figures in this article to the dealer and confirm them on the exact van, with its options, before you sign.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "What is the main difference between the Revel and the Travato?",
            answer: "Chassis, fuel, water, toilet and price. The Winnebago Revel 44E sits on the Mercedes-Benz Sprinter 144 inch wheelbase chassis with all-wheel drive and a 2.0L turbo-diesel, carries 35 gallons of fresh water on current redesigned models, and uses a 5 gallon cassette toilet. The Winnebago Travato sits on the Ram ProMaster 3500 159 inch wheelbase chassis with front-wheel drive and a 3.6L V6 gasoline engine, carries 18 gallons of fresh water on every floor plan, and uses a flush toilet running to a black tank. The Revel starts at $261,808 published Winnebago MSRP (frequently discounted on dealer lots), while the Travato starts at $183,783 on a dealer figure because Winnebago publishes no Travato price.",
          },
          {
            question: "Which costs less, the Revel or the Travato?",
            answer: "The Travato starts lower by roughly $78,000 against published MSRP ($183,783 Lichtsinn RV dealer base vs. $261,808 published Winnebago Revel MSRP), or about $45,771 lower when comparing the lithium-equipped Travato 59KL window-sticker base ($216,037). In real showroom negotiations, however, dealer lot Revel units frequently advertise $40,000 to $65,000+ below MSRP, narrowing the out-the-door gap considerably.",
          },
          {
            question: "Does the Travato have a cassette toilet like the Revel?",
            answer: "No. The Revel has a swiveling cassette toilet with a 5 gallon cassette in a wet bath at 31 in by 26 in, and no black tank. The Travato has a wet bath with a foot pedal flush toilet running to a black tank, 11 gallons on the 59G and 12 gallons on the 59K and 59KL, per Winnebago 2026 Travato brochure, and it does not use a cassette toilet on any floor plan.",
          },
          {
            question: "How much fresh water do the Revel and Travato carry?",
            answer: "Current redesigned MY2025 to 2026 Winnebago Revel 44E models carry 35 gallons of internal fresh water and 21 gallons of insulated gray water (earlier pre-2024.5 used Revels carried 21 gallons of fresh water, and the sibling Revel Sport carries 24 gallons). The Travato carries 18 gallons of fresh water on every floor plan, with gray water at 14 gallons on the 59G and 13 gallons on the 59K and 59KL.",
          },
          {
            question: "How many people sleep in the Revel and the Travato?",
            answer: "Plan on two in either van. Winnebago brochure rates every Travato floor plan at two, and its Travato page says the van sleeps up to two; dealer listings that say three are counting an optional front cab air mattress. Winnebago does not publish a sleeping capacity for the Revel; dealer spec sheets list two in the power lift bed, and Winnebago offers an optional front cab air mattress that adds a third berth.",
          },
          {
            question: "Are the Revel and Travato built on the same chassis?",
            answer: "No, and that is the core of this comparison. The Revel is a Mercedes-Benz Sprinter 2500 on a 144 inch wheelbase, all-wheel drive, with a 2.0L high-output turbo-diesel at 208 to 211 hp. The Travato is a Ram ProMaster 3500 on a 159 inch wheelbase, front-wheel drive, with a 3.6L Pentastar V6 gasoline engine rated at 276 hp by Ram (often rounded to 280 hp in RV brochures). Both vans have an interior height of 6 ft 3 in, and the Travato, at 21 ft, is the longer van against the Revel at 19 ft 7 in.",
          },
          {
            question: "Which is better for winter use, the Revel or the Travato?",
            answer: "Neither carries a comparable published four-season rating, and this site rates both as extended season. The Revel lists hydronic heat, an insulated gray water tank, a winterization package and dual-pane windows, with Winnebago recommending its winterization procedures in freezing conditions, and it is all wheel drive. The Travato lists a Truma Combi G Comfort Plus furnace and water heater, heated tanks, insulation and thermal window covers, and it is front wheel drive only. Judge both on that hardware, not on a label.",
          },
        ],
      },
    ],
  },
  "solis-vs-sequence": {
    slug: "solis-vs-sequence",
    intro:
      "Pick the Solis if you need to sleep four. Pick the Sequence if you are a couple who wants more floor plan choice, more fresh water, and a lower starting price. That is the short answer, and the figures behind it are clean. The [Winnebago Solis](/models/winnebago-solis) is rated at four in both of its floor plans, with the pop-top berth counted in that rating, starts at $156,254, and carries 20 gallons of fresh water with a 5 gallon cassette toilet on both floor plans. The [Thor Sequence](/models/thor-sequence) is rated at two in all three of its floor plans, starts at $151,060, and carries 22, 27 or 35 gallons of fresh water depending on floor plan, with a cassette toilet only on the 20U and black tanks on the 20L and 20Y. Both vans sit on the same Ram ProMaster chassis, so this is not a chassis decision. It is a sleeping, water and toilet decision. Both manufacturer pages were re-checked on November 3, 2026, and every figure below comes from our verified ledger or from that re-check.",
    relatedSlugs: [
      "class-b-vans-that-sleep-four",
      "class-b-fresh-water-capacity-compared",
      "class-b-vans-with-cassette-toilets",
    ],
    blocks: [
      {
        type: "ul",
        heading: "Solis vs. Sequence at a glance, from the verified ledger",
        items: [
          "Chassis, shared: Ram ProMaster, 159 inch wheelbase, front-wheel drive, 3.6L Pentastar V6 gasoline (276 hp / 250 lb-ft, 9-speed automatic per Ram OEM specs; rounded to 280 hp in older Winnebago brochures)",
          "Starting price: Solis 59P from $156,254, Solis 59PX from $180,487, both published by Winnebago on its own Solis page and re-checked November 3, 2026. Sequence from $151,060 for the 20L, in the $151,060 to $165,060 range Thor publishes on its Sequence model page, also re-checked November 3, 2026. All figures are starting prices before options",
          "Sleeps: Solis 4 on both floor plans, with the pop-top berth counted. Sequence 2 on all three floor plans; the 20L offers an optional Sky Bunk pop-top that adds a bunk, and Thor still rates the 20L at two",
          "Floor plans: Solis 2 (59P and 59PX). Sequence 3 (20L, 20U and 20Y)",
          "Length: Solis 19 ft 9 in (59P) and 21 ft (59PX). Sequence 20 ft 11 in on all floor plans. Interior height is 6 ft 3 in on both lines",
          "Fresh water: Solis 20 gallons on both floor plans. Sequence 22 gallons (20L), 27 gallons (20U) and 35 gallons (20Y), never averaged",
          "Gray water: Solis 20 gallons on both floor plans, from the Winnebago brochure. Sequence 13 gallons (20L), 20 gallons (20U) and 28 gallons (20Y)",
          "Bathroom: Solis enclosed wet bath with a swiveling cassette toilet, 5 gallons, on both floor plans. Sequence enclosed wet bath on all floor plans, with a 4.75 gallon cassette on the 20U only and black tanks on the 20L (13.5 gallons) and 20Y (14 gallons)",
          "Weight rating: Solis 8,900 lbs GVWR (59P) and 9,350 lbs (59PX). Sequence 9,350 lbs on all floor plans",
          "Fuel: Solis 24 gallons, from the Winnebago brochure. Thor publishes no fuel capacity for the Sequence; the 24 gallon figure in dealer tables is a dealer figure, not a Thor figure, and it is not presented as a specification here",
        ],
      },
      {
        type: "table",
        caption:
          "Verified Specification Matrix: Winnebago Solis vs. Thor Sequence ([Compare Side-by-Side](/compare?vans=winnebago-solis,thor-sequence))",
        headers: [
          "Specification",
          "[Winnebago Solis (59P / 59PX)](/models/winnebago-solis)",
          "[Thor Sequence (20L / 20U / 20Y)](/models/thor-sequence)",
        ],
        rows: [
          [
            "Starting MSRP",
            "$156,254 (59P) · $180,487 (59PX) — Winnebago published",
            "$151,060 (20L) · $162,120–$165,060 (20U) · $162,960 (20Y) — Thor floor-plan pages",
          ],
          [
            "Chassis & Drivetrain",
            "Ram ProMaster 159\" WB · FWD, 3.6L Pentastar V6 gasoline (276 hp, 9-speed auto)",
            "Ram ProMaster 3500 159\" WB · FWD, 3.6L Pentastar V6 gasoline",
          ],
          [
            "Exterior Length & GVWR",
            "19' 9\" / 8,900 lbs (59P) · 21' 0\" / 9,350 lbs (59PX)",
            "20' 11\" length · 9,350 lbs GVWR (all three floor plans)",
          ],
          [
            "Sleeping & Pop-Top",
            "Sleeps 4 standard on both plans (fiberglass pop-top loft counted in rating)",
            "Sleeps 2 standard on all plans (optional Sky Bunk pop-top offered on 20L; still rated 2)",
          ],
          [
            "Fresh Water Capacity",
            "20 gal (both 59P and 59PX)",
            "22 gal (20L) · 27 gal (20U) · 35 gal (20Y)",
          ],
          [
            "Gray Water Capacity",
            "20 gal (Winnebago brochure)",
            "13 gal (20L) · 20 gal (20U) · 28 gal (20Y)",
          ],
          [
            "Bathroom & Toilet Type",
            "Enclosed wet bath w/ 5 gal swiveling cassette toilet on both plans (no black tank)",
            "Enclosed wet bath · 4.75 gal cassette on 20U only; black tank on 20L (13.5 gal) & 20Y (14 gal)",
          ],
          [
            "House Power & Solar",
            "Dual Group 31 AGM standard (optional 5 kWh EcoFlow Power Kit Pro w/ 3,600W inverter) · 190W–220W solar",
            "Dual Group 31 batteries, 1,000W inverter, 200W solar, 2,800W Onan gas generator (optional 400Ah Re(Li)able lithium)",
          ],
          [
            "Heating & Winter Hardware",
            "Truma Combi Eco, ceiling-to-floor insulation, interior waterlines (winter-use guidelines attached)",
            "Truma Combi Eco, holding tank heat pads (no insulation R-value or winter package published)",
          ],
        ],
      },
      {
        type: "h2",
        heading: "The shared ground: same chassis, same height, different vans",
        text: "Both lines are built on the Ram ProMaster on a 159 inch wheelbase, front wheel drive, with a 3.6L V6 gasoline engine, and both give you 6 ft 3 in of interior height. If you have already settled the chassis question, and our [chassis model finder](/blog/promaster-vs-sprinter-vs-transit-class-b) can help you check that you have, then nothing in this comparison reopens it. The differences that decide this pair sit inside the conversion: how many people sleep in it as rated, how much fresh water it carries by floor plan, and how waste leaves the van. Those three answers point in different directions, which is why this pair is worth a dedicated comparison instead of a shared row in a bigger table.",
      },
      {
        type: "h2",
        heading: "Sleeping: the Solis is the four berth van, the Sequence is a two berth van",
        text: "This is the clearest split in the comparison. Winnebago rates both Solis floor plans at four: two in the rear bed, a Murphy+ bed on the 59P and a fold-down bed on the 59PX, and two in the pop-top loft, and Winnebago confirmed sleeps up to four on its Solis page when it was re-checked on November 3, 2026. Thor rates all three Sequence floor plans at two. The Sequence 20L offers an optional Sky Bunk pop-top that adds a bunk, but Thor specification table still rates the 20L at two, and two is the figure to plan around unless you confirm the option and its rating on the specific van you are buying. Our [sleep four guide](/blog/class-b-vans-that-sleep-four) works through what sleeping four in a Class B actually means in practice, including who should not try it. If regular travel with three or four people is the plan, the Solis answers it as standard. If you travel as two, the Sequence gives up nothing here, and its berths do not depend on a pop-top at all.",
      },
      {
        type: "h2",
        heading: "The Winnebago Solis, floor plan by floor plan",
        text: "The Solis comes in two floor plans. The 59P starts at $156,254 and is 19 ft 9 in long, with the Murphy+ bed, pop-top sleeping, a fully equipped galley and a wet bath. The 59PX starts at $180,487 and is 21 ft long on the extended body, with a fold-down bed, rear storage, pop-top sleeping, a wet bath and an ultra-quiet generator as Winnebago describes it. The step between them is about $24,000, and what it buys is length, storage and the generator, not more berths or more water: both floor plans sleep four, and both carry 20 gallons of fresh water, 20 gallons of gray water and the same 5 gallon cassette. Read the full [Solis model page](/models/winnebago-solis) for the model guide, and note one logged disagreement before you shop: Winnebago brochure lists 20 gallons of gray water for both floor plans, while dealer spec feeds list 30 gallons. The brochure figure is the one used here, and the disagreement stays logged in our ledger rather than being averaged away.",
      },
      {
        type: "h2",
        heading: "The Thor Sequence, floor plan by floor plan",
        text: "The Sequence comes in three floor plans, and in this line the floor plan choice is the water and toilet choice. The 20L starts at $151,060, the lowest starting price in this comparison, and carries 22 gallons of fresh water, 13 gallons of gray water and a 13.5 gallon black tank with a gravity flush toilet. The 20U, with published bases at $162,120 to $165,060, carries 27 gallons of fresh water, 20 gallons of gray water and the line only cassette toilet, at 4.75 gallons. The 20Y starts at $162,960 and carries the most fresh water in this comparison, 35 gallons, with 28 gallons of gray water and a 14 gallon black tank. All three are 20 ft 11 in long, all rate at two sleepers, and all sit at 9,350 lbs GVWR. Read the full [Sequence model page](/models/thor-sequence) for the model guide. One price wrinkle is logged, not hidden: Thor class B lineup page lists a flat $161,560 MSRP for the Sequence, while its dedicated Sequence model page and the 20L floor plan page put the low base at $151,060. The model page figure is used here, by the same manufacturer first rule applied across this site. Thor sister line, the [Tellaro](/models/thor-tellaro), shares these three floor plans and this toilet split and starts lower, from $140,560, so a buyer who likes the Sequence layout should price both lines before deciding.",
      },
      {
        type: "h2",
        heading: "Water: the Sequence carries more, and the 20Y carries the most",
        text: "On water, the Sequence wins on capacity in every floor plan, and the gap grows with the floor plan. The Solis holds 20 gallons of fresh water whichever floor plan you choose. The smallest Sequence, the 20L, holds 22 gallons, the 20U holds 27 gallons, and the 20Y holds 35 gallons, which is 15 gallons more than either Solis. Gray water follows the same pattern, from the Solis 20 gallons against 13, 20 and 28 gallons across the Sequence floor plans, with the 20L the one Sequence that holds less gray water than the Solis. How long any of those figures lasts depends on how you shower and wash up, and our [fresh water capacity comparison](/blog/class-b-fresh-water-capacity-compared) puts both lines in the full twelve model table and works through the days off grid arithmetic on a stated assumption. The plain read for this pair is that a couple who camps away from hookups will feel the 20Y extra water, and a family of four in a Solis will work through 20 gallons faster than a couple will, which makes refill planning a larger part of a Solis trip.",
      },
      {
        type: "h2",
        heading: "Bathroom and toilet: cassette everywhere, or cassette on one floor plan",
        text: "Both lines give you an enclosed wet bath on every floor plan. The toilet is where they part. Every Solis has the same answer: a swiveling cassette toilet with a 5 gallon cassette, emptied by carrying the cassette to a dump point or a household toilet. In the Sequence, only the 20U has a cassette, at 4.75 gallons, while the 20L and 20Y use a gravity flush toilet and a black tank, emptied at a dump station through a hose. Neither answer is better in the abstract. A cassette suits buyers who want to empty waste without moving the van and without depending on a dump station, and a black tank suits buyers who want a flush and forget routine between dump stations. Our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets) explains that decision across the full pool. In this pair, the practical effect is narrow and important: if you want a Sequence with a cassette, you are shopping for one floor plan, the 20U, while any Solis you find has one fitted as standard.",
      },
      {
        type: "h2",
        heading: "Power and heat: read the standards lists, not the badges",
        text: "Both lines use the Truma Combi Eco for heat and hot water. Beyond that, the published systems differ in shape. Winnebago lists two deep-cycle Group 31 AGM batteries for the Solis, with an optional 5 kWh lithium system, the Winnebago x EcoFlow Power Kit Pro, whose power management controller is rated at 3,600W. Winnebago publishes no standard inverter rating for the Solis, so none is claimed as standard here. Winnebago Solis page, re-checked on November 3, 2026, also lists a 190W roof solar panel, with a 220W system on the pop-top model. Thor published standards list for the Sequence includes a 1,000W inverter, two Group 31 house batteries, a 200W solar panel with a 30 amp controller, and a 2,800W Onan gasoline generator, with the Re(Li)able Power Pack, 400Ah of lithium with a 3,000W inverter, as the factory lithium option. Those Thor figures come from Thor published standards list as recorded in our ledger. The buyer takeaway is to price the lithium option on whichever line you choose rather than assume either van is lithium as standard, because in base form both lines start on AGM batteries.",
      },
      {
        type: "h2",
        heading: "Winter use: insulation on one side, tank heat pads on the other",
        text: "Neither line is marketed on a verified four-season rating that can be compared across brands, and our [winter guide](/blog/best-class-b-vans-for-winter) judges both on hardware rather than labels. The Solis hardware is insulation and water routing: ceiling to floor insulation, interior coach waterlines, a freeze-resistant exterior fill, and the Truma Combi Eco, with Winnebago attaching its winter use guidelines asterisk rather than a four-season claim. The Sequence hardware is holding tank heat pads and the same Truma Combi Eco, and Thor publishes no winter package and no insulation rating for the line. A buyer planning regular below freezing travel should ask each dealer the same specific questions about tank protection and waterline routing, and should not read either line label as a guarantee.",
      },
      {
        type: "h2",
        heading: "Price: the Sequence starts lower, the Solis 59PX costs the most",
        text: "On starting price alone, the order is Sequence 20L at $151,060, Solis 59P at $156,254, Sequence 20U and 20Y in the low $160,000s, and Solis 59PX at $180,487 at the top. That is a spread of about $5,000 between the two entry vans, and about $29,000 across the whole pair. Every figure here is a starting price published by the manufacturer, before options, tax, title, license and delivery. The specific van on a dealer lot is priced on its sticker, and optioned stickers sit above these bases. What the money turns on is not the badge. The Sequence lower bases buy a two berth van with more water. The Solis bases buy a four berth rating with a pop-top and a cassette on every floor plan. Neither is the cheaper version of the other.",
      },
      {
        type: "callout",
        text: "The decision in one line: travelers of three or four start with the Solis, because it is the only van in this pair rated at four as standard. Couples start with the Sequence, because it starts lower, offers three floor plans instead of two, and carries up to 35 gallons of fresh water, and they narrow it to the 20U if a cassette toilet is required or to the 20Y if water capacity matters most.",
      },
      {
        type: "h2",
        heading: "Sources and how the figures were checked",
        text: "Starting prices, sleeping ratings and lengths for the Solis come from Winnebago own Solis page, re-checked on November 3, 2026, with tank, bathroom, battery and warranty figures from the Winnebago Solis brochure as recorded in our fact ledger. Starting price range, sleeping rating and length for the Sequence come from Thor Motor Coach own Sequence model page, re-checked on November 3, 2026, with per floor plan prices, tank figures and toilet split from Thor floor plan specification pages as recorded in our ledger. Where a manufacturer pages disagree, this article follows the dedicated model page and logs the disagreement: the Solis gray water conflict, brochure 20 gallons against dealer feeds at 30 gallons, and the Sequence starting price conflict, model page $151,060 against the lineup page at $161,560, are both recorded in the ledger with both values shown.",
      },
      {
        type: "ul",
        heading: "Sources",
        items: [
          "Winnebago Solis page, starting prices ($156,254 for the 59P and $180,487 for the 59PX), sleeps four, lengths, solar and insulation features: winnebago.com, re-checked November 3, 2026",
          "Winnebago Solis brochure, fresh water 20 gallons, gray water 20 gallons, 5 gallon cassette, fuel 24 gallons, GVWR, batteries and warranty: Winnebago Solis brochure, as recorded in the Starry Van fact ledger",
          "Thor Motor Coach Sequence model page, published price range $151,060 to $165,060, Ram ProMaster 3500 chassis, 20 ft 11 in length and sleeping capacity of two: thormotorcoach.com, re-checked November 3, 2026",
          "Thor Motor Coach Sequence floor plan pages (20L, 20U and 20Y), per floor plan bases, fresh water at 22, 27 and 35 gallons, gray water at 13, 20 and 28 gallons, and the 4.75 gallon cassette on the 20U against black tanks on the 20L and 20Y: Thor floor plan specification pages, as recorded in the Starry Van fact ledger",
          "Thor Motor Coach Tellaro model page, for the sister line comparison at $140,560: thormotorcoach.com, as recorded in the Starry Van fact ledger",
        ],
      },
      {
        type: "h2",
        heading: "Make the call with your own short list",
        text: "Start with the [match quiz](/find-my-van) if sleeping count and bathroom type are still open questions, because those two answers settle this pair faster than any price check. Run both vans, floor plan by floor plan, through the [comparison tool](/compare), and browse the [full market index](/market) before you decide, because the Solis and the Sequence are two answers on one chassis, not the whole ProMaster field: the [Tellaro](/models/thor-tellaro), the Travato and the Nova sit on the same chassis and answer some of these same questions differently. Then read the two model guides, [Winnebago Solis](/models/winnebago-solis) and [Thor Sequence](/models/thor-sequence), and take the floor plan specific figures in this article to the dealer and confirm them on the exact van, with its options, before you sign.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "What is the main difference between the Solis and the Sequence?",
            answer: "Sleeping, water and toilet. The Winnebago Solis is rated at four in both floor plans, with the pop-top counted, carries 20 gallons of fresh water, and uses a 5 gallon cassette toilet on both floor plans. The Thor Sequence is rated at two in all three floor plans, carries 22, 27 or 35 gallons of fresh water by floor plan, and uses a cassette only on the 20U, with black tanks on the 20L and 20Y. Both sit on the Ram ProMaster 159 inch wheelbase chassis.",
          },
          {
            question: "Which costs less, the Solis or the Sequence?",
            answer: "The Sequence starts lower. Thor publishes the Sequence from $151,060 for the 20L, in a published range to $165,060. Winnebago publishes the Solis 59P from $156,254 and the Solis 59PX from $180,487. All of these are manufacturer starting prices before options, and optioned dealer stickers sit above them.",
          },
          {
            question: "Does the Thor Sequence sleep four?",
            answer: "Thor rates all three Sequence floor plans, the 20L, 20U and 20Y, at two. The 20L offers an optional Sky Bunk pop-top that adds a bunk, but Thor specification table still rates the 20L at two. Buyers who need a four berth rating as standard should look at the Solis, which Winnebago rates at four on both floor plans.",
          },
          {
            question: "Does the Winnebago Solis have a cassette toilet?",
            answer: "Yes, on both floor plans. The Solis has an enclosed wet bath with a swiveling cassette toilet, and the cassette holds 5 gallons, per the Winnebago Solis brochure. In the Sequence, only the 20U has a cassette, at 4.75 gallons; the 20L and 20Y use black tanks of 13.5 and 14 gallons.",
          },
          {
            question: "How much fresh water do the Solis and Sequence carry?",
            answer: "The Solis carries 20 gallons on both the 59P and the 59PX. The Sequence depends on floor plan: 22 gallons on the 20L, 27 gallons on the 20U and 35 gallons on the 20Y, per Thor floor plan specification pages. The Sequence figures are floor plan figures and should never be averaged into a single number for the line.",
          },
          {
            question: "Are the Solis and Sequence built on the same chassis?",
            answer: "Yes. Both are Ram ProMaster vans on a 159 inch wheelbase, front-wheel drive, with the 3.6L Pentastar V6 gasoline engine (276 hp / 250 lb-ft, 9-speed automatic per Ram specifications; older Winnebago brochures round to 280 hp). Both lines have an interior height of 6 ft 3 in.",
          },
          {
            question: "Which is better for winter use, the Solis or the Sequence?",
            answer: "Neither carries a comparable published four-season rating. The Solis lists ceiling to floor insulation, interior waterlines and a freeze-resistant exterior fill, with Winnebago winter use guidelines attached. The Sequence lists holding tank heat pads, and Thor publishes no winter package or insulation rating for the line. Judge both on that hardware and on dealer answers about tank and waterline protection, not on a label.",
          },
        ],
      },
    ],
  },
  "buying-a-2021-2022-used-class-b-what-to-check": {
    slug: "buying-a-2021-2022-used-class-b-what-to-check",
    intro:
      "A 2021 or 2022 used Class B is not a yes or no question about an era. It is a checklist question about one specific van. Work in this order: run the van 17 character VIN at nhtsa.gov/recalls before you travel to see it, check for water damage before you check anything cosmetic, run every house system on every power source it can use, read the tire date codes instead of judging the tread, and read the service and recall records before you talk price. The named recall campaigns that can touch these model years are specific and checkable by VIN, and an open one is a free dealer remedy, not a dealbreaker. The vans to walk away from are the vans with water damage, old tires sold as good tires, and no records, and those exist in every model year. This article is the checklist. Our earlier article on [whether a COVID era used van is a smart buy](/blog/should-you-buy-a-covid-era-used-van) covers the era evidence itself: what actually went wrong, and why the trailer record is a poor predictor for vans.",
    relatedSlugs: [
      "should-you-buy-a-covid-era-used-van",
      "class-b-van-buying-guide",
      "cost-of-owning-a-class-b-van",
    ],
    blocks: [
      {
        type: "ul",
        heading: "The checks in order, at a glance",
        items: [
          "Step 1, before you visit: run the VIN for open recalls, confirm the build month on the door jamb label, and ask the seller for service and recall completion records",
          "Step 2, water first: roof seams and sealant, window and vent seals, interior staining, soft floors and musty smells. Water damage is the failure that hides and the one that costs the most to put right",
          "Step 3, run the house: heat, hot water, refrigerator on each of its power sources, air conditioning, generator under load, house batteries and charging, plumbing under pressure, toilet and dump valves",
          "Step 4, gas safety: a propane leak test by a qualified inspector, cooktop and furnace operation, and the expiry dates on the carbon monoxide, smoke and propane detectors",
          "Step 5, chassis and tires: tire DOT date codes on all four tires and the spare if there is one, brakes, fluids, leaks, and a test drive long enough to reach full operating temperature",
          "Step 6, records last, before price: service history, recall completion, appliance and system manuals, and any warranty paperwork that transfers. No used market price is claimed anywhere in this article, on purpose: a price belongs to a specific van, in a specific place, on a specific day",
        ],
      },
      {
        type: "h2",
        heading: "Step 1: Run the VIN before you visit",
        text: "The single highest value check costs nothing and takes minutes. Enter the van full VIN at [nhtsa.gov/recalls](https://www.nhtsa.gov/recalls). The result is specific to that van, not to the model line: it lists safety recalls that have not yet been repaired on that vehicle. A result of zero open recalls means no unrepaired safety recall is showing for that VIN, not that the van was never recalled, because a completed recall clears from the open list. While you have the paperwork, confirm the build month on the manufacturer label, usually on the driver door jamb or the entry door frame. A van built early in 2021 and a van built late in 2022 came out of different factories in practical terms, and several of the campaigns below are bounded by production dates, not just model years.",
      },
      {
        type: "ul",
        heading: "Recall campaigns that can touch a 2021 or 2022 Class B, from NHTSA documents checked on November 2, 2026. Totals are campaign totals across every model in the campaign, not per model counts",
        items: [
          "Winnebago cooktop, NHTSA campaign 23V049: 9,720 vans. Certain 2020 to 2023 Solis, 2021 to 2023 Travato and 2022 to 2023 Ekko models with certain Suburban SDS2 two burner cooktops. The internal aluminum burner tubes can fracture and leak gas",
          "Winnebago generator fuel hose, NHTSA campaign 23V307: 6,536 vans. Certain 2020 to 2023 Travato, 2021 to 2023 Solis and 2022 to 2023 Ekko models with certain Cummins Onan QG 2800i generator sets. The fuel hose between the fuel filter and the injection pump module may not be properly secured and can leak gasoline",
          "Winnebago seat belts, NHTSA campaign 21V480: 1,566 vans. Certain 2021 to 2022 Solis, Travato and Ekko models with certain flip seats, where the seat belt retractor may lock when the vehicle is on a slight incline",
          "Winnebago Revel awning, NHTSA campaign 22V863: 4,521 vans. Certain 2021 to 2023 Revel models. The retractable awning may extend unintentionally during transit, after the awning supplier identified a possible gearbox housing failure",
          "Winnebago Travato awning, NHTSA campaign 23V627: 8,583 vans. Certain 2017 to 2024 Travato models. This campaign supersedes the earlier Travato awning campaign 22V696, and vans repaired under the earlier campaign still need the new remedy, per the NHTSA filing",
          "Thor LP quick disconnect, NHTSA campaign 22V300: 3,374 vans. Certain 2022 models including the Sequence and Tellaro. The quick disconnect fittings in the LP gas system may be cracked and can leak gas. Thor repair instructions identify the recalled fitting by the Enerco Group name etched on its dust cap slider",
          "Thor solar junction box, NHTSA campaign 21V396: 53 vans in total. Certain 2022 Rize, Scope, Sequence and Tellaro models built in a short spring 2021 production window, where the solar panel junction box may short. The Thor filing counts 17 Sequence and 20 Tellaro units inside that total",
          "Thor generator fuel hose, NHTSA campaign 23V285: certain 2021 to 2023 Sequence and 2021 to 2024 Tellaro models, among others, with certain Cummins Onan QG 2800i generator sets, for the same fuel hose clamp concern as the Winnebago campaign above. No campaign total is claimed here",
          "Coachmen generator fuel hose, NHTSA campaign 23V286: 1,027 vehicles. Certain 2021 to 2024 Nova and 2021 to 2023 Galleria models, among other Forest River lines, with certain Cummins Onan QG 2800i generator sets. The fuel hose may have inadequate clamp force and can leak gasoline",
        ],
      },
      {
        type: "callout",
        text: "Read that table the right way. A campaign on the list does not mean the van in front of you is affected, and a van on the list with the remedy completed is not damaged goods. Only the VIN result for that specific van settles either question. What should concern you is not an open recall, which a dealer remedies free of charge. It is a seller who never checked, cannot show any completion record, and has no service history to go with it.",
      },
      {
        type: "h2",
        heading: "Step 2: Check water before anything cosmetic",
        text: "Water is the used van check that outranks every other house check, on a 2021 or 2022 build and on any other year. A van can pass a driveway walk around and still carry a leak history in its roof seams, window seals and floor. Inspect in this order, and do not let new tires, a clean detail or a long option list move it down the list.",
      },
      {
        type: "ul",
        heading: "Water checks, in order",
        items: [
          "Roof and sealant: every roof seam, vent, antenna, air conditioner and solar panel penetration, looking for cracked, lifted or missing sealant and for fresh sealant laid over old damage",
          "Walls and windows: staining, bubbling or soft spots on wall and ceiling panels, especially below windows and roof fittings, and any sign a panel has been replaced to hide a stain",
          "Floor: walk the whole floor in socks or bare feet and feel for soft, spongy or lifted areas, especially around the bathroom, the galley and the rear doors",
          "Smell: a musty or mildew smell with the van closed up is evidence, not a detail to air out and forget. Ask when it was last opened and how it is stored",
          "Cabinets and storage: look inside low cabinets and under benches with a flashlight for water marks, swollen board edges and corrosion on fittings",
          "Underneath: staining or rust patterns under the bathroom and tank area, and dump valve and tank fitting leaks when the tanks hold water",
        ],
      },
      {
        type: "h2",
        heading: "Step 3: Run every house system, on every power source",
        text: "Present is not working. A refrigerator that is cold on shore power may not run on propane or on the house batteries. A generator that starts may not carry a load. The check is to run each system the way you would camp with it, long enough for it to fail in front of you if it is going to fail. If the seller will not let you run the systems, that refusal is the answer to the check.",
      },
      {
        type: "ul",
        heading: "House systems to run, not just look at",
        items: [
          "Heat and hot water: run the furnace or combined heat and hot water unit until it cycles, and run hot water at the galley and in the bathroom",
          "Refrigerator: confirm it cools on shore power and on its other source, propane or 12 volt, depending on the unit fitted to that van",
          "Air conditioning: run it on shore power, and on the generator if the van is set up to do that, until the air is plainly cold",
          "Generator, if fitted: start it cold, run it under a real load such as the air conditioner or microwave, and check its hour meter against the service records",
          "House batteries and charging: check battery age from labels or records, confirm charging from the engine, from shore power and from solar if fitted, and watch whether the voltage holds under a load",
          "Plumbing under pressure: fill the fresh tank part way, run the pump, open every faucet and the shower in turn, flush the toilet, and look for leaks at fittings while the system is pressurized. Check that the dump valves open, close and seal",
          "Power gear: test every outlet, the inverter if fitted, the awning, any pop top or power bed, and slide or swivel hardware the floor plan uses, through a full cycle each",
        ],
      },
      {
        type: "h2",
        heading: "Step 4: Propane, gas appliances and detectors",
        text: "Two of the largest campaigns in the table above are gas leaks, one at a cooktop burner tube and one at an LP quick disconnect fitting, and both are supplier part failures with free remedies. That history is exactly why the gas check on a 2021 or 2022 van should be a leak test by a qualified inspector or RV technician, not a sniff test by the buyer. The same visit should confirm the cooktop and furnace light and stay lit, and should read the manufacture or expiry dates printed on the carbon monoxide, smoke and propane detectors. Detectors age out whether the van was used or not, and a 2021 or 2022 van is old enough for that date to matter.",
      },
      {
        type: "h2",
        heading: "Step 5: Chassis, tires by date code, and a real test drive",
        text: "The chassis under a 2021 or 2022 Class B is a Mercedes Benz Sprinter, a Ram ProMaster or, on a Winnebago Ekko, a Ford Transit, built on an automotive line, and it should be checked like a used vehicle as well as a used RV. That means two different inspections, covered in the inspector section below. Start with the tires, because they carry a date most sellers do not mention.",
      },
      {
        type: "ul",
        heading: "Chassis and tire checks",
        items: [
          "Tire date codes: find the letters DOT on each sidewall. The last four digits of the code that follows are the week and year the tire was made, so a code ending 3521 was made in week 35 of 2021. Read all four tires and the spare if the van carries one, because tires on the same van are often different ages",
          "Tire age against guidance: NHTSA notes that some vehicle and tire manufacturers recommend replacing tires that are six to ten years old regardless of tread wear. A tire fitted to a 2021 van when it was built sits inside that window now, in November 2026, even if its tread looks deep. Price a set of tires into the deal or walk, but do not accept tread depth as proof a tire is young",
          "Tire condition as well as age: sidewall cracking, uneven wear that points to alignment or suspension wear, and any mismatch of brand, size or load rating across an axle",
          "Brakes, steering and fluids: brake feel and pull on the test drive, steering play, fluid levels and condition, and fresh leaks under the van after the drive, not just before it",
          "Service evidence: oil and filter records, brake and coolant work, and any chassis recall or service campaign completion the seller can show. A diesel Sprinter and a gasoline ProMaster keep different service schedules, so judge the records against the manual for that chassis, not against a generic interval",
          "Test drive length: drive long enough to reach full operating temperature, at highway speed as well as in town, and listen with the radio off. Short loops around the block hide heat, vibration and shifting faults",
        ],
      },
      {
        type: "h2",
        heading: "What to check, model by model",
        text: "The campaigns and systems above land differently on each line. These are the per model notes for the verified models on this site that a buyer is most likely to meet as a 2021 or 2022 used van. Each note names only what the NHTSA documents above support for that line. It does not transfer a campaign from one model to another, and it does not use current model year specifications to describe a 2021 or 2022 van.",
      },
      {
        type: "h3",
        heading: "Winnebago Revel: the awning campaign is the headline check",
        text: "On a 2021 or 2022 [Winnebago Revel](/models/winnebago-revel), start with campaign 22V863, the retractable awning that may extend unintentionally during transit, covering certain 2021 to 2023 Revel models at 4,521 vans. Run the VIN, ask for the remedy record, and operate the awning through a full cycle. Then do the standard Revel work: run the heat and hot water, check the cassette toilet and wet bath area for water signs, and read the tire date codes, because an adventure van can carry hard use as well as high mileage.",
      },
      {
        type: "h3",
        heading: "Winnebago Solis: cooktop, generator and seat belts",
        text: "On a 2021 or 2022 [Winnebago Solis](/models/winnebago-solis), three campaigns can apply: the Suburban cooktop campaign 23V049, the Cummins generator fuel hose campaign 23V307, and the seat belt retractor campaign 21V480 for certain 2021 to 2022 models. The VIN result separates them. In the van, test the flip seat belts on a slope if the floor plan uses them, run the generator under load if one is fitted, and on a pop top floor plan, raise and lower the top and check its canvas, seals and latches for water signs and wear.",
      },
      {
        type: "h3",
        heading: "Winnebago Travato: the superseded awning campaign",
        text: "On a 2021 or 2022 [Winnebago Travato](/models/winnebago-travato), the trap is the awning history. Campaign 23V627 supersedes the earlier 22V696 remedy, and the NHTSA filing says vans repaired under the earlier campaign still need the new remedy. A seller record showing an awning recall done in 2022 is therefore not the end of that check. The Travato can also sit inside the cooktop, generator and seat belt campaigns listed for the Solis above, because those campaigns name both lines. Confirm each one by VIN, not by the seller memory of a dealer visit.",
      },
      {
        type: "h3",
        heading: "Thor Sequence and Thor Tellaro: LP fitting first, then solar and generator",
        text: "On a 2022 [Thor Sequence](/models/thor-sequence) or [Thor Tellaro](/models/thor-tellaro), the first check is the LP quick disconnect campaign 22V300: ask for its completion record and have the inspector leak test the LP system. A small number of early 2022 models also sit inside the solar junction box campaign 21V396, 17 Sequence and 20 Tellaro units in a 53 van total, so only a VIN result can tell you whether a given van is one of them. Certain 2021 to 2023 Sequence and 2021 to 2024 Tellaro models also sit inside the Cummins generator campaign 23V285. Beyond recalls, run the combined heat and hot water unit, test the toilet type fitted to that floor plan, cassette on some floor plans and flush on others, and check the roof solar panel mounting and wiring as part of the roof pass.",
      },
      {
        type: "h3",
        heading: "Coachmen Nova and Coachmen Galleria: the shared generator campaign",
        text: "On a 2021 or 2022 [Coachmen Nova](/models/coachmen-nova) or [Coachmen Galleria](/models/coachmen-galleria), the named campaign in the documents checked for this article is the Forest River Cummins generator campaign 23V286, covering certain 2021 to 2024 Nova and 2021 to 2023 Galleria models among other lines, at 1,027 vehicles in total. If the van has the Cummins Onan generator, run the VIN and then run the generator under load. That shared campaign is also a useful reminder: the same supplier generator sits in vans from competing brands, so a brand level verdict about this era misses the part level facts a VIN check finds.",
      },
      {
        type: "h2",
        heading: "Step 6: Read the records before you talk price",
        text: "Records are the last check because they confirm or undo the first five. Ask for chassis service records, house system service, generator service and hours, recall completion records that match your VIN results, tire purchase receipts that match the date codes you read, and the manuals for the van and its appliances. The strongest 2021 or 2022 buy is usually the van whose first owner worked through the early faults under warranty and kept the paperwork. The weakest is a van with no folder at all, where every claim about maintenance is a story. No price guidance is given in this article, and that is deliberate: the queue rule for this piece is no invented used market prices, and a fair price for a specific van comes from current listings for that model and floor plan, its mileage and condition, and the cost of the faults your inspection actually found, not from the price the seller paid in 2021 or 2022.",
      },
      {
        type: "h2",
        heading: "Who should inspect it: two inspectors, not one",
        text: "A Class B is a vehicle and a house in one box, and no single driveway check covers both well. Use an independent RV inspector for the house side, ideally one certified through the [National Recreational Vehicle Inspectors Association](https://nrvia.org), whose inspection scope covers roof and sealant condition, water intrusion, propane leak testing, electrical systems, appliances and tire date codes. Use a mechanic who knows the specific chassis for the vehicle side: engine, transmission, brakes, suspension and a lift inspection where it is warranted. Ask each inspector, before you book, what is included, whether you get a written report with photos, and whether fluid analysis is included or an extra. Get the inspections done before money changes hands, and make any offer conditional on them if the seller will accept that term.",
      },
      {
        type: "ul",
        heading: "Walk away, or price it as a project, if you find these",
        items: [
          "Water staining, soft floors or walls, or a musty smell the seller explains away without a repair record",
          "An open safety recall the seller refuses to let a dealer remedy before or as part of the sale, or recall records that do not match the VIN result",
          "Tires inside or past the six to ten year replacement window sold as good tires on tread depth alone, with no allowance in the price",
          "House systems the seller will not demonstrate running, especially the generator, the heat and hot water unit, and the refrigerator on its second power source",
          "No service records at all for a van of this age, or records that contradict the hour meter, the odometer or the tire dates you read yourself",
          "Propane or detector problems: a failed leak test, gas appliances that will not stay lit, or detectors past their printed dates with no plan to replace them",
        ],
      },
      {
        type: "ul",
        heading: "Sources for the checks in this article",
        items: [
          "Recall campaigns, model years, production windows and campaign totals: NHTSA Part 573 filings and recall documents for campaigns 23V049, 23V307, 21V480, 22V863, 23V627, 22V300, 21V396, 23V285 and 23V286, checked on November 2, 2026. Campaign totals are the totals published for each campaign across every model it covers",
          "VIN recall lookup, what an open recall means and free dealer remedy: NHTSA recall lookup at nhtsa.gov/recalls",
          "Thor LP quick disconnect identification, the Enerco Group name etched on the recalled fitting dust cap slider: Thor Motor Coach recall repair instructions for campaign 22V300, filed with NHTSA",
          "Thor solar junction box per model counts, 17 Sequence and 20 Tellaro units inside a 53 van total, and the spring 2021 production window: Thor Motor Coach Part 573 filing for campaign 21V396, filed with NHTSA",
          "Tire DOT date code reading, last four digits as week and year of manufacture, and the six to ten year replacement guidance: NHTSA tire guidance, as published on its tire pages",
          "Independent inspection scope, roof, water, propane, electrical, appliances and tire dates: National Recreational Vehicle Inspectors Association inspection practice, at nrvia.org",
          "Era context, shipment figures, the towable frame investigation and why the van record differs: our earlier COVID era used van article, linked in the introduction, with its own RVIA, NHTSA and J.D. Power sources",
        ],
      },
      {
        type: "h2",
        heading: "Check the van, not the era",
        text: "A 2021 or 2022 Class B earns a yes the same way any used van does: a clean VIN result or a plan to complete the free remedies, no water damage, house systems that run under load, tires judged by their dates, and records that match the van in front of you. Start the search itself with the [match quiz](/find-my-van) to settle which floor plans fit how you travel, run the current factory models through the [comparison tool](/compare) so you know what a used van is being priced against, and browse the [full market index](/market) for the wider field. Then take this checklist, and the era evidence in our [COVID era used van guide](/blog/should-you-buy-a-covid-era-used-van), to the specific van, and let that van pass or fail on its own record.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "What should I check first when buying a 2021 or 2022 used Class B van?",
            answer: "Run the van 17 character VIN at nhtsa.gov/recalls before you visit. It lists unrepaired safety recalls for that specific van, and the remedies are free at a dealer. Then confirm the build month on the door jamb label, ask for service and recall completion records, and only then inspect in person, starting with water damage, then house systems under load, then tires by date code.",
          },
          {
            question: "Are 2021 and 2022 Class B vans safe to buy?",
            answer: "A specific van can be, and the checks are named rather than general. The large campaigns for these model years are supplier part failures with free, VIN checkable remedies: the Winnebago Suburban cooktop campaign 23V049 at 9,720 vans, the Cummins generator fuel hose campaigns at 6,536 Winnebago vans and 1,027 Forest River vehicles, and the Thor LP quick disconnect campaign 22V300 at 3,374 vans. Safety for a given van comes from completed recalls, a passed propane leak test, working detectors, sound tires and no water damage, all of which an inspection can verify.",
          },
          {
            question: "Which recalls affect 2021 and 2022 Winnebago vans?",
            answer: "By line: the Solis and Travato can sit inside cooktop campaign 23V049, generator campaign 23V307 and seat belt campaign 21V480. The Travato also sits inside awning campaign 23V627, which supersedes 22V696, so a 2022 awning remedy does not close that check. The Revel sits inside awning campaign 22V863 at 4,521 vans. Only a VIN search at nhtsa.gov/recalls says which campaigns apply to the van in front of you.",
          },
          {
            question: "Which recalls affect 2021 and 2022 Thor Sequence and Tellaro vans?",
            answer: "The 2022 Sequence and Tellaro sit inside LP quick disconnect campaign 22V300 at 3,374 vans. A small number of early 2022 models, 17 Sequence and 20 Tellaro, sit inside solar junction box campaign 21V396, inside a 53 van total. Certain 2021 to 2023 Sequence and 2021 to 2024 Tellaro models also sit inside Cummins generator campaign 23V285. Check the VIN, because none of these campaigns covers every van in the line.",
          },
          {
            question: "How old are the tires on a 2021 or 2022 used van, and when should they be replaced?",
            answer: "Read the date, do not guess from the model year or the tread. The last four digits after DOT on the sidewall are the week and year of manufacture, so 3521 means week 35 of 2021. NHTSA notes that some vehicle and tire manufacturers recommend replacing tires that are six to ten years old regardless of tread wear. A tire made in 2021 is inside that window in November 2026, so budget for tires or negotiate the price, and read all four tires and the spare, because their dates often differ.",
          },
          {
            question: "Should I hire an inspector for a used 2021 or 2022 Class B?",
            answer: "Yes, and hire for both halves of the van. An independent RV inspector, ideally certified through the National Recreational Vehicle Inspectors Association, covers the house: roof and sealant, water intrusion, propane leak testing, electrical systems, appliances and tire date codes. A mechanic who knows the Sprinter, ProMaster or Transit chassis covers the vehicle: engine, transmission, brakes, suspension and fluids. Ask what is included and whether you get a written report with photos before you book.",
          },
          {
            question: "What is a fair price for a 2021 or 2022 used Class B van?",
            answer: "This article does not publish a price, on purpose, because no verified source sets one for a specific van. A fair price comes from current listings for the same model and floor plan, the van mileage and condition, its recall and service records, and the cost of what your inspection found, starting with tires inside the replacement window and any water or system repairs. The price the seller paid in 2021 or 2022 is not evidence of what the van is worth now.",
          },
        ],
      },
    ],
  },
  "promaster-vs-sprinter-vs-transit-class-b": {
    slug: "promaster-vs-sprinter-vs-transit-class-b",
    intro:
      "Pick a chassis first and the Class B market sorts itself into three distinct short lists. Across the nineteen factory models in our verified ledger, nine sit on the Mercedes-Benz Sprinter, five sit on the Ford Transit AWD, and five sit on the Ram ProMaster. Every verified Sprinter is diesel. Every verified Transit is an all-wheel-drive 3.5L EcoBoost V6 gasoline van. Every verified ProMaster is a front-wheel-drive 3.6L Pentastar V6 gasoline van on a 159-inch wheelbase. This guide is our canonical chassis breakdown and model finder: it pairs cargo-shell interior dimensions, drivetrain physics, and service-network realities with exact model-by-model placement across all nineteen verified dossiers.",
    relatedSlugs: [
      "best-sprinter-awd-camper-vans",
      "best-transit-based-class-b-vans",
      "best-ram-promaster-class-b-vans",
      "best-compact-4x4-class-c-rvs",
    ],
    blocks: [
      {
        type: "p",
        text: "Before you compare floor plans, compare the three commercial cargo shells underneath every North American Class B van. High-roof Ford Transits give tall buyers the most standing headroom (81.5 inches in bare cargo trim, roughly four inches taller than the high-roof Sprinter at 76.7 inches), Ram ProMasters carry the widest box between the wheel wells (roughly 60 inches vs. 48 inches on the Sprinter, enabling crosswise sleeping for medium-height adults), and Mercedes-Benz Sprinters own the diesel, high-clearance AWD, and extended 170-inch touring market. Once you settle those physical trade-offs, here is exactly which current factory models sit on each chassis, with the wheelbase and drivetrain the manufacturer publishes. Prices are kept in our [cost guide](/blog/how-much-does-a-class-b-van-cost) and [under $175,000 guide](/blog/best-class-b-vans-under-175k) with their source labels intact.",
      },
      {
        type: "callout",
        text: "**How Sprinter vs. Transit Also Divides Compact 4x4 Class C Crossovers:** If you outgrow ~79–81 inch steel cargo-van walls and want 48–59 gallons of fresh water plus an insulated composite box without slide-outs, the exact same **Sprinter vs. Transit** split governs zero-slide AWD crossovers—explored in our [4x4 Class C & Super C Showroom](/4x4-class-c-rvs) and [Best Compact 4x4 & AWD Class C RVs guide](/blog/best-compact-4x4-class-c-rvs). The [Entegra Condor 22T](/models/entegra-condor-22t), [Jayco Granite Ridge 22T](/models/jayco-granite-ridge-22t), [Winnebago EKKO 22A](/models/winnebago-ekko-22a) ($215,551+), and [AEONrv](/models/aeonrv) ($229,500+) build onto the **Ford Transit 3.5L EcoBoost V6 AWD** cutaway, while the [Entegra Condor 23S](/models/entegra-condor-23s), [Winnebago EKKO 23B](/models/winnebago-ekko-23b) ($250,014+), and [Tiffin Open Trail 25 AO](/models/tiffin-open-trail-25ao) (~$260,379+) build onto the **Mercedes-Benz Sprinter 3500 AWD** 2.0L turbo-diesel cutaway. Ram offers no AWD ProMaster cutaway. Compare them directly in [EKKO 22A vs. EKKO 23B](/compare/winnebago-ekko-22a-vs-winnebago-ekko-23b) and [EKKO 22A vs. AEONrv](/compare/winnebago-ekko-22a-vs-aeonrv), or check real passenger and water weight in our [Payload & Wet-Weight Calculator](/systems/payload-calculator).",
      },
      {
        type: "table",
        caption:
          "Class B Cargo Chassis Platform Comparison: Sprinter vs. Transit vs. ProMaster (19 Verified Models)",
        headers: [
          "Platform Attribute",
          "Mercedes-Benz Sprinter",
          "Ford Transit",
          "Ram ProMaster",
        ],
        rows: [
          [
            "Drivetrain Options",
            "AWD standard on 8 of 9 verified models; RWD standard / AWD optional on [Coachmen Galleria](/models/coachmen-galleria) (2015–2022 used units carry selectable 4x4 low-range)",
            "Intelligent AWD standard across all 5 verified models (no low-range transfer case)",
            "Front-wheel drive (FWD) exclusively — no AWD or 4x4 offered at any price",
          ],
          [
            "Fuel & Engine",
            "2.0L turbo-diesel (208–211 hp) across all 9 verified models",
            "Gasoline only in US Class B market: 3.5L EcoBoost V6 twin-turbo (310 hp / 400 lb-ft, 10-speed auto) across all 5 verified models",
            "3.6L Pentastar V6 gasoline (276 hp / 250 lb-ft, 9-speed automatic) across all 5 verified models",
          ],
          [
            "Standing & Sleeping Geometry",
            "76.7\" bare high-roof cargo height (6' 2\"–6' 3\" finished) · ~48\" between wheel wells (flares or lengthwise beds required)",
            "81.5\" bare high-roof cargo height (tallest of the three by 4+ inches)",
            "6' 3\" finished interior height · ~60\" between wheel wells (widest box for crosswise beds)",
          ],
          [
            "Verified Exterior Lengths",
            "19' 7\" ([Revel](/models/winnebago-revel)) to 24' 9\" ([Interstate 24GLX](/models/airstream-interstate-24glx)) across 144\" & 170\" wheelbases",
            "19' 8\" ([Thor Palladium](/models/thor-palladium)) to 22' 5\" ([Grand Design Lineage VT](/models/grand-design-lineage-vt)) across 148\" & 148\" EXT wheelbases",
            "19' 9\" ([Solis 59P](/models/winnebago-solis)) to 21' 0\" ([Travato](/models/winnebago-travato), Solis 59PX) on 159\" wheelbase",
          ],
          [
            "Service Network & Routine Cost",
            "Mercedes-Benz Sprinter commercial/dealer network ($1,200–$2,500/yr published routine guide range)",
            "Broad nationwide Ford dealer network with domestic gas parts pricing",
            "Nationwide Ram commercial/dealer network ($1,050–$1,500/yr published routine guide range)",
          ],
          [
            "Verified & Listed Coverage",
            "9 verified models ([Best Sprinter AWD Vans](/blog/best-sprinter-awd-camper-vans) · [Compare Sprinters](/compare?vans=winnebago-revel,storyteller-overland-mode,grech-terreno))",
            "5 verified AWD models ([Best Ford Transit AWD Vans](/blog/best-transit-based-class-b-vans) · [Compare Transits](/compare?vans=grand-design-lineage-vt,pleasure-way-ontour-22,coachmen-beyond)) + custom builders ([Sportsmobile](/blog/sportsmobile-review), [Field Van](/blog/field-van-vs-sportsmobile))",
            "5 verified models ([Best Ram ProMaster Vans](/blog/best-ram-promaster-class-b-vans) · [Compare ProMasters](/compare?vans=thor-tellaro,winnebago-solis,winnebago-travato))",
          ],
        ],
      },
      {
        type: "ul",
        heading: "The 19-model verified split at a glance, from the ledger chassis attribute",
        items: [
          "Mercedes-Benz Sprinter, 9 verified models: Winnebago Revel, Storyteller Overland MODE, Remote Vans T-45, Remote Vans Friday, Remote Vans Oasis, Remote Vans Aegis, Coachmen Galleria, Grech Terreno, and Airstream Interstate 24GLX. All diesel; all AWD standard except Coachmen Galleria (RWD standard, AWD optional)",
          "Ford Transit AWD, 5 verified models: Thor Palladium (19' 8\", 350 SRW), Pleasure-Way Ontour 2.2 (21' 10\", 350HD DRW), Grand Design Lineage Series VT (22' 5\", 350HD DRW), Entegra Coach Expanse (22' 0\", 350HD DRW), and Coachmen Beyond (22' 2\", 350HD DRW). All gasoline 3.5L EcoBoost V6 AWD",
          "Ram ProMaster, 5 verified models: Thor Tellaro, Thor Sequence, Winnebago Solis, Winnebago Travato, and Coachmen Nova. All front-wheel drive, all gasoline 3.6L Pentastar V6, all on a 159-inch wheelbase",
        ],
      },
      {
        type: "h2",
        heading: "Sprinter: nine verified models, diesel throughout, in two lengths",
        text: "The Sprinter group is the largest verified group and the only diesel group. It splits cleanly by wheelbase: six shorter vans on the 144-inch wheelbase (Winnebago Revel, Storyteller Overland MODE, and all four Remote Vans tiers—T-45, Friday, Oasis, and Aegis), built around adventure and off-grid power, and three longer vans on the 170-inch wheelbase (Coachmen Galleria, Grech Terreno, and Airstream Interstate 24GLX), built around touring and luxury layouts. All-wheel drive is standard on eight of the nine. The one exception matters: the Coachmen Galleria is rear-wheel drive standard with all-wheel drive optional on all floor plans, per Coachmen's features page.",
      },
      {
        type: "ul",
        heading: "Verified Sprinter models, chassis, wheelbase and drivetrain from the ledger",
        items: [
          "Winnebago Revel: Mercedes-Benz Sprinter 2500 High Roof, 144-inch wheelbase. All-wheel drive, 2.0L high-output turbo-diesel, 211 hp",
          "Storyteller Overland MODE: Mercedes-Benz Sprinter 2500 High Roof, 144-inch wheelbase. All-wheel drive, 2.0L high-output turbo-diesel",
          "Remote Vans T-45, Friday, Oasis & Aegis: Mercedes-Benz Sprinter 2500 High Roof, 144-inch wheelbase. All-wheel drive, 2.0L twin-turbo diesel, 208 hp, 9-speed automatic",
          "Coachmen Galleria: Mercedes-Benz Sprinter 3500 EXT High Roof, 170-inch wheelbase. Rear-wheel drive standard, all-wheel drive optional on all floor plans, 2.0L turbo-diesel, 9-speed automatic",
          "Grech Terreno: Mercedes-Benz Sprinter 3500XD High Roof, 170-inch wheelbase. All-wheel drive, 2.0L high-output diesel, 211 hp / 332 lb-ft, 9-speed automatic, VB air suspension",
          "Airstream Interstate 24GLX: Mercedes-Benz Sprinter 3500 Extended High Roof, 170-inch wheelbase. All-wheel drive, 2.0L high-output turbo-diesel, 9G-TRONIC Plus automatic, air ride suspension",
        ],
      },
      {
        type: "h3",
        heading: "Winnebago Revel: the 144 inch Sprinter benchmark",
        text: "The [Winnebago Revel](/models/winnebago-revel) is the factory adventure benchmark on the short Sprinter. Its ledger placement is the Sprinter at a 144 inch wheelbase, all wheel drive and diesel. A buyer who wants the shortest Sprinter with a factory adventure layout starts here, and a buyer who wants a Winnebago on any other chassis is shopping a different Winnebago: the Solis and the Travato below are ProMasters.",
      },
      {
        type: "h3",
        heading: "Storyteller Overland MODE: a Sprinter now, whatever older pages say",
        text: "The [Storyteller Overland MODE](/models/storyteller-overland-mode) sits on the Sprinter 2500 at a 144 inch wheelbase, all wheel drive and diesel, per Storyteller current page as recorded in our ledger. Older Storyteller history and older search results place the MODE on the Transit. That was an earlier generation. The current MODE must never appear in a Transit list, and it does not appear in one here. Our [Transit guide](/blog/best-transit-based-class-b-vans) makes the same correction in full.",
      },
      {
        type: "h3",
        heading: "Remote Vans T-45, Friday, Oasis and Aegis: four verified Sprinter 144 AWD tiers",
        text: "All four Remote Vans models—the [T-45](/models/remote-vans-t45), [Friday](/models/remote-vans-friday), [Oasis](/models/remote-vans-oasis), and [Aegis](/models/remote-vans-aegis)—share one verified chassis placement: Mercedes-Benz Sprinter 2500 High Roof, 144-inch wheelbase, all-wheel drive, and the 2.0L twin-turbo diesel. Choosing among the four is a battery, suspension, and off-grid tier decision rather than a chassis decision.",
      },
      {
        type: "h3",
        heading: "Coachmen Galleria: the 170 inch Sprinter, and the drivetrain exception",
        text: "The [Coachmen Galleria](/models/coachmen-galleria) is the long wheelbase touring entry in the verified Sprinter group, on the Sprinter 3500 EXT at 170 inches. It is also the exception this whole article has to carry carefully: rear wheel drive is standard, and all wheel drive is optional on all floor plans, per the Coachmen features page recorded in our ledger. Every other verified Sprinter is all wheel drive standard. A buyer who needs all wheel drive in a Galleria is buying an option, not the standard van, and should confirm it on the specific van in front of them.",
      },
      {
        type: "h3",
        heading: "Grech Terreno and Airstream Interstate 24GLX: the 170 inch luxury pair",
        text: "The [Grech Terreno](/models/grech-terreno), on the Sprinter 3500XD at 170 inches, and the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx), on the Sprinter 3500 Extended at 170 inches, are both all wheel drive diesel vans with air suspension or air ride in their ledger drivetrain records. Together with the Galleria, they are the long van half of the Sprinter group: more interior length, a touring layout, and the highest belted seating and luxury positioning in the verified pool. A buyer choosing inside the Sprinter group is often choosing this split first, 144 inches for adventure and parking, 170 inches for touring space.",
      },
      {
        type: "h2",
        heading: "ProMaster: five verified models, one uniform specification",
        text: "The ProMaster group is the opposite of the Sprinter group in one useful way: it is uniform. All five verified models are front wheel drive, all run the gasoline 3.6L V6, and all sit on a 159 inch wheelbase. There is no all wheel drive ProMaster and no diesel ProMaster in the pool, at any price. That uniformity is the finder fact. Choosing inside this group is never a chassis decision, because the chassis is the same; it is a floor plan, bathroom, sleeping and price decision, covered model by model in our other guides.",
      },
      {
        type: "ul",
        heading: "Verified ProMaster models, chassis, wheelbase and drivetrain from the ledger",
        items: [
          "Thor Tellaro: Ram ProMaster 3500 XT Window Van, 159 inch wheelbase. Front-wheel drive, 3.6L Pentastar V6 gasoline (276 hp / 250 lb-ft, 9-speed automatic)",
          "Thor Sequence: Ram ProMaster 3500 Window Van, 159 inch wheelbase. Front-wheel drive, 3.6L Pentastar V6 gasoline (276 hp / 250 lb-ft, 9-speed automatic)",
          "Winnebago Solis: Ram ProMaster, 159 inch wheelbase. Front-wheel drive, 3.6L Pentastar V6 gasoline (276 hp / 250 lb-ft, 9-speed automatic). The Solis line covers the 59P and 59PX floor plans",
          "Winnebago Travato: Ram ProMaster 3500, 159 inch wheelbase. Front-wheel drive, 3.6L Pentastar V6 gasoline (276 hp / 250 lb-ft, 9-speed automatic)",
          "Coachmen Nova: Ram ProMaster 3500, 159 inch wheelbase. Front-wheel drive, 3.6L Pentastar V6 gasoline (276 hp / 250 lb-ft, 9-speed automatic)",
        ],
      },
      {
        type: "h3",
        heading: "Thor Tellaro and Thor Sequence: two Thor lines, one ProMaster placement",
        text: "The [Thor Tellaro](/models/thor-tellaro) and the [Thor Sequence](/models/thor-sequence) are close twins in this finder, on the same ProMaster 3500 chassis at the same 159 inch wheelbase with the same front wheel drive V6. Nothing in their chassis placement separates them. Thor as a brand separates a lot, though: Thor other Class B lines sit on other chassis, which is the brand trap covered below. Within these two lines, choose on floor plan and the specific van, and run them side by side in the [comparison tool](/compare).",
      },
      {
        type: "h3",
        heading: "Winnebago Solis and Winnebago Travato: the Winnebago ProMaster pair",
        text: "The [Winnebago Solis](/models/winnebago-solis) and the [Winnebago Travato](/models/winnebago-travato) are Winnebago ProMaster half, both front wheel drive gasoline vans on a 159 inch wheelbase. Set against the Revel, they state the Winnebago split plainly: one brand, two chassis, and no overlap. A shopper who starts with the Winnebago name still has to pick a chassis, because the name alone picks neither the fuel, nor the drivetrain, nor the wheelbase.",
      },
      {
        type: "h3",
        heading: "Coachmen Nova: the Coachmen ProMaster",
        text: "The [Coachmen Nova](/models/coachmen-nova) completes the Coachmen split that runs through this whole article. Coachmen builds one verified model on each chassis: the Galleria on the Sprinter above, the Nova here on the ProMaster, and the Beyond on the Transit in the listed table below. The Nova placement itself is the uniform ProMaster one, a 3500 at 159 inches, front wheel drive and gasoline. Our [winter guide](/blog/best-class-b-vans-for-winter) covers the Nova cold weather options, which are options and not a standard rating.",
      },
      {
        type: "h2",
        heading: "Transit: five verified AWD models, plus listed & custom options",
        text: "All five flagship factory Ford Transit AWD Class B vans now live inside our 19-model verified ledger with full specification dossiers and direct placement in our [comparison workbench](/compare?vans=grand-design-lineage-vt,pleasure-way-ontour-22,coachmen-beyond). Every one pairs Ford's 3.5L EcoBoost V6 twin-turbo gasoline engine (310 hp / 400 lb-ft) and 10-speed SelectShift automatic with Intelligent AWD—delivering snow and gravel traction without diesel DEF/DPF emissions hardware, though without a two-speed low-range transfer case.",
      },
      {
        type: "ul",
        heading: "Verified Ford Transit AWD models, chassis, wheelbase and drivetrain from the ledger",
        items: [
          "[Thor Palladium](/models/thor-palladium): Ford Transit 350 High Roof AWD (148-inch WB, single rear wheel), 19' 8\" long, $189,560–$190,960 factory MSRP",
          "[Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22): Ford Transit 350HD High Roof AWD (148-inch Extended WB, dual rear wheel), 21' 10\" long, $207,995 factory MSRP, 600Ah standard lithium",
          "[Grand Design Lineage Series VT](/models/grand-design-lineage-vt): Ford Transit 350HD High Roof AWD (148-inch Extended WB, dual rear wheel), 22' 5\" long, $208,813 factory MSRP, 8.6 kWh 48V Lithionics & optional 4-sleeper LVT1-POP pop-top",
          "[Entegra Coach Expanse](/models/entegra-expanse): Ford Transit 350HD High Roof AWD (148-inch Extended WB, dual rear wheel, 3.73 LSD), 22' 0\" long, two floor plans (21B power sofa, 21T twin beds w/ 48V option), ~$213,713 dealer MSRP baseline",
          "[Coachmen Beyond](/models/coachmen-beyond): Ford Transit 350HD High Roof AWD (148-inch Extended WB, dual rear wheel), 22' 2\" long, three floor plans (22C, 22D, 22RB) w/ optional 13.8 kWh Li3 lithium, ~$215,000 dealer MSRP baseline",
        ],
      },
      {
        type: "p",
        text: "Two additional factory Transit lines remain listed in our [market index](/market) pending full manufacturer spec sheets: the Thor Talavera (the Palladium's Transit Trail lifted sister) and the new 2027 Forest River Lucent (2TBA and 5RLA launch layouts). See our complete [Best Transit-Based Class B Vans guide](/blog/best-transit-based-class-b-vans) for custom Transit builders including [Sportsmobile](/blog/sportsmobile-review), VanDOit, ModVans, and our [PNW Builders Directory](/builders).",
      },
      {
        type: "h2",
        heading: "Custom builders across all three chassis",
        text: "Custom builders operate differently from fixed factory lines: they start from bare cargo vans and build per client. [Sportsmobile](/blog/sportsmobile-review) converts the Sprinter, Ford Transit AWD, Ram ProMaster, and Chevrolet Express, while our [Pacific Northwest Builders Directory](/builders) tracks eight verified regional outfitters building across Sprinter and Transit platforms.",
      },
      {
        type: "h2",
        heading: "Brand does not tell you the chassis",
        text: "The most common way to misuse a finder like this is to shop by brand and assume the chassis follows. In the current factory market it does not, and three brands in the verified and listed pools prove it.",
      },
      {
        type: "ul",
        heading: "The brand splits, from the placements above",
        items: [
          "Coachmen splits three ways: Galleria on the Sprinter, Nova on the ProMaster, Beyond on the Transit. One brand, all three chassis",
          "Thor splits across all three as well in the wider pool: Sequence and Tellaro on the ProMaster, Palladium and its sister Talavera on the Transit, and Sanctuary and Tranquility named as Thor Sprinters in our Transit guide. Those two Sprinter lines are article sourced with no ledger file here, so they are named in this sentence only and given no table row in this finder",
          "Winnebago splits two ways: Revel on the Sprinter, Solis and Travato on the ProMaster. Winnebago has no current Transit Class B in our market index",
          "Storyteller Overland and Remote Vans and Grech and Airstream are Sprinter only in the placements above, and Forest River enters with the Lucent on the Transit and the Sommar on the ProMaster in its launch release, the Sommar named here from that release and given no table row",
        ],
      },
      {
        type: "h2",
        heading: "How to use this finder",
        text: "Work in order. First, decide whether the chassis short list itself rules anything out: diesel and all-wheel drive standard point to the Sprinter list, with the Galleria option exception checked van by van; the lowest entry prices and a uniform gasoline front-wheel-drive specification point to the ProMaster list, which is also where every qualifier in our [under $175,000 guide](/blog/best-class-b-vans-under-175k) sits; the tallest interior and Ford service point to the Transit, where your factory choice is the short listed set above and your wider choice is the builders. Second, weigh the physical shell dimensions and AWD vs. FWD realities in the platform table at the top of this article alongside our [4x4 & AWD breakdown](/blog/4x4-van-is-it-worth-it). Third, choose inside your chassis list on the things the chassis does not decide: floor plan, bathroom, sleeping and water, which our [bathroom](/blog/class-b-van-bathrooms-wet-bath-dry-bath), [sleeps four](/blog/class-b-vans-that-sleep-four) and [fresh water](/blog/class-b-fresh-water-capacity-compared) guides cover model by model. Ownership cost follows the same split, as our [ownership cost guide](/blog/cost-of-owning-a-class-b-van) shows: maintenance and fuel are organized by chassis group, not by conversion brand.",
      },
      {
        type: "ul",
        heading: "Sources for the placements in this article",
        items: [
          "Every chassis, wheelbase and drivetrain placement for our verified Sprinter and ProMaster models: the Starry Van verified ledger in data/facts, one placement basis throughout, the ledger chassis attribute per model, as recorded from each manufacturer spec or features page and re-verified in October 2026",
          "Coachmen Galleria drivetrain, rear wheel drive standard with all wheel drive optional on all floor plans: Coachmen Galleria features page, as recorded in our verified ledger",
          "Coachmen Beyond chassis and engine, Entegra Coach Expanse chassis and engine, Thor Palladium chassis, and Forest River Lucent chassis: the listed model ledgers behind our Transit guide, checked against each manufacturer page or launch release on October 20, 2026",
          "Remote Vans Oasis and T-45 chassis, Sprinter 144 inch with all wheel drive, as listed models: Remote Vans own pages, as recorded in our market records",
          "Sportsmobile platforms, Sprinter, Transit, ProMaster and Chevrolet Express: Sportsmobile own material, as recorded in our verified Sportsmobile ledger",
          "Cargo shell standing height and wheel-well width comparisons: Mercedes-Benz Sprinter, Ford Transit, and Ram ProMaster manufacturer cargo van specifications",
        ],
      },
      {
        type: "h2",
        heading: "Start with the chassis, then work your short list",
        text: "Nine Sprinters, five Ford Transit AWDs, and five Ram ProMasters: that 19-model verified map tells you exactly which short list to work once you pick your chassis. Open any dossier linked above, compare models across all three platforms in the [comparison workbench](/compare?vans=winnebago-revel,grand-design-lineage-vt,winnebago-travato), take the [match quiz](/find-my-van) to score all 19 verified vans against sleeping, bathroom, and winter constraints, and browse the [full 82-model market index](/market) for wider listed models.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Which Class B vans are built on the Sprinter?",
            answer: "Nine verified models: the Winnebago Revel, Storyteller Overland MODE, Remote Vans T-45, Friday, Oasis, and Aegis (all 144-inch wheelbase), plus the Coachmen Galleria, Grech Terreno, and Airstream Interstate 24GLX (all 170-inch wheelbase). Every verified Sprinter is diesel, and eight of the nine include AWD standard (Galleria is RWD standard, AWD optional).",
          },
          {
            question: "Which Class B vans are built on the ProMaster?",
            answer: "Five verified models: the Thor Tellaro, the Thor Sequence, the Winnebago Solis, the Winnebago Travato and the Coachmen Nova. The group is uniform: every one is front wheel drive, runs the gasoline 3.6L V6, and sits on a 159 inch wheelbase. There is no all wheel drive or diesel ProMaster model in the verified pool.",
          },
          {
            question: "Which Class B vans are built on the Transit?",
            answer: "Five verified Ford Transit AWD models: the Thor Palladium, Pleasure-Way Ontour 2.2, Grand Design Lineage Series VT, Entegra Coach Expanse, and Coachmen Beyond—all powered by the 3.5L EcoBoost V6 AWD drivetrain. Listed factory models in our market index also include the Thor Talavera and 2027 Forest River Lucent.",
          },
          {
            question: "Is the Storyteller Overland MODE a Transit van?",
            answer: "Not anymore. The current Storyteller Overland MODE is built on the Mercedes Sprinter 2500 at a 144 inch wheelbase, all wheel drive and diesel, per Storyteller current page as recorded in our verified ledger. Earlier MODE vans were Transit based, which is why older articles and search results still place it on the Transit.",
          },
          {
            question: "Are all Sprinter Class B vans all wheel drive?",
            answer: "No. Eight of the nine verified Sprinter models are all-wheel drive standard. The Coachmen Galleria is the exception: rear-wheel drive is standard, and all-wheel drive is optional on all floor plans, per Coachmen's features page as recorded in our ledger. Confirm the drivetrain on the specific Galleria in front of you.",
          },
          {
            question: "Does the brand tell you which chassis a Class B van uses?",
            answer: "No. Coachmen builds one verified model on each chassis: the Galleria on the Sprinter, the Nova on the ProMaster, and the Beyond on the Transit. Winnebago splits two ways: the Revel on the Sprinter and the Solis and Travato on the ProMaster. Thor builds the Sequence and Tellaro on the ProMaster, the Palladium and Talavera on the Transit, and the Sanctuary and Tranquility on the Sprinter. Shop the model placement, not the brand name.",
          },
          {
            question: "Which chassis should I choose for a Class B van?",
            answer: "Start from the platform comparison table and the short lists in this finder. The Sprinter list is the diesel list, mostly AWD standard, split between 144-inch adventure vans and 170-inch luxury tourers. The Transit list delivers the tallest 81.5-inch cabin, 310 hp gasoline EcoBoost AWD, and nationwide Ford dealer service. The ProMaster list is the uniform gasoline FWD list on a 159-inch wheelbase, holding the lowest entry prices and widest body for crosswise sleeping.",
          },
        ],
      },
    ],
  },
  "best-class-b-vans-under-175k": {
    slug: "best-class-b-vans-under-175k",
    intro:
      "Four of the fourteen Class B models we track with verified figures start under $175,000 on a manufacturer-published starting price: three sit on the front-wheel-drive Ram ProMaster chassis with enclosed wet baths (Thor Tellaro from $140,560, Thor Sequence from $151,060, and Winnebago Solis 59P at $156,254), and exactly one sits on the all-wheel-drive Mercedes-Benz Sprinter 144—the [Remote Vans T-45](/models/remote-vans-t45) at $174,900 Manufacturer Direct, squeezing under the ceiling by $100 with an 8.4 kWh 51V Lithionics battery and a stowable Cyber Shower in place of a fixed wet bath. Every figure below comes from our verified ledger on manufacturer-published starting prices before options, with dealer-priced near misses named separately.",
    relatedSlugs: [
      "how-much-does-a-class-b-van-cost",
      "class-b-vans-that-sleep-four",
      "cost-of-owning-a-class-b-van",
    ],
    blocks: [
      {
        type: "p",
        text: "The label on the price decides whether this band means anything. A manufacturer starting price is the figure the maker publishes for the lowest priced floor plan, before options. A dealer figure is what a dealer publishes for a model whose maker publishes no price, or the sticker on one specific van. A discounted dealer sale price is neither, and using sale prices would put almost any model under almost any line for as long as one listing lasted. So this article holds the rule our [cost guide](/blog/how-much-does-a-class-b-van-cost) holds: starting prices only, source labels intact. On that basis the under $175,000 factory market is three ProMaster models from two brands, and that small answer is the finding.",
      },
      {
        type: "ul",
        heading: "The verified table: Class B starting prices under $175,000, per floor plan",
        items: [
          "Thor Tellaro 20L: $140,560 starting price, manufacturer figure from Thor model page. Enclosed wet bath, gravity flush toilet to a 13.5 gallon black tank, 22 gallons fresh water, sleeps two as standard",
          "Thor Tellaro 20U: $162,120 starting price, manufacturer figure from Thor floor plan page. Enclosed wet bath, cassette toilet at 4.75 gallons, 27 gallons fresh water, sleeps two as standard",
          "Thor Tellaro 20Y: $162,960 starting price, manufacturer figure from Thor floor plan page. Enclosed wet bath, gravity flush toilet to a 14 gallon black tank, 35 gallons fresh water, sleeps two as standard",
          "Thor Sequence 20L: $151,060 starting price, manufacturer figure from Thor model page. Enclosed wet bath, gravity flush toilet to a 13.5 gallon black tank, 22 gallons fresh water, sleeps two as standard",
          "Thor Sequence 20U: $162,120 to $165,060 starting prices, manufacturer figures from Thor floor plan pages. Enclosed wet bath, cassette toilet at 4.75 gallons, 27 gallons fresh water, sleeps two as standard",
          "Thor Sequence 20Y: $162,960 starting price, manufacturer figure from Thor floor plan page. Enclosed wet bath, gravity flush toilet to a 14 gallon black tank, 35 gallons fresh water, sleeps two as standard",
          "Winnebago Solis 59P: $156,254 starting price, manufacturer figure from Winnebago own Solis page. Enclosed wet bath with a swiveling cassette toilet, 20 gallons fresh water, sleeps four as standard with the pop-top",
          "Not in this table: the Winnebago Solis 59PX, which starts at $180,487 on Winnebago own page. The Solis name alone does not put a van under the line; the 59P floor plan does",
        ],
      },
      {
        type: "table",
        caption:
          "Verified Sub-$175,000 Factory Class B Models & Floor Plans ([Compare All Three](/compare?vans=thor-tellaro,thor-sequence,winnebago-solis))",
        headers: [
          "Model & Floor Plan",
          "Chassis & Drive",
          "Published Starting MSRP",
          "Sleeps",
          "Fresh / Gray Water",
          "Toilet Setup",
        ],
        rows: [
          [
            "[Thor Tellaro](/models/thor-tellaro) 20L",
            "Ram ProMaster 3500 XT 159\" · FWD gas",
            "$140,560 (Thor model page)",
            "2 (4 w/ optional Sky Bunk)",
            "22 gal fresh / 13 gal gray",
            "Gravity-flush to 13.5 gal black tank",
          ],
          [
            "[Thor Tellaro](/models/thor-tellaro) 20U",
            "Ram ProMaster 3500 XT 159\" · FWD gas",
            "$162,120 (Thor floor-plan page)",
            "2 (4 w/ optional Sky Bunk)",
            "27 gal fresh / 20 gal gray",
            "4.75 gal cassette toilet",
          ],
          [
            "[Thor Tellaro](/models/thor-tellaro) 20Y",
            "Ram ProMaster 3500 XT 159\" · FWD gas",
            "$162,960 (Thor floor-plan page)",
            "2",
            "35 gal fresh / 28 gal gray",
            "Gravity-flush to 14 gal black tank",
          ],
          [
            "[Thor Sequence](/models/thor-sequence) 20L",
            "Ram ProMaster 3500 159\" · FWD gas",
            "$151,060 (Thor model page)",
            "2 (optional Sky Bunk; still rated 2)",
            "22 gal fresh / 13 gal gray",
            "Gravity-flush to 13.5 gal black tank",
          ],
          [
            "[Thor Sequence](/models/thor-sequence) 20U",
            "Ram ProMaster 3500 159\" · FWD gas",
            "$162,120–$165,060 (Thor floor-plan pages)",
            "2",
            "27 gal fresh / 20 gal gray",
            "4.75 gal cassette toilet",
          ],
          [
            "[Thor Sequence](/models/thor-sequence) 20Y",
            "Ram ProMaster 3500 159\" · FWD gas",
            "$162,960 (Thor floor-plan page)",
            "2",
            "35 gal fresh / 28 gal gray",
            "Gravity-flush to 14 gal black tank",
          ],
          [
            "[Winnebago Solis](/models/winnebago-solis) 59P",
            "Ram ProMaster 159\" · FWD gas",
            "$156,254 (Winnebago Solis page)",
            "4 standard (includes pop-top)",
            "20 gal fresh / 20 gal gray",
            "5 gal swiveling cassette toilet",
          ],
          [
            "[Remote Vans T-45](/models/remote-vans-t45)",
            "Mercedes-Benz Sprinter 144\" · AWD diesel",
            "$174,900 (Remote Vans direct price)",
            "2–4 (queen + Vanhalla swing seat)",
            "30 gal fresh / 24 gal heated gray",
            "Stowable Cyber Shower (non-recirc.) + portable cassette",
          ],
        ],
      },
      {
        type: "p",
        text: "One logged conflict belongs with the Thor figures. Thor class B lineup page lists a flat $161,560 for both the Tellaro and the Sequence, while the dedicated model pages publish $140,560 and $151,060 as the low ends. The model page figures govern here, per our manufacturer first policy, and the disagreement stays logged in our ledger rather than hidden. Either way, all three Thor floor plans for each line start under $175,000, so the conflict does not change who qualifies. It changes only the exact starting figure a buyer should budget from, which is why the model page for the specific floor plan is the page to check.",
      },
      {
        type: "h2",
        heading: "The three qualifiers, model by model",
        text: "All three qualifiers are front wheel drive, gasoline, ProMaster based vans with enclosed wet baths. The differences that matter are the starting figure, the floor plan spread, the toilet type, the fresh water size, and whether the van sleeps four without adding an option.",
      },
      {
        type: "h3",
        heading: "Thor Tellaro: from $140,560, the lowest starting price in the pool",
        text: "The [Thor Tellaro](/models/thor-tellaro) is the cheapest verified Class B van on a manufacturer figure, and the only model in the pool that starts under $150,000. All three of its floor plans start under $175,000: the 20L at $140,560, the 20U at $162,120, and the 20Y at $162,960, per Thor own floor plan pages. That spread matters more than the headline. A buyer who wants the 20U or 20Y layout is a $162,000 plus buyer before options, whatever the starting price says. The bathroom splits by floor plan, covered in our [bathroom guide](/blog/class-b-van-bathrooms-wet-bath-dry-bath): a cassette toilet on the 20U, and a gravity flush toilet to a black tank on the 20L and 20Y. Fresh water splits the same way, at 22 gallons on the 20L, 27 on the 20U, and 35 on the 20Y, so the 20Y carries the largest fresh tank in this band. Thor rates the Tellaro at two sleepers as standard. It reaches four only with the optional Sky Bunk pop-top, which is an option at extra cost, not the standard rating, as our [sleeps four guide](/blog/class-b-vans-that-sleep-four) sets out.",
      },
      {
        type: "h3",
        heading: "Thor Sequence: from $151,060, the second Thor line under the line",
        text: "The [Thor Sequence](/models/thor-sequence) starts at $151,060 for the 20L, a manufacturer figure from Thor model page, with the 20U at $162,120 to $165,060 and the 20Y at $162,960. Like the Tellaro, every Sequence floor plan starts under $175,000. The two Thor lines are close twins on the figures this article can verify: the same ProMaster 3500 chassis, the same floor plan names, the same bathroom split with a cassette toilet on the 20U and a flush toilet to a black tank on the 20L and 20Y, and the same fresh water split of 22, 27, and 35 gallons by floor plan. Thor rates the Sequence at two sleepers as standard as well. A buyer choosing between the Tellaro and the Sequence is therefore choosing on layout details, equipment lists, and the specific van and price in front of them, not on a verified headline figure that separates the two lines. Compare the two side by side in the [comparison tool](/compare) and on their model pages before treating either starting price as the price of the van you want.",
      },
      {
        type: "h3",
        heading: "Winnebago Solis 59P: $156,254, and the only qualifier that sleeps four as standard",
        text: "The [Winnebago Solis](/models/winnebago-solis) qualifies in one floor plan only. The 59P starts at $156,254, a manufacturer Starting At figure on Winnebago own Solis page. The 59PX starts at $180,487 on the same page and is out, so any claim that the Solis starts under $175,000 needs the 59P qualifier attached to it. Inside the band, the 59P is the differentiator on sleeping: Winnebago rates it at four as a standard configuration, with the pop-top loft counted in that rating, which makes it the only qualifier that sleeps four without an added option. Its trade is water. At 20 gallons, the 59P carries the smallest fresh tank in this band, against 22 to 35 gallons on the Thor floor plans, and our [fresh water guide](/blog/class-b-fresh-water-capacity-compared) shows what that means for days between fills. Its bathroom is an enclosed wet bath with a swiveling cassette toilet on every Solis floor plan, covered in our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets). A family of four shopping this band on a manufacturer starting price has, on verified figures, exactly one factory option, and this is it.",
      },
      {
        type: "h2",
        heading: "What each van gives up at this band",
        text: "The band has a shape, and the shape is the honest limit of shopping under $175,000 on a starting price. Every qualifier is a front wheel drive ProMaster van on gasoline. No all wheel drive, no diesel, and no Sprinter or Transit factory option exists under the line on a manufacturer starting price in the verified pool. That absence is a finding, stated as such, not a gap to fill with dealer sale prices. On winter use, per our [winter guide](/blog/best-class-b-vans-for-winter), the Thor lines carry heat pads, and Thor publishes no winter package and no insulation rating for the Sequence or the Tellaro, so neither should be upgraded to a four-season claim. Every qualifier has an enclosed wet bath, and none offers a dry bath, which is true of the whole verified pool. What the band buys you is a complete new factory van with a real bathroom at the lowest verified prices in the market. What it does not buy is drivetrain choice, a published winter rating, or, except in the Solis 59P, standard sleeping for four.",
      },
      {
        type: "h2",
        heading: "The near misses, and why each one is out",
        text: "Four names come up in almost every under $175,000 search, and each one fails the band for a stated reason. Naming them here, with the reason, is what keeps the table above honest.",
      },
      {
        type: "ul",
        heading: "Near misses, with the reason each is out or listed only",
        items: [
          "Coachmen Nova: $178,801, which is over the $175,000 line, and it is a dealer figure. Coachmen publishes no MSRP for the Nova, so the figure in our ledger is a dealer MSRP for the 2026 20RB. It is out twice over, and it is not rounded down or averaged into the band. See the [Coachmen Nova](/models/coachmen-nova) model page for the labeled figure",
          "Winnebago Travato: $183,783, over the line, and also a dealer figure. Winnebago publishes no Travato price, so our ledger carries a dealer base from Lichtsinn RV. See the [Winnebago Travato](/models/winnebago-travato) model page",
          "Winnebago Solis 59PX: $180,487 starting price on Winnebago own page, over the line. Same nameplate as the qualifier, different floor plan, different answer",
          "Remote Vans T-45 ($174,900 direct — now verified in the table above): previously listed-only, the [Remote Vans T-45](/models/remote-vans-t45) now carries a completed fact ledger and qualifies by $100 as the sole AWD Sprinter under $175,000, trading an enclosed wet bath, overhead shelf, and recirculating shower loop for 8.4 kWh of 51V Lithionics power and Sprinter AWD; stepping to the [Remote Vans Friday](/models/remote-vans-friday) ($194,900) crosses the line",
          "Sportsmobile conversions: published conversion ranges of $80,000 to $125,000 for Transit builds are conversion prices only and exclude the van itself, so they never belong in a factory starting price band, as our [cost guide](/blog/how-much-does-a-class-b-van-cost) sets out",
          "Dealer sale and discount prices generally: advertised sale prices on specific vans run below MSRP across the market. They are prices for one van at one dealer at one moment, not starting prices for a model line, and this band does not use them",
        ],
      },
      {
        type: "h2",
        heading: "How to choose inside a three van band",
        text: "Start with sleeping, because it narrows the band fastest. If four people need to sleep in the van as a standard configuration, the Solis 59P is the only qualifier, and the decision becomes whether its 20 gallon fresh tank and cassette wet bath work for you. If two people travel, all three lines stay in play, and the next filter is the bathroom and water pairing by floor plan: the Thor 20U floor plans pair the band cassette option with 27 gallons of fresh water, the Thor 20Y floor plans pair a flush toilet and black tank with the band largest 35 gallons, and the Thor 20L floor plans are the lowest priced way into each Thor line at 22 gallons. Then price the specific van, not the line. The starting figure belongs to one floor plan before options, and options, a different floor plan, and dealer pricing on a specific unit all move the final figure up from it, which is also why ownership cost belongs in a separate column, as our [ownership cost guide](/blog/cost-of-owning-a-class-b-van) sets out. If your ceiling is firm at $175,000 for the finished van rather than the starting figure, treat the Thor 20L floor plans and the Solis 59P as your realistic starting points and get an out the door price on the exact van before you assume it fits.",
      },
      {
        type: "ul",
        heading: "Sources for the figures in this article",
        items: [
          "Thor Tellaro starting prices by floor plan, 20L from $140,560, 20U from $162,120, 20Y from $162,960, and the logged lineup page figure of $161,560: [Thor Tellaro model page](https://www.thormotorcoach.com/tellaro) and Thor own floor plan pages, as recorded in our verified ledger",
          "Thor Sequence starting prices by floor plan, 20L from $151,060, 20U $162,120 to $165,060, 20Y from $162,960, and the same logged lineup page figure: [Thor Sequence model page](https://www.thormotorcoach.com/sequence) and Thor own floor plan pages, as recorded in our verified ledger",
          "Winnebago Solis 59P Starting At $156,254 and 59PX Starting At $180,487: [Winnebago Solis page](https://www.winnebago.com/models/solis-series/solis), re-verified October 16, 2026 in our verified ledger",
          "Coachmen Nova $178,801 dealer MSRP for the 2026 20RB, labeled a dealer figure because Coachmen publishes no Nova MSRP, and Winnebago Travato $183,783 dealer base from Lichtsinn RV, labeled a dealer figure because Winnebago publishes no Travato price: our verified ledger, as published in our [cost guide](/blog/how-much-does-a-class-b-van-cost)",
          "Remote Vans T-45 $174,900 from Remote Vans own comparison page, recorded as a listed model in our market index, not as a verified pool model: [Remote Vans comparison page](https://remotevans.com/compare-adventure-vans/)",
          "Fresh water, bathroom, toilet and sleeping figures for every model above: the Starry Van verified ledger in data/facts, as published in our fresh water, bathroom, cassette toilet and sleeps four guides linked in this article",
        ],
      },
      {
        type: "h2",
        heading: "Three vans under the line, then price the exact one",
        text: "Under $175,000 on a manufacturer published starting price, the factory Class B market is the [Thor Tellaro](/models/thor-tellaro), the [Thor Sequence](/models/thor-sequence), and the [Winnebago Solis](/models/winnebago-solis) in its 59P floor plan. That is a narrow band, and a narrow band is useful: it tells a buyer exactly where new van money goes furthest, and exactly what has to be given up to stay under the line. Run the three through the [comparison tool](/compare), take the [match quiz](/find-my-van) to weigh price against sleeping, water and bathroom layout, and browse the [full market index](/market) for the listed models outside the verified pool, including the T-45 named above. Then price the exact floor plan and the exact van in front of you, because the starting price is a floor for the line, not a promise for a specific unit.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Which Class B vans cost under $175,000?",
            answer: "On manufacturer-published starting prices in our verified Class B pool, four models qualify: three Ram ProMaster FWD vans with enclosed wet baths—the Thor Tellaro from $140,560, the Thor Sequence from $151,060, and the Winnebago Solis 59P at $156,254—plus one all-wheel-drive Mercedes-Benz Sprinter 144, the Remote Vans T-45 at $174,900 Manufacturer Direct (with an 8.4 kWh 51V Lithionics battery and stowable Cyber Shower rather than an enclosed wet bath).",
          },
          {
            question: "What is the cheapest Class B van under $175,000?",
            answer: "The Thor Tellaro, at a manufacturer starting price of $140,560 for the 20L floor plan, from Thor own model page. Its other floor plans also start under the line, at $162,120 for the 20U and $162,960 for the 20Y. Thor class B lineup page lists a flat $161,560 for the Tellaro; the model page figure governs on this site, and the disagreement is logged in our ledger.",
          },
          {
            question: "Is the Coachmen Nova under $175,000?",
            answer: "No. The Nova figure in our verified ledger is $178,801, which is over the $175,000 line, and it is a dealer figure, because Coachmen publishes no MSRP for the Nova. The $178,801 is a dealer MSRP for the 2026 20RB. Dealer sale prices on specific Nova units can be lower, but a sale price on one van is not a starting price for the model line, and this band uses starting prices only.",
          },
          {
            question: "Is the Winnebago Solis under $175,000?",
            answer: "Only in one floor plan. The Solis 59P starts at $156,254, a manufacturer Starting At figure on Winnebago own Solis page. The Solis 59PX starts at $180,487 on the same page and is over the line. The 59P is also the only van in this band that sleeps four as a standard configuration, and it carries the smallest fresh tank in the band, at 20 gallons.",
          },
          {
            question: "Are there any Sprinter Class B vans under $175,000?",
            answer: "Not in the verified pool on a manufacturer published starting price. Every Sprinter model in the pool starts at $192,206 or more on its verified figure. The Remote Vans T-45, a Sprinter based model listed in our market index at $174,900 from Remote Vans own comparison page, is a listed model, not a verified pool model, so it is named in this article as a listed near entry and not counted as a qualifier in the verified table.",
          },
          {
            question: "Which van under $175,000 sleeps four?",
            answer: "The Winnebago Solis 59P, rated at four by Winnebago as a standard configuration with its pop-top loft. The Thor Tellaro is rated at two as standard and reaches four only with the optional Sky Bunk pop-top, which is an added option, not the standard rating. The Thor Sequence is also rated at two as standard. Sleeping figures for all three are covered model by model in our sleeps four guide.",
          },
          {
            question: "Why does this article not use dealer sale prices?",
            answer: "Because a sale price belongs to one specific van at one dealer at one moment, and it changes or disappears with that listing. A starting price belongs to the model line and can be checked on the manufacturer page. Mixing sale prices into a price band would put almost any model under almost any line and would make the band impossible to verify, which is the problem this site exists to fix.",
          },
        ],
      },
    ],
  },
  "cost-of-owning-a-class-b-van": {
    slug: "cost-of-owning-a-class-b-van",
    intro:
      "A Class B van costs money in six places after you buy it: insurance, maintenance, fuel, storage, tires and depreciation. Depreciation is the largest of the six and the only one that is not a cash cost. Start with the honest limit of this article: our verified ledger, the record behind every other guide on this site, contains no ownership cost figures at all. It verifies purchase prices, chassis, fuel tank sizes, warranties and two tire fitments, and nothing else in this article. So every ownership figure below was sourced fresh on October 25, 2026, is published as a range, and is shown with its source and its basis: who the figure assumes you are, how you use the van, and where you keep it. Where published sources disagree, both figures are shown. There is no single national number for any of these costs, and any article that gives you one without its basis is guessing.",
    relatedSlugs: [
      "how-much-does-a-class-b-van-cost",
      "best-class-b-vans-for-winter",
      "class-b-fresh-water-capacity-compared",
    ],
    blocks: [
      {
        type: "p",
        text: "Keep ownership cost and purchase price in separate columns, because they answer different questions. Purchase price is covered in our [cost guide](/blog/how-much-does-a-class-b-van-cost): verified starting prices run from $140,560 for the [Thor Tellaro](/models/thor-tellaro) to $290,400 for the [Grech Terreno](/models/grech-terreno), with one model under $150,000, six between $150,000 and $200,000, and five at $200,000 or more. None of the figures below is added to those prices, and none of them changes them. A cheaper van to buy can be the more expensive van to run, because running cost follows the chassis, the value you insure, and whether you pay to store it, not the badge on the door.",
      },
      {
        type: "ul",
        heading: "Ownership costs at a glance, ranges with their basis, checked October 25, 2026",
        items: [
          "Insurance, recreational use: $504 to $1,500 per year for a Class B camper van (Roamly personal RV insurance guide, citing Progressive data; the same guide puts a motorhome policy with liability, comprehensive and collision at a little over $1,000 per year)",
          "Insurance, full-time use: $1,500 to $4,000 or more per year (InsuredBetter Class B camper van guide; its separate rate table puts Class B cover at $480 to $1,000 per year, which shows how much the basis moves the range)",
          "Maintenance, gas ProMaster chassis: $1,050 to $1,500 per year on average (published ProMaster maintenance guide, checked October 25, 2026)",
          "Maintenance, diesel Sprinter chassis: $1,200 to $2,500 per year for annual routine maintenance (published Sprinter maintenance guide, checked October 25, 2026)",
          "Storage, paid, Class B: $160 and up per month at typical facilities, $140 and up per month through Neighbor (Neighbor RV storage cost guide); outdoor storage $75 to $200 per month, covered $100 to $250, indoor $150 to $550 in the same guide",
          "Tires, all-terrain, verified fitments only: $243.99 per tire for a BFGoodrich KO2 in LT245/70R17 at Pep Boys, and $314.99 to $375.64 per tire for a BFGoodrich KO3 in LT275/70R17 at two retailers, all checked October 25, 2026. A set of four runs about $976 to about $1,503 before tax and, where it is not included, fitting",
          "Fuel, worked example only: 10,000 miles at an assumed 15 miles per gallon, an arithmetic assumption and not a specification for any van, costs $2,040 on gasoline at $3.06 per gallon and $2,453 on diesel at $3.68 per gallon. Those fuel prices are the United States monthly averages for October 2025 published by the Bureau of Transportation Statistics",
          "Depreciation, estimate only: a Class B loses about 15 percent in year one, 24.9 percent by year three, 31.5 percent by year five and 40 percent by year ten on the RV Loan Wizard curve, at about 7,000 miles per year. A second compilation puts the five year loss higher, at 35 to 45 percent. Both are estimates, not ledger figures",
        ],
      },
      {
        type: "p",
        text: "Add those ranges up for one worked example, with the assumptions stated. A recreational owner who keeps the van at home, drives 10,000 miles a year, and runs the fuel example above pays roughly $3,594 to $5,040 a year in cash on a gas ProMaster van: insurance at $504 to $1,500, maintenance at $1,050 to $1,500, and fuel at $2,040. The same owner on a diesel Sprinter pays roughly $4,157 to $6,453: insurance at $504 to $1,500, maintenance at $1,200 to $2,500, and fuel at $2,453. Paying for storage changes the picture more than any other line: at $160 a month it adds $1,920 a year, and indoor storage at the top of the Neighbor range adds $6,600 a year. Depreciation sits outside those cash totals. On an $180,000 van, a purely illustrative price in the middle band, the RV Loan Wizard curve implies a first year loss of about $27,000 in value. That is not a bill you pay. It is the cost you meet when you sell.",
      },
      {
        type: "h2",
        heading: "First, the chassis split that drives maintenance and fuel",
        text: "Our ledger verifies which chassis each model sits on, and that split, not the conversion brand, is the useful way to organize running costs. The Sprinter diesel group in the verified pool is the [Winnebago Revel](/models/winnebago-revel), the [Coachmen Galleria](/models/coachmen-galleria), the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx), the [Grech Terreno](/models/grech-terreno), the [Storyteller Overland MODE](/models/storyteller-overland-mode) and the [Remote Vans Aegis](/models/remote-vans-aegis) and [Remote Vans Friday](/models/remote-vans-friday). The ProMaster gas group is the [Thor Tellaro](/models/thor-tellaro), the [Thor Sequence](/models/thor-sequence), the [Winnebago Solis](/models/winnebago-solis), the [Winnebago Travato](/models/winnebago-travato) and the [Coachmen Nova](/models/coachmen-nova). The Transit gas models in our market index, the Coachmen Beyond, the Entegra Coach Expanse, the Thor Palladium and the Forest River Lucent covered in our [Transit guide](/blog/best-transit-based-class-b-vans), are listed models rather than verified pool models, so no per model running cost is claimed for them here. Fuel tank size is verified: 24 gallons on the ProMaster models and 24.5 to 25 gallons on the Sprinter and Transit models. Fuel economy is not verified for any model, which is why the fuel section below is a labeled example and not a specification table.",
      },
      {
        type: "h2",
        heading: "Insurance: the range is the story",
        text: "Insurance is the clearest case of a cost that has no honest single figure. Roamly, in its personal RV insurance guide checked on October 25, 2026, puts Class B camper vans at $504 to $1,500 per year, travel trailers at $180 to $600, and Class A motorhomes at $1,000 to $4,000, and it cites Progressive data putting a motorhome policy with liability, comprehensive and collision coverage at a little over $1,000 per year, with liability only cover available from $125 per year. InsuredBetter publishes two different Class B ranges in two different places: $480 to $1,000 per year in its rate table, and $500 to $1,500 per year for recreational users in its Class B guide, rising to $1,500 to $4,000 or more per year for full-timers. Those are not errors to average out. They are different bases: liability only against full coverage, recreational use against living in the van, a lower value van against a $250,000 van on agreed value cover, and one state and driver against another. A new Class B at the top of the verified price bands, financed, lived in full-time and garaged in a high cost state will sit at or above the top of every range above. An older van, owned outright, used on weekends and kept at home, will sit near the bottom. Quote your own van, your own state and your own use before you budget a dollar figure.",
      },
      {
        type: "h2",
        heading: "Maintenance: diesel Sprinter against gas ProMaster",
        text: "The published guides checked on October 25, 2026 put the diesel Sprinter above the gas ProMaster on routine cost, and the gap is in the service itself, not in a stereotype about brands. A published Sprinter maintenance guide puts annual routine maintenance at $1,200 to $2,500, a minor service visit at $250 to $600, a major scheduled service at $800 to $2,500, and a diesel oil change at $250 to $450. A Mercedes-Benz Sprinter dealer guide puts current diesel Sprinter scheduled service at intervals of up to 20,000 miles or two years, alternating Service A and Service B, with the van display able to call service sooner. A published ProMaster guide puts average annual maintenance at $1,050 to $1,500, an oil change at $120 to $180 every 6,000 to 8,000 miles, a transmission service at $300 to $450 at 60,000 miles, and brake pads at $250 to $350 at 40,000 miles. A Ram dealer page puts a 2025 ProMaster oil change at $99 to $169 and the recommended interval at about 7,500 miles in normal use. Read those as planning ranges from named guides and dealers, not as quotes: labour rates, dealer against independent shop, and how hard the van works move any single visit outside them. What the ranges do support is the direction and rough size of the difference, a few hundred dollars a year in favour of the gas van on routine work, before any out of warranty repair on either chassis.",
      },
      {
        type: "h3",
        heading: "Warranty decides who pays in the early years, and it is verified for eight models only",
        text: "Our ledger carries a warranty record for eight of the models it tracks, and for those eight the early year maintenance exposure is a published fact rather than a guess. Winnebago covers the [Winnebago Revel](/models/winnebago-revel) and the [Winnebago Solis](/models/winnebago-solis) with a 12 month, 24,000 mile basic warranty. Remote Vans covers the [Remote Vans Aegis](/models/remote-vans-aegis) and the [Remote Vans Friday](/models/remote-vans-friday) for one year or 20,000 miles, for the original owner only. Storyteller covers the [Storyteller Overland MODE](/models/storyteller-overland-mode) for one year or 15,000 miles, with five years on its M-Power battery system. Grech gives the [Grech Terreno](/models/grech-terreno) a three year, 36,000 mile conversion warranty. Airstream gives the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx) a two year limited warranty that transfers to a later owner, alongside three years or 36,000 miles of Mercedes-Benz chassis cover and five years or 100,000 miles on the powertrain. Sportsmobile covers its conversion for three years or 36,000 miles, plus a lifetime warranty against leaks. The ledger carries no warranty record for the Travato, the Tellaro, the Sequence, the Nova, the Galleria or any Transit model, so this article assigns them none. If warranty length decides a purchase between two of those vans, verify it on the manufacturer page for the specific model before you rely on a listing.",
      },
      {
        type: "h2",
        heading: "Fuel: tank size is verified, economy is not, so here is the arithmetic instead",
        text: "No file in our verified ledger carries a fuel economy figure for any model, and this site does not publish one. What can be done honestly is the arithmetic on stated assumptions, so you can replace the assumptions with your own. The Bureau of Transportation Statistics, in its Motor Fuel Prices release for October 2025, put the United States average at $3.06 per gallon for regular gasoline and $3.68 per gallon for diesel, with gasoline on the West Coast at $4.18 per gallon in the same month, which is the regional spread to keep in mind. Take 10,000 miles in a year and an assumed 15 miles per gallon. The 15 miles per gallon is an example input chosen to make the maths readable. It is not a rating, a manufacturer figure or a claim about any van in this article. At that assumption you burn about 667 gallons: $2,040 of gasoline at $3.06, or $2,453 of diesel at $3.68. At 12,000 miles the same example costs $2,448 and $2,944. At West Coast gasoline prices the 10,000 mile example rises to $2,787. Tank size, which is verified, tells you the cost of a fill and the distance between fills on your own economy figure: 24 gallons on a ProMaster van costs $73.44 at $3.06 a gallon, and 24.5 gallons on a Sprinter van costs $90.16 at $3.68. Your real fuel bill is your miles, divided by your real economy, multiplied by the price where you actually travel. Any two of those three numbers will move it more than the choice of van will.",
      },
      {
        type: "h2",
        heading: "Storage: free at home, and the fastest growing cost if it is not",
        text: "Storage is the ownership cost with the widest spread, because the bottom of the range is zero. A Class B is 17 to 23 feet long in the Neighbor guide, small enough that many owners keep it on a driveway or in a garage and pay nothing, subject to local rules and homeowners association limits. If you pay, Neighbor, in its RV storage cost guide checked on October 25, 2026, puts Class B campers and vans at $160 and up per month at typical facilities and $140 and up per month through its own marketplace, for a space of 25 feet and up. By type, the same guide puts outdoor storage at $75 to $200 per month, covered storage at $100 to $250, indoor storage at $150 to $550, communal garage storage at $200 to $400 and up, and a single enclosed unit at $200 to $600 and up, and it states that indoor climate controlled storage typically costs 100 to 200 percent more than outdoor storage. Extra Space Storage, in its RV storage rates guide, shows the regional half of the story in city figures: its listed markets run from $35 to $135 per month in Albuquerque and $49 to $326 in Phoenix to $116 to $868 in Miami, across all storage types. A Class B owner in a low cost market storing outdoors can pay less in a year than an indoor owner in a coastal city pays in two months. Get the local figure. A national average would mislead both of them.",
      },
      {
        type: "h2",
        heading: "Tires: two verified fitments, and what a set costs in those sizes",
        text: "Our ledger verifies a tire fitment for four models only, and a tire price for none, so prices below are retailer listings checked on October 25, 2026 for the two fitments in the verified pool. The [Remote Vans Aegis](/models/remote-vans-aegis) runs BFGoodrich KO2 or KO3 all-terrain tires in 275/70 R17. The [Remote Vans Friday](/models/remote-vans-friday) runs the same pattern in 245/70 R17. The listed Remote Vans Oasis and T-45 carry the same two sizes in our market records, but they are listed models, not verified pool models, so they are not the basis of this section. In the smaller size, Pep Boys listed a BFGoodrich All-Terrain T/A KO2 in LT245/70R17 at $243.99 per tire, so a set of four is $975.96 before tax. In the larger size, a BFGoodrich All-Terrain T/A KO3 in LT275/70R17 was listed at $314.99 per tire as part of a set of four at TrailBuilt Off-Road, and at $375.64 per tire at JustBoltons, so a set of four runs $1,259.96 to $1,502.56 before tax. Fitting, balancing, disposal and state fees add to some listings and are included in others, so compare the fitted total, not the tire price alone. No tire price is claimed for any other model in the pool: most Class B vans run a standard Sprinter, ProMaster or Transit tire size, and the cost that matters is a set in the size on your van, priced where you live. Budget a set as a periodic cost every few years rather than an annual one, and note that the KO3 carries a 50,000 mile limited treadwear warranty in the Monro listing checked the same day, which is a warranty term, not a promise that a set will last that long on a heavy camper van.",
      },
      {
        type: "h2",
        heading: "Depreciation: the largest cost, and the one the sources disagree about most",
        text: "Depreciation is not money you spend each year. It is value you no longer have when you sell, and on a new Class B it is larger than insurance, maintenance, fuel and storage combined in the early years. It also has no ledger basis on this site: our price work publishes starting prices and labeled dealer stickers, and no resale value series, so the figures below are outside estimates, named and dated, and they disagree. RV Loan Wizard, in its depreciation guide checked on October 25, 2026, puts a Class B motorhome at a 15 percent loss in year one at about 7,000 miles per year, then 4 to 7 percent per year in years two to five and 2 to 3 percent in years six to ten, for cumulative losses of 24.9 percent at three years, 31.5 percent at five years and 40 percent at ten years, and it notes that Class B vans retain about 68 percent of value at five years on that curve, the strongest retention of any RV type in its table. A valuation guide published at NADA Book Info puts Class B depreciation higher: about 15 to 18 percent in year one and a 35 to 45 percent loss by year five. On the illustrative $180,000 van, the first curve implies about $123,300 of value left at five years. The second implies $99,000 to $117,000. That gap, roughly $6,000 to $24,000 on the same van, is the honest size of the uncertainty. Brand, mileage, condition, maintenance records and the local used market decide where a specific van lands, and a two or three year old van has already taken the steepest part of either curve, which is the subject of our [used van guide](/blog/should-you-buy-a-covid-era-used-van). Do not plan a purchase on a single depreciation percentage.",
      },
      {
        type: "callout",
        text: "Costs this article does not put a national figure on, on purpose: registration and title fees, sales and property tax treatment, finance interest, campground and park fees, propane and consumables, winterization, and out of warranty repairs to house systems such as lithium batteries, heaters and air conditioners. Each of those is real. Each is set by your state, your loan, your mileage or your specific van, and none of them has a verified or publishable national range in the sources checked for this article. A budget that leaves a line for them, even an estimated one you set yourself, is more honest than a total that pretends they are zero.",
      },
      {
        type: "h2",
        heading: "How to build your own ownership budget",
        text: "Start from the chassis, not the brochure. If your short list is ProMaster gas, plan maintenance on the ProMaster ranges and fuel on gasoline prices. If it is Sprinter diesel, plan on the Sprinter ranges, diesel prices, and the cost of diesel exhaust fluid and fuel filters inside that service pattern. Then replace every range in this article with your own three quotes: an insurance quote on the actual van and value, in your state, for your use; a storage quote in your town, or a confirmed zero if the van lives at home; and a service quote from the shop that will actually maintain it. Add your own miles and your own fuel arithmetic. Keep depreciation in a separate column, on both published curves, so you see the range of what the van may be worth rather than a single hopeful number. Run the vans themselves through the [comparison tool](/compare), take the [match quiz](/find-my-van) to weigh running cost against sleeping, water and bathroom layout, and browse the [full market index](/market) for the listed models outside the verified pool. Our [winter guide](/blog/best-class-b-vans-for-winter) covers the cold weather equipment that can add service and winterization work, and our [fresh water guide](/blog/class-b-fresh-water-capacity-compared) covers the tank sizes behind dump and fill routines.",
      },
      {
        type: "ul",
        heading: "Sources for the ownership cost figures in this article, all checked October 25, 2026",
        items: [
          "Insurance, Class B range and Progressive motorhome figure: Roamly, [Personal RV Insurance Guide](https://www.roamly.com/learning-center/personal-rv-insurance)",
          "Insurance, recreational and full-time Class B ranges and the separate rate table: InsuredBetter, [Class B Camper Van Insurance](https://www.insuredbetter.com/rv-insurance/camper-rv-types/class-b-camper-vans/) and [RV Insurance Cost](https://www.insuredbetter.com/rv-insurance/rate-cost/)",
          "Storage, Class B, outdoor, covered and indoor ranges: Neighbor, [RV Storage Cost Guide](https://www.neighbor.com/storage-blog/rv-storage-cost-guide/)",
          "Storage, regional city ranges: Extra Space Storage, [RV Storage Rates Guide](https://www.extraspace.com/blog/self-storage/your-guide-to-rv-storage-rates/amp/)",
          "Sprinter routine, minor and major service and diesel oil change ranges: [Mercedes-Benz Sprinter Van Maintenance Cost](https://www.paautosales.com/mercedes-benz-sprinter-van-maintenance-cost/), and Sprinter service intervals: [Sprinter Van Maintenance Cost, Laguna Sprinter](https://www.lagunasprintervans.com/sprinter-van-maintenance-cost-what-to-budget-for/)",
          "ProMaster annual maintenance, oil change, transmission and brake ranges: [Is the Ram ProMaster a Reliable Work Van](https://www.paautosales.com/is-ram-promaster-reliable/), and dealer oil change price and interval: [2025 Ram ProMaster Cargo Van Oil Change](https://www.lhmchryslerjeep.com/2025-ram-promaster-cargo-van-oil-change.htm)",
          "Tires, 245/70R17 KO2 price: Pep Boys, [BFGoodrich All-Terrain T/A KO2, LT245/70R17](https://www.pepboys.com/tires/1259946?CID=aff_TD%3ABFGoodrich_CD%3ATires_DT%3A202304&store_code=856&utm_campaign=manufacturer&utm_content&utm_medium=referral&utm_source=click2buy&utm_term=bfgoodrich), and 275/70R17 KO3 prices: [TrailBuilt Off-Road KO3 LT275/70R17](https://www.trailbuiltoffroad.com/buy-wheel-offset2/A874178566050/BFG18380/anthem-off-road-valor-17x85-0-bfgoodrich-all-terrain-t-a-ko3-lt275-70r17) and [JustBoltons KO3 LT275/70R17](https://justboltons.com/bfgoodrich-all-terrain-t-a-ko3-lt275-70r17-124-121s/)",
          "Fuel prices, October 2025 United States monthly averages: Bureau of Transportation Statistics, [Motor Fuel Prices, October 2025](https://www.bts.gov/newsroom/motor-fuel-prices-october-2025-0)",
          "Depreciation, Class B curve: RV Loan Wizard, [RV Depreciation Calculator](https://rvloanwizard.com/calculators/rv-depreciation), and the higher compilation: [RV Buying, Ownership and Resale Guide](https://nadabookinfo.com/rv-buying-ownership-resale-complete-motorhome-valuation-depreciation-guide/)",
          "Purchase price bands, chassis, fuel tank sizes, warranties and tire fitments: the Starry Van verified ledger in data/facts, as published in our [cost guide](/blog/how-much-does-a-class-b-van-cost). The ledger contains no insurance, maintenance, storage, tire price, fuel economy or depreciation figures, and none is attributed to it in this article",
        ],
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "How much does it cost to own a Class B van per year?",
            answer: "On the ranges published and checked on October 25, 2026, a recreational owner who stores the van at home and drives 10,000 miles a year pays roughly $3,594 to $5,040 a year in cash on a gas ProMaster van, and roughly $4,157 to $6,453 on a diesel Sprinter. Those totals add insurance at $504 to $1,500, maintenance at $1,050 to $1,500 for a ProMaster or $1,200 to $2,500 for a Sprinter, and a fuel example built on labeled assumptions. Paid storage adds $1,920 a year at $160 a month and up to $6,600 a year for indoor storage at the top of the published range. Depreciation is on top of the cash costs and is not a bill: published estimates put a Class B down 31.5 percent at five years on one curve and 35 to 45 percent in another compilation.",
          },
          {
            question: "How much is insurance on a Class B camper van?",
            answer: "Roamly, citing Progressive data in its personal RV insurance guide checked on October 25, 2026, puts Class B camper vans at $504 to $1,500 per year, with a motorhome policy covering liability, comprehensive and collision at a little over $1,000 per year and liability only cover from $125 per year. InsuredBetter puts recreational Class B cover at $500 to $1,500 per year and full-time cover at $1,500 to $4,000 or more per year, while its separate rate table puts Class B at $480 to $1,000 per year. The range moves with the value of the van, your state, your driving record, your deductible and whether you live in the van full-time, so there is no single average to budget from.",
          },
          {
            question: "Is a Sprinter Class B more expensive to maintain than a ProMaster Class B?",
            answer: "On routine maintenance, yes, in the published guides checked on October 25, 2026. A published Sprinter guide puts annual routine maintenance at $1,200 to $2,500, with a diesel oil change at $250 to $450. A published ProMaster guide puts average annual maintenance at $1,050 to $1,500, with an oil change at $120 to $180 every 6,000 to 8,000 miles, and a Ram dealer page puts a 2025 ProMaster oil change at $99 to $169 at about a 7,500 mile interval. Those are planning ranges from named guides and dealers, not quotes, and a single out of warranty repair on either chassis can be larger than the annual difference.",
          },
          {
            question: "How much does it cost to store a Class B van?",
            answer: "Nothing if you can keep it at home, which many Class B owners can because the vans are 17 to 23 feet long. If you pay for storage, Neighbor, in its RV storage cost guide checked on October 25, 2026, puts Class B campers and vans at $160 and up per month at typical facilities and $140 and up per month through its own marketplace. By type in the same guide, outdoor storage is $75 to $200 per month, covered storage is $100 to $250, and indoor storage is $150 to $550, with a single enclosed unit at $200 to $600 and up. Location moves the figure as much as type: Extra Space Storage lists markets from $35 to $135 per month in Albuquerque to $116 to $868 in Miami across all storage types.",
          },
          {
            question: "How much do Class B vans depreciate?",
            answer: "Published estimates disagree, and both are shown in this article as estimates, not as verified figures. RV Loan Wizard, checked on October 25, 2026, puts a Class B motorhome at about 15 percent down in year one at about 7,000 miles per year, 24.9 percent down by year three, 31.5 percent by year five and 40 percent by year ten. A valuation guide published at NADA Book Info puts Class B at about 15 to 18 percent in year one and a 35 to 45 percent loss by year five. On an illustrative $180,000 van, that is about $123,300 of value left at five years on the first curve and $99,000 to $117,000 on the second. Brand, mileage, condition and maintenance records decide where a specific van lands.",
          },
          {
            question: "What do tires cost for a Class B van?",
            answer: "Only two tire fitments are verified in our ledger, both on Remote Vans models, and prices are retailer listings checked on October 25, 2026. The Remote Vans Friday runs BFGoodrich all-terrain tires in 245/70 R17: Pep Boys listed a KO2 in LT245/70R17 at $243.99 per tire, or $975.96 for a set of four before tax. The Remote Vans Aegis runs 275/70 R17: a KO3 in LT275/70R17 was listed at $314.99 to $375.64 per tire, or $1,259.96 to $1,502.56 for a set of four before tax. Fitting, balancing, disposal and state fees are included in some listings and added in others, so compare the fitted total. No tire price is claimed for any other model in this article.",
          },
          {
            question: "What fuel economy does a Class B van get?",
            answer: "This site does not publish a fuel economy figure for any Class B van, because no file in our verified ledger carries one and manufacturer pages for these conversions do not publish a comparable rating we can verify. The fuel section of this article is arithmetic on labeled assumptions only: 10,000 miles at an assumed 15 miles per gallon, which is an example input and not a rating, costs $2,040 on gasoline at the October 2025 United States average of $3.06 per gallon published by the Bureau of Transportation Statistics, and $2,453 on diesel at $3.68 per gallon. Replace the assumed economy and the fuel price with your own to get your own figure.",
          },
          {
            question: "What ownership costs are not in this article?",
            answer: "Registration and title fees, sales and property tax treatment, finance interest, campground and park fees, propane and consumables, winterization, and out of warranty repairs to house systems such as lithium batteries, heaters and air conditioners. Each of those costs is real, and each is set by your state, your loan, your mileage or your specific van. None of them has a verified or publishable national range in the sources checked on October 25, 2026, so this article names them without inventing a figure for them. Budget a line for them yourself rather than treating an unlisted cost as zero.",
          },
        ],
      },
    ],
  },
  "class-b-van-bathrooms-wet-bath-dry-bath": {
    slug: "class-b-van-bathrooms-wet-bath-dry-bath",
    intro:
      "No Class B van we track with verified figures offers a true dry bath. Of the twelve verified models, nine have an enclosed wet bath and three have no fixed bath at all. The wet bath group splits two ways: five models run a plumbed flush toilet to a holding tank on every floor plan, the Winnebago Solis and Revel run a fixed cassette toilet, and the Thor Sequence and Tellaro split by floor plan, with a cassette on the 20U and a flush toilet on the 20L and 20Y. The three with no fixed bath, the Storyteller MODE and the Remote Vans Aegis and Friday, pair a stowable shower with a portable toilet. Every claim below comes from our verified ledger. The Winnebago Revel bathroom was re-verified on Winnebago own page on October 24, 2026, and the Winnebago Travato toilet was re-verified in Winnebago 2026 Travato brochure the same day.",
    relatedSlugs: [
      "class-b-vans-with-cassette-toilets",
      "class-b-fresh-water-capacity-compared",
      "best-class-b-vans-for-winter",
    ],
    blocks: [
      {
        type: "p",
        text: "A wet bath is a single waterproof room: the shower, the toilet and usually a small sink share one space, and shower water runs across the floor of the whole room to one drain. A dry bath keeps the shower in its own separate space, so the toilet sits outside the shower and stays dry. That second layout needs more floor space than a Class B van usually has, and in this pool it does not exist: no verified model separates the shower from the toilet. So the real choice in a factory Class B is not wet against dry. It is an enclosed wet bath against no fixed bath at all, and then, inside the wet bath group, a plumbed flush toilet against a removable cassette.",
      },
      {
        type: "callout",
        text: "**Want a Dry Toilet Without Slide-Outs? Look at Pivoting-Wall AWD Class C Crossovers:** While no ~79–81 inch steel cargo van has the floor width for a dry bath, stepping up to an 86.5-inch-wide zero-slide AWD crossover unlocks a **pivoting-wall dry/wet bath**. Both the Ford Transit AWD [Winnebago EKKO 22A](/models/winnebago-ekko-22a) ($215,551+) and Sprinter 3500 AWD [Winnebago EKKO 23B](/models/winnebago-ekko-23b) ($250,014+) swing the sink wall over the 5-gallon cassette toilet to create a dedicated shower stall—keeping the toilet paper, vanity, and commode completely dry while carrying **50 gallons of fresh water**. See the exact trade-offs in our [Winnebago EKKO 22A vs. Winnebago Revel dossier](/compare/winnebago-ekko-22a-vs-winnebago-revel) and [EKKO 23B vs. Tiffin Open Trail 25 AO comparison](/compare/winnebago-ekko-23b-vs-tiffin-open-trail-25ao).",
      },
      {
        type: "ul",
        heading: "Bathroom type by model, from the verified ledger",
        items: [
          "Enclosed wet bath, plumbed flush toilet: Airstream Interstate 24GLX: space-saving wet bath with shower; foot-flush toilet to an 11 gal waste tank, emptied by macerator pump",
          "Enclosed wet bath, plumbed flush toilet: Coachmen Galleria: wet bath with sink and shower; porcelain flush toilet to a black tank on every floor plan, 19 gal (24A), 24 gal (24FL), 12 gal (24Q), 26 gal (24RB)",
          "Enclosed wet bath, plumbed flush toilet: Coachmen Nova: wet bath with fiberglass shower; flush toilet to a black tank on every floor plan, 19 gal (20C and 20D), 10 gal (20RB)",
          "Enclosed wet bath, plumbed flush toilet: Grech Terreno: wet bath with window, sink and shower; porcelain toilet with macerator pump to a 13 gal black tank",
          "Enclosed wet bath, plumbed flush toilet: Winnebago Travato: wet bath; flush toilet to a black tank, 11 gal (59G), 12 gal (59K and 59KL). Re-verified in the 2026 Travato brochure on October 24, 2026",
          "Enclosed wet bath, split by floor plan: Thor Sequence: cassette toilet on the 20U only, 4.75 gal cassette; gravity-flush toilet with black tank on the 20L (13.5 gal) and 20Y (14 gal)",
          "Enclosed wet bath, split by floor plan: Thor Tellaro: cassette toilet on the 20U only, 4.75 gal cassette; gravity-flush toilet with black tank on the 20L (13.5 gal) and 20Y (14 gal)",
          "Enclosed wet bath, fixed cassette: Winnebago Solis: enclosed wet bath with swiveling cassette toilet, 5 gal cassette, on both floor plans",
          "Enclosed wet bath, fixed cassette: Winnebago Revel: wet bath, 31 in by 26 in, with swiveling cassette toilet, 5 gal cassette. Re-verified on Winnebago own page on October 24, 2026",
          "No fixed bath: Storyteller MODE (Classic MODE OG): Halo Shower system plus portable cassette toilet, 2.6 gal, and exterior shower",
          "No fixed bath: Remote Vans Aegis: Cyber Shower recirculating stowable shower plus portable Thetford cassette toilet stored in the shower box; exterior shower",
          "No fixed bath: Remote Vans Friday: Cyber Shower stowable shower plus portable cartridge toilet; exterior shower",
        ],
      },
      {
        type: "table",
        caption:
          "Bathroom & Toilet Architecture Across 12 Benchmarked Class B Models",
        headers: [
          "Model",
          "Bath Architecture",
          "Toilet & Waste System",
          "Published Waste / Bath Size",
        ],
        rows: [
          [
            "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx)",
            "Enclosed wet bath w/ shower",
            "Foot-flush toilet w/ macerator pump to black tank",
            "11 gal black tank · Bath footprint not published",
          ],
          [
            "[Grech Terreno](/models/grech-terreno)",
            "Enclosed wet bath w/ window, sink & shower",
            "Porcelain toilet w/ macerator pump to black tank",
            "13 gal heated black tank · Bath footprint not published",
          ],
          [
            "[Coachmen Galleria](/models/coachmen-galleria)",
            "Enclosed wet bath w/ sink & shower",
            "Porcelain flush toilet to black tank (all floor plans)",
            "19 gal (24A) · 24 gal (24FL) · 12 gal (24Q) · 26 gal (24RB)",
          ],
          [
            "[Coachmen Nova](/models/coachmen-nova)",
            "Enclosed wet bath w/ fiberglass shower",
            "Flush toilet to black tank (all floor plans)",
            "19 gal (20C, 20D) · 10 gal (20RB)",
          ],
          [
            "[Winnebago Travato](/models/winnebago-travato)",
            "Enclosed wet bath",
            "Foot-pedal flush toilet to black tank (all floor plans)",
            "11 gal (59G) · 12 gal (59K, 59KL)",
          ],
          [
            "[Winnebago Solis](/models/winnebago-solis)",
            "Enclosed wet bath (both 59P & 59PX)",
            "Fixed swiveling cassette toilet (no black tank)",
            "5 gal cassette · Bath footprint not published",
          ],
          [
            "[Winnebago Revel](/models/winnebago-revel)",
            "Enclosed wet bath w/ wall surround",
            "Fixed swiveling cassette toilet (no black tank)",
            "5 gal cassette · 31\" x 26\" published wet bath size",
          ],
          [
            "[Thor Sequence](/models/thor-sequence)",
            "Enclosed wet bath (split by floor plan)",
            "Cassette on 20U only; gravity-flush black tank on 20L & 20Y",
            "4.75 gal cassette (20U) · 13.5 gal (20L) · 14 gal (20Y)",
          ],
          [
            "[Thor Tellaro](/models/thor-tellaro)",
            "Enclosed wet bath (split by floor plan)",
            "Cassette on 20U only; gravity-flush black tank on 20L & 20Y",
            "4.75 gal cassette (20U) · 13.5 gal (20L) · 14 gal (20Y)",
          ],
          [
            "[Storyteller Overland MODE](/models/storyteller-overland-mode)",
            "No fixed bath (stowable Halo Shower + exterior shower)",
            "Portable cassette toilet (no black tank)",
            "2.6 gal portable cassette",
          ],
          [
            "[Remote Vans Aegis](/models/remote-vans-aegis)",
            "No fixed bath (recirculating Cyber Shower + exterior shower)",
            "Portable Thetford cassette toilet in shower box",
            "No black tank (waste capacity not published in ledger)",
          ],
          [
            "[Remote Vans Friday](/models/remote-vans-friday)",
            "No fixed bath (stowable Cyber Shower + exterior shower)",
            "Portable cartridge toilet in shower box",
            "No black tank (waste capacity not published in ledger)",
          ],
        ],
      },
      {
        type: "p",
        text: "Read the table as three different daily routines, not three trim levels. In a wet bath, the shower is the room: you shower standing in the same space as the toilet, and the whole room is built to get wet and drain. In the no fixed bath group, the shower sets up when you need it and stows when you do not, and the toilet is a portable unit you store, carry and empty by hand. The toilet half of the decision, cassette against black tank, decides how waste leaves the van for as long as you own it, and our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets) works through that trade in full. The water half is paired tank by tank in our [fresh water capacity guide](/blog/class-b-fresh-water-capacity-compared).",
      },
      {
        type: "h2",
        heading: "Why there is no dry bath on this list",
        text: "A dry bath needs two separate spaces where a wet bath needs one: a shower that keeps its water to itself, and a toilet space outside it. In a van that also has to hold a bed, a galley and belted seating inside a cargo van shell, every verified maker in this pool spends that floor space once, on a combined wet bath, or does not spend it on a fixed bathroom at all. That is why the honest headline of this article is an absence. If a listing or a roundup calls a Class B bathroom dry, check where the toilet sits: if the toilet stands in the shower space, it is a wet bath, whatever the headline calls it.",
      },
      {
        type: "h2",
        heading: "Group one: enclosed wet bath with a plumbed flush toilet",
        text: "Five verified models give you the conventional RV bathroom in miniature on every floor plan: an enclosed wet bath, a sink or shower fittings as listed, and a flush toilet plumbed to a holding tank that empties at a dump station.",
      },
      {
        type: "h3",
        heading: "Airstream Interstate and Grech Terreno: the macerator pair",
        text: "The [Airstream Interstate 24GLX](/models/airstream-interstate-24glx) has what Airstream calls a space-saving wet bath with a shower and a foot-flush toilet running to an 11 gallon waste tank, emptied by a macerator pump system with electric retract, per Airstream specification page. There is no cassette toilet. The [Grech Terreno](/models/grech-terreno) has a wet bath with a window, a sink and a shower, and a porcelain toilet with a macerator pump running to a 13 gallon black tank, per Grech. On both vans the macerator is the detail to notice: the toilet is plumbed and fixed, and emptying is a pump and hose job at a dump point, not a carry-out container.",
      },
      {
        type: "h3",
        heading: "Coachmen Galleria and Nova: wet bath on every floor plan",
        text: "The [Coachmen Galleria](/models/coachmen-galleria) has a wet bath with a sink and a shower and a porcelain flush toilet running to a black tank on every floor plan, per Coachmen: 19 gallons on the 24A, 24 on the 24FL, 12 on the 24Q and 26 on the 24RB. The [Coachmen Nova](/models/coachmen-nova) has a wet bath with a fiberglass shower and a flush toilet running to a black tank on every floor plan: 19 gallons on the 20C and 20D and 10 gallons on the 20RB. Neither Coachmen model offers a cassette on any floor plan, which splits the ProMaster and Sprinter pools cleanly against the Winnebago and Thor entries below.",
      },
      {
        type: "h3",
        heading: "Winnebago Travato: wet bath, flush toilet, no cassette",
        text: "The [Winnebago Travato](/models/winnebago-travato) ledger line for its bathroom is the bare words wet bath, so the toilet was re-verified in Winnebago 2026 Travato brochure on October 24, 2026 before this article was written. The brochure publishes a full wet bath and black holding tanks of 11 gallons on the 59G and 12 gallons on the 59K and 59KL, and publishes no cassette capacity for the model. Our ledger records the Travato toilet as a foot pedal flush toilet running to that black tank. The Travato does not use a cassette toilet. Its Sprinter sibling, the [Winnebago Revel](/models/winnebago-revel), is the Winnebago with the cassette, which is one of the clearest differences between the two vans.",
      },
      {
        type: "h3",
        heading: "Thor Sequence and Tellaro, 20L and 20Y: the flush half of a split line",
        text: "The [Thor Sequence](/models/thor-sequence) and the [Thor Tellaro](/models/thor-tellaro) belong in this group on two of their three floor plans. On the 20L and the 20Y, each line has an enclosed wet bath with a gravity-flush toilet running to a black tank of 13.5 gallons on the 20L and 14 gallons on the 20Y, per Thor floor plan specifications. The third floor plan, the 20U, is in the cassette group below, and that split is the single most blurred bathroom fact in this segment: the model name alone does not tell you which toilet a specific van has.",
      },
      {
        type: "h2",
        heading: "Group two: enclosed wet bath with a fixed cassette",
        text: "Two Winnebago models, and one floor plan in each Thor line, keep the enclosed wet bath and change how waste leaves it: a sealed cassette that slides out and empties through a pour spout, at a dump station or into a regular toilet, with no sewer hose and no black tank.",
      },
      {
        type: "h3",
        heading: "Winnebago Solis: cassette on both floor plans",
        text: "The [Winnebago Solis](/models/winnebago-solis) has an enclosed wet bath with a swiveling cassette toilet and a 5 gallon cassette on both floor plans, the 59P and the 59PX, per Winnebago Solis brochure, and there is no black water tank at all. The Solis is also the only van in this pool rated at four as a standard configuration, covered in our [sleeps four guide](/blog/class-b-vans-that-sleep-four), so it is the one entry here that combines an enclosed bathroom, a cassette and sleeping for four in the same van.",
      },
      {
        type: "h3",
        heading: "Winnebago Revel: the one published wet bath size in the pool",
        text: "The [Winnebago Revel](/models/winnebago-revel) bathroom in our ledger was manufacturer-only, so it was re-verified on Winnebago own Revel page on October 24, 2026 before this article was written. That page still publishes a shower with wall surround, a wet bath at 31 inches by 26 inches, a swiveling cassette toilet and a cassette toilet capacity of 5 gallons. The Revel is the only verified model whose maker publishes a wet bath size in our ledger, which is why it is the only dimension in this article. The cassette trade itself, capacity against emptying flexibility, is worked through in our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets).",
      },
      {
        type: "h3",
        heading: "Thor Sequence and Tellaro, 20U: the cassette floor plan",
        text: "On the [Thor Sequence](/models/thor-sequence) and the [Thor Tellaro](/models/thor-tellaro), only the 20U has a cassette toilet, with a 4.75 gallon cassette in its enclosed wet bath. Thor floor plan specification pages list waste water at 4.75 gallons on the 20U against the 13.5 and 14 gallon black tanks on the other floor plans, and Thor Tellaro brochure states the split outright. If a dealer advertises a Sequence or a Tellaro as a cassette toilet van, ask which floor plan is on the lot, because two of the three are not.",
      },
      {
        type: "h2",
        heading: "Group three: no fixed bath, stowable shower and portable toilet",
        text: "Three verified models spend the bathroom floor space on living and gear space instead. None of the three has a fixed wet bath or a black tank. What each has is a shower system that stows away, a portable toilet, and an exterior shower.",
      },
      {
        type: "h3",
        heading: "Storyteller MODE: Halo Shower and a 2.6 gallon portable",
        text: "The [Storyteller Overland MODE](/models/storyteller-overland-mode), in Classic MODE OG form, has no fixed wet bath. Storyteller fits a Halo Shower system, a portable cassette toilet with 2.6 gallons of capacity and an exterior shower, per Storyteller specifications. The trade is stated plainly in the rest of the MODE record: the floor space a fixed bathroom would take goes to the living layout, and the van carries its 37 gallon fresh tank inside the cabin, the largest in this pool, paired in our [fresh water guide](/blog/class-b-fresh-water-capacity-compared). A buyer who needs an enclosed bathroom should cross this van off early. A buyer who showers outside or at facilities is not paying for a room they will not use.",
      },
      {
        type: "h3",
        heading: "Remote Vans Aegis and Friday: Cyber Shower and a toilet in the shower box",
        text: "The [Remote Vans Aegis](/models/remote-vans-aegis) has no fixed wet bath: a Cyber Shower recirculating stowable shower system, a portable Thetford cassette toilet stored in the shower box, and an exterior shower, per Remote Vans. Remote Vans describes the Cyber Shower as recirculating and claims showers of 10 or more minutes on under 3.5 gallons, which is the manufacturer claim recorded in our ledger. The [Remote Vans Friday](/models/remote-vans-friday) makes the same trade with the same Cyber Shower pattern and what Remote Vans calls a portable cartridge toilet, plus an exterior shower. Neither van has a black tank. Our [Remote Vans review](/blog/remote-vans-review) covers the rest of that bathroom trade in detail.",
      },
      {
        type: "callout",
        text: "Do not borrow a bathroom across a brand lineup. Remote Vans Oasis and T-45 carry the same Cyber Shower and portable toilet pattern in our market records, but they are listed models, not verified pool models, so they are not in the table above. The rule runs the other way as well: a bathroom fitted on one floor plan is not a bathroom fitted on the whole line, which is exactly the Thor 20U split.",
      },
      {
        type: "h2",
        heading: "Bathroom dimensions: one published size, and the missing ones",
        text: "Buyers ask for wet bath dimensions more than almost any other bathroom figure, and the verified record is thin. The Revel at 31 inches by 26 inches, re-verified on Winnebago own page on October 24, 2026, is the only wet bath size in our ledger. Coachmen publishes no wet bath dimensions in its specification tables for the Galleria or the Nova. Winnebago Travato brochure floor plan diagrams state no consistent figure for every floor plan, so no Travato size is quoted here. Thor Tellaro brochure graphics carry a 48 inch by 26 inch wet bath figure that cannot be attributed to a specific floor plan from the published material, so this article does not use it. Where a maker publishes no size, this article reports that absence rather than filling it from a dealer page. If the size of the room decides your purchase, measure the specific van, because the published record will not settle it for any model but the Revel.",
      },
      {
        type: "h2",
        heading: "Models that are not in this table, and why",
        text: "The Transit-based factory models in our [market index](/market), the Coachmen Beyond, the Entegra Coach Expanse, the Thor Palladium and the Forest River Lucent covered in our [Transit guide](/blog/best-transit-based-class-b-vans), carry no bathroom attribute in our verified ledger, so no bathroom claim is made for them here. Custom builders such as Sportsmobile build bathrooms to each client layout, so there is no single factory bathroom to tabulate. If the bathroom decides your purchase on any of those vans, verify the bath type and the toilet type on the manufacturer page for the specific model and floor plan before you rely on a listing description.",
      },
      {
        type: "ul",
        heading: "Sources for the bathroom claims in this article",
        items: [
          "Airstream Interstate 24GLX: [Airstream Interstate 24GLX specification page](https://www.airstream.com/explore-products/touring-coaches/interstate/interstate-24glx-spec-detail-page)",
          "Coachmen Galleria: [Coachmen Galleria floor plan page](https://coachmenrv.com/galleria/24Q/15166), and Coachmen Nova: [Coachmen Nova features page](https://coachmenrv.com/print/features/nova)",
          "Grech Terreno: [Grech Terreno model page](https://grechrv.com/model/2027-terreno-ion-awd/)",
          "Winnebago Solis: [Winnebago Solis brochure](https://assets-cdn.interactcp.com/lichtsinn/pdfs/Solis-brochure.pdf), and Winnebago Travato: [Winnebago 2026 Travato brochure](https://assets-cdn.interactcp.com/lichtsinn/pdfs/Travato-2026-brochure.pdf), re-verified on October 24, 2026",
          "Winnebago Revel: [Winnebago Revel Series product page](https://www.winnebago.com/models/revel-series/revel), re-verified on December 10, 2026",
          "Thor Sequence: [Thor Sequence 20U floor plan page](https://www.thormotorcoach.com/sequence/floor-plans/20u), and Thor Tellaro: [Thor Tellaro brochure](https://media-center.thormotorcoach.com/m/64eff1d433c59607/original/aNvCQZ5xUNkB1RNP_2026-OH-Tellaro-pdf.pdf)",
          "Storyteller MODE: [Storyteller 2026 Classic MODE OG page](https://www.storytelleroverland.com/pages/2026-classic-mode-og)",
          "Remote Vans Aegis: [Remote Vans Aegis Series page](https://remotevans.com/van/aegis-series-2026/), and Remote Vans Friday: [Remote Vans Friday Series page](https://remotevans.com/van/2026-friday-series/)",
        ],
      },
      {
        type: "h2",
        heading: "How to choose a Class B bathroom",
        text: "Start with the routine you will actually live with. If you want a private enclosed room and a plumbed toilet that works like the one at home, your pool is group one: the Interstate, the Terreno, the Galleria, the Nova and the Travato, plus the Thor 20L and 20Y. If you want that same enclosed room with waste you can empty at a wider range of places, your pool is group two: the Solis, the Revel and the Thor 20U floor plans. If living space matters more than an enclosed bathroom, and you are content to set a shower up and stow it again, your pool is group three: the MODE, the Aegis and the Friday. And if a separate dry toilet space is a hard requirement, no van in the verified factory pool meets it, and that is worth knowing before you shop, not after. Run your short list through the [comparison tool](/compare), take the [match quiz](/find-my-van) to weigh the bathroom against sleeping, water and budget, and browse the [full market index](/market) for the listed models outside the verified table.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Do any Class B vans have a dry bath?",
            answer: "No. None of the twelve Class B vans we track with verified manufacturer figures offers a true dry bath, meaning a shower kept separate from the toilet. Nine models have an enclosed wet bath, where the shower, toilet and usually a sink share one waterproof room, and three models, the Storyteller MODE and the Remote Vans Aegis and Friday, have no fixed bath at all.",
          },
          {
            question: "What is a wet bath in a Class B van?",
            answer: "A wet bath is a single waterproof bathroom room: the shower, the toilet and usually a small sink share one space, and shower water runs across the floor of the whole room to one drain. Every enclosed bathroom in the verified Class B pool is a wet bath, including the Airstream Interstate, the Coachmen Galleria and Nova, the Grech Terreno, the Winnebago Travato, Solis and Revel, and the Thor Sequence and Tellaro.",
          },
          {
            question: "Which Class B vans have an enclosed wet bath?",
            answer: "Nine of the twelve verified models: the Airstream Interstate 24GLX, Coachmen Galleria, Coachmen Nova, Grech Terreno, Winnebago Travato, Winnebago Solis, Winnebago Revel, Thor Sequence and Thor Tellaro. Five of them, the Interstate, Galleria, Nova, Terreno and Travato, run a plumbed flush toilet on every floor plan. The Solis and Revel run a fixed cassette toilet, and the Sequence and Tellaro split by floor plan.",
          },
          {
            question: "Which Class B vans have no fixed bathroom?",
            answer: "Three verified models: the Storyteller MODE, the Remote Vans Aegis and the Remote Vans Friday. The MODE pairs a Halo Shower system with a portable cassette toilet of 2.6 gallons and an exterior shower. The Aegis and Friday pair a stowable Cyber Shower with a portable cassette or cartridge toilet stored in the shower box, plus an exterior shower. None of the three has a fixed wet bath or a black tank.",
          },
          {
            question: "What bathroom does the Winnebago Travato have?",
            answer: "The Travato has a wet bath with a flush toilet running to a black tank, 11 gallons on the 59G and 12 gallons on the 59K and 59KL, per Winnebago 2026 Travato brochure, re-verified on October 24, 2026. It does not use a cassette toilet. The Winnebago with the fixed cassette in an enclosed wet bath is the Solis, and the adventure van with one is the Revel.",
          },
          {
            question: "How big is a Class B wet bath?",
            answer: "The Winnebago Revel is the only verified model whose maker publishes a wet bath size in our ledger: 31 inches by 26 inches, with a 5 gallon swiveling cassette toilet, re-verified on Winnebago own page on October 24, 2026. Coachmen publishes no wet bath dimensions for the Galleria or Nova, and no consistent Travato figure is published, so no other size is quoted on this site. A wet bath figure on a dealer page is not a manufacturer figure.",
          },
          {
            question: "Do the Thor Sequence and Tellaro have the same bathroom on every floor plan?",
            answer: "No. Both lines split by floor plan. The 20U has an enclosed wet bath with a cassette toilet and a 4.75 gallon cassette. The 20L and 20Y have an enclosed wet bath with a gravity-flush toilet running to a black tank of 13.5 gallons on the 20L and 14 gallons on the 20Y. Thor states the Tellaro split in its brochure and lists both waste figures on its floor plan specification pages.",
          },
          {
            question: "What do you actually get instead of a bathroom in the MODE and Remote Vans models?",
            answer: "A shower system that stows away and a portable toilet. The Storyteller MODE has a Halo Shower system, a portable cassette toilet of 2.6 gallons and an exterior shower. The Remote Vans Aegis has a recirculating Cyber Shower, a portable Thetford cassette toilet stored in the shower box and an exterior shower, and the Friday has the same Cyber Shower pattern with a portable cartridge toilet. The trade is floor space: no fixed bathroom room, and no black tank.",
          },
        ],
      },
    ],
  },
  "best-class-b-vans-for-winter": {
    slug: "best-class-b-vans-for-winter",
    intro:
      "The strongest winter hardware in the twelve verified Class B models is specific, and it is not a label. The Grech Terreno heats all three of its tanks with 12V heat and runs Timberline diesel hydronic heat. The Airstream Interstate 24GLX heats its fresh and gray tanks and heats its lithium bank. The Storyteller MODE keeps its 37 gallon fresh tank inside the cabin and heats its gray tank with a heating loop. At the other end, the Coachmen Galleria and Nova sell their tank heating as options, not standard equipment, the Remote Vans Aegis and Friday publish no four-season rating, and Thor publishes no winter package and no insulation rating for the Sequence or Tellaro. Every claim below comes from our verified ledger, and the Winnebago Revel winter equipment was re-verified on Winnebago own page on October 23, 2026.",
    relatedSlugs: [
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "off-grid-power-systems-class-b",
      "class-b-fresh-water-capacity-compared",
      "how-much-does-a-class-b-van-cost",
    ],
    blocks: [
      {
        type: "p",
        text: "The short answer is to buy the features, not the phrase four-season. Only one model in this pool, the Storyteller MODE, is even marketed as a four-season design, and this article still judges it on the features underneath that marketing: diesel-fired heat, a gray tank heating loop and a fresh tank inside the cabin. Two models are described by their own makers in weaker terms: Winnebago attaches winter use guidelines to the Solis and does not market it as true four-season, and the Travato is marketed for extended-season camping. The rest publish features without a season rating at all. So the comparison that matters is four checks per van: how the cabin is heated, whether the tanks are heated or placed inside, what insulation is published, and which wheels drive the van.",
      },
      {
        type: "callout",
        text: "**Sub-Zero Ski Resort Reality — Steel Van Ribs vs. Composite 4x4 Crossovers:** Even the best-insulated steel Sprinter or Transit cargo shell still has stamped steel structural ribs and uninsulated sliding/rear door seams that conduct cold below 15°F. Buyers who camp multi-day at ski areas in single-digit weather increasingly cross-shop zero-slide **composite-body AWD crossovers and 4x4 expedition trucks**: the [AEONrv](/models/aeonrv) ($229,500+) builds a thermal-bridge-free vacuum-bonded **R-15 closed-cell foam** habitat with 59 gallons of internal water, the [Winnebago EKKO 22A](/models/winnebago-ekko-22a) ($215,551+) places all holding tanks inside a heated double-floor basement, and the [Rossmönster Baja Trail](/models/rossmonster-baja) ($384,979+) runs **hydronic radiant-floor heating** with 1,000Ah of lithium. Compare them side by side in [Winnebago EKKO 22A vs. AEONrv](/compare/winnebago-ekko-22a-vs-aeonrv) and [EKKO 22A vs. Winnebago Revel](/compare/winnebago-ekko-22a-vs-winnebago-revel).",
      },
      {
        type: "ul",
        heading: "Winter features for the verified pool, from the verified ledger",
        items: [
          "Grech Terreno: all three tanks 12V heated; Timberline diesel hydronic heat and hot water; full fiberglass insulation; insulated subfloor; AWD",
          "Airstream Interstate 24GLX: 12V heated fresh and gray tanks; Timberline diesel hydronic heat and hot water; 10.3 kWh lithium battery with built-in heater; AWD",
          "Storyteller MODE: diesel-fired heat and water heating; gray tank heating loop; fresh tank inside the cabin at 37 gal; polymer insulation; marketed as four-season design; AWD",
          "Winnebago Revel: hydronic heating; insulated gray tank; winterization package; dual-pane windows; AWD. Re-verified on Winnebago own page on October 23, 2026",
          "Remote Vans Aegis ($247,900) & Oasis ($224,900): dual-blower Rixen hydronic diesel/electric heat, heated 24 gal gray tank loop, 16.8 kWh 51V Lithionics battery, and Kilmat/Solarcore/Havelock wool insulation; no four-season rating published; AWD",
          "Remote Vans Friday ($194,900) & T-45 ($174,900): Rixen hydronic heat and heated 24 gal gray tank loop on the shared Sprinter 144 AWD platform (16.8 kWh on Friday; 8.4 kWh 51V Lithionics on T-45); no four-season rating published; AWD",
          "Coachmen Galleria: R-15 insulation standard and R-38 reflective floor insulation; Truma Combi Eco Plus heat and hot water; Cozy Wrap insulation and Polar Package Plus tank heating pads are options, not standard; RWD standard, AWD optional on all floor plans",
          "Coachmen Nova: Rockwool R-15 insulation standard; fresh and black tanks above the floor; Cozy Wrap insulation and gray tank heaters are options, not standard; Truma Combi Eco Plus; front wheel drive on the Ram ProMaster",
          "Winnebago Travato: Truma Combi G Comfort Plus heat and hot water; heated tanks; insulation; thermal window covers; marketed for extended-season camping, not four-season; front wheel drive on the Ram ProMaster",
          "Winnebago Solis: ceiling-to-floor insulation; interior waterlines; freeze-resistant exterior fill; Truma Combi Eco; Winnebago attaches a winter use guidelines note and does not market the Solis as true four-season; front wheel drive on the Ram ProMaster",
          "Thor Sequence and Thor Tellaro: holding tank heat pads; Truma Combi Eco heat and hot water; Thor publishes no winter package and no insulation rating for either model; front wheel drive on the Ram ProMaster",
        ],
      },
      {
        type: "table",
        caption:
          "Verified Cold-Weather Hardware Matrix Across 14 Benchmarked Class B Models",
        headers: [
          "Model",
          "Drivetrain",
          "Heating Fuel & System",
          "Tank Freeze Protection",
          "Insulation, Toilet & Battery Notes",
        ],
        rows: [
          [
            "[Grech Terreno](/models/grech-terreno)",
            "Sprinter 170\" AWD",
            "Timberline diesel hydronic",
            "All 3 tanks (fresh, gray, black) 12V heated standard",
            "Full fiberglass + insulated subfloor · Macerator black tank · 16.8 kWh 51V Lithionics",
          ],
          [
            "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx)",
            "Sprinter 170\" EXT AWD",
            "Timberline diesel hydronic",
            "12V heated fresh & gray tanks standard",
            "Macerator waste tank · 10.3 kWh lithium w/ built-in battery heater",
          ],
          [
            "[Storyteller Overland MODE](/models/storyteller-overland-mode)",
            "Sprinter 144\" AWD",
            "Diesel-fired cabin & water heat",
            "37 gal fresh tank inside heated cabin + gray heating loop",
            "Polymer insulation (marketed four-season) · 2.6 gal portable cassette · 8.4 kWh M-Power lithium",
          ],
          [
            "[Winnebago Revel](/models/winnebago-revel)",
            "Sprinter 144\" AWD",
            "Hydronic heating system",
            "35 gal interior fresh tank + insulated 21 gal gray tank + winterization valve/siphon package",
            "Dual-pane windows · 5 gal cassette toilet · 8.4 kWh 51.2V Power MAX Lithionics lithium",
          ],
          [
            "[Remote Vans Aegis](/models/remote-vans-aegis)",
            "Sprinter 144\" AWD",
            "Upgraded Rixen diesel/electric hydronic (dual blowers)",
            "Gray tank heating loop (30 gal fresh / 24 gal gray)",
            "Kilmat + Solarcore + Havelock wool (no 4-season claim) · Portable cassette · 16.8 kWh 51V Lithionics",
          ],
          [
            "[Remote Vans Oasis](/models/remote-vans-oasis)",
            "Sprinter 144\" AWD",
            "Rixen diesel/electric hydronic (dual blowers)",
            "Heated 24 gal gray tank (30 gal fresh / 24 gal gray)",
            "No 4-season claim published · Portable cassette · 16.8 kWh 51V Lithionics · $224,900 direct",
          ],
          [
            "[Remote Vans Friday](/models/remote-vans-friday)",
            "Sprinter 144\" AWD",
            "Rixen diesel/electric hydronic",
            "Gray tank heating loop (30 gal fresh / 24 gal gray)",
            "Kilmat + Solarcore + Havelock wool (no 4-season claim) · Portable cartridge · 16.8 kWh 51V Lithionics",
          ],
          [
            "[Remote Vans T-45](/models/remote-vans-t45)",
            "Sprinter 144\" AWD",
            "Rixen hydronic platform",
            "Heated 24 gal gray tank (30 gal fresh / 24 gal gray)",
            "No 4-season claim published · Portable cassette · 8.4 kWh 51V Lithionics · $174,900 direct",
          ],
          [
            "[Coachmen Galleria](/models/coachmen-galleria)",
            "Sprinter 170\" EXT RWD (AWD optional)",
            "Truma Combi Eco Plus (LP/electric)",
            "Polar Package Plus tank heating pads optional (not standard)",
            "R-15 wall + R-38 reflective floor standard (Cozy Wrap optional) · Black tank · 330 Ah AGM (640 Ah heated lithium optional)",
          ],
          [
            "[Coachmen Nova](/models/coachmen-nova)",
            "ProMaster 159\" FWD",
            "Truma Combi Eco Plus (LP/electric)",
            "Fresh & black tanks above floor; gray tank heaters optional",
            "Rockwool R-15 standard (Cozy Wrap optional) · Black tank · 345 Ah AGM standard",
          ],
          [
            "[Winnebago Travato](/models/winnebago-travato)",
            "ProMaster 159\" FWD",
            "Truma Combi G Comfort Plus (gas/electric)",
            "Heated holding tanks standard (extended-season wording)",
            "Insulation + thermal window covers · Black tank · 8.4 kWh Lithionics lithium",
          ],
          [
            "[Winnebago Solis](/models/winnebago-solis)",
            "ProMaster 159\" FWD",
            "Truma Combi Eco (LP)",
            "Interior waterlines + freeze-resistant fill (winter asterisk attached)",
            "Ceiling-to-floor insulation · 5 gal cassette toilet · Dual AGM (5 kWh EcoFlow lithium optional)",
          ],
          [
            "[Thor Sequence](/models/thor-sequence)",
            "ProMaster 159\" FWD",
            "Truma Combi Eco (LP)",
            "Holding tank heat pads",
            "No insulation rating or winter package published · Cassette (20U) or black tank (20L/20Y) · Dual AGM standard",
          ],
          [
            "[Thor Tellaro](/models/thor-tellaro)",
            "ProMaster 159\" FWD",
            "Truma Combi Eco (LP)",
            "Holding tank heat pads",
            "No insulation rating or winter package published · Cassette (20U) or black tank (20L/20Y) · Dual AGM standard",
          ],
        ],
      },
      {
        type: "p",
        text: "Read the table by what is standard. A feature listed as an option protects you only if the specific van you are buying has that option fitted, and a used van listing may not say. That distinction decides the Coachmen section below. It also decides how to read the absences: where a maker publishes no insulation rating and no winter package, this article reports that absence rather than filling it from a dealer page. Tank size interacts with winter use as well, because a heated tank still has to hold enough water for the trip, and our [fresh water capacity guide](/blog/class-b-fresh-water-capacity-compared) pairs every fresh figure here with its gray and waste figures.",
      },
      {
        type: "h2",
        heading: "The strongest standard winter hardware: Terreno and Interstate",
        text: "Two luxury Sprinter models publish the most complete standard winter lists in the pool. Both heat their tanks as standard equipment, both use diesel hydronic heat, and both drive all four wheels.",
      },
      {
        type: "h3",
        heading: "Grech Terreno: all three tanks heated",
        text: "The [Grech Terreno](/models/grech-terreno) is the only model in the verified pool whose ledger records all three tanks, fresh, gray and black, as 12V heated, per the Grech owner manual specification table. Its heat and hot water come from a Timberline diesel hydronic system, its insulation is full fiberglass, and its subfloor is insulated. The Terreno is all wheel drive on the Sprinter 3500XD chassis. No option package has to be added to get the tank heating: it is part of the standard winter record for the model.",
      },
      {
        type: "h3",
        heading: "Airstream Interstate 24GLX: heated tanks and a heated battery",
        text: "The [Airstream Interstate 24GLX](/models/airstream-interstate-24glx) heats its fresh and gray tanks with 12V heat, runs Timberline diesel hydronic heat and hot water, and carries a 10.3 kWh lithium battery with a built-in heater, per Airstream specification page. That battery heater matters in winter because a cold lithium bank is a power limit as well as a comfort question. The Interstate is all wheel drive. Its ledger records no heated black tank, so this article claims heated fresh and gray only, which is the exact split Airstream publishes.",
      },
      {
        type: "h2",
        heading: "The adventure pair: MODE and Revel",
        text: "The two best known adventure vans take a different route to winter use. Instead of heating every tank, they protect the fresh supply by placement and heat the gray side with insulation or a heating loop.",
      },
      {
        type: "h3",
        heading: "Storyteller MODE: the fresh tank lives inside",
        text: "The [Storyteller Overland MODE](/models/storyteller-overland-mode) carries its 37 gallon fresh tank inside the cabin, which is the simplest freeze protection in this pool: the water sits in heated living space rather than under the floor. Its heat and water heating are diesel-fired, its gray tank has a heating loop, and its insulation is polymer, per Storyteller specifications for the Classic MODE OG. Storyteller markets the MODE as a four-season design. The features above are the substance behind that phrase, and they are what a buyer should verify on a specific van. The MODE is all wheel drive. Its full tank pairing is in our [fresh water guide](/blog/class-b-fresh-water-capacity-compared), and its starting price is covered in our [cost guide](/blog/how-much-does-a-class-b-van-cost).",
      },
      {
        type: "h3",
        heading: "Winnebago Revel: hydronic heat and an insulated gray tank",
        text: "The [Winnebago Revel](/models/winnebago-revel) winter record in our ledger was manufacturer-only, so it was re-verified on Winnebago own Revel page on October 23, 2026 before this article was written. That page still publishes a hydronic heating system, an insulated gray water holding tank, a winterization package with valve and siphon tube, and tinted dual-pane windows, on an all wheel drive Sprinter chassis. Winnebago's page also carries its own caution: it recommends following the winter use guidelines and winterization procedures in the owner manual whenever camping in freezing conditions. Read that as part of the Revel winter story. The hardware is real, and the maker still tells owners to winterize by the book.",
      },
      {
        type: "h2",
        heading: "Remote Vans Aegis and Friday: strong heat, no season rating",
        text: "Remote Vans publishes heating and insulation detail for its two higher models and, notably, no season claim to go with it. That restraint is information a buyer can use.",
      },
      {
        type: "h3",
        heading: "Aegis and Friday, feature by feature",
        text: "The [Remote Vans Aegis](/models/remote-vans-aegis) runs an upgraded Rixen hydronic air and water heating system, diesel and electric, with main and rear blowers, a gray tank heating loop, and an insulation stack of Kilmat, Solarcore and Havelock wool, per Remote Vans. The [Remote Vans Friday](/models/remote-vans-friday) runs Rixen hydronic heating with the same gray tank heating loop and the same insulation stack. Both are all wheel drive Sprinters. The ledger states explicitly for both models that no four-season rating is published, so this article does not call either van four-season rated. Judge them on the Rixen system, the gray loop and the insulation, which are published, rather than on a rating that does not exist.",
      },
      {
        type: "callout",
        text: "Do not borrow winter equipment across a brand lineup. Remote Vans Oasis and T-45 carry no winter attribute in our ledger, so no Aegis or Friday heating or insulation claim is extended to them here. The same rule applies in reverse: a feature on one floor plan or one model year is not a feature of the whole line until the maker publishes it that way.",
      },
      {
        type: "h2",
        heading: "Coachmen Galleria and Nova: the option package decides",
        text: "Coachmen publishes real insulation figures for both of its verified models, which puts it ahead of brands that publish none. The trap is the tank heating: on both models it is an option, and the classic error in winter roundups is printing it as standard equipment.",
      },
      {
        type: "h3",
        heading: "Galleria: R-15 and R-38 standard, tank heat optional",
        text: "The [Coachmen Galleria](/models/coachmen-galleria) carries R-15 insulation as standard equipment and R-38 reflective insulation in the floor, with Truma Combi Eco Plus heat and hot water, per Coachmen. The Cozy Wrap insulation package and the Polar Package Plus tank heating pads are options. A Galleria without the Polar Package Plus does not have the tank heating pads, whatever a roundup says. The Galleria also breaks the all wheel drive pattern in this pool: it is rear wheel drive as standard, with all wheel drive optional on all floor plans, so the drivetrain is an option to verify on the specific van as well.",
      },
      {
        type: "h3",
        heading: "Nova: above-floor tanks help, gray heat is optional",
        text: "The [Coachmen Nova](/models/coachmen-nova) carries Rockwool R-15 insulation as standard and places its fresh and black tanks above the floor, which keeps those tanks in the warmer part of the van, per Coachmen. Its heat and hot water are Truma Combi Eco Plus. The Cozy Wrap insulation package and the gray tank heaters are options, not standard equipment, so a Nova buyer who needs gray tank heat has to confirm the option on the specific van. The Nova is a Ram ProMaster van, so it is front wheel drive, like the other ProMaster models in this pool.",
      },
      {
        type: "h2",
        heading: "Extended season, honestly labeled: Travato and Solis",
        text: "Winnebago's two ProMaster vans publish useful cold weather equipment and weaker season language than the adventure vans. That combination makes them shoulder-season vans on their own maker wording, not four-season vans.",
      },
      {
        type: "h3",
        heading: "Winnebago Travato: heated tanks, extended-season wording",
        text: "The [Winnebago Travato](/models/winnebago-travato) runs a Truma Combi G Comfort Plus furnace and water heater, heated tanks, insulation and thermal window covers, per the Winnebago 2026 Travato brochure recorded in our ledger. Winnebago markets the Travato for extended-season camping. This article keeps that wording, because it is the maker own limit: extended season is a real capability, and it is not the same claim as four-season. The Travato is front wheel drive on the ProMaster.",
      },
      {
        type: "h3",
        heading: "Winnebago Solis: insulated, with an asterisk",
        text: "The [Winnebago Solis](/models/winnebago-solis) publishes ceiling-to-floor insulation, interior waterlines, a freeze-resistant exterior fill and a Truma Combi Eco, per Winnebago. Interior waterlines and a freeze-resistant fill are sensible cold weather design. Winnebago still attaches a winter use guidelines asterisk to the Solis and does not market it as true four-season, so this article does not either. A Solis buyer planning winter trips should read Winnebago winter use guidelines for the model before relying on the insulation list. The Solis is also the only van in the pool rated at four as a standard configuration, covered in our [sleeps four guide](/blog/class-b-vans-that-sleep-four), and it is front wheel drive on the ProMaster.",
      },
      {
        type: "h2",
        heading: "Thor Sequence and Tellaro: heat pads, and two absences",
        text: "The Thor pair have the thinnest published winter record in the verified pool. What they have is simple to state, and what they do not publish matters just as much.",
      },
      {
        type: "h3",
        heading: "What Thor publishes, and what it does not",
        text: "The [Thor Sequence](/models/thor-sequence) and the [Thor Tellaro](/models/thor-tellaro) each carry holding tank heat pads and Truma Combi Eco furnace and water heating, per Thor own pages recorded in our ledger. Thor publishes no winter package for either model and no insulation rating for either model. That absence is a reportable fact, not a gap to fill from a dealer page: no R-value for a Sequence or Tellaro appears in this article, because no manufacturer R-value exists in the ledger to quote. Both models are front wheel drive ProMaster vans. Their bathrooms and cassette options are covered in our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets).",
      },
      {
        type: "h2",
        heading: "Drivetrain: all wheel drive is not universal",
        text: "Winter driving is the second half of a winter van, and the pool splits cleanly by chassis. The Sprinter-based models in the table, the Terreno, Interstate, MODE, Revel, Aegis and Friday, are all wheel drive. The Galleria is the exception on Sprinter, rear wheel drive standard with all wheel drive optional. Every ProMaster model in the pool, the Nova, Travato, Solis, Sequence and Tellaro, is front wheel drive. Front wheel drive is not a winter disqualification, and this article makes no traction claim beyond the drivetrain each maker publishes. It does mean a buyer who sets all wheel drive as a hard requirement is shopping the Sprinter list plus an optioned Galleria, and should say so early. Custom builders such as Sportsmobile convert on several chassis, including Sprinter, Transit all wheel drive, ProMaster and a Chevrolet Express 4x4, but our ledger carries no per model winter specification for Sportsmobile, so it gets a chassis mention here and no place in the winter table.",
      },
      {
        type: "h2",
        heading: "Models that are not in this table, and why",
        text: "The Transit-based factory models in our [market index](/market), the Coachmen Beyond, the Entegra Coach Expanse, the Thor Palladium and the Forest River Lucent covered in our [Transit guide](/blog/best-transit-based-class-b-vans), are all wheel drive vans, but our ledger carries chassis and drivetrain only for them and no winter attribute. No winter claim is made for them here, because a winter claim needs a manufacturer heating, tank or insulation record behind it, not just a driven axle. If winter use is your deciding factor on a Transit van, verify the heating system, tank placement and any winter package on the manufacturer page for the specific model before you rely on it.",
      },
      {
        type: "ul",
        heading: "Sources for the winter features in this article",
        items: [
          "Airstream Interstate 24GLX: [Airstream Interstate 24GLX specification page](https://www.airstream.com/explore-products/touring-coaches/interstate/interstate-24glx-spec-detail-page)",
          "Grech Terreno: [Grech Terreno model page](https://grechrv.com/model/2027-terreno-ion-awd/), with tank and insulation figures from the Grech owner manual specification table recorded in our ledger",
          "Storyteller MODE: [Storyteller 2026 Classic MODE OG page](https://www.storytelleroverland.com/pages/2026-classic-mode-og)",
          "Winnebago Revel: [Winnebago Revel Series product page](https://www.winnebago.com/models/revel-series/revel), re-verified on December 10, 2026, and Winnebago Solis: [Winnebago Solis page](https://www.winnebago.com/models/solis-series/solis), with Travato figures from the 2026 Travato brochure recorded in our ledger",
          "Remote Vans Aegis: [Remote Vans Aegis Series page](https://remotevans.com/van/aegis-series-2026/), and Remote Vans Friday: [Remote Vans Friday Series page](https://remotevans.com/van/2026-friday-series/)",
          "Coachmen Galleria: [Coachmen Galleria floor plan page](https://coachmenrv.com/galleria/24A/15164) and Coachmen features pages recorded in our ledger, and Coachmen Nova: [Coachmen Nova floor plan page](https://coachmenrv.com/nova/20C/15161)",
          "Thor Sequence: [Thor Sequence floor plan pages](https://www.thormotorcoach.com/sequence/floor-plans/20y), and Thor Tellaro: [Thor Tellaro floor plan pages](https://www.thormotorcoach.com/tellaro/floor-plans/20y)",
        ],
      },
      {
        type: "h2",
        heading: "How to choose a Class B for winter",
        text: "Start with the trip you actually plan. For regular below-freezing camping, put heated or in-cabin tanks and hydronic or diesel heat at the top of the list, which is the Terreno, Interstate and MODE pattern, and confirm whether any feature you are counting on is an option on the specific van, which is the Coachmen lesson. For shoulder-season trips with occasional cold nights, the Travato and Solis equipment lists are built for that use, on their makers own wording. Whatever you choose, read the maker winterization guidance for that model, because even Winnebago best equipped van here carries it. Then run your short list through the [comparison tool](/compare), take the [match quiz](/find-my-van) to weigh winter against sleeping, bathroom and budget, and browse the [full market index](/market) for the listed models outside the verified table.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Which Class B van is best for winter camping?",
            answer: "On verified standard equipment, the Grech Terreno and the Airstream Interstate 24GLX publish the most complete winter lists: the Terreno heats all three tanks with 12V heat and the Interstate heats its fresh and gray tanks, and both use Timberline diesel hydronic heat and are all wheel drive. The Storyteller MODE is the other strong pattern, with diesel-fired heat, a gray tank heating loop and its 37 gallon fresh tank inside the cabin.",
          },
          {
            question: "Which Class B vans are four-season rated?",
            answer: "None of the twelve verified models carries a published four-season rating that can be compared across brands. The Storyteller MODE is marketed as a four-season design, based on diesel-fired heat, a gray tank heating loop, an in-cabin fresh tank and polymer insulation. Remote Vans publishes no four-season rating for the Aegis or Friday, Winnebago does not market the Solis as true four-season, and the Travato is marketed for extended-season camping.",
          },
          {
            question: "Does the Winnebago Revel work in winter?",
            answer: "The Revel publishes real winter equipment: a hydronic heating system, an insulated gray water holding tank, a winterization package and dual-pane windows, re-verified on Winnebago own page on October 23, 2026, on an all wheel drive Sprinter chassis. Winnebago also recommends following its winter use guidelines and winterization procedures whenever camping in freezing conditions, so the maker expects owners to winterize by the book.",
          },
          {
            question: "Are the Coachmen Galleria and Nova good for winter?",
            answer: "Both publish standard insulation, R-15 on the Galleria with R-38 reflective floor insulation and Rockwool R-15 on the Nova, and both use the Truma Combi Eco Plus. Their tank heating is not standard: the Galleria Cozy Wrap and Polar Package Plus tank heating pads are options, and the Nova Cozy Wrap and gray tank heaters are options. A winter buyer has to confirm those options on the specific van.",
          },
          {
            question: "Do the Thor Sequence and Tellaro have insulation ratings?",
            answer: "No insulation rating is published by Thor for either model in our verified ledger, and Thor publishes no winter package for either. What Thor does publish is holding tank heat pads and Truma Combi Eco furnace and water heating for both models. Any R-value for a Sequence or Tellaro on a dealer page is not a manufacturer figure.",
          },
          {
            question: "Is all wheel drive necessary for a winter Class B van?",
            answer: "It depends on where you drive, and the pool splits by chassis. The Sprinter models here are all wheel drive, except the Coachmen Galleria, which is rear wheel drive standard with all wheel drive optional. Every ProMaster model in the pool, the Nova, Travato, Solis, Sequence and Tellaro, is front wheel drive. This site reports the drivetrain each maker publishes and makes no traction claim beyond it.",
          },
          {
            question: "What winter features matter most in a Class B van?",
            answer: "Four checks, in the order this article uses: how the cabin is heated, whether the tanks are heated or placed inside the van, what insulation the maker publishes, and which wheels drive the van. A four-season label without those features named is marketing. An option package only counts if the specific van you are buying has it fitted.",
          },
          {
            question: "Are the Remote Vans Aegis and Friday four-season vans?",
            answer: "Remote Vans publishes no four-season rating for either model, and this site does not upgrade them to one. What is published is strong equipment: Rixen hydronic air and water heating, a gray tank heating loop, and Kilmat, Solarcore and Havelock wool insulation on both models, with an upgraded Rixen system and main and rear blowers on the Aegis. Both are all wheel drive.",
          },
        ],
      },
    ],
  },
  "class-b-fresh-water-capacity-compared": {
    slug: "class-b-fresh-water-capacity-compared",
    intro:
      "Class B fresh water capacity runs from 18 gallons to 37 gallons across the twelve models we track with verified figures. The largest tank is the Storyteller MODE at 37 gallons, with its tank mounted inside the cabin. The smallest is the Winnebago Travato at 18 gallons on every floor plan. Two models have no single figure at all: the Thor Tellaro and the Thor Sequence each carry 22 gallons on the 20L, 27 gallons on the 20U and 35 gallons on the 20Y. Every figure below comes from our verified ledger, re-verified on October 16, 2026, and fresh water is paired with gray and waste capacity for each model, because fresh water alone does not decide how long you can stay out.",
    relatedSlugs: [
      "how-much-does-a-class-b-van-cost",
      "class-b-vans-with-cassette-toilets",
      "class-b-vans-that-sleep-four",
    ],
    blocks: [
      {
        type: "p",
        text: "The short answer is the range above, and the floor plan matters as much as the model name. Search results and AI answers tend to give one number per model. That works for ten of the twelve models here. It fails for the Tellaro and the Sequence, where the same nameplate spans 13 gallons across its own floor plans. A flat 27 gallon figure for the Tellaro is not an average and it is not the line figure: it is the 20U floor plan only, generalized to the whole line. This article keeps the per floor plan numbers separate, and it keeps dealer figures out of the table where a manufacturer figure exists.",
      },
      {
        type: "ul",
        heading: "Fresh, gray and waste capacity for the verified pool, from the verified ledger",
        items: [
          "Storyteller MODE (Classic OG): 37 gal fresh, 24 gal gray, 2.6 gal portable toilet",
          "Winnebago Revel (current redesigned MY2025–2026 44E): 35 gal molded interior fresh, 21 gal insulated gray, 5 gal cassette (pre-2024.5 Revels carried 21 gal fresh; sibling Revel Sport carries 24 gal)",
          "Thor Tellaro: 22 gal fresh (20L), 27 gal (20U), 35 gal (20Y); gray 13 gal (20L), 20 gal (20U), 28 gal (20Y); waste 4.75 gal cassette on the 20U only, black 13.5 gal (20L) and 14 gal (20Y)",
          "Thor Sequence: 22 gal fresh (20L), 27 gal (20U), 35 gal (20Y); gray 13 gal (20L), 20 gal (20U), 28 gal (20Y); waste 4.75 gal cassette on the 20U only, black 13.5 gal (20L) and 14 gal (20Y)",
          "Remote Vans Friday: 30 gal fresh, 24 gal gray; no waste figure in the verified ledger, so none is claimed here",
          "Remote Vans Aegis: 30 gal fresh, 24 gal gray; no waste figure in the verified ledger, so none is claimed here",
          "Coachmen Nova: 27 gal fresh; gray 20 gal (20C, 20D) and 23 gal (20RB); black 19 gal (20C, 20D) and 10 gal (20RB)",
          "Coachmen Galleria: 26 gal fresh on all four floor plans; gray 24 gal (24A, 24FL, 24Q) and 26 gal (24RB); black 19 gal (24A), 24 gal (24FL), 12 gal (24Q) and 26 gal (24RB)",
          "Grech Terreno: 26 gal fresh, 12V heated; gray 27 gal, 12V heated; black 13 gal, 12V heated",
          "Airstream Interstate 24GLX: 23 gal fresh, 24 gal gray, 11 gal waste with macerator",
          "Winnebago Solis 59P and 59PX: 20 gal fresh on both floor plans; gray 20 gal in the Winnebago brochure; 5 gal cassette",
          "Winnebago Travato: 18 gal fresh on every floor plan; gray 14 gal (59G) and 13 gal (59K, 59KL); black 11 gal (59G) and 12 gal (59K, 59KL)",
        ],
      },
      {
        type: "table",
        caption:
          "Ranked Fresh, Gray & Waste Capacities Across 12 Benchmarked Class B Models",
        headers: [
          "Model",
          "Fresh Water",
          "Gray Water",
          "Black Tank / Cassette",
          "Est. Fresh Days (at 6 gal/day)",
        ],
        rows: [
          [
            "[Storyteller Overland MODE](/models/storyteller-overland-mode)",
            "37 gal (in-cabin)",
            "24 gal",
            "2.6 gal portable cassette",
            "~6 days (24 gal gray limits earlier)",
          ],
          [
            "[Winnebago Revel](/models/winnebago-revel)",
            "35 gal (molded interior, MY25–26 44E)",
            "21 gal (insulated)",
            "5 gal swiveling cassette",
            "~5.8 days fresh (~3.5 days to 21 gal gray limit)",
          ],
          [
            "[Thor Tellaro](/models/thor-tellaro)",
            "35 gal (20Y) · 27 gal (20U) · 22 gal (20L)",
            "28 gal (20Y) · 20 gal (20U) · 13 gal (20L)",
            "14 gal black (20Y) · 4.75 gal cassette (20U) · 13.5 gal black (20L)",
            "~3.5 to ~5.8 days by floor plan",
          ],
          [
            "[Thor Sequence](/models/thor-sequence)",
            "35 gal (20Y) · 27 gal (20U) · 22 gal (20L)",
            "28 gal (20Y) · 20 gal (20U) · 13 gal (20L)",
            "14 gal black (20Y) · 4.75 gal cassette (20U) · 13.5 gal black (20L)",
            "~3.5 to ~5.8 days by floor plan",
          ],
          [
            "[Remote Vans Friday](/models/remote-vans-friday)",
            "30 gal",
            "24 gal (heated)",
            "Portable cartridge (volume not published)",
            "~5 days (4 days to gray limit)",
          ],
          [
            "[Remote Vans Aegis](/models/remote-vans-aegis)",
            "30 gal",
            "24 gal (heated)",
            "Portable cassette (volume not published)",
            "~5 days (4 days to gray limit)",
          ],
          [
            "[Coachmen Nova](/models/coachmen-nova)",
            "27 gal",
            "20 gal (20C, 20D) · 23 gal (20RB)",
            "19 gal black (20C, 20D) · 10 gal black (20RB)",
            "~4.5 days",
          ],
          [
            "[Coachmen Galleria](/models/coachmen-galleria)",
            "26 gal (all plans)",
            "24 gal (24A, 24FL, 24Q) · 26 gal (24RB)",
            "19 gal (24A) · 24 gal (24FL) · 12 gal (24Q) · 26 gal (24RB)",
            "~4.3 days",
          ],
          [
            "[Grech Terreno](/models/grech-terreno)",
            "26 gal (12V heated)",
            "27 gal (12V heated)",
            "13 gal black (12V heated, macerator)",
            "~4.3 days (gray exceeds fresh)",
          ],
          [
            "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx)",
            "23 gal (12V heated)",
            "24 gal (12V heated)",
            "11 gal black (macerator)",
            "~3.8 days (gray exceeds fresh)",
          ],
          [
            "[Winnebago Solis](/models/winnebago-solis)",
            "20 gal (59P & 59PX)",
            "20 gal (brochure)",
            "5 gal swiveling cassette",
            "~3.3 days for 2 (shorter w/ 4 sleepers)",
          ],
          [
            "[Winnebago Travato](/models/winnebago-travato)",
            "18 gal (all plans)",
            "14 gal (59G) · 13 gal (59K, 59KL)",
            "11 gal black (59G) · 12 gal black (59K, 59KL)",
            "~3 days",
          ],
        ],
      },
      {
        type: "p",
        text: "Read the table as three linked numbers, not one headline number. Water you use for a shower, a sink or a toilet has to go somewhere. If the gray tank is smaller than the fresh tank, the gray tank fills first and ends the stay, even with fresh water left. The MODE carries 37 gallons of fresh against 24 gallons of gray. The Travato carries 18 gallons of fresh against 13 or 14 gallons of gray. The Interstate is the exception in the pool, with 23 gallons of fresh against 24 gallons of gray, and the Galleria 24RB is balanced at 26 and 26. That pairing is the honest off grid question, and it is why our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets) and this guide belong together.",
      },
      {
        type: "h2",
        heading: "The largest and smallest tanks in the pool",
        text: "The spread in this pool is two to one. That is a real buying difference, not a rounding difference, and the two ends of it are built for different kinds of travel.",
      },
      {
        type: "h3",
        heading: "Storyteller MODE: 37 gallons, inside the cabin",
        text: "The [Storyteller Overland MODE](/models/storyteller-overland-mode) carries the largest fresh tank in the verified pool, at 37 gallons. The ledger notes that the tank is mounted inside the cabin, as part of the MODE four season design. Its gray tank is 24 gallons and its portable toilet holds 2.6 gallons, per Storyteller specifications for the Classic MODE OG. The fresh figure leads the pool by 7 gallons over the next models. The gray figure does not lead the pool, so a MODE owner who uses water freely still meets the gray limit before the fresh tank is empty.",
      },
      {
        type: "h3",
        heading: "Remote Vans Friday and Aegis: 30 gallons each",
        text: "The [Remote Vans Friday](/models/remote-vans-friday) and the [Remote Vans Aegis](/models/remote-vans-aegis) each carry 30 gallons of fresh water and 24 gallons of gray, per Remote Vans. Their ledgers record fresh and gray only. No waste figure is in the verified ledger for either model, so this article claims none for them, rather than filling the column from a dealer listing. If waste capacity decides between these vans and another model, verify it on the Remote Vans model page for the specific van before you rely on it.",
      },
      {
        type: "h3",
        heading: "Winnebago Travato: 18 gallons on every floor plan",
        text: "The [Winnebago Travato](/models/winnebago-travato) carries the smallest fresh tank in the pool, at 18 gallons on every floor plan in the Winnebago 2026 brochure. The 59G, 59K and 59KL columns are identical for fresh water. Gray is 14 gallons on the 59G and 13 gallons on the 59K and 59KL in the brochure, and black is 11 gallons on the 59G and 12 gallons on the 59K and 59KL. One gray conflict is logged in the ledger: a Winnebago point of purchase sheet and a 2026 59KL window sticker list 12 gallons for the 59KL gray tank, where the brochure lists 13. This site displays the brochure figure, 13, with the disagreement noted, as the Travato model page does.",
      },
      {
        type: "h2",
        heading: "Thor Tellaro and Sequence: one model, three water figures",
        text: "This is the section the flat answers get wrong. Both Thor lines use the same per floor plan figures, and neither line has a single capacity that describes it.",
      },
      {
        type: "h3",
        heading: "Tellaro and Sequence, floor plan by floor plan",
        text: "The [Thor Tellaro](/models/thor-tellaro) and the [Thor Sequence](/models/thor-sequence) each carry 22 gallons on the 20L, 27 gallons on the 20U and 35 gallons on the 20Y, per Thor own specification pages, re-verified on October 16, 2026. Gray follows the same split, at 13, 20 and 28 gallons. Waste follows the bathroom, not the tank size: the 20U uses a 4.75 gallon cassette, while the 20L and 20Y use black tanks of 13.5 and 14 gallons. A buyer comparing a Tellaro 20L against a Solis is comparing 22 gallons against 20. A buyer comparing a Tellaro 20Y against a Solis is comparing 35 against 20. The model name alone does not tell you which comparison you are in, which is why the price guide for these vans, in our [cost guide](/blog/how-much-does-a-class-b-van-cost), also splits them by floor plan.",
      },
      {
        type: "callout",
        text: "A range of 22 to 35 gallons by floor plan is consistent with the Thor figures in our ledger. The error to watch for is not the range. It is a single flat figure, such as 27 gallons, presented as the capacity of the whole Tellaro or Sequence line. That figure belongs to the 20U only.",
      },
      {
        type: "h2",
        heading: "The middle of the pool: 20 to 27 gallons",
        text: "Seven models sit between the Travato at the bottom and the Remote Vans pair at 30 gallons. Their differences are smaller, so the gray and waste pairing matters more than the fresh headline.",
      },
      {
        type: "h3",
        heading: "Coachmen Nova and Galleria",
        text: "The [Coachmen Nova](/models/coachmen-nova) carries 27 gallons of fresh water, with gray at 20 gallons on the 20C and 20D and 23 gallons on the 20RB, and black at 19 gallons on the 20C and 20D and 10 gallons on the 20RB. The [Coachmen Galleria](/models/coachmen-galleria) carries 26 gallons of fresh water on all four floor plans, per Coachmen own floor plan specification pages. Its gray is 24 gallons on the 24A, 24FL and 24Q and 26 gallons on the 24RB, and its black ranges widely by floor plan, from 12 gallons on the 24Q to 26 gallons on the 24RB.",
      },
      {
        type: "h3",
        heading: "Grech Terreno and Airstream Interstate 24GLX",
        text: "The [Grech Terreno](/models/grech-terreno) carries 26 gallons of fresh, 27 gallons of gray and 13 gallons of black, per the Grech owner manual specification table, and all three tanks are listed as 12V heated. The [Airstream Interstate 24GLX](/models/airstream-interstate-24glx) carries 23 gallons of fresh, 24 gallons of gray and 11 gallons of waste, discharged through a macerator pump system, per Airstream specification page. The Interstate is the one model in the pool whose gray tank is larger than its fresh tank.",
      },
      {
        type: "h3",
        heading: "Winnebago Revel (35 gal current / 21 gal legacy) and Solis (20 gal)",
        text: "On Winnebago's current `winnebago.com/models/revel-series/revel` page (re-verified December 10, 2026), the redesigned Power MAX [Winnebago Revel](/models/winnebago-revel) `44E` carries a **35-gallon custom-molded interior fresh water tank**, paired with a 21-gallon insulated gray tank and a 5-gallon cassette. Why do older forum threads and search snippets still say 21 gallons? Because pre-2024.5 Revels carried 21 gallons—and Winnebago left a legacy `?ProductID=PROD670` query page online showing the pre-redesign 21-gallon figure (while the entry sibling Revel Sport carries 24 gallons). Meanwhile, the [Winnebago Solis](/models/winnebago-solis) carries 20 gallons of fresh water on both floor plans, with a 5-gallon cassette and 20 gallons of gray water per the Winnebago Solis brochure (dealer spec feeds erroneously list 30 gallons for Solis gray).",
      },
      {
        type: "h2",
        heading: "Where published water figures go wrong",
        text: "Four disagreements in our ledger explain most of the wrong water numbers in search results. In each case the current manufacturer model specification governs on this site, and the discrepancy is explained openly.",
      },
      {
        type: "ul",
        heading: "Logged disagreements behind the table above",
        items: [
          "Revel fresh water (35 gal current vs. 21 gal pre-redesign): current redesigned MY2025–2026 Power MAX Revel 44E models carry a standard 35-gallon molded interior fresh tank per winnebago.com/models/revel-series/revel (re-verified December 10, 2026). Pre-2024.5 Revels—and Winnebago's stale legacy ?ProductID=PROD670 query URL—carried 21 gallons, while the sibling Revel Sport carries 24 gallons",
          "Galleria fresh water: an RVUSA dealer spec block recorded 27 gallons for a 2026 24QM. Coachmen own floor plan specification pages list 26 gallons for every current floor plan. This article uses 26",
          "Solis gray water: dealer spec feeds list 30 gallons. The Winnebago Solis brochure lists 20 gallons for both floor plans, and individual dealer listings for 2025 units agree with the brochure. This article uses 20",
          "Travato gray water on the 59KL: a Winnebago point of purchase sheet and a 2026 59KL window sticker list 12 gallons, where the 2026 brochure lists 13. Fresh water, at 18 gallons on every floor plan, is not disputed. This article uses the brochure figure of 13, with the conflict noted",
        ],
      },
      {
        type: "h2",
        heading: "What capacity means for days off grid, as an estimate",
        text: "No manufacturer in the ledger publishes a days off grid figure, and this section does not present one as a specification. It is an estimate, built on one stated assumption, so you can test it against your own use. Assume, as an estimate only, that two people together use about 6 gallons a day for drinking, cooking, washing and short showers. On that assumed use, 18 gallons is about three days of fresh water, 26 to 27 gallons is about four days, 30 gallons is about five days, and 37 gallons is about six days. Change the assumed daily use and every one of those day counts changes with it. A couple that skips showers in the van will go longer. A family using the shower daily will go shorter. Treat these as planning estimates, not as promises from any maker.",
      },
      {
        type: "p",
        text: "The estimate has a second limit that the fresh tank does not show. Gray water accumulates as fresh water is used, so the gray tank can end a stay before the fresh tank runs dry. On the MODE, 37 gallons of fresh feeds a 24 gallon gray tank. On the Travato, 18 gallons of fresh feeds 13 or 14 gallons of gray. Cassette models work differently again: the Solis and Revel each carry a 5 gallon cassette and the Thor 20U carries a 4.75 gallon cassette, and a cassette can be emptied at a wider range of places than a black tank, which is the trade covered in our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets). For a real trip, plan around whichever fills or empties first in the specific floor plan, not around the fresh headline alone. Sleeping capacity interacts with water use too, because more people use more water, and our [sleeps four guide](/blog/class-b-vans-that-sleep-four) covers which of these vans are actually rated for four.",
      },
      {
        type: "h2",
        heading: "Models that are not in this table, and why",
        text: "The wider market in our [market index](/market) includes listed models with no water figures in the verified ledger, including the Coachmen Beyond, the Entegra Coach Expanse, the Forest River Lucent and the Thor Palladium covered in our Transit guide, and the Sportsmobile conversions. No figures are printed for them here, because printing a figure without manufacturer verification in the ledger would repeat the error this article exists to correct. Remote Vans Oasis and T-45 do have ledger figures of 30 gallons fresh and 24 gallons gray, but they are not among the twelve verified model pages, so, as in the cost guide, they are kept out of the verified table.",
      },
      {
        type: "ul",
        heading: "Sources for the figures in this article",
        items: [
          "Thor Tellaro: [Thor Tellaro floor plan pages](https://www.thormotorcoach.com/tellaro/floor-plans/20y), and Thor Sequence: [Thor Sequence floor plan pages](https://www.thormotorcoach.com/sequence/floor-plans/20y), with the 20U cassette figures from the 20U pages for each line",
          "Winnebago Revel: [Winnebago Revel Series page](https://www.winnebago.com/models/revel-series/revel), and Winnebago Solis and Travato figures from the Winnebago Solis and 2026 Travato brochures recorded in our ledger",
          "Storyteller MODE: [Storyteller 2026 Classic MODE OG page](https://www.storytelleroverland.com/pages/2026-classic-mode-og)",
          "Remote Vans Friday: [Remote Vans Friday Series page](https://remotevans.com/van/2026-friday-series/), and Remote Vans Aegis: [Remote Vans Aegis Series page](https://remotevans.com/van/aegis-series-2026/)",
          "Coachmen Nova: [Coachmen Nova floor plan page](https://coachmenrv.com/nova/20C/15161), and Coachmen Galleria: [Coachmen Galleria floor plan page](https://coachmenrv.com/galleria/24A/15164)",
          "Grech Terreno: the Grech Terreno owner manual specification table recorded in our ledger, and Airstream Interstate 24GLX: [Airstream Interstate 24GLX specification page](https://www.airstream.com/explore-products/touring-coaches/interstate/interstate-24glx-spec-detail-page)",
        ],
      },
      {
        type: "h2",
        heading: "Compare the whole system, not just the fresh tank",
        text: "Start with the floor plan figure, not the model headline, then pair fresh with gray and waste for that exact floor plan. If you stay at campgrounds with hookups and dump stations, the difference between 18 and 37 gallons may rarely decide a trip. If you camp away from hookups, it decides how often you move to refill and dump, and the gray tank may decide before the fresh tank does. Run your short list through the [comparison tool](/compare), take the [match quiz](/find-my-van) to check water against the rest of your priorities, and browse the [full market index](/market) for the listed models outside the verified table.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "How much fresh water does a Class B van hold?",
            answer: "In the twelve verified models we track, fresh water runs from 18 gallons on the Winnebago Travato to 37 gallons on the Storyteller MODE. Most models sit between 20 and 30 gallons. The Thor Tellaro and Thor Sequence have no single figure: each carries 22 gallons on the 20L, 27 gallons on the 20U and 35 gallons on the 20Y.",
          },
          {
            question: "Which Class B van has the largest fresh water tank?",
            answer: "The Storyteller MODE, at 37 gallons, with the tank mounted inside the cabin as part of its four season design. Its gray tank is 24 gallons and its portable toilet holds 2.6 gallons.",
          },
          {
            question: "Which Class B van has the smallest fresh water tank?",
            answer: "The Winnebago Travato, at 18 gallons on every floor plan in the Winnebago 2026 brochure. Its gray tank is 14 gallons on the 59G and 13 gallons on the 59K and 59KL, and its black tank is 11 gallons on the 59G and 12 gallons on the 59K and 59KL.",
          },
          {
            question: "How much fresh water does a Thor Tellaro hold?",
            answer: "It depends on the floor plan. The Tellaro carries 22 gallons on the 20L, 27 gallons on the 20U and 35 gallons on the 20Y, per Thor own specification pages. A flat 27 gallon figure for the Tellaro is the 20U only, not the whole line. The Thor Sequence uses the same three figures on the same floor plan names.",
          },
          {
            question: "How much fresh water does a Winnebago Revel hold?",
            answer: "Current redesigned MY2025 to 2026 Winnebago Revel 44E models hold 35 gallons of fresh water in a standard custom-molded interior tank, paired with 21 gallons of insulated gray water and a 5 gallon cassette toilet, per Winnebago official Revel Series specifications re-verified on December 10, 2026. Pre-2024.5 used Revel 44E models (and Winnebago legacy PROD670 query URL) carried 21 gallons of fresh water, while the entry sibling Revel Sport holds 24 gallons.",
          },
          {
            question: "How long does fresh water last in a Class B van?",
            answer: "That is an estimate, not a manufacturer specification. If two people together use about 6 gallons a day, as an assumed estimate for drinking, cooking, washing and short showers, 18 gallons lasts about three days, 30 gallons about five days and 37 gallons about six days. Your own daily use changes those counts, and the gray tank can fill before the fresh tank empties, as on the MODE with 37 gallons fresh and 24 gallons gray.",
          },
          {
            question: "Is fresh water capacity the limit on days off grid?",
            answer: "Not on its own. Water used in the van goes to the gray or waste tank, so a smaller gray tank can end a stay with fresh water left. The MODE carries 37 gallons fresh against 24 gallons gray, and the Travato carries 18 gallons fresh against 13 or 14 gallons gray. The Airstream Interstate 24GLX is the exception in this pool, with 23 gallons fresh and 24 gallons gray.",
          },
          {
            question: "How much fresh water do the Remote Vans Friday and Aegis hold?",
            answer: "30 gallons each, with 24 gallons of gray water, per Remote Vans. No waste figure is in our verified ledger for either model, so this site claims none for them rather than taking one from a dealer listing.",
          },
        ],
      },
    ],
  },
  "how-much-does-a-class-b-van-cost": {
    slug: "how-much-does-a-class-b-van-cost",
    intro:
      "A new Class B van costs from $140,560 to $290,400 in starting figures across the twelve models we track with verified figures. Only one model starts under $150,000, the Thor Tellaro. Six models start between $150,000 and $200,000, and four starting figures are over $200,000, up to the Grech Terreno at $290,400. The twelfth model, the Airstream Interstate 24GLX, has no published starting price at all: the $312,600 figure attached to it is the sticker on one optioned dealer unit, not a starting price. Every figure below comes from our verified ledger, re-verified on October 16, 2026, and every dealer figure is labeled as a dealer figure.",
    relatedSlugs: [
      "best-transit-based-class-b-vans",
      "class-b-vans-that-sleep-four",
      "class-b-vans-with-cassette-toilets",
    ],
    blocks: [
      {
        type: "p",
        text: "The short answer is the range above, and the label on each figure matters as much as the number. Some of these prices are published by the manufacturer. Three are dealer figures, because Coachmen and Winnebago publish no price for those models. One model publishes two different prices depending on where you read, and one publishes none. Search results and AI answers tend to mix those figures together, and to mix in used vans and optioned stickers as if they were starting prices. This article keeps them separate, band by band, so the number you budget from is the number the source actually published.",
      },
      {
        type: "ul",
        heading: "Starting prices for the verified pool, from the verified ledger",
        items: [
          "Thor Tellaro: $140,560, manufacturer figure (Thor model page, low end for the 20L)",
          "Thor Sequence: $151,060, manufacturer figure (Thor model page, 20L)",
          "Winnebago Solis 59P: $156,254, manufacturer figure (Winnebago Starting At price)",
          "Coachmen Nova: $178,801, dealer MSRP (2026 20RB, two dealers agree; Coachmen publishes no MSRP)",
          "Winnebago Travato: $183,783, dealer base (Lichtsinn RV; Winnebago publishes no Travato price)",
          "Storyteller Overland MODE (Classic OG): $192,206, manufacturer figure (Storyteller 2026 model page)",
          "Remote Vans Friday: $194,900, manufacturer direct price (Remote Vans)",
          "Coachmen Galleria: $236,822, dealer sticker, lowest verified (2026 24QM; Coachmen publishes no MSRP)",
          "Remote Vans Aegis: $247,900, manufacturer direct price (Remote Vans)",
          "Winnebago Revel: $261,808, manufacturer figure (Winnebago Revel Series starting MSRP; dealer lot sale prices routinely discount $40k–$65k+ below MSRP)",
          "Grech Terreno: $290,400, manufacturer figure (2027 starting MSRP)",
          "Airstream Interstate 24GLX: no manufacturer starting price published. The $312,600 figure is a dealer sticker on an optioned 2027 unit, and it appears in this article only as an optioned sticker example, never as a starting price",
        ],
      },
      {
        type: "table",
        caption:
          "2026–2027 Class B Camper Van Price Tiers & Custom Conversion Benchmarks",
        headers: [
          "Model / Build Path",
          "Price Band",
          "Verified Figure",
          "Price Basis",
          "Chassis & Drive",
        ],
        rows: [
          [
            "[Thor Tellaro](/models/thor-tellaro)",
            "Under $150k",
            "$140,560",
            "Manufacturer base MSRP (20L; 20U $162,120 / 20Y $162,960)",
            "ProMaster 3500 XT 159\" FWD",
          ],
          [
            "[Thor Sequence](/models/thor-sequence)",
            "$150k–$200k",
            "$151,060",
            "Manufacturer base MSRP (20L; 20U $162,120–$165,060 / 20Y $162,960)",
            "ProMaster 3500 159\" FWD",
          ],
          [
            "[Winnebago Solis](/models/winnebago-solis)",
            "$150k–$200k",
            "$156,254",
            "Manufacturer starting price (59P; 59PX $180,487)",
            "ProMaster 159\" FWD",
          ],
          [
            "[Coachmen Nova](/models/coachmen-nova)",
            "$150k–$200k",
            "$178,801",
            "Verified dealer MSRP (2026 20RB; Coachmen publishes no MSRP)",
            "ProMaster 3500 159\" FWD",
          ],
          [
            "[Winnebago Travato](/models/winnebago-travato)",
            "$150k–$200k",
            "$183,783",
            "Verified dealer base (59KL sticker base $216,037; Winnebago publishes $0)",
            "ProMaster 3500 159\" FWD",
          ],
          [
            "[Storyteller Overland MODE](/models/storyteller-overland-mode)",
            "$150k–$200k",
            "$192,206",
            "Manufacturer 2026 Classic MODE OG model-page price",
            "Sprinter 2500 144\" AWD",
          ],
          [
            "[Remote Vans Friday](/models/remote-vans-friday)",
            "$150k–$200k",
            "$194,900",
            "Manufacturer direct price ($272,900 window-sticker MSRP)",
            "Sprinter 2500 144\" AWD",
          ],
          [
            "[Coachmen Galleria](/models/coachmen-galleria)",
            "$200k+",
            "$236,822",
            "Lowest verified dealer sticker (2026 24QM; stickers run to $271,962)",
            "Sprinter 3500 EXT 170\" RWD/AWD",
          ],
          [
            "[Remote Vans Aegis](/models/remote-vans-aegis)",
            "$200k+",
            "$247,900",
            "Manufacturer direct price ($346,900 window-sticker MSRP)",
            "Sprinter 2500 144\" AWD",
          ],
          [
            "[Winnebago Revel](/models/winnebago-revel)",
            "$200k+",
            "$261,808",
            "Manufacturer published starting MSRP (lot prices routinely discount $40k–$65k+)",
            "Sprinter 2500 144\" AWD",
          ],
          [
            "[Grech Terreno](/models/grech-terreno)",
            "$200k+",
            "$290,400",
            "Manufacturer 2027 starting MSRP (highest published base)",
            "Sprinter 3500XD 170\" AWD",
          ],
          [
            "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx)",
            "Optioned Sticker",
            "$312,600",
            "Optioned 2027 dealer unit sticker (Airstream publishes no 24GLX base)",
            "Sprinter 3500 EXT 170\" AWD",
          ],
          [
            "[Sportsmobile Custom Build](/blog/sportsmobile-vs-factory-class-b)",
            "Custom Conversion",
            "$164,400 + TT&L",
            "Worked Sprinter EB AWD total ($78,400 van + $86,000 conversion); conversion ranges $75k–$125k exclude van",
            "Sprinter, Transit, ProMaster, Express 4x4",
          ],
        ],
      },
      {
        type: "p",
        text: "Counting those twelve models, the middle of the pool falls between the MODE at $192,206 and the Friday at $194,900, a median of about $193,553. That is the honest center of the new Class B market on verified figures: not under $150,000, and not the $250,000 plus that the top of the market suggests. Six of the twelve models sit in the $150,000 to $200,000 band, so a buyer with a budget in that band has the widest choice, and a buyer under $150,000 has exactly one factory option in this pool.",
      },
      {
        type: "h2",
        heading: "How to read a Class B price",
        text: "Three kinds of figure appear in this article, and they are not interchangeable. A manufacturer starting price is the price the maker publishes for the lowest priced floor plan, before options. A dealer figure is the price a dealer publishes for a model whose maker publishes none, or the sticker on a specific van on a lot, with its floor plan and options already chosen. A manufacturer direct price, which is how Remote Vans sells, is the price the maker itself charges, separate from the higher window sticker MSRP the same maker also publishes. A discounted sale price at a dealer is none of those three: it is what one dealer is asking for one van right now. This article bands models by their starting figures only, with the source label kept on each one, and uses stickers only as examples of how far a specific van can sit from its starting figure.",
      },
      {
        type: "h2",
        heading: "Under $150,000: exactly one van",
        text: "There is no verified factory Class B under $140,000 in this pool, and only one under $150,000. An article or an answer that implies a lower factory tier exists is not working from these figures.",
      },
      {
        type: "h3",
        heading: "Thor Tellaro: $140,560, manufacturer figure",
        text: "The [Thor Tellaro](/models/thor-tellaro) is the lowest priced verified model, at $140,560 from Thor's own model page for the 20L floor plan. The same line shows why a starting price is a floor, not a typical price: Thor's other Tellaro floor plan bases are $162,120 for the 20U and $162,960 for the 20Y, both in the next band up, before options such as the Sky Bunk pop-top covered in our [sleeps four guide](/blog/class-b-vans-that-sleep-four). A Tellaro buyer who wants the 20U layout is a $160,000 plus buyer, whatever the headline starting price says. One more Thor wrinkle is logged in our ledger: Thor's class B lineup page lists a flat $161,560 for both the Tellaro and the Sequence, while the dedicated model pages publish $140,560 and $151,060. The model page figures govern here, per our manufacturer first policy.",
      },
      {
        type: "h2",
        heading: "From $150,000 to $200,000: six vans, and the center of the market",
        text: "This is the band with real choice in it: two Thor and Winnebago ProMaster lines at the bottom, two dealer priced models in the middle, and the MODE and the Friday at the top.",
      },
      {
        type: "h3",
        heading: "Thor Sequence and Winnebago Solis: the bottom of the band",
        text: "The [Thor Sequence](/models/thor-sequence) starts at $151,060, a manufacturer figure from Thor's model page for the 20L, with the 20U and 20Y floor plan bases at $162,120 to $165,060 and $162,960. The [Winnebago Solis](/models/winnebago-solis) starts at $156,254, a manufacturer Starting At price for the 59P. The Solis also shows the floor plan spread inside one model: the 59PX starts at $180,487 on Winnebago's own page, $24,233 above the 59P, for the same nameplate. Both vans are ProMaster based, and both are covered for sleeping capacity in our sleeps four guide and for bathrooms in our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets).",
      },
      {
        type: "h3",
        heading: "Coachmen Nova and Winnebago Travato: dealer figures, labeled",
        text: "The [Coachmen Nova](/models/coachmen-nova) is listed at $178,801, which is a dealer MSRP for the 2026 20RB that two dealers agree on, because Coachmen publishes no MSRP for the Nova. A 2027 20RB lists at $195,170 at one dealer, which is a reminder that a dealer figure moves with model year and dealer. The [Winnebago Travato](/models/winnebago-travato) is listed at $183,783, which is Lichtsinn RV's published dealer base for the line, because Winnebago publishes no Travato price. Neither figure is wrong, but neither is a manufacturer starting price, and any table that drops the dealer label off them is overstating what the makers publish.",
      },
      {
        type: "h3",
        heading: "Storyteller MODE and Remote Vans Friday: the top of the band",
        text: "The [Storyteller Overland MODE](/models/storyteller-overland-mode) starts at $192,206 on Storyteller's 2026 Classic MODE OG model page. Storyteller's own comparison page says $187,321 for the same van; the model page figure governs, and the disagreement is logged in our ledger rather than averaged. The [Remote Vans Friday](/models/remote-vans-friday) is $194,900 at Remote Vans' manufacturer direct price. Remote Vans also publishes a window sticker MSRP of $272,900 for the Friday, and that sticker figure is not in the band table above: the direct price is the price the maker displays for the van, and the sticker is disclosed here only so a buyer who meets it on a lot is not confused by it.",
      },
      {
        type: "h2",
        heading: "Over $200,000: four starting figures, and one sticker",
        text: "Four models have starting figures over $200,000. The fifth name in this part of the market, the Interstate, belongs here by price level but not by starting price, because it does not have one.",
      },
      {
        type: "h3",
        heading: "Coachmen Galleria and Remote Vans Aegis",
        text: "The [Coachmen Galleria](/models/coachmen-galleria) is listed at $236,822, a dealer sticker and the lowest verified sticker for the line, on a 2026 24QM from General RV Center, because Coachmen publishes no Galleria MSRP (other Galleria stickers in our ledger run to $271,962). The [Remote Vans Aegis](/models/remote-vans-aegis) is $247,900 at Remote Vans' manufacturer direct price, with the same dual pricing pattern as the Friday: its window sticker MSRP is $346,900, disclosed here and kept out of the band table.",
      },
      {
        type: "h3",
        heading: "Winnebago Revel and Grech Terreno: the top published starting MSRPs",
        text: "On Winnebago's current Revel Series page (re-verified December 10, 2026), the redesigned Power MAX [Winnebago Revel](/models/winnebago-revel) 44E publishes a **$261,808 starting MSRP** (superseding the pre-redesign $223,495 base that lingered on Winnebago's legacy `PROD670` query page; note that advertised dealer sale prices on in-stock Revels frequently run $40,000 to $65,000+ below MSRP). Above it, the [Grech Terreno](/models/grech-terreno) carries the highest manufacturer starting price in the Class B pool at **$290,400** (Grech's published 2027 starting MSRP; Grech's inventory feed also includes specific dealer units advertised below MSRP around $256,500 to $262,200).",
      },
      {
        type: "h3",
        heading: "Airstream Interstate 24GLX: the optioned sticker example",
        text: "The [Airstream Interstate 24GLX](/models/airstream-interstate-24glx) is the clearest starting versus sticker case in the pool. Airstream publishes no base MSRP for the 24GLX on its product page or its specification page. The $312,600 figure in our ledger is the MSRP on one optioned 2027 unit at Airstream of Minnesota. It proves that an optioned Interstate on a lot can be a $312,600 van. It does not make the Interstate a $312,600 starting price, and it does not extend the starting price range in this article past the Grech figure. Airstream does publish a starting price for the sibling Interstate 24GL, from $274,900, which is lineup context only and not a 24GLX figure.",
      },
      {
        type: "h2",
        heading: "Why the sticker is not the starting price",
        text: "The gap between a line starting figure and the sticker on a specific van is where most published Class B prices go wrong. The examples below are all from our verified ledger, and each one is a different mechanism.",
      },
      {
        type: "ul",
        heading: "Four ways a price moves away from the starting figure",
        items: [
          "Floor plan: the Winnebago Solis 59PX starts at $180,487 against $156,254 for the 59P, and the Thor Tellaro 20U and 20Y bases sit over $162,000 against $140,560 for the 20L. The starting price belongs to one floor plan only",
          "Window sticker base: a 2026 Winnebago Travato 59KL manufacturer window sticker lists a $216,037 suggested base price, against the $183,783 dealer base for the line in our table",
          "Dealer sticker spread: Coachmen Galleria stickers in our ledger run from the $236,822 low figure to $271,962, a spread of about $35,000 inside one model line with no manufacturer MSRP to anchor it",
          "Dual pricing: Remote Vans publishes a manufacturer direct price and a much higher window sticker MSRP for the same van, $194,900 against $272,900 on the Friday and $247,900 against $346,900 on the Aegis. Neither figure is an average of the two, and the direct price is the one this site displays",
        ],
      },
      {
        type: "h2",
        heading: "Listed models and conversions are not in the bands",
        text: "The wider market in our [market index](/market) includes listed models and custom conversions that do not belong in a factory starting price table. Our verified pool has since expanded to 19 models—adding Remote Vans' [Oasis](/models/remote-vans-oasis) ($224,900 direct) and [T-45](/models/remote-vans-t45) ($174,900 direct) on the Sprinter 144 AWD plus five Ford Transit AWD flagships ([Thor Palladium](/models/thor-palladium) at $189,560–$190,960, [Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22) at $207,995, [Grand Design Lineage Series VT](/models/grand-design-lineage-vt) at $208,813, and dealer-priced [Entegra Expanse](/models/entegra-expanse) and [Coachmen Beyond](/models/coachmen-beyond)). Meanwhile, listed newcomers like the Forest River Lucent have no manufacturer-published price yet, and Sportsmobile conversions remain the sharpest comparison trap: Sportsmobile publishes conversion ranges of $80,000 to $125,000 for Transit and from $50,000 for Sprinter, excluding the van itself. A pictured complete Transit build on the same page totals $180,000, which is the honest comparison point against a factory van's complete price.",
      },
      {
        type: "ul",
        heading: "Sources for the figures in this article",
        items: [
          "Thor Tellaro: [Thor Tellaro model page](https://www.thormotorcoach.com/tellaro), and Thor Sequence: [Thor Sequence model page](https://www.thormotorcoach.com/sequence)",
          "Winnebago Solis: [Winnebago Solis page](https://www.winnebago.com/models/solis-series/solis), and Winnebago Revel: [Winnebago Revel Series page](https://www.winnebago.com/models/revel-series/revel)",
          "Storyteller Overland MODE: [Storyteller 2026 Classic MODE OG page](https://www.storytelleroverland.com/pages/2026-classic-mode-og)",
          "Remote Vans Friday and Aegis: [Remote Vans comparison page](https://remotevans.com/compare-adventure-vans/) and the Friday and Aegis model pages linked from it",
          "Grech Terreno: [Grech 2027 Terreno page](https://grechrv.com/model/2027-terreno-ion-awd/)",
          "Winnebago Travato dealer base: [Lichtsinn RV camper vans](https://www.lichtsinn.com/winnebago/camper-vans), labeled a dealer figure because Winnebago publishes no Travato price",
          "Coachmen Nova dealer MSRP: [Campers Inn Nova listing](https://www.campersinn.com/product-coachmen-rv/nova-motor-home-class-b), labeled a dealer figure because Coachmen publishes no Nova MSRP",
          "Airstream Interstate 24GLX: [Airstream Interstate 24GLX specification page](https://www.airstream.com/explore-products/touring-coaches/interstate/interstate-24glx-spec-detail-page), which publishes specifications and no price; the $312,600 sticker is from an optioned 2027 unit at Airstream of Minnesota, as recorded in our ledger",
        ],
      },
      {
        type: "h2",
        heading: "Start with a band, then price the specific van",
        text: "Budget from the band first, then price the exact floor plan and the exact van. If your ceiling is $150,000, your factory short list in this pool is the Tellaro 20L at its starting figure, and you should expect options to test that ceiling. If your band is $150,000 to $200,000, you have six models to work through, and the decision moves to layout, bathroom and sleeping questions, which our cassette toilet guide and sleeps four guide cover model by model. If you are shopping over $200,000, compare the Revel, Galleria, Aegis and Terreno on their starting figures, and treat every Interstate price you see as a sticker on a specific unit until Airstream publishes a base price. Run your short list through the [comparison tool](/compare), take the [match quiz](/find-my-van) to check price against the rest of your priorities, and browse the [full market index](/market) for the listed models and builders outside the verified bands. Purchase price is only part of ownership cost, and that is a separate article in this series.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "How much does a Class B van cost in 2026?",
            answer: "In verified starting figures for the twelve models we track, a new Class B van costs from $140,560 for the Thor Tellaro to $290,400 for the Grech Terreno. Six models start between $150,000 and $200,000, and the median of the pool is about $193,553, between the Storyteller MODE at $192,206 and the Remote Vans Friday at $194,900. The Airstream Interstate 24GLX has no published starting price; its $312,600 figure is a dealer sticker on an optioned 2027 unit.",
          },
          {
            question: "What is the cheapest new Class B van?",
            answer: "The Thor Tellaro, at a manufacturer starting price of $140,560 for the 20L floor plan, from Thor's own model page. It is the only verified model that starts under $150,000, and its other floor plans start over $162,000, so the cheapest figure belongs to the 20L only.",
          },
          {
            question: "Is there a new Class B van under $140,000?",
            answer: "Not in the verified pool we track. No factory model in the pool starts under $140,000. Conversion prices that appear lower, such as Sportsmobile conversion ranges, are for the conversion only and exclude the van itself.",
          },
          {
            question: "What is the most expensive Class B van?",
            answer: "By manufacturer starting price, the Grech Terreno, at a published 2027 starting MSRP of $290,400. The Airstream Interstate 24GLX has a higher figure attached to it, $312,600, but that is the sticker on one optioned dealer unit, not a starting price, because Airstream publishes no base MSRP for the 24GLX.",
          },
          {
            question: "Why is the price on a dealer lot higher than the starting price?",
            answer: "Because the starting price belongs to the lowest priced floor plan before options, and the lot price belongs to a specific van. In our verified ledger, the Winnebago Solis 59PX starts $24,233 above the 59P, a Travato 59KL window sticker lists a $216,037 suggested base against a $183,783 dealer base for the line, and Coachmen Galleria stickers run from $236,822 to $271,962 inside one model line.",
          },
          {
            question: "Which Class B prices are dealer figures, not manufacturer prices?",
            answer: "Three in this article. The Coachmen Nova at $178,801 is a dealer MSRP, the Winnebago Travato at $183,783 is a dealer base from Lichtsinn RV, and the Coachmen Galleria at $236,822 is a dealer sticker, because Coachmen publishes no MSRP for the Nova or the Galleria and Winnebago publishes no price for the Travato. Each figure is labeled a dealer figure wherever this site uses it.",
          },
          {
            question: "Does a Class B starting price include options?",
            answer: "No. A starting price is the published figure for the lowest priced floor plan before options. Options, a different floor plan, and dealer pricing on a specific van all move the final figure up from the starting price, which is why this article bands models by starting figures and uses stickers only as labeled examples.",
          },
          {
            question: "Are van conversions cheaper than factory Class B vans?",
            answer: "The published conversion ranges look cheaper because they exclude the van. Sportsmobile publishes conversion ranges of $80,000 to $125,000 for Transit and from $50,000 for Sprinter, for the conversion only. A pictured complete Transit build on its pricing page totals $180,000, which is the figure to compare against a factory van's complete starting price.",
          },
        ],
      },
    ],
  },
  "best-transit-based-class-b-vans": {
    slug: "best-transit-based-class-b-vans",
    intro:
      "The factory Ford Transit AWD Class B lineup is no longer a side note on Starry Van: five flagship models—the Thor Palladium ($189,560+), Pleasure-Way Ontour 2.2 ($207,995+), Grand Design Lineage Series VT ($208,813+, optional 4-sleeper pop-top), Entegra Coach Expanse (~$213,713 dealer baseline), and Coachmen Beyond (~$215,000 dealer baseline)—now carry full manufacturer-verified dossiers and sit side by side in our 19-model comparison tool alongside nine Sprinters and five ProMasters. Two additional factory lines (the Thor Talavera Trail sister and the new 2027 Forest River Lucent) remain listed in our market index while full spec sheets settle, and custom Transit builders—Sportsmobile, VanDOit, ModVans, plus Pacific Northwest specialists—round out the custom field.",
    relatedSlugs: [
      "promaster-vs-sprinter-vs-transit-class-b",
      "class-b-vans-that-sleep-four",
      "class-b-vans-with-cassette-toilets",
      "best-class-b-vans-for-winter",
    ],
    blocks: [
      {
        type: "p",
        text: "The short answer is the five verified Ford Transit AWD models below, plus two listed factory siblings and a deep bench of custom builders. Big factory converters still put more volume on the Mercedes-Benz Sprinter and Ram ProMaster, so buyers who want the Transit's 81.5-inch bare standing height, 310 hp twin-turbo EcoBoost V6, gasoline AWD traction, and nationwide Ford dealer service used to struggle to compare Transit rigs apples-to-apples. Every specification below traces directly to our verified Transit fact ledgers—with dealer MSRP baselines clearly labeled on Entegra and Coachmen where the factory withholds public retail pricing. Jump straight into our [Ford Transit AWD 5-model showdown](/compare?vans=grand-design-lineage-vt,pleasure-way-ontour-22,coachmen-beyond) or work through each verified dossier below.",
      },
      {
        type: "ul",
        heading: "The 5 verified Ford Transit AWD Class B models (plus listed & custom options)",
        items: [
          "[Thor Palladium](/models/thor-palladium) (2027 — Verified): Ford Transit 350 High Roof AWD (148\" WB), 19' 8\" long, 10' 4\" exterior height, 20 gal fresh water, 6.1 kWh 12V lithium + 200W solar, wet bath w/ cassette toilet, sleeps 1–2. Manufacturer-published MSRP $189,560–$190,960",
          "[Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22) (2026 — Verified): Ford Transit 350HD High Roof AWD (148\" Extended WB, DRW), 21' 10\" long, 9' 11\" exterior height, 24 gal fresh water, 7.68 kWh (600Ah Eco-Ion) lithium + 400W solar, Truma VarioHeat & AquaGo, wet bath w/ 12 gal black tank, sleeps 2. Manufacturer-published MSRP $207,995",
          "[Grand Design Lineage Series VT](/models/grand-design-lineage-vt) (2026 — Verified): Ford Transit 350HD High Roof AWD (148\" Extended WB, DRW), 22' 5\" long, 10' 1\" exterior height, 25 gal fresh water, 8.6 kWh 48V Lithionics lithium + 400W solar, AquaHaven enclosed wet bath w/ cassette, sleeps 2 standard or 4 with optional LVT1-POP pop-top. Manufacturer-published MSRP $208,813",
          "[Entegra Coach Expanse](/models/entegra-expanse) (2027 — Verified): Ford Transit 350HD High Roof AWD (148\" Extended WB, DRW, 3.73 LSD), 22' 0\" long, 10' 1\" exterior height, 25 gal fresh water, up to 10.08 kWh 48V lithium (21T all-electric) or 21B power-sofa propane layout, wet bath w/ 11 gal black tank, sleeps 2. Dealer MSRP baseline ~$213,713 (factory omits public MSRP)",
          "[Coachmen Beyond](/models/coachmen-beyond) (2026 — Verified): Ford Transit 350HD High Roof AWD (148\" Extended WB, DRW), 22' 2\" long, 9' 11\" exterior height, 25 gal fresh water, optional 13.8 kWh Li3 lithium package, three floor plans (22C rear couch, 22D rear dinette, 22RB rear bath), wet bath w/ 12–13 gal black tank, sleeps 2. Dealer MSRP baseline ~$215,000 (factory omits public MSRP)",
          "Thor Talavera & Forest River Lucent (Listed in [Market Index](/market)): Thor's Transit Trail lifted sister to the Palladium and Forest River's 2027 debut Transit line (2TBA, 5RLA) remain listed pending complete published specification sheets",
          "Custom & PNW Transit Builders: [Sportsmobile](/blog/sportsmobile-review) ($80,000–$125,000 conversion range; $180,000 pictured complete Transit), VanDOit (MOOV, LIV, DO), ModVans (CV1, MH1), plus regional Transit builders in our [PNW Builders Directory](/builders) including [Outside Van](/builders/outside-van), [Benchmark Vehicles](/builders/benchmark-vehicles), and [WanderVans](/builders/wandervans)",
        ],
      },
      {
        type: "table",
        caption:
          "Verified & Listed Ford Transit AWD Class B Comparison (5 Verified Dossiers + Custom Builders)",
        headers: [
          "Model / Builder",
          "Length & Ext. Height",
          "Fresh Water & Bath",
          "Standard / Opt. Lithium & Sleep",
          "Verified Price Basis",
        ],
        rows: [
          [
            "[Thor Palladium](/models/thor-palladium) (Verified)",
            "19' 8\" L · 10' 4\" H (350 SRW AWD)",
            "20 gal fresh · Wet bath (cassette)",
            "6.1 kWh 12V lithium · Sleeps 1–2",
            "$189,560–$190,960 (Mfr. MSRP)",
          ],
          [
            "[Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22) (Verified)",
            "21' 10\" L · 9' 11\" H (350HD DRW AWD)",
            "24 gal fresh · Wet bath (12 gal black)",
            "7.68 kWh (600Ah) lithium · Sleeps 2",
            "$207,995 (Mfr. MSRP)",
          ],
          [
            "[Grand Design Lineage Series VT](/models/grand-design-lineage-vt) (Verified)",
            "22' 5\" L · 10' 1\" H (350HD DRW AWD)",
            "25 gal fresh · AquaHaven wet bath (cassette)",
            "8.6 kWh 48V Lithionics · Sleeps 2 (4 w/ LVT1-POP)",
            "$208,813 (Mfr. MSRP)",
          ],
          [
            "[Entegra Coach Expanse](/models/entegra-expanse) (Verified)",
            "22' 0\" L · 10' 1\" H (350HD DRW AWD)",
            "25 gal fresh · Wet bath (11 gal black)",
            "Up to 10.08 kWh 48V (21T) · Sleeps 2",
            "~$213,713 (Dealer MSRP baseline)",
          ],
          [
            "[Coachmen Beyond](/models/coachmen-beyond) (Verified)",
            "22' 2\" L · 9' 11\" H (350HD DRW AWD)",
            "25 gal fresh · Wet bath (12–13 gal black)",
            "AGM std / 13.8 kWh Li3 opt · Sleeps 2 (22C/22D/22RB)",
            "~$215,000 (Dealer MSRP baseline)",
          ],
          [
            "Thor Talavera & Forest River Lucent ([Market Index](/market))",
            "Listed factory models (Transit Trail / 2027 2TBA & 5RLA)",
            "Wet bath (verify current MY specs w/ dealer)",
            "Pending full factory spec sheets",
            "Not published on factory pages",
          ],
          [
            "[Sportsmobile](/blog/sportsmobile-review), VanDOit, ModVans & [PNW Builders](/builders)",
            "Custom 148\" RB / EB / Extended Transit AWD",
            "Per-client wet bath, stowable shower, or cassette",
            "Custom 48V lithium & multi-berth bunks / pop-tops",
            "$80k–$125k conversion only ($180k+ complete)",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Why buyers pick the Transit in the first place",
        text: "Three reasons come up again and again, and all three are chassis facts, not marketing. First, height: the high-roof Transit gives 81.5 inches of bare interior standing height, the tallest of the three Class B chassis and a full 4 inches more than the high-roof Sprinter, as our [chassis comparison](/blog/promaster-vs-sprinter-vs-transit-class-b) sets out. Tall buyers feel that difference at the stove and in the shower. Second, the drivetrain: all five verified factory Transits run Ford's gasoline 3.5L EcoBoost V6 (310 hp / 400 lb-ft, 10-speed SelectShift automatic) with Intelligent AWD—a strong traction system for wet pavement, snow, and gravel with no diesel DEF/DPF emissions hardware, though it has no low-range transfer case for technical rock-crawling. Third, service: a Ford Transit can be serviced at thousands of Ford dealers nationwide with domestic gas parts pricing. If diesel torque, extended 170-inch wheelbase length, or the widest ProMaster cargo box matter more, compare the Transit five directly against our verified Sprinter and ProMaster models in the [comparison workbench](/compare?vans=grand-design-lineage-vt,winnebago-revel,winnebago-travato).",
      },
      {
        type: "h2",
        heading: "The 5 verified factory Transit AWD dossiers, model by model",
        text: "All five flagship factory Transit AWD models now have dedicated spec dossiers on Starry Van, complete with verified tank capacities, lithium architecture, exterior heights, and side-by-side comparison metrics.",
      },
      {
        type: "h3",
        heading: "Thor Palladium: the sub-20-foot, lowest-MSRP verified Transit AWD",
        text: "The [Thor Palladium](/models/thor-palladium) is built on the single-rear-wheel Ford Transit 350 High Roof AWD chassis at 19 feet 8 inches long and 10 feet 4 inches tall—over two feet shorter than the 350HD dual-rear-wheel touring Transits. That compact footprint fits standard parking stalls while still carrying 20 gallons of fresh water, a wet bath with cassette toilet, a 6.1 kWh 12V lithium bank with 200W solar, and Timberline hydronic heat. Thor publishes a clear manufacturer MSRP band of $189,560 to $190,960, making it the lowest factory-priced AWD Transit in our verified pool.",
      },
      {
        type: "h3",
        heading: "Pleasure-Way Ontour 2.2: handcrafted cabinet quality & 5-year house warranty",
        text: "The [Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22) sits on the extended-body Ford Transit 350HD DRW AWD chassis at 21 feet 10 inches long and 9 feet 11 inches tall, with a manufacturer-published starting MSRP of $207,995. Pleasure-Way's differentiators are structural and electrical: custom-fitted cabinetry, 600Ah (7.68 kWh) of standard Eco-Ion lithium with 400W solar and dual-alternator charging, Truma VarioHeat plus Truma AquaGo tankless hot water, 24 gallons of fresh water, a 12-gallon black tank wet bath, and a 5-year/60,000-mile coach warranty that outlasts typical 1-year factory RV coverage.",
      },
      {
        type: "h3",
        heading: "Grand Design Lineage Series VT: 48V Lithionics & the only verified 4-sleeper Transit pop-top",
        text: "The [Grand Design Lineage Series VT](/models/grand-design-lineage-vt) is Grand Design's flagship motorized Class B on the Ford Transit 350HD DRW AWD chassis (22 feet 5 inches long, 10 feet 1 inch tall, $208,813 manufacturer-published starting MSRP). It stands out for two big architectural choices: a standard 8.6 kWh 48V Lithionics lithium system paired with 400W solar and a 48V rooftop A/C, and the optional factory LVT1-POP pop-top roof that turns it into the only verified Ford Transit AWD model in our 19-van pool capable of sleeping four. Its AquaHaven enclosed wet bath pairs a cassette toilet with 25 gallons of fresh water.",
      },
      {
        type: "h3",
        heading: "Entegra Coach Expanse: 22-foot dual-layout Transit with 48V all-electric option",
        text: "The [Entegra Coach Expanse](/models/entegra-expanse) rides on the 22-foot Ford Transit 350HD DRW AWD chassis with a 3.73 limited-slip rear axle, 25 gallons of fresh water, 11-gallon black tank wet bath, and 10 feet 1 inch exterior height. Buyers split cleanly between two layouts: the 21B power-sofa propane layout and the 21T twin-bed configuration that steps up to a 48V lithium bank (up to 10.08 kWh) for generator-free off-grid A/C. Because Entegra does not publish retail MSRPs on its public product page, our ledger labels its ~$213,713 starting point transparently as a dealer MSRP baseline.",
      },
      {
        type: "h3",
        heading: "Coachmen Beyond: three floor plans and the biggest optional lithium bank",
        text: "The [Coachmen Beyond](/models/coachmen-beyond) stretches 22 feet 2 inches on the Ford Transit 350HD DRW AWD platform (9 feet 11 inches exterior height, 25 gallons fresh water) and offers the widest floor-plan spread in the factory Transit field: 22C (rear power couch), 22D (rear twin-bed/dinette), and 22RB (full rear wet bath). Standard electrical uses dual AGM batteries, while Coachmen's optional Li3 package upgrades the house bank to a massive 13.8 kWh lithium system. Just like the [Coachmen Nova](/models/coachmen-nova) (ProMaster) and [Coachmen Galleria](/models/coachmen-galleria) (Sprinter), Coachmen withholds public factory MSRPs, so our ~$215,000 starting figure is explicitly marked as a dealer MSRP baseline.",
      },
      {
        type: "h2",
        heading: "Listed factory Transit siblings & the custom builder field",
        text: "Beyond the five verified dossiers above, two factory Transit lines remain listed in our [market index](/market) pending full specification sheets: the Thor Talavera (the Transit Trail lifted sister introduced alongside the Palladium) and the 2027 Forest River Lucent (2TBA and 5RLA launch layouts featuring Timberline heat, a 2,800W generator, 170W solar, and fiberglass wet bath). On the custom side, the Transit is a mainstay platform: [Sportsmobile](/blog/sportsmobile-review) publishes $80,000–$125,000 Transit conversion pricing ($180,000 pictured complete build), VanDOit (MOOV, LIV, DO) and ModVans (CV1, MH1) specialize in modular multi-berth Transit interiors, and our [Pacific Northwest Builders Directory](/builders) tracks regional custom Transit shops including [Outside Van](/builders/outside-van), [Benchmark Vehicles](/builders/benchmark-vehicles), and [WanderVans](/builders/wandervans).",
      },
      {
        type: "h2",
        heading: "Two Transit naming traps to avoid",
        text: "Search engines still trip buyers up on two outdated claims. First, the current [Storyteller Overland MODE](/models/storyteller-overland-mode) is NOT a Ford Transit van—older generations used the Transit, which our [MODE suspension guide](/blog/storyteller-overland-mode-suspension) documents, but every current MODE rides on the Mercedes-Benz Sprinter 2500 AWD diesel chassis ($192,206 starting MSRP). Second, Winnebago sells no current Ford Transit Class B in our market index: the Revel is Sprinter AWD, and the Travato and Solis are Ram ProMaster FWD. Likewise, brand badges split across chassis—only the Beyond (Coachmen) and Palladium/Talavera (Thor) are Transits, while Galleria/Sanctuary are Sprinters and Nova/Sequence/Tellaro are ProMasters.",
      },
      {
        type: "ul",
        heading: "A Transit AWD Class B fits if",
        items: [
          "You are tall or want the airiest interior cabin: the high-roof Transit's 81.5 inches of bare standing height leads Sprinter and ProMaster by 4+ inches",
          "You want all-wheel-drive traction on gasoline with 310 hp / 400 lb-ft EcoBoost torque and zero diesel DEF/DPF emissions maintenance",
          "You value nationwide Ford dealer serviceability and domestic parts pricing over a Mercedes commercial service network",
          "You want 48V lithium off-grid capability (Grand Design Lineage VT, Entegra Expanse 21T, Coachmen Beyond Li3) or a 4-sleeper AWD pop-top (Lineage VT LVT1-POP) without stepping into a $220k+ diesel Sprinter",
        ],
      },
      {
        type: "ul",
        heading: "Look at Sprinter or ProMaster instead if",
        items: [
          "You want diesel fuel economy, a 24-foot 170\" EXT luxury tourer ([Grech Terreno](/models/grech-terreno), [Airstream Interstate 24GLX](/models/airstream-interstate-24glx)), or factory Van Compass rally suspension ([Remote Vans Aegis](/models/remote-vans-aegis))",
          "You want the lowest entry price under $175,000 or the widest interior box for crosswise sleeping—that belongs to the five verified Ram ProMaster FWD models ([Thor Tellaro](/models/thor-tellaro), [Thor Sequence](/models/thor-sequence), [Winnebago Solis](/models/winnebago-solis))",
          "You need a low-range transfer case for slow technical rock-crawling—Ford Transit Intelligent AWD has no two-speed low range",
        ],
      },
      {
        type: "h2",
        heading: "Compare all 5 verified Ford Transit AWD models side by side",
        text: "Now that all five flagship Ford Transit AWD vans live inside our 19-model verified ledger, you can pit them directly against one another or cross-shop them against Sprinter and ProMaster rivals. Launch our preloaded [Ford Transit AWD showdown](/compare?vans=grand-design-lineage-vt,pleasure-way-ontour-22,coachmen-beyond), run the [Sprinter vs. Transit vs. ProMaster cross-chassis comparison](/compare?vans=winnebago-revel,grand-design-lineage-vt,winnebago-travato), take the [11-question van match quiz](/find-my-van) to score all 19 verified models against your priorities, or read our full [ProMaster vs. Sprinter vs. Transit chassis breakdown](/blog/promaster-vs-sprinter-vs-transit-class-b).",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Which Class B vans are built on the Ford Transit AWD chassis?",
            answer: "Our five manufacturer-verified Ford Transit AWD Class B models are the Thor Palladium (19' 8\", $189,560+), Pleasure-Way Ontour 2.2 (21' 10\", $207,995+), Grand Design Lineage Series VT (22' 5\", $208,813+), Entegra Coach Expanse (22' 0\", ~$213,713 dealer baseline), and Coachmen Beyond (22' 2\", ~$215,000 dealer baseline). Listed factory models include the Thor Talavera and 2027 Forest River Lucent, plus custom builders Sportsmobile, VanDOit, ModVans, Outside Van, and Benchmark Vehicles.",
          },
          {
            question: "Which is the best Transit-based Class B van?",
            answer: "It splits cleanly by mission: pick the Thor Palladium for the shortest 19' 8\" parking footprint and lowest factory MSRP ($189,560); Pleasure-Way Ontour 2.2 ($207,995) for build finish, 600Ah standard lithium, and a 5-year house warranty; Grand Design Lineage Series VT ($208,813) for 8.6 kWh 48V Lithionics power and the only verified 4-sleeper Transit pop-top option (LVT1-POP); Entegra Expanse for the 21T twin-bed 48V all-electric layout; or Coachmen Beyond for three floor plans (22C, 22D, 22RB) and optional 13.8 kWh Li3 lithium.",
          },
          {
            question: "How much does a Transit-based Class B van cost?",
            answer: "Among our five verified Ford Transit AWD models, manufacturer-published starting MSRPs run from $189,560 (Thor Palladium) to $207,995 (Pleasure-Way Ontour 2.2) and $208,813 (Grand Design Lineage Series VT). Entegra Coach and Coachmen withhold public MSRPs, with verified dealer MSRP baselines starting near $213,713 (Expanse) and $215,000 (Beyond). Custom Sportsmobile Transit conversions run $80,000 to $125,000 plus the van (~$180,000+ complete).",
          },
          {
            question: "Does any Ford Transit Class B van sleep four?",
            answer: "Yes. The verified Grand Design Lineage Series VT sleeps 2 standard and sleeps up to 4 when ordered with the factory LVT1-POP pop-top roof option, while keeping a full AquaHaven enclosed wet bath and Ford Transit 350HD AWD drivetrain. On the custom side, Sportsmobile (Penthouse pop-top), VanDOit (MOOV/LIV modular bunks), and ModVans also build 4+ sleeper Transits.",
          },
          {
            question: "Is the Storyteller Overland MODE a Transit van?",
            answer: "Not anymore. Earlier MODE vans were Transit-based, but the current Storyteller Overland MODE is built on the Mercedes-Benz Sprinter 2500 AWD diesel chassis, starting at $192,206 per Storyteller's current page.",
          },
          {
            question: "Is Transit all-wheel drive the same as 4x4?",
            answer: "No. Ford Transit Intelligent AWD—standard across all five verified Transit models—has no two-speed low-range transfer case. It excels on rain, snow, gravel, and maintained forest roads, whereas low-range 4x4 systems are built for slow technical rock-crawling.",
          },
          {
            question: "Why choose a Transit over a Sprinter for a Class B van?",
            answer: "Three reasons: interior headroom (81.5 inches bare high-roof height, 4+ inches taller than a high-roof Sprinter), gasoline simplicity (310 hp / 400 lb-ft 3.5L EcoBoost V6 with no diesel DEF or DPF emissions hardware), and nationwide Ford dealer serviceability with domestic parts pricing.",
          },
        ],
      },
    ],
  },
  "class-b-vans-that-sleep-four": {
    slug: "class-b-vans-that-sleep-four",
    intro:
      "Very few Class B vans actually sleep four, and the manufacturer ratings are narrower than dealer listings suggest. Across our 19 verified models, the Winnebago Solis is rated at four as a standard configuration, all four Remote Vans models (T-45, Friday, Oasis, Aegis) are rated at two to four, and two models reach four with a factory pop-top option: the Thor Tellaro (optional Sky Bunk) on Ram ProMaster FWD and the Grand Design Lineage Series VT (optional LVT1-POP) on Ford Transit 350HD AWD. Everything else in the verified pool is rated at two—or two to three in the case of the Storyteller Overland MODE—including the Winnebago Travato, Pleasure-Way Ontour 2.2, Coachmen Beyond, Entegra Expanse, and Airstream Interstate 24GLX.",
    relatedSlugs: [
      "class-b-vans-with-cassette-toilets",
      "best-transit-based-class-b-vans",
      "remote-vans-review",
      "class-b-van-buying-guide",
    ],
    blocks: [
      {
        type: "p",
        text: "The short answer is the list above, and the reason it is so short is that a Class B is a van. The second bed, where one exists at all, is usually a pop-top loft or a convertible seat bed, not a second bedroom. What follows lists every verified model by its manufacturer sleeping rating, states the mechanism that gets it to four where it does, and names the options that add a bunk without changing the rating. Sleeping capacity and belted seating are different numbers, and this article uses only the sleeping rating.",
      },
      {
        type: "ul",
        heading: "Sleeping capacity by model, from manufacturer specifications",
        items: [
          "Winnebago Solis (59P and 59PX): sleeps 4, manufacturer-rated. Two in the rear bed and two in the pop-top loft, counted in the rating on both floor plans",
          "Grand Design Lineage Series VT (Ford Transit 350HD AWD): sleeps 2 standard, sleeps 4 with the optional factory LVT1-POP pop-top roof while retaining an AquaHaven enclosed wet bath",
          "Remote Vans Friday: sleeps 2 to 4, manufacturer-rated. Queen bed plus the Vanhalla swing-seat bed, which suits two smaller children",
          "Remote Vans Aegis: sleeps 2 to 4, manufacturer-rated. Queen bed plus the Vanhalla swing-seat bed, which suits two smaller occupants",
          "Remote Vans Oasis: sleeps 2 to 4, manufacturer-rated, on the same queen bed plus Vanhalla swing-seat bed layout",
          "Remote Vans T-45: sleeps 2 to 4, manufacturer-rated, on the same queen bed plus Vanhalla swing-seat bed layout",
          "Thor Tellaro (20L and 20U): sleeps 2 as standard. Four only with the optional Sky Bunk pop-top, per Thor's brochure",
          "Thor Sequence (20L): sleeps 2. An optional Sky Bunk pop-top adds a bunk, but Thor's specification table still rates the 20L at 2",
          "Coachmen Nova (all floor plans): dealer-rated at 2. An optional pop-top with an upper berth is offered, but Coachmen publishes no sleeping capacity figure",
          "Storyteller Overland MODE (Classic MODE OG): sleeps 2 to 3. Rear RV queen plus an RV twin from the convertible GrooveLounge",
          "Other verified 2-sleeper models: Winnebago Travato (sleeps 2; dealer '3' claims count an optional cab air mattress), Winnebago Revel (sleeps 2), Thor Palladium (sleeps 1–2), Pleasure-Way Ontour 2.2 (sleeps 2), Entegra Coach Expanse (sleeps 2), Coachmen Beyond (sleeps 2), Coachmen Galleria (dealer-rated 2), Grech Terreno (sleeps 2), and Airstream Interstate 24GLX (sleeps 2; up to 7 belted travel seats)",
          "Sportsmobile Penthouse Pop Top: a pop-top conversion component, not a factory model with a sleeping rating. Its penthouse bed is 40 inches by 78 inches on Sprinter, Transit and Chevy vans and 53 inches by 78 inches on the ProMaster",
        ],
      },
      {
        type: "table",
        caption:
          "Verified 19-Model Class B Sleeping Ratings, Belted Travel Seats & Starting Prices",
        headers: [
          "Model",
          "Manufacturer Sleep Rating",
          "Belted Travel Seats",
          "Second-Berth / Bed Arrangement",
          "Chassis & Bathroom",
          "Verified Starting Price",
        ],
        rows: [
          [
            "[Winnebago Solis](/models/winnebago-solis) (59P / 59PX)",
            "Sleeps 4 (standard)",
            "Seats up to 6 belted (floor-plan dependent)",
            "Rear Murphy+ (59P) or fold-down bed (59PX) + fiberglass pop-top loft",
            "ProMaster 159\" FWD · Enclosed wet bath (5 gal cassette)",
            "$156,254 (59P) · $180,487 (59PX)",
          ],
          [
            "[Grand Design Lineage Series VT](/models/grand-design-lineage-vt)",
            "Sleeps 2 standard (4 w/ LVT1-POP)",
            "4 belted seats w/ optional rear seating",
            "Reaches 4 when ordered w/ optional LVT1-POP factory pop-top",
            "Ford Transit 350HD AWD · AquaHaven enclosed wet bath (cassette)",
            "$208,813 (before LVT1-POP option)",
          ],
          [
            "[Remote Vans T-45](/models/remote-vans-t45)",
            "Sleeps 2–4 (standard)",
            "Seats 4 belted (cab + Vanhalla swing seat)",
            "Rear queen bed + Vanhalla swing-seat bed (suits 2 smaller children)",
            "Sprinter 144\" AWD · Non-recirc. Cyber Shower + portable cassette",
            "$174,900 (manufacturer direct)",
          ],
          [
            "[Remote Vans Friday](/models/remote-vans-friday)",
            "Sleeps 2–4 (standard)",
            "Seats 4 belted (cab + Vanhalla swing seat)",
            "Rear queen bed + Vanhalla swing-seat bed (suits 2 smaller children)",
            "Sprinter 144\" AWD · Recirculating Cyber Shower + portable cartridge",
            "$194,900 (manufacturer direct)",
          ],
          [
            "[Remote Vans Oasis](/models/remote-vans-oasis)",
            "Sleeps 2–4 (standard)",
            "Seats 4 belted (cab + Vanhalla swing seat)",
            "Rear queen bed + Vanhalla swing-seat bed (suits 2 smaller children)",
            "Sprinter 144\" AWD · Recirculating Cyber Shower + portable cassette",
            "$224,900 (manufacturer direct)",
          ],
          [
            "[Remote Vans Aegis](/models/remote-vans-aegis)",
            "Sleeps 2–4 (standard)",
            "Seats 4 belted (cab + Vanhalla swing seat)",
            "Rear queen bed + Vanhalla swing-seat bed (suits 2 smaller occupants)",
            "Sprinter 144\" AWD · Recirculating Cyber Shower + portable cassette",
            "$247,900 (manufacturer direct)",
          ],
          [
            "[Thor Tellaro](/models/thor-tellaro) (20L / 20U)",
            "Sleeps 2 standard (4 w/ option)",
            "Varies by floor plan (verify 2nd-row seatbelts)",
            "Reaches 4 only when ordered w/ optional Sky Bunk pop-top",
            "ProMaster 159\" FWD · Wet bath (black tank on 20L; cassette on 20U)",
            "$140,560 (20L) · $162,120 (20U) before Sky Bunk",
          ],
          [
            "[Thor Sequence](/models/thor-sequence) (20L)",
            "Sleeps 2 (even w/ option)",
            "Varies by floor plan (verify 2nd-row seatbelts)",
            "Optional Sky Bunk offered on 20L, but Thor spec table still rates at 2",
            "ProMaster 159\" FWD · Enclosed wet bath",
            "$151,060 (20L)",
          ],
          [
            "[Coachmen Nova](/models/coachmen-nova)",
            "2 (dealer-rated; unpublished)",
            "Varies by floor plan (2–4 belted)",
            "Optional pop-top adds upper berth; Coachmen publishes no sleep count",
            "ProMaster 159\" FWD · Enclosed wet bath (black tank)",
            "~$178,801 (dealer MSRP)",
          ],
          [
            "[Storyteller Overland MODE](/models/storyteller-overland-mode)",
            "Sleeps 2–3",
            "Seats 4 belted (cab + 2-person GrooveLounge)",
            "Rear DreamWeaver queen + GrooveLounge convertible twin (3 max)",
            "Sprinter 144\" AWD · Stowable Halo Shower + 2.6 gal cassette",
            "$192,206 (model page)",
          ],
          [
            "[Winnebago Travato](/models/winnebago-travato) & [Revel](/models/winnebago-revel)",
            "Sleeps 2 (3 w/ cab air bed)",
            "2–4 belted by floor plan (Revel seats 4 belted)",
            "Fixed beds (Travato) or power lift bed (Revel); optional cab air mattress",
            "ProMaster FWD (Travato) / Sprinter AWD (Revel) · Wet bath",
            "~$183,783 dealer (Travato) · $261,808 MSRP (Revel)",
          ],
          [
            "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx)",
            "Sleeps 2 (seats up to 7)",
            "Seats up to 7 belted (highest in verified pool)",
            "70\" x 82\" rear power-sofa bed (belted travel seats do not convert to 4 beds)",
            "Sprinter 170\" EXT AWD · Enclosed wet bath (macerator)",
            "~$312,600 (optioned unit sticker)",
          ],
          [
            "[Sportsmobile Penthouse](/blog/sportsmobile-review)",
            "Custom component",
            "Configured per client build sheet",
            "40\" x 78\" upper bed (Sprinter/Transit/Chevy) or 53\" x 78\" (ProMaster)",
            "Installed standalone or inside full custom conversion",
            "From $13,000 (top w/ bed installed)",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Belted travel seats vs. sleeping capacity: the car-seat and LATCH reality check",
        text: "A Class B van rated to sleep four does not automatically carry four safe, forward-facing three-point seatbelts—or child car-seat LATCH and top-tether anchors. In motorhome manufacturing, sleeping capacity and belted travel seating are completely separate specs. The Airstream Interstate 24GLX seats up to seven belted passengers yet sleeps two; the Storyteller Overland Classic MODE OG seats four belted yet sleeps two to three; and several entry ProMaster layouts fit only two cab belts or rely on side-facing dinette lap belts that are incompatible with modern rear-facing infant seats and forward-facing harnessed boosters.",
      },
      {
        type: "ul",
        heading: "Four seatbelt & child-seat checks to verify on the exact VIN",
        items: [
          "Forward-facing 3-point belts vs. side-facing lap belts: confirm that every passenger position behind the cab uses an FMVSS-certified forward-facing three-point shoulder belt rather than a side-facing bench lap belt.",
          "LATCH lower anchors and top-tether points: Class B manufacturers rarely publish LATCH anchor counts on summary spec tables. Physically inspect the second-row bench or swing seat (such as the Winnebago Solis dinette, Storyteller GrooveLounge, or Remote Vans Vanhalla seat) and read the seat maker's child-restraint manual before assuming a rear-facing car seat fits.",
          "Swivel-cab interference: installing a rear-facing convertible car seat immediately behind the driver or passenger seat often blocks cab-seat swivel rotation at camp and limits front legroom for drivers over six feet tall.",
          "Payload headroom with four people aboard: four passengers plus child seats, bikes, water (30 gallons weighs 250 lbs), and gear eat quickly into a 9,050-lb Sprinter 2500 or ProMaster GVWR—check the yellow federal tire-and-loading sticker inside the driver door jamb.",
        ],
      },
      {
        type: "h2",
        heading: "What does sleeps four actually mean in a Class B?",
        text: "It means two beds, and the second one is a compromise by design. On the Solis it is a pop-top loft over the main bed. On the Remote Vans models it is a swing-seat bed that the manufacturer itself describes as suiting two smaller children on the Friday and two smaller occupants on the Aegis. On the Tellaro it is an optional pop-top bunk you have to order. None of these is a second bed the size of the main one, and none of them gives four adults four full-size beds. That is not a flaw in these vans. It is the physical limit of sleeping four people inside a van body, and it is why the honest question is not whether a van sleeps four, but who the second bed actually fits.",
      },
      {
        type: "h2",
        heading: "The one mainstream factory van rated at four as standard",
        text: "One van in the verified pool gets to four without an option box, a dealer interpretation, or a seating count standing in for a bed count.",
      },
      {
        type: "h3",
        heading: "Winnebago Solis 59P and 59PX: four, counted by the manufacturer",
        text: "The [Winnebago Solis](/models/winnebago-solis) is rated at four by Winnebago on both of its floor plans. Two sleep in the rear bed, a Murphy+ bed on the 59P and a fold-down bed on the 59PX, and two sleep in the pop-top loft, and Winnebago counts the pop-top berth in its rating on both floor plans, per its Solis brochure. That makes the Solis the only mainstream factory floor plan in our verified pool that the manufacturer rates at four as a standard configuration. Winnebago publishes starting prices of $156,254 for the 59P and $180,487 for the 59PX on its own Solis page. The Solis is also one of the few vans on this list with an enclosed wet bath, which matters when four people share the van. Our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets) covers its 5 gallon cassette setup in detail.",
      },
      {
        type: "h2",
        heading: "Remote Vans: rated at two to four across the whole line",
        text: "Remote Vans rates every one of its models at two to four, using the same basic arrangement: a queen bed plus a Vanhalla swing-seat bed. The manufacturer figure stands even though dealer listing metadata says two or three on various models. The catch is in the manufacturer's own description of that second bed. On the Aegis it suits two smaller occupants, and the Friday note in the manufacturer's material says two smaller children. Read the rating as two adults plus two smaller sleepers, not four adults.",
      },
      {
        type: "h3",
        heading: "Remote Vans T-45, Friday, Oasis and Aegis",
        text: "All four verified Remote Vans models—the [T-45](/models/remote-vans-t45) ($174,900 direct), [Friday](/models/remote-vans-friday) ($194,900 direct), [Oasis](/models/remote-vans-oasis) ($224,900 direct), and [Aegis](/models/remote-vans-aegis) ($247,900 direct)—use the same Sprinter 144 AWD queen bed plus Vanhalla swing-seat layout rated at two to four on the manufacturer's comparison page. None carries a fixed wet bath, so a family of four shares a stowable Cyber Shower and a portable cassette toilet. You can compare any of them directly against the Solis in the [comparison tool](/compare).",
      },
      {
        type: "h2",
        heading: "Thor Tellaro: four only with the Sky Bunk option",
        text: "This is the entry most listings get wrong, because they present an option as the standard rating.",
      },
      {
        type: "h3",
        heading: "Tellaro 20L and 20U: two as standard, four as an option",
        text: "Thor rates all three current [Thor Tellaro](/models/thor-tellaro) floor plans at two. Thor's Tellaro brochure lists an optional Sky Bunk pop-top on the 20L and the 20U that raises sleeping capacity to four. So a Tellaro sleeps four only if that specific van was ordered with the Sky Bunk. If you are shopping used, ask to see the pop-top on the van in front of you rather than trusting a headline that says sleeps four. Thor publishes floor plan starting prices from $140,560 for the 20L and $162,120 for the 20U on its own floor plan pages. Those are starting prices before options, so a Sky Bunk equipped van costs more than the base figure.",
      },
      {
        type: "h2",
        heading: "Options that add a bunk but do not change the rating",
        text: "Two more ProMaster lines offer a pop-top or bunk option. In both cases the published sleeping figure does not move to four, and the article would be misleading if it listed either as a sleeps four van.",
      },
      {
        type: "h3",
        heading: "Thor Sequence 20L: a Sky Bunk, and still rated at two",
        text: "The [Thor Sequence](/models/thor-sequence) 20L offers an optional Sky Bunk pop-top that adds a bunk, advertised on Thor's 20L page. Thor's specification table still rates the 20L at two, and it rates the 20U and 20Y at two as well. Describe the Sequence as a two sleeper with an optional bunk, because that is what the manufacturer's own table says. The contrast with the sister Tellaro line is the point: Thor's brochure states the Sky Bunk raises the Tellaro to four, and makes no such statement for the Sequence.",
      },
      {
        type: "h3",
        heading: "Coachmen Nova: an optional pop-top, and no published sleeping figure",
        text: "Every current [Coachmen Nova](/models/coachmen-nova) floor plan, the 20C, 20D and 20RB, offers an optional pop-top with an upper berth, per Coachmen's features page. Coachmen's published spec tables list no sleeping capacity at all, and dealer spec tables rate the Nova at two. A Nova with the pop-top fitted plainly has an extra berth, but there is no manufacturer rating of four behind it, so we do not headline it as a sleeps four van. If the pop-top is the reason you are considering a Nova, get the berth dimensions and the rating in writing from the dealer before you rely on them.",
      },
      {
        type: "h2",
        heading: "The vans that do not sleep four, whatever a listing says",
        text: "Most of the verified pool sleeps two. That includes several vans whose seating, size or marketing can make them look like family vans at a glance.",
      },
      {
        type: "ul",
        items: [
          "[Winnebago Travato](/models/winnebago-travato): rated at two on every floor plan in Winnebago's brochure. Dealer listings often say three, counting the optional front cab air mattress. The manufacturer figure is two, and the Travato does not sleep four in any floor plan.",
          "[Storyteller Overland MODE](/models/storyteller-overland-mode): Storyteller publishes sleeps two to three for the Classic MODE OG, from a rear RV queen DreamWeaver bed plus an RV twin made from the convertible GrooveLounge. Three is the ceiling, not four.",
          "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx): sleeps two on the 70 inch by 82 inch bed formed by the power rear sofa and ottomans. Its belted seating runs up to seven, the highest in this pool, and that is the trap. Belted seats are for travel, not for sleeping.",
          "[Winnebago Revel](/models/winnebago-revel): sleeps two. It shares the Solis badge family and the cassette toilet, but not the pop-top loft or the four sleeper rating.",
          "[Coachmen Galleria](/models/coachmen-galleria): dealer spec tables rate every floor plan at two, and Coachmen publishes no sleeping capacity figure for the line.",
          "[Grech Terreno](/models/grech-terreno): sleeps two, per Grech's specifications.",
        ],
      },
      {
        type: "h2",
        heading: "Wider-market 4-sleeper pop-top and family Class B vans (listed models)",
        text: "Outside our 19 verified fact-ledger models (which already include the Winnebago Solis, Grand Design Lineage Series VT with LVT1-POP, all four Remote Vans tiers, and the Thor Tellaro with Sky Bunk), four additional factory and modular Class B lines appear frequently in family searches because they pair pop-top lofts or modular bunks with multi-person seating. Because we have not built full manufacturer fact ledgers for these four lines, we keep them clearly separated below as listed wider-market references and note where pricing is dealer-quoted.",
      },
      {
        type: "table",
        caption:
          "Wider-Market 4-Sleeper Pop-Top & Family Class B Vans (Listed Models — Verify Exact VIN Specs)",
        headers: [
          "Model (Listed)",
          "Chassis & Footprint",
          "Sleeping Configuration",
          "Pricing Basis",
        ],
        rows: [
          [
            "Roadtrek Zion Slumber / Play Slumber",
            "Ram ProMaster 3500 159\" (20' 9\" L)",
            "Integrated pop-top loft (~51\" x 78\") + rear twin/king bed; sleeps 4 standard (up to 5 w/ optional front cab mattress)",
            "Dealer-quoted MSRP (verify current year on roadtrek.com)",
          ],
          [
            "Pleasure-Way Tofino",
            "Ram ProMaster 1500 136\" (17' 9\" L — compact)",
            "Manual-lift pop-top bunk (49\" x 72\") + rear folding sofa bed (54\" x 72\"); sleeps up to 4",
            "Used / dealer market reference (compact sub-18-ft footprint)",
          ],
          [
            "Winnebago Solis Pocket (36A / 36B)",
            "Ram ProMaster 136\" compact wheelbase",
            "Winnebago rates 36A at sleeps 3 (Murphy+ bed + convertible dinette) and 36B at sleeps 4 (rear bath + convertible dinette layout)",
            "Manufacturer / dealer pricing on winnebago.com",
          ],
          [
            "VanDOit (MOOV / LIV)",
            "Ford Transit AWD (Cargo/Trail or Passenger)",
            "Modular aluminum T-track bunk & hydraulic lift-bed system configurable for 2–4 (MOOV) or 2–6 sleepers (LIV)",
            "Direct custom-configured build quote on vandoit.com",
          ],
        ],
      },
      {
        type: "h2",
        heading: "The custom route: add a pop-top bed to a van that lacks one",
        text: "If no factory floor plan fits, a pop-top conversion is the established custom route to a second bed. The Sportsmobile Penthouse Pop Top, covered in our [Sportsmobile review](/blog/sportsmobile-review), is a paint-matched fiberglass top with a penthouse bed, sold on its own or as part of a Sportsmobile conversion. Sportsmobile publishes the bed at 40 inches by 78 inches on Sprinter, Transit and Chevy vans and 53 inches by 78 inches on the ProMaster, and a starting price of $13,000 for the top with bed, installed. It is a component, not a factory model, so there is no manufacturer sleeps four rating to quote. What it gives you is a real second berth over whatever lower bed your layout already has, which is the same mechanism the factory pop-tops use.",
      },
      {
        type: "h2",
        heading: "Who should not try to sleep four in a Class B?",
        text: "The verified pool makes this point cleanly: most Class B vans sleep two, and four usually means a pop-top loft or a swing-seat bed sized for kids, not four adults in real beds. Be honest about which group you are in before you narrow your list.",
      },
      {
        type: "ul",
        heading: "Sleeping four in a Class B is a poor fit if",
        items: [
          "Your four sleepers are four adults who each expect a full-size bed. No van on this list offers that, and the second beds here are lofts and convertible seat beds",
          "Your two extra sleepers are teenagers or adults rather than smaller children. Remote Vans describes its own second bed as suiting two smaller children or two smaller occupants, so a family with older kids may outgrow the rating before the van wears out",
          "You need an enclosed bathroom that four people can cycle through easily. The Remote Vans models have no fixed wet bath, and the Solis wet bath is shared by everyone in the van",
          "You are counting belted seats as beds. The Interstate seats up to seven belted and sleeps two. Seating capacity tells you who can ride, not who can sleep",
          "You plan long trips rather than weekends. Four people, their clothes and their gear in a van body is workable for a few nights and wearing over weeks, whatever the sleeping rating says",
        ],
      },
      {
        type: "ul",
        heading: "Sleeping four can work if",
        items: [
          "Your group is two adults and two smaller children, which is exactly the group the Solis pop-top loft and the Remote Vans swing-seat bed are built around",
          "You accept a pop-top loft as the second bed and the climbing, weather and headroom limits that come with one",
          "You order the option that creates the rating, such as the Sky Bunk on a Tellaro 20L or 20U, and confirm it is fitted on the specific van you buy",
        ],
      },
      {
        type: "h2",
        heading: "Start with the rating, then check the bed",
        text: "Settle the sleeping question with the manufacturer's rating first, then look at what the second bed actually is. If you need four as a standard configuration, your factory short list is the Solis and the Remote Vans line. If you are open to an ordered option, the Tellaro 20L and 20U with the Sky Bunk join it. Everything else in the verified pool is a two sleeper, or a two to three in the MODE, however a listing describes it. Run your short list through the [comparison tool](/compare), take the [match quiz](/find-my-van) to check sleeping capacity against the rest of your priorities, browse the [full market index](/market) for the wider field, and read our [cassette toilet guide](/blog/class-b-vans-with-cassette-toilets) next, because bathroom type is the other decision that four people sharing a van feel every day.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Which Class B vans sleep four?",
            answer: "Among the vans we track with verified figures, the Winnebago Solis 59P and 59PX are rated at four by Winnebago as a standard configuration, with two in the rear bed and two in the pop-top loft. The Remote Vans Friday, Aegis, Oasis and T-45 are rated at two to four by Remote Vans, using a queen bed plus a Vanhalla swing-seat bed. The Thor Tellaro 20L and 20U sleep four only with the optional Sky Bunk pop-top. Every other model in the verified pool is rated at two, except the Storyteller Overland MODE at two to three.",
          },
          {
            question: "Does the Winnebago Solis sleep four?",
            answer: "Yes. Winnebago rates both the Solis 59P and the 59PX at four in its brochure: two in the rear bed, a Murphy+ bed on the 59P and a fold-down bed on the 59PX, plus two in the pop-top loft, which Winnebago counts in the rating on both floor plans.",
          },
          {
            question: "Does the Winnebago Travato sleep four?",
            answer: "No. Winnebago's brochure rates every Travato floor plan at two. Dealer listings often say three, counting the optional front cab air mattress, but the manufacturer figure is two, and no Travato floor plan sleeps four.",
          },
          {
            question: "Does the Thor Tellaro sleep four?",
            answer: "Only with an option. Thor rates all Tellaro floor plans at two as standard. Thor's brochure lists an optional Sky Bunk pop-top on the 20L and 20U that raises sleeping capacity to four, so a Tellaro sleeps four only if that van was ordered with the Sky Bunk.",
          },
          {
            question: "Does the Thor Sequence sleep four?",
            answer: "No, not by Thor's rating. The Sequence 20L offers an optional Sky Bunk pop-top that adds a bunk, but Thor's specification table still rates the 20L at two, as it does the 20U and 20Y.",
          },
          {
            question: "Does the Storyteller Overland MODE sleep four?",
            answer: "No. Storyteller publishes sleeps two to three for the Classic MODE OG: a rear RV queen DreamWeaver bed plus an RV twin from the convertible GrooveLounge. Three is the maximum.",
          },
          {
            question: "Does the Airstream Interstate sleep four?",
            answer: "No. The Interstate 24GLX sleeps two on the 70 inch by 82 inch bed formed by the power rear sofa and ottomans, per Airstream. Its belted seating runs up to seven, but belted seating is a travel figure, not a sleeping figure.",
          },
          {
            question: "Can a Class B van sleep four adults?",
            answer: "Not in four full-size beds. The vans rated for four get there with a second bed that is smaller than the main one: a pop-top loft on the Winnebago Solis and the optional Thor Tellaro Sky Bunk, or the Vanhalla swing-seat bed on the Remote Vans models, which Remote Vans describes as suiting two smaller children on the Friday and two smaller occupants on the Aegis. Four works best as two adults plus two smaller sleepers.",
          },
        ],
      },
    ],
  },
  "class-b-vans-with-cassette-toilets": {
    slug: "class-b-vans-with-cassette-toilets",
    intro:
      "Among the twelve Class B vans we track with verified manufacturer figures, the Winnebago Solis and Winnebago Revel have a fixed cassette toilet, the Thor Sequence and Thor Tellaro offer one on their 20U floor plan only, and the Storyteller Overland MODE, Remote Vans Friday and Remote Vans Aegis carry a portable cassette or cartridge toilet. The other five use a flush toilet plumbed to a black tank, and none of the twelve lists a composting toilet as standard equipment.",
    relatedSlugs: [
      "remote-vans-review",
      "class-b-van-buying-guide",
      "promaster-vs-sprinter-vs-transit-class-b",
    ],
    blocks: [
      {
        type: "p",
        text: "The short answer is the list above, and it matters more than most spec lines, because the toilet decides how you empty waste for the life of the van. A cassette lifts out and empties at a dump station or into a regular toilet, with no hose and no fixed tank under the van. A black tank holds far more and empties far less often, but only at a dump station, through a sewer hose. What follows lists every verified model by toilet type, with the cassette and tank sizes each manufacturer publishes, so you can shop the decision instead of discovering it on your first trip.",
      },
      {
        type: "ul",
        heading: "Toilet type by model, from manufacturer specifications",
        items: [
          "Winnebago Solis (59P and 59PX): fixed swiveling cassette toilet, 5 gallon cassette, enclosed wet bath, no black tank",
          "Winnebago Revel (44E): fixed swiveling cassette toilet, 5 gallon cassette, wet bath",
          "Thor Sequence: cassette toilet on the 20U only (4.75 gallon cassette); the 20L and 20Y use a flush toilet and a black tank",
          "Thor Tellaro: cassette toilet on the 20U only (4.75 gallon cassette); the 20L and 20Y use a flush toilet and a black tank",
          "Storyteller Overland MODE (Classic MODE OG): portable cassette toilet, 2.6 gallon capacity, stowable shower, no black tank",
          "Remote Vans Friday: portable cartridge toilet stored in the shower box, stowable shower, no black tank",
          "Remote Vans Aegis: portable Thetford cassette toilet stored in the shower box, stowable shower, no black tank",
          "Winnebago Travato: no cassette; flush toilet to a black tank, 11 gallons on the 59G and 12 gallons on the 59K and 59KL",
          "Coachmen Nova: no cassette; flush toilet to a black tank on every floor plan, 19 gallons on the 20C and 20D and 10 gallons on the 20RB",
          "Coachmen Galleria: no cassette; porcelain flush toilet to a black tank on every floor plan, 19 gallons on the 24A, 24 on the 24FL, 12 on the 24Q and 26 on the 24RB",
          "Grech Terreno: no cassette; porcelain toilet with a macerator pump to a 13 gallon black tank",
          "Airstream Interstate 24GLX: no cassette; foot flush toilet to an 11 gallon waste tank, emptied by a macerator pump",
        ],
      },
      {
        type: "table",
        caption:
          "Verified Cassette Toilet vs. Black-Tank Matrix Across 12 Benchmarked Class B Models",
        headers: [
          "Model",
          "Toilet Category",
          "Cassette / Black Capacity",
          "Fresh / Gray Water",
          "Chassis & Starting Price",
        ],
        rows: [
          [
            "[Winnebago Solis](/models/winnebago-solis) (59P & 59PX)",
            "Fixed cassette in wet bath",
            "5 gal swiveling cassette (no black tank)",
            "20 gal fresh / 20 gal gray",
            "ProMaster 159\" FWD · $156,254 (59P) / $180,487 (59PX)",
          ],
          [
            "[Winnebago Revel](/models/winnebago-revel) (44E)",
            "Fixed cassette in 31\"x26\" wet bath",
            "5 gal swiveling cassette (no black tank)",
            "35 gal fresh / 21 gal gray",
            "Sprinter 144\" AWD · $261,808 MSRP",
          ],
          [
            "[Thor Tellaro](/models/thor-tellaro) (20U only)",
            "Fixed cassette on 20U (split line)",
            "4.75 gal cassette on 20U (black tank on 20L/20Y)",
            "27 gal fresh / 20 gal gray (20U)",
            "ProMaster 159\" FWD · $162,120 (20U; 20L from $140,560)",
          ],
          [
            "[Thor Sequence](/models/thor-sequence) (20U only)",
            "Fixed cassette on 20U (split line)",
            "4.75 gal cassette on 20U (black tank on 20L/20Y)",
            "27 gal fresh / 20 gal gray (20U)",
            "ProMaster 159\" FWD · $162,120–$165,060 (20U; 20L from $151,060)",
          ],
          [
            "[Storyteller Overland MODE](/models/storyteller-overland-mode)",
            "Portable cassette (stowable Halo Shower)",
            "2.6 gal portable cassette (no black tank)",
            "37 gal fresh / 24 gal gray",
            "Sprinter 144\" AWD · $192,206",
          ],
          [
            "[Remote Vans Friday](/models/remote-vans-friday)",
            "Portable cartridge (Cyber Shower box)",
            "Portable cartridge (no black tank; gal unpublished)",
            "30 gal fresh / 24 gal gray",
            "Sprinter 144\" AWD · $194,900 direct",
          ],
          [
            "[Remote Vans Aegis](/models/remote-vans-aegis)",
            "Portable Thetford cassette (Cyber Shower box)",
            "Portable cassette (no black tank; gal unpublished)",
            "30 gal fresh / 24 gal gray",
            "Sprinter 144\" AWD · $247,900 direct",
          ],
          [
            "[Winnebago Travato](/models/winnebago-travato)",
            "Plumbed flush black tank (wet bath)",
            "11 gal black (59G) · 12 gal black (59K, 59KL)",
            "18 gal fresh / 13–14 gal gray",
            "ProMaster 159\" FWD · ~$183,783 dealer base",
          ],
          [
            "[Coachmen Nova](/models/coachmen-nova) & [Galleria](/models/coachmen-galleria)",
            "Plumbed flush black tank (wet bath)",
            "Nova 10–19 gal · Galleria 12–26 gal black",
            "Nova 27 gal · Galleria 26 gal fresh",
            "~$178,801 (Nova FWD) · ~$236,822 (Galleria RWD/AWD) dealer",
          ],
          [
            "[Grech Terreno](/models/grech-terreno) & [Interstate 24GLX](/models/airstream-interstate-24glx)",
            "Plumbed macerator black tank (wet bath)",
            "Terreno 13 gal · Interstate 11 gal black",
            "Terreno 26/27 gal · Interstate 23/24 gal",
            "$290,400 (Terreno AWD) · ~$312,600 sticker (Interstate AWD)",
          ],
        ],
      },
      {
        type: "h2",
        heading: "What is a cassette toilet, and how is it different from a black tank?",
        text: "A cassette toilet sits over a sealed, removable waste cassette. When the cassette is full, you slide it out and empty it through its pour spout at a dump station or into a regular toilet. Capacities in current Class B vans run from 2.6 gallons on the Storyteller MODE portable unit to 5 gallons on the fixed Winnebago installs. A black tank toilet is plumbed like a small version of a house toilet: waste drops into a fixed tank under the floor, and you empty that tank at a dump station by connecting a sewer hose. The black tanks in the vans above hold 10 to 26 gallons, so they need emptying far less often, but only where a dump connection exists.",
      },
      {
        type: "h2",
        heading: "Which vans have a fixed cassette toilet in a wet bath?",
        text: "Two vans, both from Winnebago, and they could hardly be more different otherwise.",
      },
      {
        type: "h3",
        heading: "Winnebago Solis: cassette on every floor plan",
        text: "The [Winnebago Solis](/models/winnebago-solis) is the clearest cassette answer in the segment. Both floor plans, the 59P and the 59PX, have an enclosed wet bath with a swiveling cassette toilet and a 5 gallon cassette, per Winnebago's Solis brochure, and there is no black water tank at all. If you want a cassette, a real enclosed bathroom and sleeping for four in the same van, the Solis is the only entry on this list that combines all three. Put it side by side with the Thor pair below in the [comparison tool](/compare) and the toilet is one of the first differences you will see.",
      },
      {
        type: "h3",
        heading: "Winnebago Revel: cassette in an adventure van",
        text: "The [Winnebago Revel](/models/winnebago-revel) puts the same style of toilet in a very different van: a swiveling cassette toilet with a 5 gallon cassette in a 31 by 26 inch wet bath, per Winnebago's specifications for the 44E. In an all wheel drive adventure van the cassette earns its keep. There is no black tank to deal with, and the cassette can be emptied at a dump station or into a regular toilet when a trip ends nowhere near an RV dump.",
      },
      {
        type: "h2",
        heading: "Which vans offer a cassette on one floor plan only?",
        text: "Thor's two ProMaster lines split the decision by floor plan, and this is the detail most dealer listings blur. A listing that calls the model line a cassette toilet van is right one time in three.",
      },
      {
        type: "h3",
        heading: "Thor Sequence: cassette on the 20U only",
        text: "On the [Thor Sequence](/models/thor-sequence), only the 20U has a cassette toilet, with a 4.75 gallon cassette in its enclosed wet bath. The 20L and 20Y have gravity flush toilets running to black tanks of 13.5 and 14 gallons. Thor's own floor plan specification pages list waste water at 4.75 gallons on the 20U against those larger black tank figures on the other floor plans, and Thor lists both toilet types in its published standards for the line.",
      },
      {
        type: "h3",
        heading: "Thor Tellaro: the identical split",
        text: "The [Thor Tellaro](/models/thor-tellaro) is the Sequence's sister line and makes the identical split: a cassette toilet on the 20U at 4.75 gallons, and gravity flush toilets with 13.5 and 14 gallon black tanks on the 20L and 20Y. Thor states the split outright in its Tellaro brochure. If a dealer advertises a Tellaro or a Sequence as a cassette toilet van, ask which floor plan is on the lot, because two of the three are not.",
      },
      {
        type: "h2",
        heading: "Which vans carry a portable cassette toilet instead of a fixed bath?",
        text: "The adventure vans below trade the fixed bathroom for living and gear space. The toilet is a portable cassette or cartridge unit that stores away, paired with a stowable shower, and there is no black tank at all.",
      },
      {
        type: "h3",
        heading: "Storyteller Overland MODE: the 2.6 gallon portable",
        text: "The [Storyteller Overland MODE](/models/storyteller-overland-mode), in Classic MODE OG form, skips the fixed bathroom entirely. You get a stowable Halo Shower system and a portable cassette toilet with 2.6 gallons of capacity, per Storyteller's published specifications, rechecked on the manufacturer's page on October 18, 2026. The trade is living space and a 37 gallon fresh water tank mounted inside the cabin, against a toilet you store, carry and empty more often than any other on this list.",
      },
      {
        type: "h3",
        heading: "Remote Vans Friday and Aegis: cartridge and cassette, same idea",
        text: "Remote Vans makes the same trade across its line. The [Remote Vans Friday](/models/remote-vans-friday) carries what the manufacturer calls a portable cartridge toilet, and the [Remote Vans Aegis](/models/remote-vans-aegis) carries a portable Thetford cassette toilet. Both store in the shower box of the stowable Cyber Shower, neither van has a black tank or a fixed wet bath, and both manufacturer pages were rechecked on October 18, 2026. Remote uses the words cartridge and cassette for the same kind of removable waste container. Our [Remote Vans review](/blog/remote-vans-review) covers the rest of that bathroom trade in detail.",
      },
      {
        type: "h2",
        heading: "Which Class B vans do not have a cassette toilet?",
        text: "Five of the twelve verified models use a flush toilet plumbed to a holding tank on every floor plan. If you want a cassette, these are the vans to cross off, whatever a listing headline suggests.",
      },
      {
        type: "ul",
        items: [
          "[Winnebago Travato](/models/winnebago-travato): a wet bath with a foot pedal flush toilet running to a black tank, 11 gallons on the 59G and 12 gallons on the 59K and 59KL, per Winnebago's 2026 brochure. It is the Revel's ProMaster sibling, and the toilet is one of the clearest differences between the two.",
          "[Coachmen Nova](/models/coachmen-nova): a wet bath with a fiberglass shower and a flush toilet to a black tank on every floor plan, 19 gallons on the 20C and 20D and 10 gallons on the 20RB, per Coachmen's specifications.",
          "[Coachmen Galleria](/models/coachmen-galleria): a porcelain flush toilet to a black tank on every floor plan, 19 gallons on the 24A, 24 on the 24FL, 12 on the 24Q and 26 on the 24RB, per Coachmen's specifications.",
          "[Grech Terreno](/models/grech-terreno): a porcelain toilet with a macerator pump to a 13 gallon black tank, per Grech's specifications and owner's manual.",
          "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx): a foot flush toilet to an 11 gallon waste tank, emptied by a macerator pump system, per Airstream's specification page.",
        ],
      },
      {
        type: "h2",
        heading: "Cassette or black tank: which should you choose?",
        text: "Neither system is better in the abstract. They fit different trips, and the honest way to choose is by how you actually camp.",
      },
      {
        type: "ul",
        heading: "A cassette fits if",
        items: [
          "You camp away from dump stations and want to empty waste at a restroom or any dump point, without a sewer hose",
          "You like the option of carrying a spare cassette and swapping it instead of moving the van to dump",
          "You accept emptying a 2.6 to 5 gallon container by hand, more often than a black tank would need it",
          "You want no black tank under the van at all, as on the Solis, the MODE and the Remote Vans models",
        ],
      },
      {
        type: "ul",
        heading: "A black tank fits if",
        items: [
          "You use campgrounds with dump stations or full hookups most of the time",
          "You want the longest interval between dumps: the black tanks on this list hold 10 to 26 gallons, against 2.6 to 5 gallons for cassettes",
          "You want a fixed, plumbed bathroom that works like the one at home, with a flush toilet in an enclosed wet bath",
        ],
      },
      {
        type: "h2",
        heading: "What about composting toilets?",
        text: "None of the twelve vans in our verified pool lists a composting toilet as standard equipment in its manufacturer specifications. Composting units show up in custom conversions and as owner swaps, where a cassette or portable toilet is removed and a composting unit is fitted in its place. If composting is your plan, shop the bathroom space and the venting path rather than the badge, and confirm the swap fits before you buy. The custom route is covered in our [Sportsmobile review](/blog/sportsmobile-review), about a builder that builds each van to its client's layout.",
      },
      {
        type: "h2",
        heading: "Start with the toilet, then shop the van",
        text: "The toilet is a small line on a spec sheet and a daily fact of life on the road, so settle it early. If you have decided on a cassette, your factory short list is the Solis, the Revel, the Thor 20U floor plans, and the portable cassette adventure vans. If you want a black tank, the Travato and the Coachmen, Grech and Airstream entries above are your pool. Run your short list through the [comparison tool](/compare), take the [match quiz](/find-my-van) to check the rest of your priorities against the same models, browse the [full market index](/market) for the wider field, and read the [Class B buying guide](/blog/class-b-van-buying-guide) for the questions to answer before any of this.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Which Class B camper vans have a cassette toilet?",
            answer: "Among the twelve Class B vans we track with verified manufacturer figures, the Winnebago Solis and Winnebago Revel have fixed cassette toilets with 5 gallon cassettes. The Thor Sequence and Thor Tellaro offer a cassette toilet on their 20U floor plan only, with a 4.75 gallon cassette. The Storyteller Overland MODE, Remote Vans Friday and Remote Vans Aegis carry portable cassette or cartridge toilets and have no black tank. The Winnebago Travato, Coachmen Nova, Coachmen Galleria, Grech Terreno and Airstream Interstate 24GLX use flush toilets plumbed to black tanks instead.",
          },
          {
            question: "Does the Winnebago Revel have a cassette toilet?",
            answer: "Yes. The Revel 44E has a swiveling cassette toilet with a 5 gallon cassette in its 31 by 26 inch wet bath, per Winnebago's published specifications.",
          },
          {
            question: "Does the Winnebago Travato have a cassette toilet?",
            answer: "No. The Travato has a wet bath with a foot pedal flush toilet running to a black tank, 11 gallons on the 59G and 12 gallons on the 59K and 59KL, per Winnebago's 2026 brochure. Its Sprinter sibling, the Revel, is the Winnebago with the cassette.",
          },
          {
            question: "Do all Thor Tellaro and Sequence floor plans have cassette toilets?",
            answer: "No. On both lines, only the 20U floor plan has a cassette toilet, with a 4.75 gallon cassette. The 20L and 20Y floor plans have gravity flush toilets running to black tanks of 13.5 and 14 gallons. Thor states the split in its published standards and floor plan specifications.",
          },
          {
            question: "How big is a Class B cassette toilet?",
            answer: "The fixed Winnebago cassettes hold 5 gallons, the Thor 20U cassette holds 4.75 gallons, and the Storyteller MODE portable cassette holds 2.6 gallons, per each manufacturer's specifications. By comparison, the black tanks in the vans we track hold 10 to 26 gallons, which is why cassette owners empty more often.",
          },
          {
            question: "Can you empty a cassette toilet without a dump station?",
            answer: "Yes. A cassette lifts out of the van and empties through its pour spout at a dump station or into a regular toilet, with no sewer hose involved. That flexibility, rather than capacity, is the main reason buyers choose a cassette over a black tank.",
          },
          {
            question: "Do any Class B vans come with a composting toilet?",
            answer: "None of the twelve vans in our verified pool lists a composting toilet as standard equipment in its manufacturer specifications. Composting toilets in Class B vans are generally custom build choices or owner swaps in place of a cassette or portable toilet.",
          },
        ],
      },
    ],
  },
  "class-b-van-buying-guide": {
    slug: "class-b-van-buying-guide",
    intro:
      "The Class B campervan market has never been more exciting — or more confusing. You've got boutique custom builders crafting $250,000 rolling masterpieces, and you've got major RV manufacturers now offering factory all-wheel drive, lifted suspensions, and off-road tires at scale. Everyone looks legit. Every van looks amazing in photos. And the price range runs from $80,000 to well over $300,000.",
    relatedSlugs: [
      "promaster-vs-sprinter-vs-transit-class-b",
      "4x4-van-is-it-worth-it",
      "off-grid-power-systems-class-b",
    ],
    blocks: [
      {
        type: "callout",
        text: "Before you fall in love with a van on Instagram, before you schedule a factory tour, before you put a deposit down — answer these seven questions. They'll save you from one of the most expensive mistakes you can make.",
      },

      // ── Question 1 ──────────────────────────────────────────
      {
        type: "h2",
        heading: "Question 1: How Do You Actually Plan to Use It?",
        text: "This sounds obvious. It isn't.",
      },
      {
        type: "h3",
        heading: "Define Your Use Case Before You Shop",
        text: "Most buyers say \"weekend trips and maybe some longer stuff eventually.\" That answer tells you nothing — and it leads to buying the wrong van. Be specific. Are you a solo traveler or a couple? Do you bring dogs? Kids? Bikes? Do you need to work remotely from the road? Are you camping in developed campgrounds with hookups, or are you parking on forest roads with no power and no water for a week at a time?",
      },
      {
        type: "h3",
        heading: "Why Use Case Drives Every Other Decision",
        text: "Your use case determines your floor plan, your electrical requirements, your storage needs, and your budget. A weekend warrior who camps at state parks twice a month has completely different needs than a couple planning to full-time for two years in the backcountry. Get this wrong and you'll be living with compromises every single trip.",
      },

      // ── Question 2 ──────────────────────────────────────────
      {
        type: "h2",
        heading: "Question 2: Custom Builder or RV Manufacturer?",
        text: "This is the fork in the road — and it's a bigger decision than most buyers realize.",
      },
      {
        type: "h3",
        heading: "What the Custom Builder Path Looks Like",
        text: "Working with a shop like [Outside Van](https://www.outsidevan.com), [Storyteller Overland](https://storytelleroverland.com), or dozens of regional converters means they take a raw cargo van and build it to your specifications. You get a high degree of personalization, often superior craftsmanship, and a build that reflects how you actually live. The tradeoff is lead times that can stretch 12-18 months, limited dealer networks for service, and prices that reflect handcrafted work.",
      },
      {
        type: "h3",
        heading: "What the RV Manufacturer Path Looks Like",
        text: "Buying from companies like [Winnebago](https://www.winnebago.com), [Airstream](https://www.airstream.com), or [Thor](https://www.thormotorcoach.com) means established dealer networks, standardized builds, financing options, and warranty infrastructure. These used to mean compromise on capability. Not anymore.",
      },
      {
        type: "h3",
        heading: "How the Market Has Changed",
        text: "Here's what's shifted the game: major manufacturers are now bringing custom builder specs to production scale. Factory all-wheel drive, suspension upgrades, off-road wheel and tire packages — features that used to require a boutique builder are now coming off assembly lines. That blurs the line significantly and makes the decision harder than it used to be. The right answer depends on how much you value personalization versus convenience, and how comfortable you are with the service and warranty experience each path offers.",
      },

      // ── Question 3 ──────────────────────────────────────────
      {
        type: "h2",
        heading: "Question 3: Do You Need 4x4 and Off-Road Capability?",
        text: "Be honest with yourself here.",
      },
      {
        type: "h3",
        heading: "The Real Cost of 4x4",
        text: "4x4 capability adds cost — typically $10,000 to $25,000 or more depending on the platform and conversion. It adds weight. It adds mechanical complexity. And for a lot of buyers, it sits unused 95% of the time.",
      },
      {
        type: "h3",
        heading: "Who Actually Needs Off-Road Capability",
        text: "If your version of adventure is driving to a trailhead, parking in a campground, and day hiking — you don't need 4x4. A well-built 2WD Sprinter will get you everywhere you actually want to go. But if you're chasing dispersed camping on unmaintained forest roads, running routes in shoulder season when conditions are unpredictable, or overlanding into genuinely remote terrain — 4x4 stops being a luxury and becomes a safety decision.",
      },
      {
        type: "h3",
        heading: "Don't Let Marketing Make This Decision",
        text: "The current market trend is pushing buyers toward off-road specs because it looks great and it sells. Don't let marketing make this decision for you. Be clear about where you actually drive, and buy accordingly. Our full breakdown: [is 4x4 actually worth it?](/blog/4x4-van-is-it-worth-it)",
      },

      // ── Question 4 ──────────────────────────────────────────
      {
        type: "h2",
        heading: "Question 4: Who Converted It and Can They Prove Their Quality?",
        text: "This is the question most buyers skip. It's the one they regret.",
      },
      {
        type: "h3",
        heading: "Understanding Converter Quality Tiers",
        text: "Not all converters are equal — not even close. There are three rough tiers in the market:",
      },
      {
        type: "ul",
        items: [
          "Premium builders have years of documented builds, real customer reviews, transparent build processes, proper electrical engineering, and warranties they actually stand behind. They cost more because they deliver more.",
          "Mid-tier builders are often solid regional shops doing good work, but with less track record and less infrastructure. Some are excellent. Some cut corners you won't discover until you're three states from home.",
          "Budget converters — domestic or overseas — often look impressive in photos and fall apart under real use. Poorly designed electrical systems, inadequate insulation, cabinetry that doesn't survive road vibration, and warranties that evaporate when you need them.",
        ],
      },
      {
        type: "h3",
        heading: "Questions to Ask Every Converter Before You Buy",
        text: "Before you commit, ask for a detailed build sheet. Ask for customer references and actually call them. Ask specifically about the electrical system design and who engineered it. Ask what the warranty covers and what the claims process looks like. A quality builder will answer every one of those questions without hesitation. A bad one will get vague.",
      },

      // ── Question 5 ──────────────────────────────────────────
      {
        type: "h2",
        heading: "Question 5: What's Your Real Budget Including Hidden Costs?",
        text: "Whatever number you have in your head right now — add 20 to 30 percent.",
      },
      {
        type: "h3",
        heading: "Hidden Costs Most Buyers Miss",
        text: "The purchase price is just the beginning. Here's what most buyers don't factor in:",
      },
      {
        type: "ul",
        items: [
          "Insurance on a $150,000 Class B is not cheap, and coverage varies significantly. Some policies don't cover full-time living situations. Get quotes before you buy, not after.",
          "Maintenance on a Mercedes Sprinter is expensive. Dealer networks are improving but service can still be difficult in rural areas. A diesel engine, a complex electrical system, and a living space all require ongoing attention.",
          "Storage if you're not full-timing. Climate-controlled storage for a vehicle this size runs $200 to $400 a month in most western markets.",
        ],
      },
      {
        type: "h3",
        heading: "Costs That Catch Buyers Off Guard",
        text: "Upgrades — almost every buyer adds things after purchase. Solar capacity, better mattress, bike rack, rooftop gear, communication devices for backcountry travel. Budget for it upfront. Depreciation — Class B vans hold value reasonably well compared to larger RVs, but they're not investments. Know your exit strategy before you buy.",
      },

      // ── Question 6 ──────────────────────────────────────────
      {
        type: "h2",
        heading: "Question 6: How Do You Handle Power and Water Off-Grid?",
        text: "This is where dream meets reality fast.",
      },
      {
        type: "h3",
        heading: "Understanding Your Electrical System",
        text: "The electrical system is the heart of a livable van build. It determines whether you can run your coffee maker, charge your laptops, power your refrigerator, and keep your CPAP running for three days without hookups. A poorly designed system will leave you frustrated and underpowered. A well-engineered one disappears into the background and just works.",
      },
      {
        type: "h3",
        heading: "What to Look for in a Van's Electrical Build",
        text: "Ask specifically about battery capacity in usable amp hours, solar input wattage, shore power charging capability, and inverter size. Lithium batteries are now the standard for serious builds — they're lighter, they charge faster, and they deliver more usable capacity than AGM. The complete sizing guide: [off-grid power systems for Class B vans](/blog/off-grid-power-systems-class-b).",
      },
      {
        type: "h3",
        heading: "Water Capacity and Real-World Use",
        text: "Water is simpler but still matters. How many gallons does the fresh tank hold? Is there a gray water tank or does it drain directly? Is there a hot water system? For weekend use these questions are minor. For extended trips they become daily considerations.",
      },

      // ── Question 7 ──────────────────────────────────────────
      {
        type: "h2",
        heading: "Question 7: What Does Ownership Look Like Long Term?",
        text: "The purchase is day one. You need to think about year three.",
      },
      {
        type: "h3",
        heading: "Warranty Coverage That Actually Protects You",
        text: "What's actually covered, for how long, and who honors it? A custom builder warranty is only as good as the builder's longevity and willingness to stand behind their work. A manufacturer warranty comes with dealer network support but may have more exclusions than you expect.",
      },
      {
        type: "h3",
        heading: "Service Network and Parts Availability",
        text: "Where do you get it serviced? This matters more if you travel extensively. Sprinter dealers are widespread but not universal. Promaster and Transit have broader domestic dealer coverage. If something fails in rural Montana, your service options matter. For highly custom builds with proprietary components, replacement parts can become a challenge. For production vans from established manufacturers this is largely a non-issue.",
      },
      {
        type: "h3",
        heading: "Resale Value by Van Type",
        text: "Class B vans from reputable builders and established manufacturers hold value well. Unknown converters and budget builds do not. If you think you might sell in five years, buy accordingly.",
      },

      // ── Bottom Line ─────────────────────────────────────────
      {
        type: "h2",
        heading: "The Bottom Line",
        text: "A Class B van is one of the best investments you can make in how you experience the world. It's also a decision that rewards research and punishes impulse. Answer these seven questions honestly before you start shopping and you'll enter the market with clarity. You'll know what you need, what you're willing to pay for, and what questions to ask before you sign anything. That puts you miles ahead of most buyers. The right van is out there. Take the time to find it. When you are ready, [take the match quiz](/find-my-van) or [compare every current model side by side](/compare).",
      },

      // ── About the Author ────────────────────────────────────
      {
        type: "callout",
        text: "About the Author — Mark Abplanalp lives in Post Falls, Idaho with his wife and their rescue dog Roxy. He owns a 2013 Sportsmobile 170 EXT Sprinter van and has spent years exploring the American West from the driver's seat. He's passionate about the Class B van space and committed to helping buyers navigate it with honest, experience-based guidance — so they buy the right rig the first time.",
      },

      // ── FAQ ─────────────────────────────────────────────────
      {
        type: "faq-group",
        faqs: [
          {
            question: "How do I decide how I'll actually use my Class B van?",
            answer:
              "Be specific about your travel style before you shop. Define whether you're solo or a couple, whether you bring pets or bikes, whether you need to work remotely, and whether you'll camp at developed campgrounds with hookups or boondock on forest roads for a week at a time. Your use case determines your floor plan, electrical requirements, storage needs, and budget.",
          },
          {
            question: "Should I buy from a custom van builder or an RV manufacturer?",
            answer:
              "Custom builders like Outside Van or Storyteller Overland offer high personalization and often superior craftsmanship, but with 12-18 month lead times and limited service networks. RV manufacturers like Winnebago, Airstream, and Thor offer established dealer networks, standardized builds, and warranty infrastructure. Major manufacturers now offer factory all-wheel drive and off-road packages that used to require a boutique builder.",
          },
          {
            question: "Is 4x4 worth the cost on a Class B campervan?",
            answer:
              "4x4 adds $10,000 to $25,000 or more and increases weight and mechanical complexity. If you camp at developed campgrounds and drive graded roads, you don't need it. If you chase dispersed camping on unmaintained forest roads or overland into remote terrain, 4x4 becomes a safety decision. Don't let marketing make this choice — be honest about where you actually drive.",
          },
          {
            question: "How do I evaluate a van converter's build quality?",
            answer:
              "Ask for a detailed build sheet, customer references (and actually call them), specifics about the electrical system design and who engineered it, and exactly what the warranty covers including the claims process. Premium builders answer these questions without hesitation. There are three quality tiers: premium builders with documented track records, mid-tier regional shops with varying quality, and budget converters that often look great in photos but fall apart under real use.",
          },
          {
            question: "What hidden costs should I budget for when buying a Class B van?",
            answer:
              "Add 20-30% to your purchase price for hidden costs. Insurance on a $150,000 Class B varies significantly and some policies don't cover full-time living. Mercedes Sprinter maintenance is expensive and service can be difficult in rural areas. Storage runs $200-$400/month if you're not full-timing. Almost every buyer adds upgrades after purchase — solar, mattress, bike rack, communication devices. Class B vans hold value better than larger RVs, but they're not investments.",
          },
          {
            question: "What should I look for in a van's off-grid power and water system?",
            answer:
              "The electrical system determines whether you can run appliances for days without hookups. Ask about battery capacity in usable amp hours, solar input wattage, shore power charging capability, and inverter size. Lithium batteries are now the standard for serious builds. For water, check fresh tank capacity, gray water handling, and hot water availability — these matter more on extended trips than weekend use.",
          },
          {
            question: "What does long-term Class B van ownership look like?",
            answer:
              "Think about year three, not just day one. Evaluate warranty coverage and who actually honors it — custom builder warranties depend on the builder's longevity. Consider the service network: Sprinter dealers are widespread but not universal, while Promaster and Transit have broader domestic coverage. Vans from reputable builders and established manufacturers hold resale value well; unknown converters and budget builds do not.",
          },
        ],
      },
    ],
  },

  "4x4-van-is-it-worth-it": {
    slug: "4x4-van-is-it-worth-it",
    intro:
      "Walk any overland expo or RV showroom and almost every flagship Class B camper van wears aggressive all-terrain tires, recovery shackles, and an AWD or 4x4 badge. Behind that badge sits the single biggest price divide in the segment. In our verified twelve-model ledger, every Ram ProMaster camper is front-wheel drive and starts between $140,560 ([Thor Tellaro](/models/thor-tellaro)) and an ~$183,783 verified dealer base ([Winnebago Travato](/models/winnebago-travato)). Stepping up to an all-wheel-drive Mercedes-Benz Sprinter starts at $192,206 for the [Storyteller Overland MODE](/models/storyteller-overland-mode) and climbs to $290,400 for the [Grech Terreno](/models/grech-terreno)—a $36,000 to $51,000 jump over entry front-wheel-drive vans before you add a single option. Even more important, the phrase '4x4 van' no longer means one mechanical system: Mercedes-Benz retired its selectable low-range 4x4 after the 2022 model year in favor of Torque-on-Demand AWD, Ford Transit builders rely on Intelligent AWD without a transfer case, and front-wheel-drive ProMasters handle far more snow and graded gravel than Instagram admits when shod with proper Three-Peak Mountain Snowflake (3PMSF) tires. Here is how each drivetrain actually works, what the verified specs show, and whether the premium pays off for the roads you drive.",
    relatedSlugs: [
      "promaster-vs-sprinter-vs-transit-class-b",
      "storyteller-overland-mode-suspension",
      "best-class-b-vans-for-winter",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    blocks: [
      {
        type: "callout",
        text: "Mechanical reality check: No Class B camper van—whether 2015–2022 Sprinter 4x4, 2023+ Sprinter AWD, or Ford Transit AWD—is a short-wheelbase rock crawler. You are piloting a 9,050-to-11,030-pound house on a 144-to-170-inch wheelbase with plumbing, cabinetry, and rooftop air conditioning nearly ten to eleven feet in the air. Driven axles buy traction on snow, mud, sand, and steep loose grades; they do not repeal wheelbase breakover angles or top-heavy side-hill physics.",
      },
      {
        type: "h2",
        heading: "The four Class B drivetrains on the market today",
        text: "Before comparing model stickers in our [side-by-side spec engine](/compare), separate the four distinct drivetrain architectures you will encounter across new dealer lots and the used market. Dealers routinely blur '4x4' and 'AWD' into one headline, yet they behave differently on steep descents, snowy mountain passes, and tight trail switchbacks.",
      },
      {
        type: "h3",
        heading: "1. 2023+ Mercedes-Benz Sprinter Torque-on-Demand AWD (current new market)",
        text: "Starting with the 2023 model year, Mercedes-Benz replaced the older V6 turbodiesel and selectable 4x4 transfer case with a 2.0-liter four-cylinder twin-turbo high-output diesel (rated at 208 to 211 hp and 332 lb-ft of torque across our verified Sprinter ledgers) paired to the 9G-TRONIC 9-speed automatic transmission and an electronically controlled multi-plate clutch Torque-on-Demand AWD transfer case. Instead of requiring the driver to stop, shift into neutral, and wait for a mechanical collar to clunk into engagement, the 2023+ AWD system continuously varies torque up to 50:50 front-to-rear automatically the instant wheel slip is detected. Paired with the 9-speed automatic's shorter 1st gear, highway manners, steering feel, and seamless wet-to-dry snow transition are dramatically smoother than the pre-2023 system. What you give up is a true mechanical low-range reduction gear: for 98 percent of Class B buyers driving ski-area passes, wet Forest Service roads, and sandy desert washes, Torque-on-Demand AWD is superior; only slow-speed technical shelf roads miss the old mechanical crawl ratio.",
      },
      {
        type: "h3",
        heading: "2. 2015–2022 Mercedes-Benz Sprinter Selectable 4x4 (used market only)",
        text: "If you are shopping used Class B vans—such as a 2019–2022 [Winnebago Boldt](/blog/winnebago-boldt-review), an older Revel, or a pre-2023 custom [Sportsmobile](/blog/sportsmobile-review)—you will meet the classic Oberaigner-derived Sprinter 4x4 paired with the 3.0-liter V6 turbo-diesel and 5-speed or 7-speed automatic. Under normal highway driving it operates in rear-wheel drive; pressing the dash switch engages front drive (~35:65 front-to-rear split) with no center differential lock, relying on Mercedes's 4ETS electronic brake-traction system to brake spinning wheels and send torque across the axle. Crucially, most factory 4x4 Sprinters included a selectable Low Range button (~1.42:1 reduction). While modest compared with a Jeep Rubicon's 4:1 transfer case, that 1.42:1 reduction multiplies engine braking down steep loose mountain grades so you are not riding the service brakes on a 9,000-pound van, and lets you ease over rocky ledges without spiking transmission fluid temperatures. Its quirks are equally real: hesitant engagement if you do not roll slowly in neutral, stiffer front CV angles, and strict tire-circumference matching requirements.",
      },
      {
        type: "h3",
        heading: "3. Ford Transit Intelligent AWD (listed factory vans & custom builders)",
        text: "Across the five listed factory Transit models covered in our [Transit Class B guide](/blog/best-transit-based-class-b-vans)—the Coachmen Beyond, Entegra Coach Expanse, Thor Palladium, Thor Talavera, and Forest River Lucent—plus custom builders like Sportsmobile, VanDOit, and ModVans, Ford supplies a gasoline-only Intelligent AWD system (often paired with the 310 hp / 400 lb-ft 3.5L EcoBoost V6 and 10-speed automatic on 350HD models). Transit AWD can pre-emptively send torque to the front axle before slip occurs and includes selectable Mud/Ruts and Slippery drive modes, but it has **no low-range transfer case** and lower stock axle/subframe clearance than a factory AWD Sprinter. Even on lifted packages like the Ford Transit Trail chassis under the Thor Palladium/Talavera or the earlier Transit-generation Storyteller MODE (~8.5 inches of clearance vs. ~7 inches stock), Transit AWD is an all-weather snow, rain, and graded-forest-road traction tool rather than a boulder-straddling rig.",
      },
      {
        type: "h3",
        heading: "4. Ram ProMaster Front-Wheel Drive (all 5 verified value & mid-market vans)",
        text: "Every Ram ProMaster in our [chassis finder](/blog/promaster-vs-sprinter-vs-transit-class-b)—the [Thor Tellaro](/models/thor-tellaro), [Thor Sequence](/models/thor-sequence), [Winnebago Solis](/models/winnebago-solis), [Winnebago Travato](/models/winnebago-travato), and [Coachmen Nova](/models/coachmen-nova)—drives the front wheels through a 3.6L Pentastar V6 gasoline engine on a 159-inch wheelbase. Ram has never offered factory AWD or 4x4 on the ProMaster. Because the engine and transaxle sit directly over the front driven tires, front-wheel drive pulls predictably on plowed snowy highways when fitted with dedicated winter or 3PMSF all-terrain rubber. Its Achilles' heel shows up when climbing a steep, loose gravel campground spur or wet grass pitch: weight transfers rearward onto the unpowered rear axle while the conversion's heavy water tanks, batteries, and cabinetry unload the front tires, causing front wheelspin where an AWD Sprinter or Transit walks up effortlessly.",
      },
      {
        type: "table",
        caption:
          "Verified AWD Class B Ledger Comparison vs. ProMaster FWD Baseline ([Compare Live](/compare?vans=storyteller-overland-mode,winnebago-revel,remote-vans-aegis))",
        headers: [
          "Model",
          "Chassis & Wheelbase",
          "Drivetrain",
          "Published Clearance & GVWR",
          "Suspension & Tires",
          "Verified Starting Price",
        ],
        rows: [
          [
            "[Storyteller Overland MODE](/models/storyteller-overland-mode)",
            "Sprinter 2500 · 144\" WB (20' length)",
            "AWD standard (turbo-diesel)",
            "10.5\" clearance · 9,050 lbs GVWR",
            "Heavy-duty wheels w/ AT tires",
            "$192,206 (model page)",
          ],
          [
            "[Remote Vans Friday](/models/remote-vans-friday)",
            "Sprinter 2500 · 144\" WB (20.8' length)",
            "AWD standard (208 hp twin-turbo diesel)",
            "8.25\" rear diff · 9,050 lbs GVWR",
            "Van Compass Opti-Leaf rear pack · BFG KO2/KO3 245/70 R17",
            "$194,900 (manufacturer direct)",
          ],
          [
            "[Winnebago Revel](/models/winnebago-revel)",
            "Sprinter · 144\" WB (19' 7\" length)",
            "AWD standard (211 hp turbo-diesel)",
            "Clearance not published · 9,050 lbs GVWR",
            "Factory AWD; optional performance wheels w/ BFG KO2 ATs",
            "$261,808 (Winnebago MSRP)",
          ],
          [
            "[Coachmen Galleria](/models/coachmen-galleria)",
            "Sprinter 3500 EXT · 170\" WB (24' 3\" length)",
            "RWD standard · AWD optional all plans",
            "Clearance not published · 11,030 lbs GVWR",
            "Sumo Springs standard (highway touring coach)",
            "~$236,822 (lowest dealer sticker)",
          ],
          [
            "[Remote Vans Aegis](/models/remote-vans-aegis)",
            "Sprinter 2500 · 144\" WB (21.5' length)",
            "AWD standard (208 hp twin-turbo diesel)",
            "9.5\" rear diff · 9,050 lbs GVWR",
            "Van Compass 4.3 piggyback shocks, Rally Struts, skid plates · BFG 275/70 R17",
            "$247,900 (manufacturer direct)",
          ],
          [
            "[Grech Terreno](/models/grech-terreno)",
            "Sprinter 3500XD · 170\" WB (22' 10\" length)",
            "AWD standard (211 hp / 332 lb-ft diesel)",
            "Clearance not published · 11,030 lbs GVWR",
            "Air suspension standard",
            "$290,400 (2027 starting MSRP)",
          ],
          [
            "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx)",
            "Sprinter 3500 EXT · 170\" WB (24' 9\" length)",
            "AWD standard (208 hp / 332 lb-ft diesel)",
            "Clearance not published · 11,030 lbs GVWR",
            "Air ride suspension · AT tires & wheels",
            "~$312,600 (optioned unit sticker)",
          ],
          [
            "ProMaster FWD Baseline ([Tellaro](/models/thor-tellaro) to [Travato](/models/winnebago-travato))",
            "Ram ProMaster 3500 · 159\" WB (19' 9\"–21')",
            "FWD only (3.6L V6 gas)",
            "Clearance not published · 8,900–9,350 lbs GVWR",
            "Standard FWD (Sumo Springs on [Nova](/models/coachmen-nova); AT option on Tellaro/Travato NPF)",
            "$140,560 to ~$183,783 dealer",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Clearance, wheelbase breakover, and rear overhang: what actually stops a van",
        text: "Buyers obsess over whether torque reaches four wheels, when the physical geometry of the van usually ends the trail two miles earlier. Look closely at the verified table above: even within our seven Sprinter models, wheelbase and body length split into two completely different off-pavement classes. The 144-inch wheelbase adventure group—[Winnebago Revel](/models/winnebago-revel) (`19' 7\"`), [Storyteller MODE](/models/storyteller-overland-mode) (`20'`, with `10.5 inches` of published ground clearance), [Remote Vans Friday](/models/remote-vans-friday) (`20.8'`, `8.25 inches` at the rear differential), and [Remote Vans Aegis](/models/remote-vans-aegis) (`21.5'`, `9.5 inches` at the rear differential with engine, transmission, and rear-diff skid plates)—keeps overhangs relatively short so you can drop through a drainage waterbar on a U.S. Forest Service road without dragging the rear hitch or under-mounted plumbing.",
      },
      {
        type: "p",
        text: "Now compare the 170-inch extended touring Sprinters: the [Coachmen Galleria](/models/coachmen-galleria) (`24' 3\"`), the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx) (`24' 9\"`), and custom 170 EXT builds like my own `24 ft 2 in` 2013 Sprinter 170 EXT Sportsmobile. Adding 26 inches between the axles plus an extended rear body creates a long, low departure overhang behind the dually rear axle, often occupied by macerator plumbing, generators, or spare-tire carriers. All-wheel drive on an Interstate 24GLX, Grech Terreno, or optioned Galleria is phenomenal for snowy interstate passes, wet boat ramps, and muddy vineyard or national-park pullouts—but taking a 24.5-foot, 11,030-pound dually coach down a rutted Utah two-track invites thousands of dollars in rocker-panel and macerator damage. Note also the Galleria exception: unlike the other six verified Sprinters, the Galleria comes standard in **rear-wheel drive**, with AWD sold as an option across its floor plans. Always verify the VIN build sheet before assuming any used or lot Galleria drives all four wheels.",
      },
      {
        type: "h2",
        heading: "Weight, payload, garage height, and ongoing ownership costs",
        text: "Choosing an AWD Sprinter over a 2WD or FWD van carries four compounding trade-offs beyond the purchase sticker—covering payload, roof clearance, fuel/service bills, and insurance—that belong in your pre-purchase budget alongside our [cost of owning a Class B van](/blog/cost-of-owning-a-class-b-van) breakdown:",
      },
      {
        type: "ul",
        heading: "The four hidden penalties of AWD / 4x4 hardware",
        items: [
          "Payload consumption: A front differential, transfer case, front half-shafts, heavier subframes, skid plates, and LT-rated all-terrain tires (such as the BFGoodrich KO2/KO3 `275/70 R17` setup on the [Remote Vans Aegis](/models/remote-vans-aegis)) add hundreds of pounds of curb weight inside a fixed `9,050 lb` Sprinter 2500 GVWR ceiling. Every pound spent under the floor is a pound subtracted from passengers, e-bikes, and fresh water.",
          "Exterior roof height and garage clearance: Factory AWD Sprinters sit several inches taller than 2WD cargo vans before upfitters bolt on rooftop air conditioners, Maxxair fans, solar racks, and Starlink dishes. As our [Class B garage height & shop fit test](/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth) demonstrates firsthand, high-roof AWD Sprinters routinely crowd or clip `10-foot` doors on angled aprons and realistically demand a **`12-foot` (`144-inch`) RV bay door** for indoor storage.",
          "Fuel, tires, and driveline service: Expect roughly a 1 to 3 MPG highway penalty from AWD driveline drag, higher stance aerodynamics, and heavy E-load all-terrain tires. Routine diesel Sprinter service runs `$1,200 to $2,500` per year in published maintenance guides (vs. `$1,050 to $1,500` on a gas ProMaster), plus periodic transfer-case and front-differential fluid changes and five-tire rotations.",
          "Higher replacement value and insurance basis: Because AWD Sprinter Class B vans start between `$192,206` and `$290,400+` rather than `$140,560` to `$183,783`, collision and comprehensive premiums—and state registration excise taxes in states that tax MSRP—scale directly with the higher hull value.",
        ],
      },
      {
        type: "h2",
        heading: "Tires + air-down vs. driven axles: what a FWD ProMaster can (and cannot) do",
        text: "If 90 percent of your nights are spent at state parks, national park campgrounds, Harvest Hosts farms, and graded gravel trailheads between May and October, spending an extra $45,000 solely for an AWD badge is poor capital allocation. On a front-wheel-drive ProMaster like a [Winnebago Solis](/models/winnebago-solis) or [Thor Sequence](/models/thor-sequence), upgrading the stock highway commercial tires to LT-rated 3PMSF all-terrain tires (or dedicated studless winter tires for ski season), carrying a 12V air compressor and Maxtrax recovery boards, and airing down modestly on washboard gravel transforms braking grip and puncture resistance for under $2,000. Pair that with tuned damping—covered in our [Storyteller MODE suspension deep dive](/blog/storyteller-overland-mode-suspension)—and a 2WD van handles maintained dirt roads calmly.",
      },
      {
        type: "p",
        text: "Where tires alone **cannot** rescue front-wheel drive is physics: steep, loose rocky climbs where rearward weight transfer unloads the front axle; deep unplowed snowdrifts at 9,000-foot ski trailheads; soft alkali silt or coastal sand; and muddy dispersed BLM spurs after an afternoon thunderstorm. If turning around at the first sign of wet clay or chain-control signage ruins the exact trips you are buying a van to take—and our [winter Class B guide](/blog/best-class-b-vans-for-winter) shows how cold-weather plumbing pairs with AWD—then factory AWD is worth every dollar.",
      },
      {
        type: "h2",
        heading: "Resale math: why Sprinter AWD recovers much of its upfront premium",
        text: "There is one major financial counterbalance in favor of Sprinter AWD: liquidity on the secondary market. Used Class B shoppers searching specifically for an adventure van disproportionately filter for AWD or 4x4 first, shrinking the buyer pool for 2WD high-roof Sprinters. Historically, factory 4x4 and AWD Sprinters sell faster and retain a substantial portion of their initial drivetrain premium at year five compared with 2WD equivalents, whereas aftermarket 2WD-to-4x4 conversions ($20,000+ via third-party upfitters) rarely recover full build cost and complicate warranty service. In short: if you buy an AWD Sprinter and keep it in clean mechanical condition—see our [2021–2022 used Class B inspection checklist](/blog/buying-a-2021-2022-used-class-b-what-to-check)—you are parking part of that premium in higher residual value rather than burning all of it.",
      },
      {
        type: "h2",
        heading: "Decision framework: which Class B drivetrain belongs on your driveway?",
        text: "Use these three clear profiles before you put down a deposit, then test your shortlist in the [11-question Find My Van quiz](/find-my-van), compare exact specs in the [comparison engine](/compare), or scan all 113 models in the [market index](/market):",
      },
      {
        type: "ul",
        heading: "Match your real travel map to the right axle setup",
        items: [
          "Buy a 144\" Sprinter AWD ([Storyteller MODE](/models/storyteller-overland-mode), [Winnebago Revel](/models/winnebago-revel), [Remote Vans Friday](/models/remote-vans-friday), [Remote Vans Aegis](/models/remote-vans-aegis)) if you boondock on unmaintained BLM/USFS two-tracks, chase powder to mountain passes in winter, camp on sand or wet mud, or want maximum resale liquidity in the adventure-van segment.",
          "Buy a 170\" Sprinter AWD or Transit AWD ([Grech Terreno](/models/grech-terreno), [Airstream Interstate 24GLX](/models/airstream-interstate-24glx), AWD-optioned [Coachmen Galleria](/models/coachmen-galleria), or a [Transit Class B](/blog/best-transit-based-class-b-vans)) if you want luxury highway comfort and four-wheel foul-weather security in snow and rain without pretending a 22-to-25-foot coach belongs on jeep trails.",
          "Buy a 159\" ProMaster FWD ([Thor Tellaro](/models/thor-tellaro), [Thor Sequence](/models/thor-sequence), [Winnebago Solis](/models/winnebago-solis), [Coachmen Nova](/models/coachmen-nova), [Winnebago Travato](/models/winnebago-travato)) and fit quality 3PMSF tires if your budget stays [under $175,000](/blog/best-class-b-vans-under-175k) to $185,000, you need standard 4-person pop-top sleeping with a wet bath (Solis 59P), and 95 percent of your miles are paved highways and graded state-park loops.",
        ],
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "What is the difference between 2015–2022 Sprinter 4x4 and 2023+ Sprinter AWD?",
            answer:
              "Pre-2023 Mercedes-Benz Sprinter 4x4 vans used a driver-selectable part-time transfer case (~35:65 split) paired with a 3.0L V6 diesel and offered a mechanical ~1.42:1 Low Range gear for steep descents and slow technical crawling. Starting in 2023, Mercedes switched to a 2.0L twin-turbo 4-cylinder diesel, a 9-speed automatic, and an automatic Torque-on-Demand AWD clutch pack capable of up to a 50:50 split with no selectable low range. The 2023+ AWD system is far smoother on mixed snowy pavement, while pre-2023 4x4 retains true low-range engine braking.",
          },
          {
            question: "How much extra does an AWD Class B camper van cost?",
            answer:
              "In our verified pool, front-wheel-drive Ram ProMaster Class B vans start at $140,560 (Thor Tellaro) to ~$183,783 dealer base (Winnebago Travato), whereas standard AWD Mercedes-Benz Sprinter models start at $174,900 direct (Remote Vans T-45), $192,206 (Storyteller Overland MODE), $194,900 direct (Remote Vans Friday), and $261,808 published MSRP (Winnebago Revel, often heavily discounted on dealer lots)—a $34,000 to $80,000+ step depending on brand and equipment. On models where AWD is an option rather than standard, such as the Coachmen Galleria or custom Sportsmobile conversions, AWD adds roughly $10,000 to $27,000 depending on package bundling.",
          },
          {
            question: "Is Ford Transit AWD as capable off-road as a Sprinter AWD?",
            answer:
              "For rain, snow, ice, and graded gravel roads, Ford Transit Intelligent AWD provides comparable foul-weather traction and adds the advantage of Ford's nationwide gasoline service network. For rough backcountry trails, factory Sprinter AWD vans hold a clear edge in stock ground clearance (up to 10.5 inches published on the Storyteller MODE and 9.5 inches at the rear diff on the Remote Vans Aegis) and deeper aftermarket suspension/skid-plate support.",
          },
          {
            question: "Are all Mercedes-Benz Sprinter Class B vans AWD?",
            answer:
              "No. Six of the seven verified Sprinter models in our ledger include AWD as standard equipment, but the Coachmen Galleria is rear-wheel drive standard with AWD optional across all floor plans, and many used Sprinters (including 2WD Winnebago Boldts and custom Sportsmobiles) are rear-wheel drive. Always verify the drivetrain on the specific VIN.",
          },
          {
            question: "Can a front-wheel-drive Ram ProMaster Class B handle winter snow?",
            answer:
              "On plowed highways and moderate grades, yes—provided you replace stock commercial tires with Three-Peak Mountain Snowflake (3PMSF) all-terrain or dedicated winter tires and carry chains where required. Because engine weight sits over the front driven wheels, FWD tracks predictably on flat snow, though it struggles on steep icy inclines where weight shifts onto the unpowered rear axle.",
          },
        ],
      },
    ],
  },

  "winnebago-boldt-review": {
    slug: "winnebago-boldt-review",
    intro:
      "Winnebago quietly discontinued the Boldt after its 2019–2023 run on the extended Mercedes-Benz Sprinter chassis, yet clean used `70KL` and `70BL` units still command fierce loyalty from long-distance Class B buyers. Why? Because Winnebago engineered the Boldt specifically as a quiet, heavily insulated, propane-free (or minimal-propane) four-season touring coach on the long Sprinter body rather than another bare-bones weekend adventure van. At the same time, buying an out-of-production Class B built around a complex proprietary lithium system—Winnebago's Pure3 Energy Management System—carries real five-figure inspection traps if a previous owner let the pack deep-discharge in winter storage. Having owned a long-body `2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile` for thirteen years, here is our complete used-buyer guide to the Boldt: how the `70KL` and `70BL` floor plans differ, what to test on the Pure3 lithium BMS before wiring funds, and how current new Sprinter alternatives stack up in our [verified comparison engine](/compare).",
    relatedSlugs: [
      "buying-a-2021-2022-used-class-b-what-to-check",
      "off-grid-power-systems-class-b",
      "best-class-b-vans-for-winter",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    blocks: [
      {
        type: "callout",
        text: "Production status note: Winnebago no longer manufactures the Boldt, so no current manufacturer starting MSRP exists in our live 2026–2027 new-van ledger. Every Boldt on the market today is a pre-owned 2019–2023 vehicle (built on 2019–2022 VS30 Mercedes-Benz Sprinter 3500 Extended 170-inch wheelbase chassis in RWD or selectable 4x4). Shopping new? Jump straight to our verified 170-inch Sprinter coaches: [Coachmen Galleria](/models/coachmen-galleria), [Grech Terreno](/models/grech-terreno), and [Airstream Interstate 24GLX](/models/airstream-interstate-24glx).",
      },
      {
        type: "h2",
        heading: "Why used buyers still hunt down the Winnebago Boldt",
        text: "When Winnebago launched the Boldt on the updated VS30 Sprinter 170-inch extended chassis, it filled a gap between the short, utilitarian 144-inch [Winnebago Revel](/models/winnebago-revel) and traditional propane-generator touring coaches like the Era. Instead of an noisy under-slung LP generator, Winnebago partnered with Volta Power Systems to install the automotive-grade **Pure3 Energy Management System**—a high-capacity lithium pack recharged rapidly by a dedicated 58V under-hood second alternator, paired with a 3,200W pure sine wave inverter capable of running the roof air conditioner without shore power. Combine that with dense acoustic/thermal cabin insulation, dual-pane acrylic awning windows, inside-the-envelope water plumbing, and available factory Sprinter selectable 4x4, and the Boldt became one of the rare factory Class B vans comfortable for multi-week four-season highway travel.",
      },
      {
        type: "h2",
        heading: "70KL vs. 70BL: choosing between the two Boldt floor plans",
        text: "Winnebago offered the Boldt in two distinct layouts on the same 24-foot extended Sprinter shell, and picking the wrong suffix is a common used-market mistake because interior flow, seating count, and bathroom position flip completely between them:",
      },
      {
        type: "ul",
        heading: "How the two Boldt floor plans split",
        items: [
          "Boldt 70KL (Twin Beds / Rear Wet Bath — 2 belted seats, sleeps 2): The most sought-after couples touring layout. Two lengthwise twin beds sit ahead of a full-width rear wet bath/wardrobe across the back doors, joining into a king-width Flex Bed System when desired. Up front, the swiveling cab seats pair with a removable pedestal table. Because there is no second-row bench, two is the strict belted travel limit—and in exchange you get unobstructed front-to-rear sightlines and a generous rear bathroom.",
          "Boldt 70BL (Rear Twin/Flex Bed + Mid-Coach Wet Bath — 4 belted seats, sleeps up to 3–4 small): Moves the enclosed wet bath mid-ship on the driver side, places twin beds that merge into a cross-rear Flex Bed at the back doors, and adds two forward-facing belted lounge seats behind the cab. Choose the `70BL` if you occasionally carry grandchildren or two extra belted passengers; choose the `70KL` if two adults live out of the van for weeks at a time and hate squeezing past a mid-ship bath wall.",
        ],
      },
      {
        type: "h2",
        heading: "Pre-purchase inspection #1: Pure3 lithium pack & 58V alternator health",
        text: "On any 2019–2023 Winnebago Boldt, the Pure3 (Volta-supplied) lithium system is simultaneously the van's crown jewel and its single highest out-of-warranty repair exposure. Replacement or factory refurbishment of a bricked proprietary high-voltage pack can easily run into five figures, and standard 12V drop-in LiFePO4 batteries from our [off-grid power systems guide](/blog/off-grid-power-systems-class-b) do not simply plug into the 58V Pure3 architecture without re-engineering the inverter, DC-DC converter, and second alternator. Never buy a Boldt sight-unseen without completing these five live tests:",
      },
      {
        type: "ol",
        heading: "5 mandatory Pure3 & electrical load tests before you make an offer",
        items: [
          "Cold-storage history interview: Ask the seller how the van was stored over winter. Leaving the Pure3 pack turned on or uncharged in sub-freezing storage—or letting parasitic draws drag the pack below its low-voltage BMS lockout—is the number-one cause of cell imbalance and failed packs on 2020–2022 rigs. Indoor heated storage (see our [45–55°F RV garage storage guide](/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth)) or documented scheduled top-offs is a major green flag.",
          "Push-button wake-up & state-of-charge gauge linearity: Wake the Pure3 system from cold, verify clean contactor engagement with zero fault codes on the Volta/Pure3 button ring and analog/digital SOC gauge, and watch that SOC does not cliff-drop from 60% to 10% under load (a classic sign of degraded or unbalanced cells).",
          "15-minute unplugged rooftop A/C + induction load test: Unplug shore power, shut off the Sprinter engine, turn on the 3,200W inverter, and run the Coleman-Mach air conditioner and galley load simultaneously for at least 15–20 minutes. A healthy Pure3 pack holds steady voltage without tripping the BMS.",
          "Dedicated 58V auxiliary alternator output test: With the house pack drawn down below 85% SOC, start the Mercedes 3.0L V6 diesel and verify at fast idle/road speed that the dedicated Pure3 under-hood alternator ramps high-wattage charging cleanly without belt squeal, bracket cracks, or chassis alternator faults.",
          "NHTSA VIN recall & Winnebago campaign check: Run the 17-character Sprinter VIN at `nhtsa.gov/recalls` before visiting—checking both Mercedes-Benz chassis campaigns (such as EGR, brake booster, or electronic parking brake notices) and Winnebago house campaigns covered in our [2021–2022 used Class B inspection protocol](/blog/buying-a-2021-2022-used-class-b-what-to-check).",
        ],
      },
      {
        type: "h2",
        heading: "Pre-purchase inspection #2: Truma Combi, dual-pane windows & 170 EXT body checks",
        text: "Once the Pure3 pack passes under load, work systematically through the rest of the coach. Test the Truma Combi Eco Plus furnace and water heater on both propane and electric heating elements, confirming hot water delivery at the galley and wet bath without error codes on the CP Plus controller. Inspect every dual-pane acrylic awning window latch, support strut, and perimeter seal for crazing or water intrusion stains. Underneath, crawl beneath the 170-inch extended Sprinter body: check tire DOT date codes (six Dually tires on the 3500 chassis), inspect the long rear overhang for curb or driveway scrape damage, and—if buying a selectable 4x4 Boldt—verify smooth engagement and disengagement of both 4WD High and Low Range on a gravel lot with zero transfer-case binding.",
      },
      {
        type: "table",
        caption:
          "Used Winnebago Boldt Context vs. Verified New Sprinter Class B Alternatives ([Compare New Sprinters](/compare?vans=winnebago-revel,coachmen-galleria,grech-terreno))",
        headers: [
          "Model",
          "Market Status & Price",
          "Chassis & Length",
          "Drivetrain",
          "Fresh / Gray / Toilet",
          "House Power Architecture",
        ],
        rows: [
          [
            "Winnebago Boldt (70KL / 70BL)",
            "Discontinued (2019–2023 used market only)",
            "Sprinter 3500 EXT · 170\" WB (~24' class)",
            "RWD standard · Selectable 4x4 w/ low range optional",
            "Enclosed wet bath w/ plumbed black tank (cassette on select 70KL revisions; verify unit)",
            "Pure3 (Volta) automotive lithium + dedicated 58V alternator + 3,200W inverter",
          ],
          [
            "[Coachmen Galleria](/models/coachmen-galleria)",
            "New · ~$236,822+ verified dealer sticker",
            "Sprinter 3500 EXT · 170\" WB · 24' 3\"",
            "RWD standard · Torque-on-Demand AWD optional",
            "26 gal fresh · 24–26 gal gray · 12–26 gal black tank (4 plans)",
            "330 Ah AGM standard; optional 640 Ah heated Lithionics + 2nd alternator + 3,000W Victron",
          ],
          [
            "[Grech Terreno](/models/grech-terreno)",
            "New · $290,400 published 2027 MSRP",
            "Sprinter 3500XD · 170\" WB · 22' 10\"",
            "Torque-on-Demand AWD + air suspension standard",
            "26 gal fresh · 27 gal gray · 13 gal macerator black (all 3 heated)",
            "16.8 kWh 51V Lithionics lithium + 3,000W Victron inverter standard",
          ],
          [
            "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx)",
            "New · ~$312,600 optioned unit sticker",
            "Sprinter 3500 EXT · 170\" WB · 24' 9\"",
            "Torque-on-Demand AWD + air ride standard",
            "23 gal fresh · 24 gal gray (both heated) · 11 gal macerator black",
            "10.3 kWh heated lithium (17.2 kWh optional) + 3,000W Xantrex + 400W solar",
          ],
          [
            "[Winnebago Revel](/models/winnebago-revel) (44E)",
            "New · $261,808 Winnebago starting MSRP",
            "Sprinter 2500 · 144\" WB · 19' 7\"",
            "Torque-on-Demand AWD standard",
            "35 gal fresh · 21 gal gray · 5 gal swiveling cassette (31\"x26\" bath)",
            "8.4 kWh 51.2V Power MAX Lithionics (16.8 kWh opt) + 3,600W EcoFlow hub",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Best new-market alternatives if you pass on a used Boldt",
        text: "Many shoppers start hunting a clean used Boldt 4x4, realize late-model low-mileage examples still trade within striking distance of new warranties, and ask what replaced it in the current market. Winnebago itself never launched a direct 170-inch extended Pure3 successor—its current Sprinter flagship in our verified pool is the shorter 144-inch [Winnebago Revel](/models/winnebago-revel) (`$261,808` published MSRP, frequently discounted on dealer lots), which trades twin-bed touring comfort for a power-lift bed over a gear garage. If what drew you to the Boldt was **22-to-25-foot Sprinter touring space, heavy insulation, and big generator-free lithium**, three verified models in our [comparison tool](/compare?vans=coachmen-galleria,grech-terreno,airstream-interstate-24glx) pick up the torch:",
      },
      {
        type: "ul",
        heading: "Where Boldt shoppers land in the 2026–2027 market",
        items: [
          "[Coachmen Galleria](/models/coachmen-galleria) (`~$236,822+` dealer sticker; advertised sale prices often run substantially below sticker): Closest layout and value match, offering four 24' 3\" floor plans (`24A`, `24FL`, `24Q`, `24RB`), standard R-15 wall and R-38 reflective floor insulation, Amish hardwood cabinetry, optional AWD, and an optional 640 Ah heated Lithionics lithium package that deletes the generator.",
          "[Grech Terreno](/models/grech-terreno) (`$290,400` published MSRP): Modernizes everything the Boldt pioneered—standard 16.8 kWh 51V Lithionics lithium (far more serviceable and higher capacity than early Pure3 packs), Timberline diesel hydronic heat, all three holding tanks 12V heated as standard, air suspension, and AWD on a maneuverable `22' 10\"` (`22-ft` Tour class) non-extended 170\" Sprinter 3500XD.",
          "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx) (`~$312,600` optioned unit sticker) or a custom [Sportsmobile Sprinter 170 EXT](/blog/sportsmobile-vs-factory-class-b) (`$164,400 + TT&L` worked AWD example): Choose Airstream for seven-seat luxury and dealer depth, or commission Sportsmobile if you want a custom twin-bed 170 EXT with non-proprietary Victron/Lithionics components built to your exact spec.",
        ],
      },
      {
        type: "h2",
        heading: "Verdict: when a used Boldt is a smart buy—and when to walk",
        text: "Buy a used Winnebago Boldt when you find a garage-kept `70KL` or `70BL` with documented Mercedes-Benz maintenance, zero water-intrusion staining around the acrylic windows, and a Pure3 lithium system that passes a 20-minute unplugged air-conditioning load test and 58V alternator charge check—priced meaningfully below an optioned lithium [Coachmen Galleria](/models/coachmen-galleria) or [Winnebago Revel](/models/winnebago-revel). Walk away immediately if the Pure3 pack won't wake, throws BMS imbalance faults, or has sat dead through northern winters without a hefty five-figure price Escrowed for battery remediation. Not sure whether a 24-foot 170 EXT or a 20-foot 144 fits your driveway, RV garage, and travel style? Run our [11-question Find My Van matcher](/find-my-van) and check our [113-model Class B & 4x4 market index](/market) before you fly out to inspect a rig.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Why did Winnebago discontinue the Boldt, and when did production end?",
            answer:
              "Winnebago produced the Boldt across the 2019–2023 model years on the extended Mercedes-Benz Sprinter 3500 chassis before streamlining its Class B catalog around high-volume 144-inch Sprinter adventure vans (the Revel series) and Ram ProMaster campers (Travato and Solis). High chassis/Volta Pure3 component costs pushed late Boldt MSRPs into ultra-luxury territory.",
          },
          {
            question: "What is the difference between the Winnebago Boldt 70KL and 70BL?",
            answer:
              "Both sit on the ~24-foot extended 170-inch wheelbase Sprinter, but the 70KL seats two belted travelers and places twin beds (convertible to a king Flex Bed) ahead of a spacious full-width rear wet bath. The 70BL seats four belted travelers by adding two second-row lounge seats, moves the enclosed wet bath mid-ship, and places the twin/Flex Bed across the rear doors.",
          },
          {
            question: "What should I check on the Winnebago Boldt Pure3 lithium battery before buying?",
            answer:
              "Verify cold-storage history, confirm clean contactor wake-up with no fault lights, run the rooftop A/C and galley off the 3,200W inverter unplugged for 15–20 minutes while watching for sudden state-of-charge drops, and test that the dedicated 58V under-hood second alternator charges the pack cleanly with the engine running. Proprietary Pure3 pack replacement out of warranty can exceed $10,000–$15,000.",
          },
          {
            question: "Did the Winnebago Boldt come with 4x4 or AWD?",
            answer:
              "Most 2019–2023 Boldts were built on the VS30 Sprinter 3500 chassis with standard rear-wheel drive and optional selectable Mercedes-Benz 4x4 (including Low Range and the 3.0L V6 turbo-diesel). Always confirm 4x4 vs. RWD by VIN and physically test 4WD High and Low Range engagement during your pre-purchase inspection.",
          },
          {
            question: "What is the closest new Class B van to the discontinued Winnebago Boldt?",
            answer:
              "In our verified pool, the closest new 170-inch Sprinter alternatives are the Coachmen Galleria (~$236,822+ dealer sticker, offering R-15/R-38 insulation and optional 640 Ah heated Lithionics lithium) and the Grech Terreno ($290,400 MSRP, with standard AWD, air suspension, all three tanks heated, and a 16.8 kWh 51V Lithionics system).",
          },
        ],
      },
    ],
  },

  "storyteller-overland-mode-suspension": {
    slug: "storyteller-overland-mode-suspension",
    intro:
      "Test-drive an unloaded Mercedes-Benz Sprinter cargo van at a commercial dealership and it feels crisp—even stiff. Bolt 3,000 pounds of cabinets, water tanks, lithium batteries, rooftop air conditioning, and awnings high into that same shell—pushing curb weight right up against a `9,050 lb` (2500) or `11,030 lb` (3500) Gross Vehicle Weight Rating—and stock factory struts and single-stage leaf springs are suddenly overwhelmed. High-roof Class B vans rock violently entering angled gas-station aprons, get shoved sideways by interstate crosswinds, and rattle cabinet latches loose on washboard Forest Service roads. Storyteller Overland built its entire brand identity around solving that chassis problem—first with its proprietary lift on discontinued Ford Transit MODE vans, and today across its 144-inch Sprinter 2500 AWD lineup led by the [Storyteller Overland Classic MODE OG](/models/storyteller-overland-mode) (`$192,206`, `10.5 inches` of verified ground clearance). Here is the real suspension engineering behind Storyteller's setup, how it compares head to head with stock Sprinters, [Remote Vans](/models/remote-vans-aegis) Van Compass builds, and aftermarket Agile Offroad RIP vs. Van Compass stage upgrades.",
    relatedSlugs: [
      "4x4-van-is-it-worth-it",
      "promaster-vs-sprinter-vs-transit-class-b",
      "remote-vans-review",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    blocks: [
      {
        type: "callout",
        text: "Platform clarity first: Older articles and forum threads describe Storyteller Overland's 'MODE lift' on the Ford Transit AWD. Storyteller ended Ford Transit production in an earlier generation. Every current new Storyteller MODE—from the [2026 Classic MODE OG](/models/storyteller-overland-mode) (`$192,206`) and Classic MODE XO (`$200,801`) up through DARK MODE OG (`$215,108`) and BEAST MODE OG (`$252,821`)—rides on the Mercedes-Benz Sprinter 2500 AWD chassis. We cover both generations below so new and used shoppers never mix their specs.",
      },
      {
        type: "h2",
        heading: "Why 9,050-to-11,030-lb high-roof Class B vans wallow and chatter",
        text: "To judge whether a factory suspension package or an aftermarket upgrade is worth five to ten thousand dollars, you have to understand two separate forces acting on a converted camper van: **low-speed roll/crosswind sway** and **high-frequency washboard chatter**. Commercial cargo vans leave the Mercedes, Ford, or Ram assembly plant valved for an empty metal box that occasionally hauls pallets low on the cargo floor, then returns empty. A Class B motorhome never unloads its cargo—and worse, a huge share of its mass (upper cabinetry, roof racks, solar panels, awnings, pop-top fiberglass shells, and rooftop A/C units) sits six to ten feet off the pavement.",
      },
      {
        type: "p",
        text: "That permanently elevated center of gravity creates a long lever arm over narrow commercial spring perches. When a 40-mph Wyoming crosswind hits 180 square feet of Sprinter slab side—or when one front wheel drops into a diagonal driveway gutter—under-damped factory monotube struts allow rapid weight transfer, launching the cabin into a slow, seasick pendulum rock ('head toss'). Conversely, hit 25 miles of washboard gravel in Idaho or Utah and the opposite problem takes over: tired rear leaf springs sitting near their bump stops cannot absorb rapid two-inch corrugations, while under-valved factory shocks overheat (cavitate) within minutes, transmitting jackhammer vibration straight into your spine and plumbing fittings.",
      },
      {
        type: "h2",
        heading: "Generation 1 vs. Generation 2: how Storyteller Overland's MODE suspension evolved",
        text: "Because 'MODE' originally stood for *Modular Off-road Drivetrain Enhancements* when Storyteller debuted, used shoppers and new shoppers are often reading about two completely different sets of hardware under the same four-letter name:",
      },
      {
        type: "ul",
        heading: "Two generations of Storyteller MODE suspension",
        items: [
          "Current Sprinter 2500 AWD Generation ([2026 Classic MODE OG](/models/storyteller-overland-mode) & lineup): Built on the 144-inch wheelbase Mercedes-Benz Sprinter 2500 high-roof AWD (`9,050 lbs` GVWR). In Classic MODE OG trim (`$192,206`), Storyteller pairs the factory Sprinter AWD stance with heavy-duty wheels and all-terrain tires to deliver **`10.5 inches` of published ground clearance**—the highest manufacturer-published clearance figure in our verified 19-model pool ([compare Classic MODE OG vs. Winnebago Revel](/compare?vans=storyteller-overland-mode,winnebago-revel)). Step up Storyteller's trim ladder to flagship overland trims like the BEAST MODE OG (`$252,821` on Storyteller's lineup page) and Storyteller adds tuned multi-stage off-road damping, upgraded rear leaf packs, flare extensions, and onboard air.",
          "Discontinued Ford Transit AWD Generation (used market only): Built on the 148-inch Ford Transit AWD platform, where stock ground clearance sat near ~7 inches. Storyteller engineered a proprietary ~1.5-inch leveling lift, tuned shock absorbers, front skid-plate protection, and all-terrain tires (~8.5 inches resulting clearance). It transformed highway jitter and graded dirt composure on the Transit without altering Ford's single-speed AWD drivetrain, though proprietary bushings and struts require Storyteller-savvy shops when worn.",
        ],
      },
      {
        type: "table",
        caption:
          "Verified Suspension, Tire & Ground-Clearance Matrix Across Sprinter Class B Vans ([Compare Side-by-Side](/compare?vans=storyteller-overland-mode,winnebago-revel,remote-vans-aegis))",
        headers: [
          "Model / Path",
          "Chassis & GVWR",
          "Published Suspension & Tire Spec",
          "Published Clearance",
          "Best Terrain Match",
        ],
        rows: [
          [
            "[Storyteller Classic MODE OG](/models/storyteller-overland-mode)",
            "Sprinter 2500 144\" AWD · 9,050 lbs",
            "Sprinter AWD + heavy-duty wheels & all-terrain tires ($192,206 base; higher trims add stage shocks)",
            "10.5 in (manufacturer spec)",
            "Forest roads, snow passes & dispersed basecamps",
          ],
          [
            "[Winnebago Revel](/models/winnebago-revel) (44E)",
            "Sprinter 144\" AWD · 9,050 lbs",
            "Factory Sprinter AWD suspension; optional performance wheels w/ BFGoodrich KO2 ATs ($261,808 MSRP)",
            "Not published by Winnebago",
            "Paved mountain travel + light BLM two-tracks (prime candidate for shock upgrade)",
          ],
          [
            "[Remote Vans Friday](/models/remote-vans-friday)",
            "Sprinter 2500 144\" AWD · 9,050 lbs",
            "Van Compass heavy-duty Opti-Leaf rear spring pack (no 4.3 shocks) · BFG KO2/KO3 245/70 R17 ($194,900 direct)",
            "8.25 in (at rear differential)",
            "Preventing rear sag under 16.8 kWh lithium + 30 gal water weight",
          ],
          [
            "[Remote Vans Aegis](/models/remote-vans-aegis)",
            "Sprinter 2500 144\" AWD · 9,050 lbs",
            "Van Compass 4.3 adjustable piggyback shocks, Opti-Leaf pack, Baja brackets, Inverted Rally Struts, skid plates · BFG 275/70 R17 ($247,900 direct)",
            "9.5 in (at rear differential)",
            "Sustained washboard, desert ruts & rocky trail approaches out of the crate",
          ],
          [
            "[Grech Terreno](/models/grech-terreno) & [Interstate 24GLX](/models/airstream-interstate-24glx)",
            "Sprinter 3500 170\" AWD · 11,030 lbs",
            "Factory/upfitted rear air suspension standard (AT tires on 24GLX) · $290,400 / ~$312,600 sticker",
            "Not published",
            "Plush interstate touring, automatic load leveling & crosswind stability",
          ],
          [
            "[Coachmen Galleria](/models/coachmen-galleria) & [Nova](/models/coachmen-nova)",
            "Sprinter 3500 EXT / ProMaster 3500",
            "Sumo Springs front & rear micro-cellular urethane helpers standard",
            "Not published (9'6\" / 9'4\" ext height)",
            "Damping highway body roll & bump-stop harshness on paved touring",
          ],
        ],
      },
      {
        type: "h2",
        heading: "Why published ground-clearance numbers disagree (10.5 in vs. 9.5 in vs. 8.25 in)",
        text: "Look at the verified table above and a sharp reader immediately spots an apparent paradox: how does the [Storyteller Classic MODE OG](/models/storyteller-overland-mode) publish `10.5 inches` of ground clearance on stock-height Sprinter AWD struts while the [Remote Vans Aegis](/models/remote-vans-aegis)—wearing taller `275/70 R17` BFGoodrich KO2/KO3 tires and full Van Compass rally hardware—publishes `9.5 inches`? Because RV manufacturers do not measure the same point underneath the van! Remote Vans explicitly specifies its `8.25-inch` (Friday) and `9.5-inch` (Aegis and listed Oasis) measurements **at the lowest point of the solid rear differential pumpkin** on its window stickers. Other builders measure under the rocker pinch weld, front subframe crossmember, or exhaust bracket. On any solid-rear-axle Sprinter, the **only way** to raise the rear differential housing off a rock is fitting a larger-diameter tire; suspension lifts raise body approach, breakover, and departure clearance, plus wheel travel before bottoming out, while the axle tube stays tied to tire radius.",
      },
      {
        type: "h2",
        heading: "Stock Sprinter vs. Agile Offroad RIP vs. Van Compass Stages: what upgrades actually fix",
        text: "Whether you buy a [Classic MODE OG](/models/storyteller-overland-mode), a [Winnebago Revel](/models/winnebago-revel), or a custom [Sportsmobile Sprinter](/blog/sportsmobile-review), two engineering houses dominate North American Sprinter Class B suspension tuning: **Van Compass** (fitted right on the Cincinnati assembly line on Remote Vans' lineup) and **Agile Offroad** (whose RIP—*Ride Improvement Package*—is a staple upgrade on Revels, Storytellers, and custom builds). Understanding how they differ saves you from buying race parts you hate on the interstate:",
      },
      {
        type: "h3",
        heading: "Spring rate vs. damping: why rear leaf springs come first",
        text: "Adding stiffer shocks to a 9,000-pound camper van sitting on sagging factory two-leaf springs is putting a band-aid on the wrong part. Factory Sprinter 2500 leaf springs are undersprung for permanent Class B conversion weight, leaving barely an inch or two of uptravel before slamming the rubber bump stops. Both Agile Offroad's custom progressive multi-leaf packs (tailored to actual rear-axle scale weight, e.g., 4,800 vs. 5,400 lbs) and Van Compass's **Opti-Leaf** add-a-pack / full leaf replacements restore proper ride height and progressive wheel travel first. Look at how Remote Vans specs the [Friday Series](/models/remote-vans-friday): even without reservoir shocks, fitting the Van Compass Opti-Leaf pack keeps the tail level under 30 gallons of water and a 16.8 kWh battery.",
      },
      {
        type: "h3",
        heading: "Agile Offroad RIP Kit vs. Van Compass Stage 4.3 / 6.3",
        text: "Once rear spring rate matches your real loaded axle weight, shock valving controls body motion. **Agile Offroad's RIP kit** adds a coil-over helper spring wrapped around a custom-valved Bilstein front strut alongside matched Fox rear dampers and progressive rear leaf springs—delivering a ~1.5-to-2-inch lift, dramatic reduction in slow-speed driveway head-toss, and planted crosswind stability with minimal NVH (noise, vibration, harshness). **Van Compass's Stage 4.3 and 6.3 systems**—the exact architecture factory-installed on the [Remote Vans Aegis](/models/remote-vans-aegis) (pairing Van Compass 4.3 adjustable external-reservoir Fox piggyback shocks, heavy-duty Baja shock brackets, Opti-Leaf springs, and Inverted Rally Struts)—add three-position compression adjusters (`Soft`, `Medium`, `Firm`). Dial them firm to eliminate body roll through windy canyon sweepers on I-90, then click them soft in 30 seconds at the trailhead so washboard gravel disappears beneath you.",
      },
      {
        type: "h2",
        heading: "The free suspension upgrade 80% of Class B owners get wrong: tire pressure",
        text: "Before spending $5,500 on coil-overs or reservoir shocks, check your tire gauge. Mercedes-Benz and Ram print cold inflation pressures on the driver door jamb sized for maximum gross axle load at highway speed—often `47–55 PSI` front and `65–70+ PSI` rear on E-load LT tires. Dealers routinely air all four corners to `70–80 PSI` during pre-delivery inspection. At 75 PSI on an unloaded front axle, an E-rated BFGoodrich KO2/KO3 tire turns into a bowling ball, transmitting every pavement crack into the steering column and rattling galley drawers open. Weigh your fully packed van—full fuel, full [fresh water tank](/blog/class-b-fresh-water-capacity-compared), passengers, and bikes—front and rear separately on a $14 truck-stop CAT scale, then set cold highway pressures strictly from the tire manufacturer's Load & Inflation table for your measured axle weights (always staying within TPMS and rim limits). Off pavement on long washboard roads, airing LT tires down to `32–38 PSI` (and airing back up immediately at pavement with an onboard compressor) absorbs more high-frequency chatter than any shock absorber ever built.",
      },
      {
        type: "h2",
        heading: "Don't forget roof height: every inch of suspension lift taxes your garage door",
        text: "One practical warning from our own RV shop fit tests: lifting a high-roof AWD Sprinter by two inches and stepping up from `245/70 R17` to `275/70 R17` tires raises your rooftop air-conditioner shroud and Starlink dish by nearly three inches overall. As documented in our [December 2026 Sprinter RV garage fit test](/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth), stock high-roof Class B vans already fail every 7-foot and 8-foot residential door and crowd 10-foot doors on sloped aprons—so verify your storage bay's clear opening height and overhead door-track hang-down before ordering a lift kit.",
      },
      {
        type: "h2",
        heading: "Which factory suspension setup should you buy?",
        text: "Compare your finalists side by side in the [interactive comparison engine](/compare?vans=storyteller-overland-mode,winnebago-revel,remote-vans-aegis), benchmark aftermarket upgrades in our [Verified Van Suspension, Anti-Sway & Wheel Ledger](/systems/van-suspension), test your travel priorities in the [11-question match quiz](/find-my-van), or scan builders in our [82-model market index](/market). If your gravel driving is occasional trailhead access, a stock [Storyteller Classic MODE OG](/models/storyteller-overland-mode) (`$192,206`) or [Winnebago Revel](/models/winnebago-revel) (`$261,808` MSRP) with properly scaled tire pressures may be all you ever need—knowing you can bolt on an Agile RIP or Van Compass Stage 4.3 kit later once you feel how your packed rig rides. If you know on day one that washboard backcountry roads and remote work are the mission, buying the [Remote Vans Aegis](/models/remote-vans-aegis) (`$247,900` direct) puts the full Van Compass 4.3 rally suspension, skid plates, and `275/70 R17` rubber under warranty from mile zero.",
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Is the Storyteller Overland MODE still built on a lifted Ford Transit?",
            answer:
              "No. Storyteller Overland built an earlier generation of MODE vans on the Ford Transit AWD with a ~1.5-inch proprietary lift, which you will still see on the used market. All current 2026 Storyteller MODE models—including the Classic MODE OG ($192,206)—are built on the Mercedes-Benz Sprinter 2500 AWD high-roof chassis.",
          },
          {
            question: "How much ground clearance does the 2026 Storyteller Classic MODE OG have?",
            answer:
              "Storyteller Overland publishes 10.5 inches of ground clearance for the 2026 Classic MODE OG on the Sprinter 2500 144-inch AWD chassis with all-terrain tires. By comparison, Remote Vans publishes rear-differential clearance specifically: 8.25 inches on the Friday Series (245/70 R17 tires) and 9.5 inches on the Aegis Series (275/70 R17 tires).",
          },
          {
            question: "Why do Sprinter Class B camper vans sway so much in crosswinds and driveways?",
            answer:
              "A finished Class B conversion puts 2,500–3,500+ pounds of permanent cabinetry, water, batteries, and rooftop gear up to 10+ feet in the air inside a 9,050-to-11,030-lb GVWR envelope. Stock commercial Sprinter struts and single-stage leaf springs are under-damped for that high center of gravity, allowing slow pendulum roll ('head toss') until upgraded progressive leaf springs and tuned monotube/reservoir dampers are fitted.",
          },
          {
            question: "Should I upgrade my Sprinter suspension with Agile Offroad RIP or Van Compass?",
            answer:
              "Both solve rear sag, driveway head-toss, and crosswind sway when matched to CAT-scale axle weights. Agile Offroad's RIP kit adds front coil-over struts and progressive rear leaf packs for a Maintenance-free 'set and forget' 1.5–2 inch lift. Van Compass Stage 4.3/6.3 systems (factory-fitted on the Remote Vans Aegis) add 3-way external compression adjusters on Fox piggyback shocks so you can dial soft damping for washboard trails and firm damping for windy highways.",
          },
          {
            question: "Does upgrading suspension increase a Class B van's legal payload or GVWR?",
            answer:
              "No. Heavy-duty springs, Sumo Springs, air suspension, or reservoir shocks prevent rear sag and dramatically improve control, braking stability, and ride comfort at high weight, but your legal Gross Vehicle Weight Rating (9,050 lbs on Sprinter 2500 AWD; 11,030 lbs on Sprinter 3500) remains fixed by the OEM chassis certification plate—and heavier steel springs/skid plates slightly reduce remaining net payload.",
          },
        ],
      },
    ],
  },

  "off-grid-power-systems-class-b": {
    slug: "off-grid-power-systems-class-b",
    intro:
      "Nothing ends an off-grid Class B trip faster—or generates more misleading brochure claims—than the house electrical system. Ten years ago, camper van electrical math was simple because expectations were modest: two Group 27 or Group 31 lead-acid batteries ran LED puck lights, a 12V water pump, a furnace fan, and a small compressor fridge. Today, Class B buyers expect to run a rooftop air conditioner on a humid 92°F night without a campsite pedestal, boil water on an induction cooktop, power a Starlink dish for eight hours of video calls, and camp below freezing without damaging five figures of lithium cells. Across our verified 19-model ledger, standard house power ranges by more than **8-to-1 in usable energy**: from dual Group 31 AGM batteries (~1.2 to 1.4 kWh usable) on entry Ram ProMaster models up to `16.8 kWh` `51V` Lithionics lithium banks on the [Remote Vans Friday](/models/remote-vans-friday), [Remote Vans Oasis](/models/remote-vans-oasis), [Remote Vans Aegis](/models/remote-vans-aegis), and [Grech Terreno](/models/grech-terreno). Here is the complete owner-level engineering breakdown so you never buy an undersized bank.",
    relatedSlugs: [
      "remote-vans-review",
      "best-class-b-vans-for-winter",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "winnebago-boldt-review",
    ],
    blocks: [
      {
        type: "callout",
        text: "Unit conversion shortcut (`Ah` vs. `kWh`): Manufacturers mix amp-hours (`Ah`) and kilowatt-hours (`kWh`) on spec sheets, making apples-to-apples comparison tricky unless you know the nominal bus voltage (`Watt-hours = Volts × Amp-hours`). A `100 Ah` `12.8V` LiFePO4 battery holds `1,280 Wh` (`1.28 kWh`), so a `320 Ah` `12.8V` lithium bank (like pre-2024.5 used Revels or the base [Winnebago EKKO 22A](/models/winnebago-ekko-22a)) stores roughly `4.1 kWh`. By contrast, Winnebago's current `8.4 kWh` `51.2V` Power MAX Lithionics pack ([Winnebago Revel](/models/winnebago-revel)) doubles that energy (`165 Ah` at `51.2V`), and a `16.8 kWh` `51.2V` Lithionics bank ([Remote Vans](/models/remote-vans-friday) / [Grech Terreno](/models/grech-terreno)) stores over **four times** as much total energy (`~328 Ah` at `51.2V`, equivalent to `~1,312 Ah` at `12.8V`)!",
      },
      {
        type: "table",
        caption:
          "Verified House Battery, Inverter, Solar & Alternator Benchmarks Across Our 19-Model Class B Pool ([Compare Live](/compare))",
        headers: [
          "Model",
          "Standard House Battery",
          "Inverter Rating",
          "Solar & Alternator Charging",
          "Cold-Weather Battery Note",
        ],
        rows: [
          [
            "[Remote Vans Friday](/models/remote-vans-friday) ($194,900)",
            "16.8 kWh 51V Lithionics NEVERDIE lithium (100% usable)",
            "3,000W inverter/charger (5,500W boost)",
            "48V 100A Lithionics generator alternator + 200W roof solar",
            "5-yr / 2,000-cycle Lithionics warranty · Nomadic X2 48V A/C",
          ],
          [
            "[Remote Vans Aegis](/models/remote-vans-aegis) ($247,900)",
            "16.8 kWh 51V Lithionics NEVERDIE lithium (100% usable)",
            "3,000W inverter/charger (5,500W boost)",
            "48V 100A Lithionics generator alternator + 200W roof solar",
            "5-yr / 2,000-cycle Lithionics warranty · Nomadic X3 48V A/C",
          ],
          [
            "[Grech Terreno](/models/grech-terreno) ($290,400)",
            "16.8 kWh 51V Lithionics lithium-ion (generator replacement)",
            "3,000W Victron inverter/charger",
            "High-output alternator charging + rooftop solar",
            "Four-season heated-tank coach · Timberline diesel hydronic",
          ],
          [
            "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx) (~$312,600)",
            "10.3 kWh deep-cycle lithium (17.2 kWh Advanced Power Plus optional)",
            "3,000W Xantrex pure sine inverter",
            "400W rooftop solar + chassis charging",
            "Built-in internal battery heater standard",
          ],
          [
            "[Storyteller Overland MODE](/models/storyteller-overland-mode) ($192,206)",
            "8.4 kWh M-Power lithium system (Lithionics)",
            "3,000W high-capacity inverter",
            "High-output auxiliary alternator + roof solar",
            "5-yr M-Power battery warranty · Four-season cabin design",
          ],
          [
            "[Winnebago Travato](/models/winnebago-travato) (~$183,783 dealer)",
            "8.4 kWh Lithionics lithium (Winnebago Power Max; 2nd pack optional)",
            "3,600W pure sine (7,200W surge) EcoFlow Power Hub Pro (dealer spec)",
            "Alternator + solar integration via 5-in-1 hub",
            "Extended-season Truma Combi G Comfort Plus",
          ],
          [
            "[Winnebago Revel](/models/winnebago-revel) ($261,808 MSRP)",
            "8.4 kWh 51.2V Power MAX Lithionics lithium (16.8 kWh optional)",
            "3,600W pure sine (7,200W surge) Winnebago x EcoFlow Power Hub Pro",
            "Dual-alternator charging + 210W MPPT solar",
            "Heated Lithionics pack · Hydronic heating · 35 gal interior fresh tank",
          ],
          [
            "[Coachmen Galleria](/models/coachmen-galleria) (~$236,822 dealer)",
            "330 Ah AGM standard (optional 640 Ah Lithionics lithium deletes gen)",
            "2,000W Victron standard (3,000W on lithium option)",
            "330W solar (3x110W); 2nd alternator included w/ 640 Ah lithium option",
            "Optional 640 Ah Lithionics pack includes internal battery heater",
          ],
          [
            "[Coachmen Nova](/models/coachmen-nova) (~$178,801 dealer)",
            "345 Ah AGM standard (three 115 Ah Group 31 AGM)",
            "2,000W Xantrex inverter w/ Auto Gen Start",
            "220W standard solar (+190W on optional pop-top)",
            "AGM tolerates cold charging better than unheated LiFePO4, at 50% usable depth",
          ],
          [
            "[Winnebago Solis](/models/winnebago-solis) ($156,254 59P)",
            "2 deep-cycle Group 31 AGM standard (optional 5 kWh EcoFlow Power Kit Pro)",
            "No standard inverter published (3,600W w/ optional EcoFlow kit)",
            "190W–220W solar (59PX adds gas generator)",
            "Budget for the 5 kWh EcoFlow lithium option if boondocking off-grid",
          ],
          [
            "[Thor Sequence](/models/thor-sequence) ($151,060) & [Tellaro](/models/thor-tellaro) ($140,560)",
            "2 Group 31 AGM house batteries standard (optional 400 Ah Re(Li)able lithium)",
            "1,000W standard (3,000W w/ optional Re(Li)able pack)",
            "200W solar + 2,800W Onan gas generator standard",
            "Base relies on 2,800W gas generator for rooftop A/C & microwave",
          ],
        ],
      },
      {
        type: "h2",
        heading: "12V vs. 48V / 51.2V architecture: why flagship vans left 12 volts behind",
        text: "Look at the top three rows of our verified ledger table—[Remote Vans Friday](/models/remote-vans-friday), [Remote Vans Aegis](/models/remote-vans-aegis), and [Grech Terreno](/models/grech-terreno)—plus optional EcoFlow Power Hub architectures on Winnebago models. All of them run **`48V` nominal (`51.2V` LiFePO4)** primary house buses rather than traditional `12V` (`12.8V`) banks. Basic Ohm's Law (`Amps = Watts ÷ Volts`, and resistive heat loss `P = I²R`) explains why. Pulling `3,000 watts` simultaneously for an induction burner and a hair dryer or microwave across a `12V` battery bank draws **`250 amps` of continuous DC current**, requiring wrist-thick `4/0 AWG` copper welding cables, massive busbars, heavy fusing, and significant inverter thermal throttling. Raise the battery voltage fourfold to `51.2V` and that exact same `3,000-watt` load pulls under **`60 amps`**, slashing resistive heat losses by a factor of sixteen (`1/16`), shrinking cable weight, and allowing native `48V` DC rooftop air conditioners (such as the Nomadic Cooling X2 and X3 units on Remote Vans) to run overnight without DC-to-120V-AC inverter conversion losses.",
      },
      {
        type: "p",
        text: "Does a `12V` lithium system still make sense? Absolutely—for moderate loads (`<= 2,000W` inverter) and long-term DIY serviceability. Standard `12V` Victron or Lithionics architectures step directly into lights, water pumps, Maxxair fans, and furnaces with zero `48V-to-12V` DC-DC buck converter single-point-of-failure risk. If your priority is thirteen-year field repairability anywhere in North America (like my own [Sportsmobile Sprinter](/blog/sportsmobile-review)), a clean `12V` or `24V` modular Victron system is trivial for any marine or RV technician to diagnose; if your priority is silent multi-night off-grid air conditioning, `48V/51.2V` wins hands down.",
      },
      {
        type: "h2",
        heading: "Alternator charging vs. rooftop solar: the math dealers never do out loud",
        text: "Walk onto an RV lot and a salesperson will point at a single `190W` or `200W` roof solar panel and tell you the van 'charges itself off the sun.' Let's run the honest watt-hour math. A flat-mounted `200W` roof panel shaded partially by a rooftop A/C shroud, Maxxair vent, or pine trees realistically harvests **4 to 4.5 peak sun-hours** on a clear summer day—roughly **`700 to 900 watt-hours` (`0.7 to 0.9 kWh`) per day**, and as little as `150 to 300 Wh` on a cloudy November afternoon in the Pacific Northwest. That `800 Wh` daily solar harvest barely covers a 12V compressor refrigerator (`~500–700 Wh/day`) and a Starlink dish (`~45–75W × 8 hours = 360–600 Wh/day`)! Now turn on a rooftop air conditioner pulling `1,100 to 1,600 watts`: **one single hour of A/C burns an entire sunny day's output from a 200W solar panel.**",
      },
      {
        type: "p",
        text: "That is why **dedicated auxiliary alternator charging** is the true engine of modern off-grid Class B vans. Look at the [Remote Vans Friday](/models/remote-vans-friday) and [Aegis](/models/remote-vans-aegis): Remote Vans fits only `200W` of roof solar alongside its massive `16.8 kWh` battery, because its under-hood **`48V 100A` Lithionics generator alternator** pumps roughly **`4,800 to 5,100 watts`** into the house bank while you drive! Thirty minutes of driving to a trailhead or grocery store replaces **five times more energy** than a 200W solar panel makes all day. The [Winnebago Revel](/models/winnebago-revel), [Storyteller MODE](/models/storyteller-overland-mode), and lithium-optioned [Coachmen Galleria](/models/coachmen-galleria) use the same second-alternator strategy. Roof solar (`200W–400W`, such as the `400W` array on the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx)) is wonderful as a silent storage maintainer and fridge offsetter, while high-amp alternator charging (or an onboard gas generator on AGM-equipped [Thor Sequence](/models/thor-sequence) / [Tellaro](/models/thor-tellaro) builds) refills heavy A/C and cooking deficits.",
      },
      {
        type: "h2",
        heading: "30-Amp TT-30 vs. 50-Amp NEMA 14-50 shore power & home garage charging",
        text: "Almost every Class B camper van—from a $140,560 [Thor Tellaro](/models/thor-tellaro) to a $290,400 [Grech Terreno](/models/grech-terreno)—uses a **`30-amp`, `120-volt` single-leg shore power inlet** (`NEMA TT-30P` RV plug), delivering a theoretical maximum of **`3,600 watts`** (`30A × 120V`, or `2,880W` continuous at the NEC 80% derating rule). When plugged into a standard household `15A` garage outlet (`1,800W` peak / `1,440W` continuous) via a 15A-to-30A puck adapter, you must dial down your multi-stage inverter/charger's AC input current limit (for example, setting a Victron MultiPlus input limit to `11–12A`) so your battery charger + rooftop A/C do not trip the household breaker.",
      },
      {
        type: "p",
        text: "What if your home RV shop or campground pedestal has a **`50-amp`, `125/250V` `NEMA 14-50R`** four-prong receptacle? Never force-wire a 240V leg into a 120V Class B inlet! Instead, use a **UL-listed `50A` `NEMA 14-50P` male to `30A` `125V` `NEMA TT-30R` female RV dogbone adapter**, which taps one `120V` hot leg, neutral, and ground cleanly so your Class B's `30A` shore charger can pull its full rated bulk charge while pre-cooling the fridge and cabin before departure. We show our exact shop receptacle setup in our [Class B RV garage height, depth & 50A shore-power guide](/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth).",
      },
      {
        type: "h2",
        heading: "Sub-freezing LiFePO4 physics: why cold lithium batteries refuse a charge",
        text: "Lithium iron phosphate (`LiFePO4`) dominates AGM on usable depth of discharge (`80–100%` vs. `50%`), weight, and cycle life (`2,000–5,000` cycles vs. `300–500`), with one critical electrochemical rule every winter camper must respect: **you can safely discharge a LiFePO4 battery below freezing (typically down to `-4°F` / `-20°C`), but you must NEVER charge LiFePO4 cells when their internal core temperature is below `32°F` (`0°C`).** Forcing charge current into frozen LiFePO4 anode graphite causes permanent metallic lithium plating, permanently slashing capacity and risking internal cell shorts.",
      },
      {
        type: "p",
        text: "Every reputable UL-listed RV lithium BMS (Lithionics NEVERDIE, Victron, Battle Born, EcoFlow) enforces an automatic **low-temperature charge lockout** right around `32°F–35°F`. If your van sits cold-soaked at a 15°F ski-area parking lot without internal battery heating, starting the engine or plugging into shore power will deliver **zero charge** until cabin heat or internal warming pads bring the cells back above freezing! That is why our [winter Class B guide](/blog/best-class-b-vans-for-winter) highlights built-in internal battery heaters on models like the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx) and the optional 640 Ah Lithionics package on the [Coachmen Galleria](/models/coachmen-galleria), why cabin-mounted batteries stay warmer than under-chassis trays, and why storing your van inside a `45–55°F` mini-split conditioned bay over winter protects battery longevity.",
      },
      {
        type: "h2",
        heading: "How much battery do you actually need? Three real-world buyer tiers",
        text: "Match your daily watt-hour appetite to the verified pool before shopping stickers in our [side-by-side comparison tool](/compare) or [11-question match quiz](/find-my-van):",
      },
      {
        type: "ul",
        heading: "Right-sizing your Class B electrical spec",
        items: [
          "Tier 1 — Campground & Fair-Weather Weekend Road Trippers (`Dual AGM` or `2–4 kWh` lithium): Base [Thor Tellaro](/models/thor-tellaro), [Thor Sequence](/models/thor-sequence), [Winnebago Solis 59P](/models/winnebago-solis), and [Coachmen Nova](/models/coachmen-nova) work fine if you plug into 30A shore pedestals at night and only run lights, water pump, furnace fan, phones, and fridge between stops—relying on the onboard generator for brief afternoon A/C.",
          "Tier 2 — All-Season Boondockers & Overnight Off-Grid A/C (`5 kWh` to `10.3 kWh` lithium + 2nd alternator): Solis w/ optional `5 kWh` EcoFlow kit, [Winnebago Revel](/models/winnebago-revel) (`8.4 kWh` Power MAX, expandable to `16.8 kWh`), [Storyteller MODE](/models/storyteller-overland-mode) (`8.4 kWh`), [Winnebago Travato](/models/winnebago-travato) (`8.4 kWh`), and [Airstream Interstate 24GLX](/models/airstream-interstate-24glx) (`10.3 kWh`) comfortably power Starlink, induction cooking, diesel/gas hydronic heat, and 5–8 hours of evening/overnight A/C cooling.",
          "Tier 3 — Full-Time Remote Workers, Pet Owners & Multi-Night Off-Grid A/C (`16.8 kWh` `51V` Lithionics + `48V` alternator): [Remote Vans Friday](/models/remote-vans-friday), [Remote Vans Oasis](/models/remote-vans-oasis), [Remote Vans Aegis](/models/remote-vans-aegis), and [Grech Terreno](/models/grech-terreno) (plus the `17.2 kWh` option on Interstate 24GLX or custom [Sportsmobile](/blog/sportsmobile-vs-factory-class-b) banks up to `1,600 Ah`) deliver generator-free overnight air conditioning and full-workday Starlink redundancy.",
        ],
      },
      {
        type: "h2",
        heading: "Plug-and-play & modular aftermarket van power kits compared (EcoFlow Gen 2, BLUETTI RV5, Victron, Epoch & Battle Born)",
        text: "Building a custom Sprinter or Transit—or upgrading an older 12V AGM Class B like a Solis, Sequence, Tellaro, or Sportsmobile? The table below summarizes the six verified aftermarket electrical architectures from our full [48V & 12V Off-Grid Power Kits Ledger & A/C Sizer](/systems/off-grid-power-kits), where you can run interactive cooling/induction load math and inspect each kit's honest serviceability tradeoffs.",
      },
      {
        type: "table",
        caption:
          "Verified Aftermarket 48V & 12V Van Power Kits ([Open Full Ledger & Sizer](/systems/off-grid-power-kits))",
        headers: [
          "Power Kit",
          "Voltage & Usable kWh",
          "Continuous Inverter",
          "Alternator / Solar Max",
          "Street Price Band",
          "Best Fit",
        ],
        rows: [
          [
            "[EcoFlow Power Kit Gen 2 (5kWh)](/systems/off-grid-power-kits#ecoflow-power-kit-5kwh-gen2)",
            "48V · 5.0 kWh (to 15 kWh)",
            "4,000W (5kVA)",
            "1,000W std (6,000W aux alt) / 4,800W solar",
            "$5,200–$6,499",
            "Clean plug-and-play 48V van builds",
          ],
          [
            "[EcoFlow Power Kit Gen 2 (15kWh)](/systems/off-grid-power-kits#ecoflow-power-kit-15kwh-gen2)",
            "48V · 15.0 kWh (3×5kWh)",
            "4,000W (5kVA)",
            "Up to 6,000W aux alt / 4,800W solar",
            "$11,800–$14,999",
            "Multi-night off-grid 48V A/C + induction",
          ],
          [
            "[BLUETTI RV5 48V (5.12kWh)](/systems/off-grid-power-kits#bluetti-rv5-5kwh-48v)",
            "48V · 5.12 kWh B4810",
            "5,000W (10kW surge)",
            "1,200W DC-DC / 1,800W solar (50V Voc cap)",
            "$3,299–$4,499",
            "Best $/kWh plug-and-play 48V hub",
          ],
          [
            "[Victron MultiPlus-II 48V + Epoch 100Ah](/systems/off-grid-power-kits#victron-multiplus-ii-48v-epoch-bundle)",
            "48V · 5.12 kWh (to 15.36 kWh)",
            "3,000VA (~2,400W) PowerAssist",
            "4,800W+ aux alt / 2,000W+ MPPT",
            "$4,200–$6,400",
            "Worldwide field-serviceable modular builds",
          ],
          [
            "[Epoch 12V 460Ah + Victron 12/3000](/systems/off-grid-power-kits#epoch-12v-460ah-victron-upgrade)",
            "12V · 5.89 kWh single block",
            "3,000VA (~2,400W)",
            "700W Orion XS 50A / 700W MPPT",
            "$3,600–$4,800",
            "Existing 12V AGM Class B lithium retrofits",
          ],
          [
            "[Battle Born GC3 270Ah Heated](/systems/off-grid-power-kits#battle-born-gc3-270ah-heated)",
            "12V · 3.45 kWh per GC3",
            "Pairs w/ 2kW–3kW RV inverter",
            "700W DC-DC / 600W MPPT",
            "$2,299–$2,599 (battery)",
            "Low-profile under-bench & US 10-yr warranty",
          ],
        ],
      },
      {
        type: "faq-group",
        faqs: [
          {
            question: "Which Class B camper vans have the largest factory lithium battery?",
            answer:
              "In our verified Class B pool, three models tie for the largest standard house bank at 16.8 kWh (51V Lithionics lithium): the Remote Vans Friday ($194,900 direct), the Remote Vans Aegis ($247,900 direct), and the Grech Terreno ($290,400 MSRP). The Airstream Interstate 24GLX comes standard with 10.3 kWh and offers an optional 17.2 kWh Advanced Power Plus upgrade, while Sportsmobile offers custom lithium banks up to 1,600 Ah.",
          },
          {
            question: "Can you run a Class B van air conditioner all night off lithium batteries?",
            answer:
              "Yes, if the bank holds roughly 8.4 kWh to 16.8 kWh of usable lithium and pairs with an efficient DC inverter-driven air conditioner (such as a 48V Nomadic Cooling unit). Overnight A/C draw typically consumes 4 to 8 kWh over 8 hours depending on outside humidity, insulation, and thermostat setpoint—meaning a 16.8 kWh bank handles full nights easily, whereas a dual-AGM (~1.2 kWh usable) bank cannot run A/C without shore power or a generator.",
          },
          {
            question: "Is 200W of rooftop solar enough to recharge a Class B camper van?",
            answer:
              "A 200W roof panel harvests roughly 700 to 900 watt-hours on a clear summer day—enough to offset a 12V refrigerator and LED lights during storage or mild camping, but nowhere near enough to replenish rooftop A/C, induction cooking, or all-day Starlink use. Dedicated high-output second alternators (delivering 3,000W to 5,000W while driving) do the heavy off-grid recharging.",
          },
          {
            question: "What happens to Class B lithium batteries below 32°F (0°C)?",
            answer:
              "LiFePO4 batteries can safely power appliances below freezing, but their Battery Management System (BMS) blocks incoming charging below ~32°F–35°F internal cell temperature to prevent permanent lithium plating damage. Cold-climate vans solve this with built-in internal battery heaters (standard on Airstream Interstate 24GLX, optional on Coachmen Galleria 640 Ah Lithionics) or mounting the bank inside the heated living envelope.",
          },
          {
            question: "Can I plug a 30-amp Class B van into a 50-amp NEMA 14-50 RV outlet?",
            answer:
              "Yes, using a UL-listed 50A NEMA 14-50P male to 30A 125V NEMA TT-30R female RV dogbone adapter. The adapter safely connects a single 120V hot leg, neutral, and ground to your van's 30A shore cord, letting your onboard inverter/charger pull its full 30A (up to 3,600W peak / 2,880W continuous) charge rate.",
          },
        ],
      },
    ],
  },
  "remote-vans-review": {
    slug: "remote-vans-review",
    intro:
      "Remote Vans is a Cincinnati builder with a focused pitch: take the Mercedes Sprinter all-wheel drive, fit one of the largest battery systems ever put in a Class B, add real off-road hardware and a Starlink dish, and sell it to people who work from the road. The founders' backgrounds, a British Army logistics officer who built overland vehicles in Africa and a tech founder who worked his way around the world without flying, say the pitch is personal. So we checked the substance: the build, the power system, the off-road kit, the prices, and the warranty agreement. The substance is real. So are two catches.",
    relatedSlugs: [
      "off-grid-power-systems-class-b",
      "4x4-van-is-it-worth-it",
      "class-b-van-buying-guide",
    ],
    blocks: [
        {
          type: "callout",
          text: "The short version: if you earn your living from a laptop and want to do it from a forest road, Remote Vans is the most work-ready factory Class B on the market right now. Three of its four models carry a 16.8 kWh battery and a fitted Starlink dish as standard. The trade-offs are equally clear: there is no fixed bathroom in any model, and the conversion warranty is one year. Both are covered in full below.",
        },
        {
          type: "h2",
          heading: "What is Remote Vans?",
          text: "Remote Vans is a Class B motorhome builder headquartered in Cincinnati, Ohio, founded in 2021. Every model is built on the same platform, the Mercedes-Benz Sprinter 144-inch wheelbase in all-wheel drive, and the company is explicit that it does not build on the longer 170-inch Sprinter or the Ford Transit. The vans are RVIA-accredited and sold through a dealer network that includes Johnson RV, Campers Inn, Vogt RV, Happy Daze, Van City RV, and, for North Idaho buyers, Yozzy Overland in Post Falls.",
        },
        {
          type: "p",
          text: "The brand runs on a line that tells you exactly who it is for: work, play, travel, anywhere. Pricing is published on [the manufacturer's own site](https://remotevans.com/2026-remote-vans-series/) under what it calls see-through pricing, a direct price per model with no negotiating. Owners are organized into a community the company calls the Rolling Nomads. Full background is on [Remote Vans' founders and team page](https://remotevans.com/remote-vans-founders-and-team/).",
        },
        {
          type: "h2",
          heading: "Who founded Remote Vans?",
          text: "The two founders bring unusually relevant pasts. Daryn Hillhouse, the co-founder and CEO, served in the British Army in operations and logistics, with tours in Bosnia, Kosovo and Afghanistan, then managed defence contracts and bids worth more than a billion dollars. After the Army he founded the Put Foot Rally, described by the company as the largest road rally in Africa, and his adventure-travel outfit there built vehicles the company now calls early prototypes of Remote Vans.",
        },
        {
          type: "p",
          text: "Tony Alexander, the other co-founder, is the remote-work half of the idea. He founded or co-founded several technology companies, including one of the world's leading online travel registries, ran a major US startup accelerator as its executive director, and once circumnavigated the globe without flying while running his businesses from the road. The founding story the company tells is disarmingly small: during COVID lockdown, Alexander pitched Hillhouse the idea of a technology-packed Sprinter he could work from anywhere, over a bowl of pasta in Cincinnati.",
        },
        {
          type: "p",
          text: "The first vans, roughly twenty of them, were built by a team of less than a handful in a disused brewery, learning as they went. In 2023 the company moved into its current facility, gained RVIA certification, and opened dealer distribution. The Friday, Oasis and Aegis series debuted in early 2024, with the T-45 added later as the entry model. Andrew Cooley, fourth-generation RV family and a former dealership owner, serves as president.",
        },
        {
          type: "h2",
          heading: "How are Remote Vans built?",
          text: "All design and build happens in-house at a 30,000 square foot facility in Cincinnati's St. Bernard neighborhood: carpentry, metalwork, upholstery, engineering and assembly under one roof. The company says every van moves through several build, testing and quality control phases on its production line. The positioning is craft rather than automation, cabinetry, disciplined wiring, and fit and finish learned by hand, and it is worth noting the company makes no robotics claims anywhere in its material.",
        },
        {
          type: "p",
          text: "Four proprietary systems appear across the range. MoPoWa houses the power and water systems in an aluminum enclosure with service panels in the garage. The Vanhalla seat swings 90 degrees and converts to a second bed. The Cyber Shower is a stowable shower system, covered below, and Pennyworth is the van's control system, run from touchscreens up to 11 inches. Named components include lightweight aluminum cabinetry, PEX-A plumbing with brass fittings throughout, an insulation stack of Kilmat sound deadening, Solarcore foam and Havelock wool, Lithionics batteries, Nomadic Cooling air conditioning, Rixen hydronic heat and Van Compass suspension parts.",
        },
        {
          type: "p",
          text: "The vans are fixed-spec rather than custom commissions, with personalization limited to branding kits: exterior and interior accent colors, cabinet inlays and drawer colors. That is how the company can describe its vans as ready in under 30 days, a sharp contrast with the 6 to 18 months its own [FAQ](https://remotevans.com/faq/) quotes for custom conversions generally.",
        },
        {
          type: "h2",
          heading: "How much battery does a Remote Vans camper have?",
          text: "This is the headline, and it earns it. The MoPoWa system is built around a 51-volt Lithionics NEVERDIE battery. The Friday, Oasis and Aegis carry 16.8 kWh of it, which the manufacturer describes as 100 percent usable with a built-in reserve. The entry T-45 carries half that, 8.4 kWh. To put the big bank in Class B terms: most factory vans in this market run battery banks a fraction of that size, sized for a night of lights and furnace. Sixteen point eight kilowatt-hours is sized for air conditioning, for days. Our [guide to off-grid power systems](/blog/off-grid-power-systems-class-b) explains how to compare bank sizes across brands, and note that Remote Vans publishes capacity in kilowatt-hours only; it does not publish an amp-hour figure, so we do not invent one.",
        },
        {
          type: "image",
          src: "/images/remote-vans-lineup.png",
          alt: "Chart of the 2026 Remote Vans lineup showing manufacturer direct prices from $174,900 to $247,900 and battery capacity of 8.4 kWh on the T-45 and 16.8 kWh on the Friday, Oasis and Aegis",
          caption: "The 2026 Remote Vans lineup. Prices are the manufacturer's published direct prices (October 2026). The Friday's window-sticker MSRP is higher, explained in the pricing section below.",
        },
        {
          type: "p",
          text: "The rest of the system is specified like it was designed by people who have actually run out of power. A 3,000-watt inverter and charger with a 5,500-watt boost mode is claimed to run the air conditioner, microwave and cooktop simultaneously. Charging comes from three sources: a 30-amp shore inlet, roof solar, and the component that matters most in practice, a dedicated 48-volt, 100-amp generator alternator that rapidly refills the bank while you drive. Be clear-eyed about the solar: a single 200-watt panel is a maintainer, not a refiller, for a bank this size. The alternator does the heavy lifting, and the company claims multiple nights, three or more, of off-grid air conditioning on a single charge. Full system specs are on [Remote Vans' comparison page](https://remotevans.com/compare-adventure-vans/).",
        },
        {
          type: "h2",
          heading: "How capable is a Remote Vans camper off-road?",
          text: "Every model starts from the right foundation: the Sprinter's all-wheel drive, BFGoodrich KO2 or KO3 all-terrain tires, and uprated rear suspension. From there the hardware climbs a clear ladder by model. The Friday gets Van Compass heavy-duty Opti-Leaf rear springs. The Oasis and Aegis add Van Compass 4.3 adjustable piggyback shocks front and rear, Baja support brackets and upgraded bump stops, plus an ARB twin onboard air compressor, a front bumper and an armor kit. The Aegis alone adds Van Compass Inverted Rally Struts and skid plates under the engine, transmission and rear differential.",
        },
        {
          type: "p",
          text: "Two honesty notes, because this site publishes what manufacturers publish and flags what they do not. Remote Vans does not publish a suspension lift height in inches for any model, and publishes no approach or departure angles, so we do not quote any. The clearance figure it does publish, on the manufacturer's own Oasis window sticker, is 9.5 inches at the rear differential. That is a real, documented number, and it puts these vans in the same working conversation as the established off-road benchmarks in our [compare tool](/compare), the [Winnebago Revel](/models/winnebago-revel) and the [Storyteller MODE](/models/storyteller-overland-mode), both of which take a different route to a similar destination. Whether any van needs this much hardware is a question we take apart in [Is 4x4 worth it?](/blog/4x4-van-is-it-worth-it)",
        },
        {
          type: "h2",
          heading: "What does the Remote Vans lineup cost?",
          text: "Four models, all Sprinter 144 all-wheel drive, all with the same queen bed, the same 30 gallons of fresh water and 24 gallons of heated gray capacity, and the same bathroom arrangement. The 2026 manufacturer direct prices are: T-45 at $174,900, Friday at $194,900, Oasis at $224,900, and Aegis at $247,900. What the steps buy you is mostly battery, air conditioning size, Starlink hardware and off-road kit, detailed in our [comparison of all four](https://remotevans.com/compare-adventure-vans/) and in the Friday and Aegis entries in our [compare tool](/compare). The Friday, the middle step and the model most buyers cross-shop against the Sprinter establishment, gets its own full breakdown in our [Friday Series model guide](/models/remote-vans-friday), and the flagship gets the same treatment in our [Aegis Series model guide](/models/remote-vans-aegis).",
        },
        {
          type: "p",
          text: "One pricing wrinkle deserves plain language, because Remote Vans publishes two numbers for the Friday. Its window sticker prints an MSRP of $272,900 alongside see-through launch pricing of $194,900. The direct price is the headline figure on the manufacturer's site and the one we publish; dealers can and do sell below it, with one dealer advertising a 2026 Friday at $175,610 after a factory rebate and dealer discount. Treat the direct price as the ceiling, not the floor. No 2027 models have been published yet.",
        },
        {
          type: "h2",
          heading: "Can you actually work remotely from a Remote Vans camper?",
          text: "This is the use case the company was founded on, and it shows in the spec sheet rather than the brochure copy. Starlink fitment climbs with the range: the T-45 is compatible but not fitted, the Friday carries a Starlink Mini with a dashboard mount, the Oasis a Standard dish, and the Aegis the High-Performance dish. In every case the account is yours; the company fits the hardware and dealers walk buyers through activation at handover.",
        },
        {
          type: "p",
          text: "The [Aegis](/models/remote-vans-aegis) goes furthest. Its manufacturer's home office section describes multiple workstation setups: both cab seats swivel, L-track on the walls and overhead shelf mounts a second screen, and one side of the bed lowers to create a standing desk. Across the range there is a Lagun-mounted bamboo table, a drop-down bamboo table, five 110-volt outlets, three 12-volt ports and up to six USB-C sockets within reach. Add the power math, a 16.8 kWh bank, an inverter that runs the air conditioner and your gear together, and an alternator that refills the bank on the drive to the next spot, and the full remote workday the company promises is genuinely supported by the hardware. Run your own priorities through [the match quiz](/find-my-van) and the Friday and Aegis are in the pool.",
        },
        {
          type: "h2",
          heading: "What warranty does Remote Vans offer?",
          text: "Read the agreement, not the slogan. The company's material repeatedly describes its warranty as one of the most generous available. The actual published agreement, effective June 1, 2025 and reproduced on [Remote Vans' warranty page](https://remotevans.com/warranty-agreement/), is a materials and workmanship warranty of one year or 20,000 miles, whichever comes first, for the original owner only, with repairs performed by Remote Vans or an authorized provider.",
        },
        {
          type: "p",
          text: "The exclusion that matters most: components and equipment not installed or supplied by Remote Vans are not covered by that warranty, and the agreement names electrical systems and appliances, heaters, refrigerators, plumbing fixtures, fans, air conditioners, light fixtures and windows. Those carry their own component manufacturers' warranties instead, including a genuinely strong 5-year, 2,000-cycle warranty on the Lithionics batteries. The Mercedes chassis carries its own coverage, published by Remote Vans as a 3-year, 36,000-mile vehicle warranty and a 5-year, 100,000-mile powertrain warranty. None of this makes the vans a bad buy. It makes the warranty average for the industry rather than generous, and a buyer should walk in knowing the difference.",
        },
        {
          type: "h2",
          heading: "What are the catches with Remote Vans?",
          text: "The bathroom is the big one, and it is a design choice, not an oversight. No Remote Vans model has a fixed wet bath or a black-water tank. Instead you get the Cyber Shower, a stowable indoor shower that sets up in under 30 seconds with a tray, curtain and quick-connect head, and a portable Thetford cassette toilet that stores in the shower box. On the Friday, Oasis and Aegis the shower can recirculate, which the manufacturer says stretches to 10-plus minute showers on under 3.5 gallons; that function is not available on the T-45. Plenty of owners prefer this arrangement for the space it frees up. Plenty of buyers will not consider a $200,000 van without an enclosed bathroom. Know which one you are before you fall for the battery.",
        },
        {
          type: "ul",
          items: [
            "Sleeps 4 comes with an asterisk: the queen bed sleeps two adults, and the second bed, the Vanhalla swing seat, is sized for two smaller children, or one adult on the Aegis combined with a swivel seat.",
            "The 200-watt solar panel cannot meaningfully refill a 16.8 kWh bank. Budget your power around driving and shore power, with solar as a top-up.",
            "It is a young company, founded in 2021, with a dealer network in the dozens rather than the hundreds. Service access on the road will not match Winnebago's, and the warranty is one year. That is the honest price of the spec sheet.",
          ],
        },
        {
          type: "faq-group",
          faqs: [
            {
              question: "Who founded Remote Vans?",
              answer: "Daryn Hillhouse and Tony Alexander, in Cincinnati in 2021. Hillhouse is a British Army operations and logistics veteran who later founded Africa's Put Foot Rally and built prototype overland vehicles. Alexander is a serial technology founder who ran a major US startup accelerator and once circumnavigated the globe without flying while working remotely. Their backgrounds are detailed on [Remote Vans' founders page](https://remotevans.com/remote-vans-founders-and-team/).",
            },
            {
              question: "Where are Remote Vans built?",
              answer: "Entirely in-house at the company's 30,000 square foot facility in Cincinnati, Ohio, including carpentry, metalwork, upholstery, engineering and assembly. The first vans were built in a disused Cincinnati brewery; the company moved to its current facility and gained RVIA certification in 2023.",
            },
            {
              question: "How much does a Remote Vans camper cost?",
              answer: "For 2026, the manufacturer's published direct prices are $174,900 for the T-45, $194,900 for the Friday, $224,900 for the Oasis and $247,900 for the Aegis. The Friday's window sticker also prints a $272,900 MSRP; the direct price is the manufacturer's headline figure, and dealers sometimes sell below it.",
            },
            {
              question: "Does a Remote Vans camper have a bathroom?",
              answer: "Not a fixed one. Every model uses the Cyber Shower, a stowable indoor shower system (recirculating on the Friday, Oasis and Aegis, but not the T-45), plus a portable Thetford cassette toilet stored in the shower box. There is no enclosed wet bath and no black-water tank in any model.",
            },
            {
              question: "How long is the Remote Vans warranty?",
              answer: "The conversion warranty in the published agreement is 1 year or 20,000 miles for the original owner, covering materials and workmanship. Components Remote Vans did not supply, including the electrical system, appliances and air conditioner, carry their own manufacturers' warranties; the Lithionics batteries are covered for 5 years or 2,000 cycles. The full agreement is on [the manufacturer's warranty page](https://remotevans.com/warranty-agreement/).",
            },
            {
              question: "Where can I see a Remote Vans camper in North Idaho?",
              answer: "Yozzy Overland in Post Falls is a Remote Vans dealer named on the manufacturer's site, about as close to home as this site gets. The full dealer list is on [Remote Vans' site](https://remotevans.com/faq/), and factory pickup at the Cincinnati headquarters is also offered.",
            },
          ],
        },
        {
          type: "p",
          text: "Remote Vans will not be the right answer for everyone, and this site exists to sort that out honestly rather than sell you a van. If the bathroom arrangement is a dealbreaker, the quiz will steer you to enclosed-bath vans automatically, because we treat it as a hard requirement when you say it is. If you work from the road and your current van's battery is the thing that ends your workday, start with [the match quiz](/find-my-van), then put the Friday and Aegis side by side with the rest of the market in [the compare tool](/compare).",
        },
    ],
  },
  "sportsmobile-review": {
    slug: "sportsmobile-review",
    intro:
      "The white Sprinter in this site's hero photo is a Sportsmobile, the author's own 2013 Sprinter 170 EXT, and it is the reason this review can say things the others cannot. Sportsmobile has converted vans one client at a time since 1961, longer than the Class B category has had a name. It sells no production model off any lot, publishes its conversion pricing anyway, and sits squarely between the factory vans and the six-figure custom shops. Here is the company, the process, the real numbers, the warranty, and a durability report from thirteen years of ownership.",
    relatedSlugs: [
      "field-van-vs-sportsmobile",
      "class-b-van-buying-guide",
      "remote-vans-review",
      "storyteller-overland-mode-suspension",
    ],
    blocks: [
        {
          type: "callout",
          text: "From the author's driveway: the white Sprinter in this site's homepage hero photo is my own Sportsmobile, a 2013 Sprinter 170 EXT. Thirteen model years on, the materials have held up incredibly well and the van has given me zero issues. That is one owner's experience, stated as such. Everything else in this review is checked against Sportsmobile's own published material, the way every review on this site works.",
        },
        {
          type: "image",
          src: "/images/sportsmobile-interior-cab.jpg",
          alt: "Inside the author's 2013 Sportsmobile looking toward the cab: wood cabinetry, a wall-mounted TV, microwave and refrigerator, and the galley counter",
          caption: "The author's 2013 Sportsmobile today, looking toward the cab. The cabinetry, upholstery and systems are the ones Sportsmobile fitted thirteen years ago. Photo: the author, within the last year.",
        },
        {
          type: "h2",
          heading: "What is Sportsmobile?",
          text: "Sportsmobile is the oldest name in American van conversion: a factory-direct converter that has been turning full-size vans into Class B campers since 1961, and still builds every one of them per client. There is no Sportsmobile dealer network and no model-year lineup in the factory sense. You pick a chassis, pick or design a floor plan, choose your roof and options, and they build your van at one of three locations: Huntington, Indiana; Austin, Texas; and Gold Canyon, Arizona. The company states it has completed more than 10,000 conversions.",
        },
        {
          type: "p",
          text: "That model puts Sportsmobile in a gap in the market this site thinks about a lot. Factory vans from Winnebago or Thor are production products: fixed plans, dealer lots, a sticker price. High-end custom shops build rolling commissions at prices that can pass half a million dollars, on timelines measured in years. Sportsmobile sits between them, a tweener: custom enough that the plan is yours, established enough that the converter has outlived most of its customers' vans. Whether that middle position is the sweet spot or a compromise depends on how you buy, which is what the rest of this review is for. The company's own overview is at [sportsmobile.com](https://sportsmobile.com/).",
        },
        {
          type: "h2",
          heading: "How long has Sportsmobile been building camper vans?",
          text: "Since 1961, when Charles Borskey founded the company in El Paso, Texas, with his father Curtis, originally under the name Sportswagon. The first conversions were Volkswagen and Ford vans. Volkswagen of America soon contracted Borskey to install his kits in VW vans, and when that contract ended in 1967, Westfalia adopted several patented features of the Sportsmobile kit, which is about as strong an endorsement as the industry gives.",
        },
        {
          type: "p",
          text: "The milestones explain the company's DNA. In the 1970s Sportsmobile built the first pop-top that raised and lowered from inside the van, the direct ancestor of today's Penthouse top. It offered 4x4 conversions on Ford Econolines from 1971. The Huntington plant opened in 1976 and very nearly closed in 1980; a foreman named Jim Friermood, later a company vice president, persuaded Borskey to keep it open. Austin followed in 1984. Charles Borskey ran the company into his 89th year and died at 90. One correction to older sources you may find: the Fresno plant you will see in older articles was Sportsmobile West, a licensee, and it ended its agreement in 2020 to become the independent company Field Van (see [our Field Van vs. Sportsmobile comparison](/blog/field-van-vs-sportsmobile) for the full split history, pricing, and warranty breakdown). The full timeline is on [Wikipedia's Sportsmobile entry](https://en.wikipedia.org/wiki/Sportsmobile).",
        },
        {
          type: "h2",
          heading: "What does Sportsmobile build today?",
          text: "Four chassis families, designated by body code: RB for regular body, EB for extended body, LB for long body. The [Sprinter line](https://sportsmobile.com/models/mercedes-sprinter/) covers the 144-inch RB and the 170-inch EB and LB, built on the factory all-wheel drive and diesel. Ford Transit comes in three lengths with factory AWD and a new Trail Ready off-road package. Ram ProMaster covers the front-wheel-drive value end, and the Chevy Express serves buyers who want a frame chassis and a 4x4 build. The author's van, a 2013 Sprinter 170 EXT, is an EB 170, a platform Sportsmobile still converts today.",
        },
        {
          type: "p",
          text: "Inside, you start from a library of numbered standard plans, codes like EB-110S that combine body and layout, or go fully custom with a DYO, design-your-own, plan drawn up with their designers. Every conversion builds on a standard equipment package that includes an extreme weather and sound insulation package, and the options catalog runs to hundreds of items. Electrical is modern where it counts: a 200 amp-hour AGM bank is standard, and the company offers lithium systems up to 1,600 amp-hours, 24 and 48 volt systems, and roof solar up to about 500 watts.",
        },
        {
          type: "image",
          src: "/images/sportsmobile-interior-door.jpg",
          alt: "The author's 2013 Sportsmobile from the sliding door: galley and sink on the left, a bench seat on the right, and the rear bed at the back of the 170 EXT",
          caption: "The EB 170 layout in the author's van: galley at the door, lounge bench opposite, bed across the rear. Photo: the author.",
        },
        {
          type: "p",
          text: "The signature product deserves its own paragraph. The [Penthouse Pop Top](https://sportsmobile.com/sportsmobile-penthouse-pop-top-a-legacy-of-freedom-space-and-innovation/) is a paint-matched fiberglass top with convertible car-top vinyl sides and a dual U-tube lift, manual or powered, with an optional bed platform upstairs and a roof rack rated to 200 pounds. You do not have to buy a conversion to get one: Sportsmobile installs the top on its own, by appointment, on your existing van. That top-only business is a large part of how the company stays in its owners' lives for decades.",
        },
        {
          type: "h2",
          heading: "What happened to the Sportsmobile Classic 4x4?",
          text: "It is the question longtime followers ask first, so here is the honest answer. When Ford ended the full E-Series van after 2014, Sportsmobile refused to kill its flagship 4x4 camper. Instead it engineered its own steel-reinforced fiberglass camper shell for the E-Series cutaway chassis, with its own serious 4x4 system underneath, and launched it as the Classic at Overland Expo in 2015. [MotorTrend's review](https://www.motortrend.com/reviews/1507-2015-sportsmobile-ford-e-series-classic) of that van is worth reading if you want to understand what this company is capable of when it decides to engineer rather than assemble.",
        },
        {
          type: "p",
          text: "Today, the Classic does not appear in the lineup published on Sportsmobile's site, which covers the Sprinter, Transit, ProMaster and Chevy Express, and the old Classic 4x4 page redirects to the homepage. No announcement of its discontinuation was found, and Ford still builds the E-Series cutaway the Classic sits on. So the accurate statement is: the Classic is absent from the currently published lineup on sportsmobile.com, and whether it can still be special-ordered is something Sportsmobile does not publish—while former West Coast licensee [Field Van](/blog/field-van-vs-sportsmobile) still actively publishes and builds the Ford E-350 cutaway Classic 4x4 and FAV. Ask Sportsmobile directly, and know that on the modern vans the 4x4 story is the factories' own AWD systems, not a Sportsmobile-engineered conversion.",
        },
        {
          type: "h2",
          heading: "How does buying a Sportsmobile work?",
          text: "Factory-direct and per client. You work with Sportsmobile's own designers to choose the chassis, the plan and the options. Sportsmobile usually supplies the base van itself, ordering through preferred dealers who know how to spec a van for conversion, with freight and preparation included in the price and any rebates going to you. If you are financing the van and conversion together, the vehicle must be purchased through Sportsmobile. Bringing your own van is possible, and the top-only and modification work assumes it. The company offers RV financing at all three locations, delivers nationwide, does not take trades, and sells pre-owned Sportsmobiles on consignment. The details are in [their FAQ](https://sportsmobile.com/faqs/).",
        },
        {
          type: "p",
          text: "Two refinements to the usual description. First, deposits and build lead times are not published anywhere on the company's site; both are quoted per build, so any timeline a forum gives you is anecdote, not policy. Second, while there is no dealer stock anywhere, Sportsmobile's own site lists a small New Stock inventory of already-built vans at its own lots, alongside the consignment pre-owned listings. The core business is unmistakably build-to-order, but a buyer who cannot wait is not entirely out of luck.",
        },
        {
          type: "h2",
          heading: "What does a Sportsmobile cost?",
          text: "Unusually for a custom converter, Sportsmobile publishes real numbers on its [pricing examples page](https://sportsmobile.com/pricing/pricing-examples/), all plus tax, title and license. Conversion prices for a Sprinter start at $50,000 for a base-level 144 RB two-wheel drive. A well-equipped all-wheel drive conversion runs $77,000 on either the 144 or the 170. Stated conversion ranges are $75,000 to $120,000 for Sprinter and ProMaster, and $80,000 to $125,000 for Transit. The Penthouse top with bed, installed on its own, starts at $13,000.",
        },
        {
          type: "p",
          text: "The worked example on that page is the clearest way to understand the tweener math. A Sprinter EB high-roof diesel AWD: the van itself at $78,400, the EB-110S conversion at $78,500, plus $7,500 of Sportsmobile options, totals $164,400 before tax and title. Pictured complete builds on the same page run $145,000 for a ProMaster, $160,000 for a 144 Sprinter, $180,000 for a Transit and $190,000 for a 170 Sprinter. Set those totals against the factory pool in our [compare tool](/compare) and against the half-million-dollar end of the custom world, and the middle position stops being a metaphor. It is a price band.",
        },
        {
          type: "h2",
          heading: "Where does Sportsmobile sit in the market?",
          text: "Call it the professional middle. Against factory vans, Sportsmobile trades immediacy for authorship: no lot to drive one off today, but the floor plan, the roof and the systems are chosen with a designer rather than accepted from a brochure, and the converter answering your service call is the company that built the van. Against the high-end custom shops, it trades bespoke-everything for a 65-year-old playbook: standard plans refined over thousands of builds, published conversion pricing, and totals that land closer to a Revel than to a rolling commission. Our [buying guide](/blog/class-b-van-buying-guide) argues the first decision is how you will actually use the van. If your answer involves a plan nobody stocks, this is the tier built for you.",
        },
        {
          type: "p",
          text: "It is also worth saying who should not buy one. If you need a fixed bathroom, a fixed price on a window sticker, or a delivery date you can circle this quarter, the production market serves you better, and the [match quiz](/find-my-van) will sort you honestly. Sportsmobile is not in that quiz, deliberately: a per-client build has no single price or spec to rank, and pretending otherwise would break the rule this site runs on. The newest factory take on the same work-from-anywhere idea is covered in our [Remote Vans review](/blog/remote-vans-review).",
        },
        {
          type: "h2",
          heading: "How do Sportsmobiles hold up?",
          text: "Start with the author's evidence, since it is the reason this review exists. My 2013 Sprinter 170 EXT has needed nothing beyond ordinary chassis life in thirteen years: no conversion failures, no leaks, no cabinetry coming apart, and the materials, the top, the cabinets, the systems, still feel put together the way they did at delivery. One van is an anecdote, but it is an anecdote you can check against the company's own construction claims: a fiberglass Penthouse warranted for life against leaks, high-grade and deliberately serviceable components, name-brand appliances that any RV service center can work on, and an insulation package the company markets as four-season.",
        },
        {
          type: "image",
          src: "/images/sportsmobile-interior-rear.jpg",
          alt: "The author's 2013 Sportsmobile through the open rear doors: two facing benches in gray upholstery and warm wood cabinetry in bright sunlight",
          caption: "Through the rear doors: the twin benches and woodwork after thirteen years of use. Photo: the author, within the last year.",
        },
        {
          type: "image",
          src: "/images/sportsmobile-interior-galley.jpg",
          alt: "The galley of the author's 2013 Sportsmobile: stone-pattern countertop and sink, microwave and refrigerator stack, and a tall wood wardrobe cabinet",
          caption: "The galley and wardrobe wall. The tall cabinet is the bathroom and storage core of this floor plan. Photo: the author.",
        },
        {
          type: "image",
          src: "/images/sportsmobile-interior-front.jpg",
          alt: "The front lounge of the author's 2013 Sportsmobile: a gray bench seat facing the swiveling cab seats, with a ceiling fan above",
          caption: "The front lounge, with the cab seats swiveled into the living space. Photo: the author.",
        },
        {
          type: "p",
          text: "The wider record supports the impression, with one honest exception. Sportsmobile says many owners are on their second, third or fourth van from the company, which is the retention pattern you would expect if the product lasted. The BBB profile we could locate, for the former Fresno licensee, shows zero complaints and zero reviews. Google ratings for the current locations run high, roughly 4.3 to 5.0 stars, on small counts of about 9 to 17 reviews each, and RV Insider shows 5.0 from 2 reviews. Calibrate that against the production industry on the same platform: [Thor Motor Coach averages 3.4 stars across 1,225 owner reviews](https://gorvrentals.com/blog/are-thor-motorhomes-any-good), scoring 2.9 for overall quality and 2.6 for factory warranty support, and [Winnebago](https://www.rvinsider.com/Winnebago-RV-Reviews?make=Winnebago), the strongest of the volume brands, averages about 4.2 stars across more than 1,200 reviews. Sportsmobile's 5.0 rests on just 2 reviews, so the samples are not comparable and we will not pretend otherwise. But a converter does not build more than 10,000 vans over 65 years without leaving a complaint trail if the product fails people. The near-absence of one is the evidence. Against that record, exactly one detailed critical review is easy to find: [Wand'rly Magazine's account](https://wandrlymagazine.com/a-sportsmobile-review/) of a 2020 Penthouse installation in Texas, disputing extra charges and follow-up service. Both things belong in a review. The formal record is about as clean as this industry produces, and it is not literally spotless.",
        },
        {
          type: "h2",
          heading: "What warranty does Sportsmobile offer?",
          text: "The conversion is warranted for 3 years or 36,000 miles, stated in [the company FAQ](https://sportsmobile.com/faqs/) and on its Why Sportsmobile page. The Penthouse top carries the same term plus something no factory van in our pool offers: a lifetime warranty against leaks. Appliances and the 4x4 are warranted by their own manufacturers, the chassis by the van maker, and the company states its conversions do not void the chassis warranty. One caution for used-van shoppers and forum readers: older Sportsmobile Texas marketing claimed 50 months and 50,000 miles. That figure no longer appears on the manufacturer's site; the current published term is 3 years and 36,000 miles, and that is the number to plan around.",
        },
        {
          type: "faq-group",
          faqs: [
            {
              question: "Who founded Sportsmobile, and when?",
              answer: "Charles Borskey, with his father Curtis, founded the company in El Paso, Texas in 1961, originally under the name Sportswagon. Charles ran it for roughly six decades, into his 89th year. The company has completed more than 10,000 conversions.",
            },
            {
              question: "Can you buy a Sportsmobile off a dealer's lot?",
              answer: "No. Sportsmobile sells factory-direct from its three locations in Huntington, Indiana; Austin, Texas; and Gold Canyon, Arizona, and builds per client. Its own site does list a small New Stock inventory of completed vans at its own lots, plus pre-owned Sportsmobiles sold on consignment.",
            },
            {
              question: "How much does a Sportsmobile conversion cost?",
              answer: "Published examples on [the manufacturer's pricing page](https://sportsmobile.com/pricing/pricing-examples/) start at a $50,000 base conversion for a Sprinter 144, with well-equipped all-wheel drive conversions at $77,000 and stated conversion ranges of $75,000 to $125,000 depending on platform, all plus tax, title and license and excluding the van itself. A worked complete example, a Sprinter EB diesel AWD, totals $164,400. The Penthouse top alone starts at $13,000 installed.",
            },
            {
              question: "Can Sportsmobile still build the Classic 4x4?",
              answer: "It is not in the lineup currently published on sportsmobile.com, and the company publishes no statement either way about special orders. The Classic was Sportsmobile's own fiberglass camper shell on the Ford E-Series cutaway, built from 2015 after Ford ended the E-Series van. Ask Sportsmobile directly; on current vans, all-wheel drive comes from the chassis factories.",
            },
            {
              question: "What warranty does a Sportsmobile carry?",
              answer: "Three years or 36,000 miles on the conversion, per [the company's FAQ](https://sportsmobile.com/faqs/). The Penthouse top adds a lifetime warranty against leaks. Appliances, the 4x4 system and the chassis are covered by their respective manufacturers.",
            },
            {
              question: "Does Sportsmobile supply the van, or do you bring your own?",
              answer: "Either, with a condition. Sportsmobile usually supplies the base van through preferred dealers, and if you finance the van and conversion together, the vehicle must be purchased through Sportsmobile. Customers can also bring their own van, and standalone work like a Penthouse top installation is offered by appointment.",
            },
          ],
        },
        {
          type: "p",
          text: "Sportsmobile is not the fastest way to buy a camper van, and it is not trying to be. It is the way to buy the exact van you designed, from the company that invented half the category, at a total that sits between the factory sticker and the custom stratosphere. If that is your shape of purchase, start with their [pricing examples](https://sportsmobile.com/pricing/pricing-examples/), then pressure-test the factory alternatives in our [compare tool](/compare) before you commit. The author of this site made his choice in 2013, and the van in the hero photo is still making the case.",
        },
    ],
  },
  "should-you-buy-a-covid-era-used-van": {
    slug: "should-you-buy-a-covid-era-used-van",
    intro: "Everyone says do not buy a COVID RV. The data says the disaster was real but concentrated in trailers, while the van record is supplier-part recalls, a late production peak, and a first owner who already paid for the debugging. Here is the evidence, and the protocol that makes the era almost irrelevant.",
    blocks: [
      { "type": "p", "text": "The short answer: yes, a COVID-era used van can be a smart buy, and for Class B vans specifically, the famous warning about COVID build quality is aimed at the wrong vehicles. The documented quality collapse of 2021 and 2022 is real, but it lives in high-volume towable RVs. The van record looks different: a cluster of recalls caused mostly by supplier parts, no defect-rate penalty anyone can actually measure, and a used market where the first owner has already absorbed both the peak-era price and the debugging. What follows is the evidence, with the receipts, and then the buying protocol that makes the era almost irrelevant." },
      { "type": "h2", "heading": "What counts as a COVID-era build?", "text": "There is no official definition, but the sources converge. A COVID-era RV is one built roughly between June 2020 and December 2022, sold as a 2021 through 2023 model. The first COVID spring shut the plants down; what followed was the largest demand surge the industry has ever seen, met by a workforce that had never been thinner. Owner reporting and the labor data pinpoint the highest-risk window as builds from the second half of 2021 through the first half of 2022, when the shortage bit hardest. You can find any van's actual build month on the manufacturer's label, usually on the driver's door jamb or the entry door frame, and the exact date matters more than the model year on the title." },
      { "type": "h2", "heading": "What actually happened during the COVID RV boom?", "text": "Start with the scale. The [RV Industry Association](https://www.rvia.org) counts 406,070 RVs shipped in 2019. In 2021 the industry shipped 600,240, the biggest year in its history, with a workforce that could not be hired fast enough. Elkhart County, Indiana, where most American RVs are built, saw unemployment sink to 1 percent in late 2021 while average weekly wages jumped 35 percent from early 2020. An IndyStar investigation, later cited by [Hunterbrook's reporting](https://hntrbrk.com) on RV frame defects, quoted a Winnebago employee who went from working on 16 RVs a day to 36 during the pandemic. That reporting is where the nickname was born: COVID trailers. Note the word. Trailers." },
      { "type": "image", "src": "/images/covid-era-shipments.png", "alt": "Bar chart of Class B Type B shipments 2019 to 2023 showing the peak in 2022 at 17,026 units", "caption": "Class B shipments by year (RVIA). The overall RV market peaked in 2021; vans peaked a year later, in far smaller numbers." },
      { "type": "p", "text": "The Class B numbers tell their own story. Van campers went from 4,248 shipments in 2019 to a peak of 17,026 in 2022. That is a surge, but compare it with 544,028 towables shipped in 2021 alone. Vans were a small, late wave, and their peak arrived after the worst of the labor shortage had already begun to ease." },
      { "type": "h2", "heading": "Where does the quality spike actually show up in the data?", "text": "In exactly one place, and it is not vans. An analysis of NHTSA complaints found the spike in complaints containing the word frame concentrated in Grand Design fifth wheels from model years 2020 to 2022, and NHTSA opened a formal investigation, PE24029, into frame flex on those towables, built on Lippert-supplied frames. There is no equivalent investigation, and no complaint spike, for any Class B model. Meanwhile, the towable horror stories from owner forums are specific and grim: wrong adhesives substituted during shortages, tank brackets held by a fraction of their screws, sealing tape omitted, leaks and delamination following. Those are failures of high-speed, piece-rate house construction, which is precisely what a trailer is and a van mostly is not." },
      { "type": "callout", "text": "The honesty box: no public dataset reports defect rates or warranty claim rates by model year, for vans or for RVs generally. Consumer Reports does not cover RV reliability at all. So when a video or a forum post tells you a 2021 build is some specific percentage worse than a 2019, that number was invented. What exists is recall records, complaint data, shipment figures and owner reporting, and this article sticks to those." },
      { "type": "h2", "heading": "Why are Class B vans a different case?", "text": "Three structural reasons. First, the vehicle itself: a Class B's chassis, engine, suspension and crash structure are built by Mercedes-Benz, Ford or Ram on automotive lines with automotive quality control. The RV maker's labor touches only the conversion inside it. Second, scale: at their peak, vans were roughly 3 percent of towable volume, built in smaller runs by smaller teams, closer to the way the custom builders on our [market index](/market) have always worked. Third, timing: the van peak came in 2022, not during the desperate hiring winter of 2021. None of this makes a COVID-era van automatically good. It makes the trailer evidence a poor predictor of any individual van." },
      { "type": "h2", "heading": "What did actually go wrong on COVID-era vans?", "text": "The recalls are real, and a buyer should know them by name. But read the causes before you judge the era:" },
      { "type": "ul", "items": ["Cooktops: 9,720 Winnebago vans (Solis, Travato, Ekko, 2020 to 2023) recalled because Suburban's SDS2 burner tubes can fracture and leak gas. A supplier part. Coachmen recalled a grand total of 12 vans for the same cooktop.", "Generators: 6,536 Winnebago vans recalled over the fuel hose on the Cummins Onan generator, attributed by Cummins to an inadequate hose specification. The window runs to April 2023 builds, past most definitions of the COVID era.", "Awnings: 4,521 Winnebago Revels (2021 to 2023) recalled because the awning can extend while driving. Cause: the gearbox housing from supplier Carefree of Colorado.", "Propane fittings: 3,374 Thor vans (2022 Scope, Tellaro, Sequence, Sanctuary, Tranquility, Rize) recalled for cracked LP quick-disconnect fittings. The NHTSA filing blames porosity and contamination in Enerco's brass.", "The genuine workmanship cases are smaller: a Thor LP line routed too short with an excessive bend (2022 Scope and Rize), and a Winnebago wire harness built incorrectly (2022 Travato). Real, specific, and a short list."] },
      { "type": "p", "text": "Every one of those recalls is a free dealer remedy, and completion is checkable by VIN in two minutes at [nhtsa.gov/recalls](https://www.nhtsa.gov/recalls). By 2026, most have been done, and the biggest ones are one-part swaps, not structural surgery. A recall that has been completed is not a mark against a used van. It is maintenance the seller's era paid for." },
      { "type": "h2", "heading": "What about a COVID-era Class C, or a trailer?", "text": "A Class C deserves a separate sentence because its risk profile is genuinely different from a van's: behind an automotive cab sits an entire plant-built house, walls, roof, and often slide-outs, which is where rushed construction does its damage and where water gets in. That is an argument for inspecting a C harder, not for a proven verdict against it, and the market rendered no verdict either: in [J.D. Power's](https://www.jdpower.com/rvs) 2023 year-end figures, Class C values actually rose 1.3 percent while standard hitch trailers fell 4.0 percent and fifth wheels fell 2.5 percent. For trailers, especially high-volume fifth wheels from the peak window, the caution is earned, and at least one NRVIA-certified inspector quoted by RVtravel advises that his recommended used years for Grand Design fifth wheels stop at 2020. Read that quote carefully when you meet it elsewhere: it is a judgment about one brand of fifth wheel, not about vans, and it is routinely recycled as if it covered everything with wheels." },
      { "type": "h2", "heading": "How do you buy a COVID-era van safely?", "text": "The protocol matters more than the model year. In order:" },
      { "type": "ol", "items": ["Run the VIN before you visit. Check recall status at nhtsa.gov. Open recalls are not a dealbreaker, they are free repairs, but an owner who never bothered tells you something about the van's life.", "Confirm the build month, not just the model year. A van built in March 2021 and one built in November 2021 lived through different factories. The label is on the door jamb.", "Hire a certified inspector. An [NRVIA](https://nrvia.org) inspection runs a few hundred dollars and tests what actually kills used RVs: water intrusion and prior water damage, roof and sealant condition, LP system leak testing, electrical, tire age by DOT date code, and the systems underneath. Weight the water and sealant checks heaviest on any 2021 to 2022 build of anything; sealing failures are the most repeated complaint of the era.", "Ask for the service records, and read them as the van's biography. The best COVID-era buy is the van whose first owner worked the punch list under warranty. That debugging is done, documented, and already paid for. A 2021 van with a fat folder beats a 2019 van with none.", "Price it against the corrected market, not the seller's receipt. Pandemic buyers paid peak prices with limited supply, and lender commentary since has documented their negative equity hangover. Their 2021 purchase price is not evidence of your 2026 value. Check current values for the model in our [comparison tool](/compare) and across the [full market index](/market).", "Walk away from the era's real red flags: water staining or soft floors, musty smells, delamination, a seller who cannot produce records, or open safety recalls the seller refuses to have completed before sale. Those are not COVID problems. They are this-van problems, and they exist in every model year."] },
      { "type": "h2", "heading": "So, is it wise to buy a COVID-era used van?", "text": "Yes, with the protocol, and the reasoning is almost unfair in the buyer's favor. The era's documented sins concentrate in towables. The van-specific defects are dominated by supplier parts that carry free, verifiable fixes. The production peak for vans came late and small. The first owner absorbed the steepest depreciation in RV history and, in the good examples, the entire warranty punch list. What is left is the largest pool of used Class B vans ever to exist, priced in a corrected market, every one of them individually inspectable. The vans to avoid are not a model year. They are the vans, from any year, with water damage, no records and an evasive seller. If you are earlier in the journey than this, start with the [Class B buying guide](/blog/class-b-van-buying-guide), take the [match quiz](/find-my-van) to narrow the field, and if you want proof that a well-built van outlasts eras entirely, read how a [2013 Sportsmobile](/blog/sportsmobile-review) is doing after thirteen years." },
      { "type": "faq-group", "faqs": [{"question": "What years are considered COVID-era RVs?", "answer": "Units built roughly from June 2020 through December 2022, sold as 2021 to 2023 models. The highest-risk window, by labor data and owner reporting, is builds from the second half of 2021 through the first half of 2022. Check the build month on the manufacturer's door jamb label rather than trusting the model year."}, {"question": "Are COVID-era Class B vans less reliable than other years?", "answer": "There is no dataset that shows that. No public source reports defect or warranty rates by model year, and the documented Class B recalls of the era are dominated by supplier components (Suburban cooktops, Cummins generators, Carefree awnings, Enerco LP fittings) rather than conversion workmanship. The quantified quality spike of the era, NHTSA frame complaints and investigation PE24029, concerns Grand Design fifth wheel trailers."}, {"question": "How do I check if a used van's recalls have been completed?", "answer": "Enter the VIN at [nhtsa.gov/recalls](https://www.nhtsa.gov/recalls). It lists every open recall for that specific vehicle. Remedies are free at a dealer, and a seller or dealer can print the completion history. The major COVID-era van recalls (cooktop burner tubes, generator fuel hose, awning gearbox, LP fittings) are single-part replacements."}, {"question": "Should I get a used COVID-era van inspected?", "answer": "Yes, and you should inspect any used van this way. An [NRVIA-certified inspection](https://nrvia.org) costs a few hundred dollars and covers water intrusion and prior damage, roof and sealant condition, LP leak testing, electrical systems, and tire age by DOT code. On a 2021 to 2022 build, weight the water intrusion and sealant findings most heavily."}, {"question": "Are COVID-era vans cheaper than other used vans?", "answer": "They are cheaper than they were, because the whole market corrected after 2022 and pandemic buyers had paid peak prices. J.D. Power's 2023 figures show the correction hit trailers hardest (standard hitch down 4.0 percent) while motorhome values moved least. No valuation source applies a specific quality discount to 2021 to 2022 vans, so the discount a buyer captures is ordinary depreciation, which the first owner already absorbed."}, {"question": "Is a COVID-era Class C riskier than a COVID-era Class B?", "answer": "Its risk sits in a different place. A Class C's house, walls, roof and slide-outs, is entirely plant-built, which is where rushed construction causes the most harm, so inspection matters even more. But there is no Class B versus Class C defect dataset, and Class C values rose 1.3 percent in J.D. Power's 2023 figures. Era is a weaker signal than condition and records for both."}] },
    ],
    relatedSlugs: ["class-b-van-buying-guide", "winnebago-boldt-review", "sportsmobile-review"],
  },
};
