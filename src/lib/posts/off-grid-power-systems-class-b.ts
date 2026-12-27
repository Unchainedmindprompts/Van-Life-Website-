import type { PostContent } from "../post-types";

export const article_offGridPowerSystemsClassB: PostContent = {
  "slug": "off-grid-power-systems-class-b",
  "intro": "Nothing ends an off-grid Class B trip faster—or generates more misleading brochure claims—than the house electrical system. Ten years ago, camper van electrical math was simple because expectations were modest: two Group 27 or Group 31 lead-acid batteries ran LED puck lights, a 12V water pump, a furnace fan, and a small compressor fridge. Today, Class B buyers expect to run air conditioning on a humid 95°F afternoon without a campsite pedestal, boil water on an induction cooktop, power a Starlink dish for eight hours of video calls, and camp below freezing without damaging five figures of lithium cells. Across our verified 19-model steel Class B ledger, standard house power ranges by more than **8-to-1 in usable energy**: from dual Group 31 AGM batteries (~1.2 to 1.4 kWh usable) on entry Ram ProMaster models up to `16.8 kWh` `51V` Lithionics lithium banks on the [Remote Vans Friday](/models/remote-vans-friday), [Remote Vans Oasis](/models/remote-vans-oasis), [Remote Vans Aegis](/models/remote-vans-aegis), and [Grech Terreno](/models/grech-terreno)—while van-sized R-15 composite AWD crossovers from [AEONrv](/brands/aeonrv) pair `5.12 to 15.36 kWh` of in-cabin `24V` Victron NG lithium and `800W–1,200W` of rigid solar with a thermal-bridge-free shell and quiet `-13°F` inverter heat pump that dramatically cut hourly climate watt-hour draw ([see our AEONrv thermal & energy-efficiency guide](/blog/aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper)). Here is the complete owner-level engineering breakdown so you never buy an undersized bank.",
  "relatedSlugs": [
    "aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper",
    "remote-vans-review",
    "best-class-b-vans-for-winter",
    "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    "winnebago-boldt-review"
  ],
  "blocks": [
    {
      "type": "callout",
      "text": "Unit conversion shortcut (`Ah` vs. `kWh`): Manufacturers mix amp-hours (`Ah`) and kilowatt-hours (`kWh`) on spec sheets, making apples-to-apples comparison tricky unless you know the nominal bus voltage (`Watt-hours = Volts × Amp-hours`). A `100 Ah` `12.8V` LiFePO4 battery holds `1,280 Wh` (`1.28 kWh`), so a `320 Ah` `12.8V` lithium bank (like pre-2024.5 used Revels or the base [Winnebago EKKO 22A](/models/winnebago-ekko-22a)) stores roughly `4.1 kWh`. By contrast, Winnebago's current `8.4 kWh` `51.2V` Power MAX Lithionics pack ([Winnebago Revel](/models/winnebago-revel)) doubles that energy (`165 Ah` at `51.2V`), and a `16.8 kWh` `51.2V` Lithionics bank ([Remote Vans](/models/remote-vans-friday) / [Grech Terreno](/models/grech-terreno)) stores over **four times** as much total energy (`~328 Ah` at `51.2V`, equivalent to `~1,312 Ah` at `12.8V`)!"
    },
    {
      "type": "table",
      "caption": "Verified House Battery, Inverter, Solar & Alternator Benchmarks Across All 19 Verified Class B Models",
      "headers": [
        "Model",
        "Standard House Battery",
        "Inverter Rating",
        "Solar & Alternator Charging",
        "Cold-Weather Battery Note"
      ],
      "rows": [
        [
          "[Remote Vans Friday](/models/remote-vans-friday) ($194,900)",
          "16.8 kWh 51V Lithionics NEVERDIE lithium (100% usable)",
          "3,000W inverter/charger (5,500W boost)",
          "48V 100A Lithionics generator alternator + 200W roof solar",
          "5-yr / 2,000-cycle Lithionics warranty · Nomadic X2 48V A/C"
        ],
        [
          "[Remote Vans Oasis](/models/remote-vans-oasis) ($224,900)",
          "16.8 kWh 51V Lithionics NEVERDIE lithium (100% usable)",
          "3,000W inverter/charger (5,500W boost)",
          "48V 100A Lithionics generator alternator + 200W roof solar",
          "5-yr / 2,000-cycle Lithionics warranty · Nomadic X3 48V A/C"
        ],
        [
          "[Remote Vans Aegis](/models/remote-vans-aegis) ($247,900)",
          "16.8 kWh 51V Lithionics NEVERDIE lithium (100% usable)",
          "3,000W inverter/charger (5,500W boost)",
          "48V 100A Lithionics generator alternator + 200W roof solar",
          "5-yr / 2,000-cycle Lithionics warranty · Nomadic X3 48V A/C"
        ],
        [
          "[Grech Terreno](/models/grech-terreno) ($290,400+)",
          "16.8 kWh 51V Lithionics lithium-ion (generator replacement)",
          "3,000W Victron inverter/charger",
          "High-output alternator charging + rooftop solar",
          "Four-season heated-tank coach · Timberline diesel hydronic"
        ],
        [
          "[Airstream Interstate 24GLX](/models/airstream-interstate-24glx) (~$312,600)",
          "10.3 kWh deep-cycle lithium (17.2 kWh Advanced Power Plus optional)",
          "3,000W Xantrex pure sine inverter",
          "400W rooftop solar + chassis charging",
          "Built-in internal battery heater standard"
        ],
        [
          "[Remote Vans T-45](/models/remote-vans-t45) ($174,900)",
          "8.4 kWh 51V Lithionics NEVERDIE lithium",
          "3,000W inverter/charger (5,500W boost)",
          "48V 100A Lithionics generator alternator + 200W roof solar",
          "Lowest-priced 51V Sprinter AWD · Nomadic X2 48V A/C"
        ],
        [
          "[Grand Design Lineage Series VT](/models/grand-design-lineage-vt) ($208,813+)",
          "8.4 kWh 51V Lithionics lithium (8,448 Wh)",
          "3,000W Lithionics pure sine wave inverter",
          "Dedicated 51V alternator charging + Merlin rooftop solar",
          "Heated 51V lithium + 20,000 BTU under-chassis split A/C"
        ],
        [
          "[Storyteller Overland MODE](/models/storyteller-overland-mode) ($192,206)",
          "8.4 kWh M-Power lithium system (Lithionics)",
          "3,000W high-capacity inverter",
          "High-output auxiliary alternator + roof solar",
          "5-yr M-Power battery warranty · Four-season cabin design"
        ],
        [
          "[Winnebago Travato](/models/winnebago-travato) (~$183,783 dealer)",
          "8.4 kWh Lithionics lithium (Winnebago Power Max; 2nd pack optional)",
          "3,600W pure sine (7,200W surge) EcoFlow Power Hub Pro",
          "Alternator + 245W solar integration via 5-in-1 hub",
          "Extended-season Truma Combi G Comfort Plus"
        ],
        [
          "[Winnebago Revel](/models/winnebago-revel) ($261,808+ MSRP)",
          "8.4 kWh 51.2V Power MAX Lithionics lithium (16.8 kWh optional)",
          "3,600W pure sine (7,200W surge) Winnebago x EcoFlow Power Hub Pro",
          "Dual-alternator charging + 210W MPPT solar",
          "Heated Lithionics pack · Hydronic heating · 35 gal interior fresh tank"
        ],
        [
          "[Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22) ($207,995+)",
          "460Ah Eco-Ion self-heating LiFePO4 (~5.9 kWh)",
          "3,000W Xantrex Freedom XC Pro inverter/charger",
          "300W rooftop solar w/ MPPT + chassis alternator charging",
          "Self-heating Eco-Ion lithium standard · 5-yr/60k-mi coach warranty"
        ],
        [
          "[Thor Palladium](/models/thor-palladium) ($189,560+)",
          "400Ah 12V Re(Li)able lithium (~5.1 kWh)",
          "3,000W pure sine wave inverter",
          "200W rooftop solar w/ MPPT + alternator charging",
          "Timberline hydronic heat + heated holding tanks"
        ],
        [
          "[Coachmen Nova](/models/coachmen-nova) (~$178,801 dealer)",
          "345 Ah AGM standard (three 115 Ah Group 31 AGM)",
          "2,000W Xantrex inverter w/ Auto Gen Start",
          "220W standard solar (+190W on optional pop-top)",
          "AGM tolerates cold charging better than unheated LiFePO4, at 50% usable depth"
        ],
        [
          "[Coachmen Galleria](/models/coachmen-galleria) (~$236,822 dealer)",
          "330 Ah AGM standard (optional 640 Ah Lithionics lithium deletes gen)",
          "2,000W Victron standard (3,000W on lithium option)",
          "330W solar (3×110W); 2nd alternator included w/ 640 Ah lithium option",
          "Optional 640 Ah Lithionics pack includes internal battery heater"
        ],
        [
          "[Coachmen Beyond](/models/coachmen-beyond) (~$215,000 dealer)",
          "Dual AGM w/ Onan generator std (optional Li3 640Ah ~8.2 kWh Lithionics)",
          "2,000W Xantrex std (3,000W Victron w/ Li3 lithium option)",
          "220W–330W rooftop solar; high-output charging on Li3 option",
          "12V tank heating pads std · Verify Li3 option on build sheet"
        ],
        [
          "[Entegra Coach Expanse](/models/entegra-expanse) (~$213,713 dealer)",
          "Dual 12V AGM standard (optional 48V smart lithium package on 21T)",
          "2,000W–3,000W pure sine inverter + 2,800W Onan gas gen (21B)",
          "200W rooftop solar + chassis charging",
          "12V heated tank pads std · Optional 21T adds 48V A/C & lithium"
        ],
        [
          "[Winnebago Solis](/models/winnebago-solis) ($156,254 59P)",
          "2 deep-cycle Group 31 AGM standard (optional 5 kWh EcoFlow Power Kit Pro)",
          "No standard inverter published (3,600W w/ optional EcoFlow kit)",
          "190W–220W solar (59PX adds gas generator)",
          "Budget for the 5 kWh EcoFlow lithium option if boondocking off-grid"
        ],
        [
          "[Thor Sequence](/models/thor-sequence) ($151,060) & [Tellaro](/models/thor-tellaro) ($140,560)",
          "2 Group 31 AGM house batteries standard (optional 400 Ah Re(Li)able lithium)",
          "1,000W standard (3,000W w/ optional Re(Li)able pack)",
          "200W solar + 2,800W Onan gas generator standard",
          "Base relies on 2,800W gas generator for rooftop A/C & microwave"
        ]
      ]
    },
    {
      "type": "h2",
      "heading": "12V vs. 48V / 51.2V architecture: why flagship vans left 12 volts behind",
      "text": "Look at the top rows of our verified ledger table—[Remote Vans Friday](/models/remote-vans-friday), [Remote Vans Oasis](/models/remote-vans-oasis), [Remote Vans Aegis](/models/remote-vans-aegis), and [Grech Terreno](/models/grech-terreno) at `16.8 kWh`, plus `8.4 kWh` `51V` architectures on the [Remote Vans T-45](/models/remote-vans-t45), [Grand Design Lineage Series VT](/models/grand-design-lineage-vt), and [Winnebago Revel](/models/winnebago-revel). All of them run **`48V` nominal (`51.2V` LiFePO4)** primary house buses rather than traditional `12V` (`12.8V`) banks. Basic Ohm's Law (`Amps = Watts ÷ Volts`, and resistive heat loss `P = I²R`) explains why. Pulling `3,000 watts` simultaneously for an induction burner and a hair dryer or microwave across a `12V` battery bank draws **`250 amps` of continuous DC current**, requiring wrist-thick `4/0 AWG` copper welding cables, massive busbars, heavy fusing, and significant inverter thermal throttling. Raise the battery voltage fourfold to `51.2V` and that exact same `3,000-watt` load pulls under **`60 amps`**, slashing resistive heat losses by a factor of sixteen (`1/16`), shrinking cable weight, and allowing native `48V` DC rooftop air conditioners (such as the Nomadic Cooling X2 and X3 units on Remote Vans) to run overnight without DC-to-120V-AC inverter conversion losses."
    },
    {
      "type": "p",
      "text": "Does a `12V` lithium system still make sense? Absolutely—for moderate loads (`<= 2,000W` inverter) and long-term DIY serviceability. Standard `12V` Victron or Lithionics architectures step directly into lights, water pumps, Maxxair fans, and furnaces with zero `48V-to-12V` DC-DC buck converter single-point-of-failure risk. If your priority is thirteen-year field repairability anywhere in North America (like my own [Sportsmobile Sprinter](/blog/sportsmobile-review)), a clean `12V` or `24V` modular Victron system is trivial for any marine or RV technician to diagnose; if your priority is silent multi-night off-grid air conditioning, `48V/51.2V` wins hands down."
    },
    {
      "type": "h2",
      "heading": "Alternator charging vs. rooftop solar: the math dealers never do out loud",
      "text": "Walk onto an RV lot and a salesperson will point at a single `190W` or `200W` roof solar panel and tell you the van 'charges itself off the sun.' Let's run the honest watt-hour math. A flat-mounted `200W` roof panel shaded partially by a rooftop A/C shroud, Maxxair vent, or pine trees realistically harvests **4 to 4.5 peak sun-hours** on a clear summer day—roughly **`700 to 900 watt-hours` (`0.7 to 0.9 kWh`) per day**, and as little as `150 to 300 Wh` on a cloudy November afternoon in the Pacific Northwest. That `800 Wh` daily solar harvest barely covers a 12V compressor refrigerator (`~500–700 Wh/day`) and a Starlink dish (`~45–75W × 8 hours = 360–600 Wh/day`)! Now turn on a rooftop air conditioner pulling `1,100 to 1,600 watts`: **one single hour of A/C burns an entire sunny day's output from a 200W solar panel.**"
    },
    {
      "type": "p",
      "text": "That is why **dedicated auxiliary alternator charging** is the true engine of modern off-grid Class B vans. Look at the [Remote Vans Friday](/models/remote-vans-friday) and [Aegis](/models/remote-vans-aegis): Remote Vans fits only `200W` of roof solar alongside its massive `16.8 kWh` battery, because its under-hood **`48V 100A` Lithionics generator alternator** pumps roughly **`4,800 to 5,100 watts`** into the house bank while you drive! Thirty minutes of driving to a trailhead or grocery store replaces **five times more energy** than a 200W solar panel makes all day. The [Winnebago Revel](/models/winnebago-revel), [Storyteller MODE](/models/storyteller-overland-mode), and lithium-optioned [Coachmen Galleria](/models/coachmen-galleria) use the same second-alternator strategy. Roof solar (`200W–400W`, such as the `400W` array on the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx)) is wonderful as a silent storage maintainer and fridge offsetter, while high-amp alternator charging (or an onboard gas generator on AGM-equipped [Thor Sequence](/models/thor-sequence) / [Tellaro](/models/thor-tellaro) builds) refills heavy A/C and cooking deficits."
    },
    {
      "type": "h2",
      "heading": "30-Amp TT-30 vs. 50-Amp NEMA 14-50 shore power & home garage charging",
      "text": "Almost every Class B camper van—from a $140,560 [Thor Tellaro](/models/thor-tellaro) to a $290,400 [Grech Terreno](/models/grech-terreno)—uses a **`30-amp`, `120-volt` single-leg shore power inlet** (`NEMA TT-30P` RV plug), delivering a theoretical maximum of **`3,600 watts`** (`30A × 120V`, or `2,880W` continuous at the NEC 80% derating rule). When plugged into a standard household `15A` garage outlet (`1,800W` peak / `1,440W` continuous) via a 15A-to-30A puck adapter, you must dial down your multi-stage inverter/charger's AC input current limit (for example, setting a Victron MultiPlus input limit to `11–12A`) so your battery charger + rooftop A/C do not trip the household breaker."
    },
    {
      "type": "p",
      "text": "What if your home RV shop or campground pedestal has a **`50-amp`, `125/250V` `NEMA 14-50R`** four-prong receptacle? Never force-wire a 240V leg into a 120V Class B inlet! Instead, use a **UL-listed `50A` `NEMA 14-50P` male to `30A` `125V` `NEMA TT-30R` female RV dogbone adapter**, which taps one `120V` hot leg, neutral, and ground cleanly so your Class B's `30A` shore charger can pull its full rated bulk charge while pre-cooling the fridge and cabin before departure. We show our exact shop receptacle setup in our [Class B RV garage height, depth & 50A shore-power guide](/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth)."
    },
    {
      "type": "h2",
      "heading": "Sub-freezing LiFePO4 physics: why cold lithium batteries refuse a charge",
      "text": "Lithium iron phosphate (`LiFePO4`) dominates AGM on usable depth of discharge (`80–100%` vs. `50%`), weight, and cycle life (`2,000–5,000` cycles vs. `300–500`), with one critical electrochemical rule every winter camper must respect: **you can safely discharge a LiFePO4 battery below freezing (typically down to `-4°F` / `-20°C`), but you must NEVER charge LiFePO4 cells when their internal core temperature is below `32°F` (`0°C`).** Forcing charge current into frozen LiFePO4 anode graphite causes permanent metallic lithium plating, permanently slashing capacity and risking internal cell shorts."
    },
    {
      "type": "p",
      "text": "Every reputable UL-listed RV lithium BMS (Lithionics NEVERDIE, Victron, Battle Born, EcoFlow) enforces an automatic **low-temperature charge lockout** right around `32°F–35°F`. If your van sits cold-soaked at a 15°F ski-area parking lot without internal battery heating, starting the engine or plugging into shore power will deliver **zero charge** until cabin heat or internal warming pads bring the cells back above freezing! That is why our [winter Class B guide](/blog/best-class-b-vans-for-winter) highlights built-in internal battery heaters on models like the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx) and the optional 640 Ah Lithionics package on the [Coachmen Galleria](/models/coachmen-galleria), why cabin-mounted batteries stay warmer than under-chassis trays, and why storing your van inside a `45–55°F` mini-split conditioned bay over winter protects battery longevity. Even better, placing a 24V Victron Energy NG bank inside a thermal-bridge-free average R-15 composite envelope paired with a `-13°F` inverter mini-split—as engineered on the van-sized [AEONrv](/models/aeonrv) and [AEONrv EXT](/models/aeonrv-ext)—eliminates parasitic 12V pad drain in winter and slashes off-grid A/C watt-hour consumption in 105°F+ desert heat ([see our full AEONrv thermal and energy-efficiency breakdown](/blog/aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper))."
    },
    {
      "type": "h2",
      "heading": "How much battery do you actually need? Three real-world buyer tiers",
      "text": "Match your daily watt-hour appetite to the verified pool before shopping stickers in our [side-by-side comparison tool](/compare) or [11-question match quiz](/find-my-van):"
    },
    {
      "type": "ul",
      "heading": "Right-sizing your Class B electrical spec",
      "items": [
        "Tier 1 — Campground & Fair-Weather Weekend Road Trippers (`Dual AGM` or `2–4 kWh` lithium): Base [Thor Tellaro](/models/thor-tellaro), [Thor Sequence](/models/thor-sequence), [Winnebago Solis 59P](/models/winnebago-solis), [Coachmen Nova](/models/coachmen-nova), [Entegra Expanse](/models/entegra-expanse) (base 21B), [Coachmen Beyond](/models/coachmen-beyond) (base AGM), and [Coachmen Galleria](/models/coachmen-galleria) (base AGM) work fine if you plug into 30A shore pedestals at night and only run lights, water pump, furnace fan, phones, and fridge between stops—relying on the onboard generator for brief afternoon A/C.",
        "Tier 2 — All-Season Boondockers & Overnight Off-Grid A/C (`5.1 kWh` to `10.3 kWh` lithium + high-output charging): [Thor Palladium](/models/thor-palladium) (`~5.1 kWh`), [Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22) (`~5.9 kWh` self-heating), [Remote Vans T-45](/models/remote-vans-t45) (`8.4 kWh` 51V), [Grand Design Lineage Series VT](/models/grand-design-lineage-vt) (`8.4 kWh` 51V; see [Revel vs. Lineage VT](/compare/winnebago-revel-vs-grand-design-lineage-vt)), [Winnebago Revel](/models/winnebago-revel) (`8.4 kWh` Power MAX, expandable to `16.8 kWh`), [Storyteller MODE](/models/storyteller-overland-mode) (`8.4 kWh`), [Winnebago Travato](/models/winnebago-travato) (`8.4 kWh`), and [Airstream Interstate 24GLX](/models/airstream-interstate-24glx) (`10.3 kWh`) comfortably power Starlink, induction cooking, diesel/gas hydronic heat, and 5–8 hours of evening/overnight A/C cooling.",
        "Tier 3 — Full-Time Remote Workers, Pet Owners & Multi-Night Off-Grid A/C (`16.8 kWh` `51V` Lithionics + `48V` alternator): [Remote Vans Friday](/models/remote-vans-friday), [Remote Vans Oasis](/models/remote-vans-oasis), [Remote Vans Aegis](/models/remote-vans-aegis), and [Grech Terreno](/models/grech-terreno) (plus the `17.2 kWh` option on Interstate 24GLX or custom [Sportsmobile](/blog/sportsmobile-vs-factory-class-b) banks up to `1,600 Ah`) deliver generator-free overnight air conditioning and full-workday Starlink redundancy—worked out hour by hour in our [Best Camper Vans for Remote Work (Starlink & 51V Math) guide](/blog/best-camper-vans-for-remote-work-starlink-lithium-desks)."
      ]
    },
    {
      "type": "h2",
      "heading": "Plug-and-play & modular aftermarket van power kits compared (EcoFlow Gen 2, BLUETTI RV5, Victron, Epoch & Battle Born)",
      "text": "Building a custom Sprinter or Transit—or upgrading an older 12V AGM Class B like a Solis, Sequence, Tellaro, or Sportsmobile? The table below summarizes the six verified aftermarket electrical architectures from our full [48V & 12V Off-Grid Power Kits Ledger & A/C Sizer](/systems/off-grid-power-kits), where you can run interactive cooling/induction load math and inspect each kit's honest serviceability tradeoffs."
    },
    {
      "type": "table",
      "caption": "Verified Aftermarket 48V & 12V Van Power Kits ([Open Full Ledger & Sizer](/systems/off-grid-power-kits))",
      "headers": [
        "Power Kit",
        "Voltage & Usable kWh",
        "Continuous Inverter",
        "Alternator / Solar Max",
        "Street Price Band",
        "Best Fit"
      ],
      "rows": [
        [
          "[EcoFlow Power Kit Gen 2 (5kWh)](/systems/off-grid-power-kits#ecoflow-power-kit-5kwh-gen2)",
          "48V · 5.0 kWh (to 15 kWh)",
          "4,000W (5kVA)",
          "1,000W std (6,000W aux alt) / 4,800W solar",
          "$5,200–$6,499",
          "Clean plug-and-play 48V van builds"
        ],
        [
          "[EcoFlow Power Kit Gen 2 (15kWh)](/systems/off-grid-power-kits#ecoflow-power-kit-15kwh-gen2)",
          "48V · 15.0 kWh (3×5kWh)",
          "4,000W (5kVA)",
          "Up to 6,000W aux alt / 4,800W solar",
          "$11,800–$14,999",
          "Multi-night off-grid 48V A/C + induction"
        ],
        [
          "[BLUETTI RV5 48V (5.12kWh)](/systems/off-grid-power-kits#bluetti-rv5-5kwh-48v)",
          "48V · 5.12 kWh B4810",
          "5,000W (10kW surge)",
          "1,200W DC-DC / 1,800W solar (50V Voc cap)",
          "$3,299–$4,499",
          "Best $/kWh plug-and-play 48V hub"
        ],
        [
          "[Victron MultiPlus-II 48V + Epoch 100Ah](/systems/off-grid-power-kits#victron-multiplus-ii-48v-epoch-bundle)",
          "48V · 5.12 kWh (to 15.36 kWh)",
          "3,000VA (~2,400W) PowerAssist",
          "4,800W+ aux alt / 2,000W+ MPPT",
          "$4,200–$6,400",
          "Worldwide field-serviceable modular builds"
        ],
        [
          "[Epoch 12V 460Ah + Victron 12/3000](/systems/off-grid-power-kits#epoch-12v-460ah-victron-upgrade)",
          "12V · 5.89 kWh single block",
          "3,000VA (~2,400W)",
          "700W Orion XS 50A / 700W MPPT",
          "$3,600–$4,800",
          "Existing 12V AGM Class B lithium retrofits"
        ],
        [
          "[Battle Born GC3 270Ah Heated](/systems/off-grid-power-kits#battle-born-gc3-270ah-heated)",
          "12V · 3.45 kWh per GC3",
          "Pairs w/ 2kW–3kW RV inverter",
          "700W DC-DC / 600W MPPT",
          "$2,299–$2,599 (battery)",
          "Low-profile under-bench & US 10-yr warranty"
        ]
      ]
    },
    {
      "type": "faq-group",
      "faqs": [
        {
          "question": "Which Class B camper vans have the largest factory lithium battery?",
          "answer": "In our 19-model verified Class B pool, four verified Sprinter models tie for the largest standard house bank at 16.8 kWh (51V Lithionics lithium): the Remote Vans Friday ($194,900 direct), Remote Vans Oasis ($224,900 direct), Remote Vans Aegis ($247,900 direct), and Grech Terreno ($290,400+ MSRP). The Airstream Interstate 24GLX comes standard with 10.3 kWh and offers an optional 17.2 kWh Advanced Power Plus upgrade, Winnebago Revel (8.4 kWh base) offers a second Power MAX pack to reach 16.8 kWh, and Sportsmobile offers custom lithium banks up to 1,600 Ah."
        },
        {
          "question": "Can you run a Class B van air conditioner all night off lithium batteries?",
          "answer": "Yes, if the bank holds roughly 8.4 kWh to 16.8 kWh of usable lithium and pairs with an efficient DC inverter-driven air conditioner (such as a 48V Nomadic Cooling unit). Overnight A/C draw typically consumes 4 to 8 kWh over 8 hours depending on outside humidity, insulation, and thermostat setpoint—meaning a 16.8 kWh bank handles full nights easily, whereas a dual-AGM (~1.2 kWh usable) bank cannot run A/C without shore power or a generator."
        },
        {
          "question": "Is 200W of rooftop solar enough to recharge a Class B camper van?",
          "answer": "A 200W roof panel harvests roughly 700 to 900 watt-hours on a clear summer day—enough to offset a 12V refrigerator and LED lights during storage or mild camping, but nowhere near enough to replenish rooftop A/C, induction cooking, or all-day Starlink use. Dedicated high-output second alternators (delivering 3,000W to 5,000W while driving) do the heavy off-grid recharging."
        },
        {
          "question": "What happens to Class B lithium batteries below 32°F (0°C)?",
          "answer": "LiFePO4 batteries can safely power appliances below freezing, but their Battery Management System (BMS) blocks incoming charging below roughly 32 to 35 degrees Fahrenheit internal cell temperature to prevent permanent lithium plating damage. Cold-climate vans solve this with built-in internal battery heaters (standard on Airstream Interstate 24GLX, Winnebago Revel Power MAX, Grand Design Lineage Series VT, and Pleasure-Way Ontour 2.2 Eco-Ion, and included with the optional 640 Ah Lithionics package on Coachmen Galleria) or by mounting the bank inside the heated living envelope."
        },
        {
          "question": "Can I plug a 30-amp Class B van into a 50-amp NEMA 14-50 RV outlet?",
          "answer": "Yes, using a UL-listed 50A NEMA 14-50P male to 30A 125V NEMA TT-30R female RV dogbone adapter. The adapter safely connects a single 120V hot leg, neutral, and ground to your van's 30A shore cord, letting your onboard inverter/charger pull its full 30A (up to 3,600W peak / 2,880W continuous) charge rate."
        }
      ]
    }
  ]
};
