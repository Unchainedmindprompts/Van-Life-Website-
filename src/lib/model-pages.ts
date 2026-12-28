import {
  FACT_LEDGERS_BY_SLUG,
  type FactAttribute,
  type FactLedger,
} from "./fact-ledgers";

export type { FactAttribute, FactLedger };

/**
 * Model pages: the /models/<slug> guides. Display specs come from
 * src/lib/vans.ts (the comparison pool) and the fact ledger in
 * /data/facts/<slug>.json; this registry holds only the editorial layer:
 * the answer-first intro, who-it-is-for copy, FAQs and related reading.
 *
 * A model gets a page when an entry exists here. The market index links
 * to /models/<slug> for exactly the slugs in MODEL_PAGE_SLUGS, and the
 * sitemap is generated from the same list.
 */

export interface ModelPageContent {
  slug: string;
  /** Short line under the H1, e.g. model year + one-line identity. */
  tagline: string;
  /** Answer-first summary, rendered in the intro block. Plain text. */
  intro: string;
  /** Who-it-is-for paragraphs; bestFor bullets come from vans.ts. */
  whoFor: string[];
  /** The price story, in the site's voice. [label](url) links supported. */
  priceStory: string;
  faqs: { question: string; answer: string }[];
  /** Blog slugs for the Keep Reading cards. */
  relatedSlugs: string[];
  ledger: FactLedger;
  /** Date the ledger figures were last re-verified against the manufacturer. */
  verifiedDate: string;
}

export const modelPages: ModelPageContent[] = [
  {
    slug: "winnebago-revel",
    tagline: "2026 · AWD Sprinter adventure van · 44E floor plan",
    intro:
      "The Winnebago Revel is the benchmark factory adventure van: a Class B camper on the all-wheel-drive Mercedes-Benz Sprinter 144 chassis, with a power lift bed over a gear garage, a wet bath with a swiveling cassette toilet, 8.4 kWh Power MAX lithium, and hydronic heat. Winnebago lists the 2026 Revel 44E from $261,808 base MSRP before options (with dealer lot prices regularly discounting well below sticker). Current 44E builds carry a custom-molded 35-gallon internal fresh water tank standard (up from 21 gallons on pre-2024.5 Revels), built for two people who would rather be at a trailhead than in a campground.",
    whoFor: [
      "The Revel is the factory answer to the custom adventure build: Sprinter AWD, diesel torque, a bed that lifts out of the way so bikes and boards live inside, and a dealer network behind it. If your trips start where the pavement gets vague and you boondock more than you plug in, this is the van the rest of the segment is measured against.",
      "It is a two-person van. The 144-inch interior is compact, the 35-gallon fresh tank drains into a smaller 21-gallon gray tank (so plan on dumping gray or rinsing gear outside on multi-day boondocks), and the published MSRP is steep unless negotiated. Buyers who travel as a pair and prioritize where the van can go over cabin sprawl will feel right at home.",
    ],
    priceStory:
      "Winnebago publishes a $261,808 starting MSRP for the current MY2026 Power MAX Revel 44E on winnebago.com/models/revel-series/revel, base before options, tax, title, license and delivery (superseding a legacy Winnebago PROD670 query page that still carried the pre-redesign $223,495 figure; sibling Revel Sport models occupy the lower entry band with a 24-gallon fresh tank). In practice, nationwide Winnebago dealers frequently discount in-stock Revels $40,000 to $65,000+ below window-sticker MSRP. Its ProMaster sibling, the [Winnebago Travato](/models/winnebago-travato), starts around a dealer-listed $183,783 and trades all-wheel drive and diesel for pavement manners and lower cost.",
    faqs: [
      {
        question: "How much does the 2026 Winnebago Revel cost?",
        answer:
          "Winnebago publishes a starting MSRP of $261,808 for the current Power MAX Revel 44E on winnebago.com/models/revel-series/revel before options, freight, and taxes (while advertised dealer lot sale prices regularly discount heavily below MSRP, and the stripped sibling Revel Sport starts lower). An older Winnebago legacy PROD670 query page previously displayed the pre-redesign $223,495 MSRP, documented in our fact ledger.",
      },
      {
        question: "How much fresh water does the Winnebago Revel hold?",
        answer:
          "35 gallons standard on the current redesigned MY2025–2026 Revel 44E (paired with a 21-gallon insulated gray tank and 5-gallon cassette toilet), thanks to an updated in-house molded wheel-well tank on winnebago.com/models/revel-series/revel. Note two useful caveats: pre-2024.5 used Revel 44Es carry 21 gallons of fresh water (a figure that lingered on an older Winnebago legacy spec URL), and the sibling Revel Sport carries 24 gallons.",
      },
      {
        question: "Does the Winnebago Revel have a bathroom?",
        answer:
          "Yes. A 31 by 26 inch wet bath with a swiveling cassette toilet (5-gallon cassette) and a flexible showerhead, per Winnebago's specifications for the 44E.",
      },
      {
        question: "How many people can sleep in a Winnebago Revel?",
        answer:
          "Winnebago does not publish a sleeping capacity for the Revel. Dealer spec sheets list two, in the power lift bed, and Winnebago offers an optional front cab air mattress that adds a third berth.",
      },
      {
        question: "Is the Winnebago Revel a four-season van?",
        answer:
          "It is equipped for cold weather: hydronic heating, an insulated gray water tank, dual-pane windows and a factory winterization package. But Winnebago's own guidance recommends following its winterization procedures in freezing conditions, so we rate it extended season rather than true four-season.",
      },
    ],
    relatedSlugs: [
      "remote-vans-vs-winnebago-revel-vs-storyteller-mode",
      "premier-camper-van-system-builders-vs-mass-market-rv-quality",
      "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
      "revel-vs-travato",
      "best-class-b-vans-for-winter",
      "4x4-van-is-it-worth-it",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["winnebago-revel"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "winnebago-travato",
    tagline: "2026 · Ram ProMaster road-trip van · 59G, 59GL, 59K and 59KL floor plans",
    intro:
      "The Winnebago Travato is the factory benchmark on the Ram ProMaster and is widely described as North America's best-selling camper van: a 21-foot Class B with front-wheel drive and a 3.6L V6 gasoline engine, fully redesigned for 2026 with a lithium power system and gasoline Truma heat and hot water as standard. Winnebago does not publish a Travato price; the best verified dealer base starts at $183,783, and base prices climb to about $216,000 by floorplan. It carries 18 gallons of fresh water on every floorplan, the manufacturer's figure, sleeps two, and trades the Revel's trail hardware for car-like manners, a lower price and the largest dealer network in the segment.",
    whoFor: [
      "The Travato is the road-trip van. It drives like the cargo van it is based on rather than a small truck, parks in a normal space, runs on gasoline instead of diesel, and can be serviced almost anywhere in the country through Ram and Winnebago dealers. If your travel is campgrounds, paved national park roads, visiting family and long highway days strung together, this is the van the rest of the ProMaster segment is measured against.",
      "It is a two-person, pavement-first van. There is no all-wheel drive at any price, the water supply is weekend-sized, and Winnebago's own guidance recommends winterization procedures in freezing conditions, so we rate it extended season rather than true four-season. Buyers who need trail access or cold-weather plumbing should look at the Sprinter-based competition, and everyone should weigh the floorplan spread: the base price moves about $32,000 across the line.",
    ],
    priceStory:
      "Winnebago does not publish a Travato price: its product page lists no MSRP, so the figure in the table is the best verified dealer base, $183,783 from Lichtsinn RV, and it is labeled as a dealer figure wherever it appears on this page. Bases climb by floorplan: 59K window stickers run around $191,000, and a 2026 59KL manufacturer window sticker lists a $216,037 suggested base price before options. Its Sprinter sibling, the [Winnebago Revel](/models/winnebago-revel), lists from $261,808 MSRP on Winnebago's current Power MAX 44E page (before dealer lot discounts), and that gap reflects all-wheel drive, diesel torque, and the off-road gear-garage architecture. Both models' figures are documented in our [fact ledger](/about).",
    faqs: [
      {
        question: "How much does the 2026 Winnebago Travato cost?",
        answer:
          "Winnebago does not publish a Travato MSRP. The best verified dealer base price is $183,783 (Lichtsinn RV), and base prices climb by floorplan to a $216,037 manufacturer window-sticker base for the 59KL; optioned stickers run higher. This site labels the starting figure as dealer-sourced rather than presenting it as a Winnebago price.",
      },
      {
        question: "How do the Winnebago Travato and the Revel compare on water and price?",
        answer:
          "The Travato carries 18 gallons of fresh water on every floorplan against the current Revel 44E's 35 gallons (pre-2024.5 used Revels carry 21 gallons), and starts at a dealer-listed $183,783 against the Revel 44E's $261,808 published MSRP. The Travato is front-wheel drive and gasoline on the Ram ProMaster; the Revel is all-wheel drive and diesel on the Mercedes Sprinter. Same company, two different trips: pavement and campgrounds versus trailheads and boondocking.",
      },
      {
        question: "How much fresh water does the Winnebago Travato hold?",
        answer:
          "18 gallons, on every floorplan, per Winnebago's 2026 Travato brochure, re-verified on October 16, 2026.",
      },
      {
        question: "Does the Winnebago Travato have a bathroom?",
        answer:
          "Yes. A wet bath with a shower on every floorplan, with a foot-pedal toilet running to a black tank: 11 gallons on the 59G and 12 on the 59K and 59KL, per Winnebago's brochure. Unlike the Revel, the Travato does not use a cassette toilet.",
      },
      {
        question: "How many people can sleep in a Winnebago Travato?",
        answer:
          "Two, per Winnebago's brochure, on every floorplan: a rear double bed on the 59G and 59GL, and twin beds that join into a Flex Bed on the 59K and 59KL. Dealer listings often say three, counting an optional front cab air mattress; the manufacturer's rated figure is two, and that is the figure this site publishes.",
      },
    ],
    relatedSlugs: [
      "revel-vs-travato",
      "class-b-van-bathrooms-wet-bath-dry-bath",
      "best-class-b-vans-for-winter",
      "off-grid-power-systems-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["winnebago-travato"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "storyteller-overland-mode",
    tagline: "2026 · AWD Sprinter overland van · Classic MODE OG",
    intro:
      "The Storyteller Overland MODE is the overland benchmark among factory Class B vans: a modular camper on the all-wheel-drive Mercedes-Benz Sprinter 2500 chassis, with a bed that converts to a work surface, a second row that seats four belted and folds out to a twin bed, and a stowable shower in place of a fixed bath. Storyteller lists the 2026 Classic MODE OG at $192,206 under its See-Through pricing. It carries 37 gallons of fresh water inside the cabin, the manufacturer's figure, rides on 10.5 inches of ground clearance, the most in our comparison pool, and sleeps two to three.",
    whoFor: [
      "The MODE is built for travelers who treat the van as a basecamp: overlanders, boondockers and adventure-first couples who drive forest roads to trailheads and sleep where the day ends. The modular interior is the draw. The rear bed folds up into a standing-height workspace over a gear garage, the second row converts between seating, lounging and a second bed, and the systems (diesel-fired heat and hot water, an 8.4 kWh power system, four-season water plumbing) are sized for staying out rather than plugging in.",
      "The compromises are deliberate, and they are real. There is no fixed wet bath: the shower stows away and the toilet is a portable 2.6-gallon unit, which some buyers will love for the space it frees and others will reject on sight. Storyteller's dealer network is smaller than Winnebago's, and the price buys a 20-foot van. Buyers who want a conventional bathroom and a campground-first layout should cross-shop the [Winnebago Revel](/models/winnebago-revel) and the hardwall-bath MODE XO before deciding.",
    ],
    priceStory:
      "Storyteller publishes its pricing outright: the 2026 Classic MODE OG lists at $192,206 under the company's See-Through, no-haggle pricing, base before any added accessories. One wrinkle, documented in our [fact ledger](/about): Storyteller's own comparison page lists the same van at $187,321. Where the manufacturer's pages disagree, this site displays the dedicated model page figure, $192,206, and dealer asking prices cluster near $189,206. The rest of the lineup is published on the same page: the Classic MODE XO, which adds a hardwall bathroom, at $200,801; the DARK MODE OG at $215,108; the BEAST MODE OG at $252,821; the 170-inch TOUR MODE XL at $254,012; and the five-seatbelt CREW MODE XL at $272,208. Against its closest factory rival, the [Winnebago Revel](/models/winnebago-revel) ($261,808 published base MSRP before dealer discounts), the Classic MODE starts $69,602 below Revel's MSRP and answers with 37 gallons of fresh water (vs. 35 gal), 10.5 inches of clearance and a more flexible interior, against a smaller dealer network.",
    faqs: [
      {
        question: "How much does the 2026 Storyteller Overland MODE cost?",
        answer:
          "Storyteller lists the 2026 Classic MODE OG at $192,206 under its See-Through pricing, base before accessories. Storyteller's own comparison page lists $187,321 for the same van; the disagreement is logged in our fact ledger, and this site displays the dedicated model page figure. The wider lineup on the same page runs from the Classic MODE XO at $200,801 to the CREW MODE XL at $272,208.",
      },
      {
        question: "How much fresh water does the Storyteller Overland MODE hold?",
        answer:
          "37 gallons, per Storyteller's published specifications, re-verified on storytelleroverland.com on October 16, 2026. The tank is mounted inside the cabin, which is part of the four-season design, and grey water capacity is 24 gallons.",
      },
      {
        question: "How many people can sleep in a Storyteller Overland MODE?",
        answer:
          "Storyteller rates the Classic MODE OG at sleeps 2-3: an RV queen in the rear DreamWeaver bed, plus an RV twin folded out from the GrooveLounge second row. Four seatbelts mean four can ride belted even though three is the sleeping maximum.",
      },
      {
        question: "Does the Storyteller Overland MODE have a bathroom?",
        answer:
          "Not a fixed one. The Classic MODE OG uses a stowable Halo Shower system with a concealed shower pan, a portable cassette toilet (2.6-gallon capacity) and an exterior shower, per Storyteller's specifications. Buyers who want a hardwall wet bath should look at the Classic MODE XO, which adds one at $200,801.",
      },
      {
        question: "Is the Storyteller Overland MODE a four-season van?",
        answer:
          "Storyteller markets a four-season design, and the hardware backs the claim: diesel-fired cabin heat and water heating, the 37-gallon fresh tank mounted inside the cabin, a heating loop on the grey tank, and polymer insulation throughout. That is why our comparison pool rates it four-season rather than extended season.",
      },
    ],
    relatedSlugs: [
      "remote-vans-vs-winnebago-revel-vs-storyteller-mode",
      "rvia-vs-noah-custom-camper-van-insurance-financing-resale",
      "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
      "storyteller-overland-mode-suspension",
      "best-class-b-vans-for-winter",
      "class-b-fresh-water-capacity-compared",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["storyteller-overland-mode"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "winnebago-solis",
    tagline: "2026 · Ram ProMaster family van · 59P and 59PX floor plans",
    intro:
      "The Winnebago Solis is the family benchmark among factory Class B vans, and the cheapest Winnebago with a fully enclosed bath: a Ram ProMaster camper that sleeps four by stacking two berths in a pop-top loft over the rear bed, with a wet bath and a swiveling cassette toilet where rivals at the price fit a closet or no bath at all. Winnebago lists the 2026 Solis 59P from $156,254 and the longer 59PX from $180,487 on its own site. Both floorplans carry 20 gallons of fresh water, the manufacturer's figure, and both trade all-wheel drive and diesel for front-wheel drive, gasoline power and room for kids.",
    whoFor: [
      "The Solis is the factory answer for families. It seats up to six with seat belts on travel days and sleeps four at night, two in the rear bed and two in the pop-top loft, and it is the only van in our comparison pool rated to sleep four at all. It is also the lowest-priced Winnebago with a full bath. The enclosed wet bath matters more than it sounds: a cassette toilet behind a door, a shower, and no black tank to dump. If your trips are family vacations, school-holiday road trips and state park weekends, this is the van the rest of the value end of the segment is measured against.",
      "The compromises are the price of the price. The pop-top berth suits kids and smaller adults best, the interior is simpler than the Travato's, and there is no all-wheel drive at any price. Winnebago insulates the van ceiling to floor and runs the waterlines inside, but attaches its winter-use-guidelines asterisk rather than claiming a four-season build, so we rate it cold-capable, not four-season. Buyers who travel as a couple and want the nicer road-trip interior should cross-shop the Travato; buyers who need four berths usually end the conversation here.",
    ],
    priceStory:
      "Winnebago publishes Solis pricing on its own site, which is not true of every model it sells: the 59P starts at $156,254 and the 59PX at $180,487, base before options, and dealer stickers agree closely (Camping World has listed the 59P at $156,840). The roughly $24,000 step to the 59PX buys the extended-wheelbase body, rear gear storage and a standard ultra-quiet generator. Against its ProMaster sibling, the [Winnebago Travato](/models/winnebago-travato), which starts at a dealer-listed $183,783 and sleeps two, the Solis undercuts it in both floorplans while sleeping four, and gives up the Travato's bigger lithium power system and more finished interior to do it. Thor's [Sequence](/models/thor-sequence) starts lower still, at $151,060, and answers with three floor plans and up to 35 gallons of fresh water, but sleeps two rather than four and reserves its cassette toilet for one floor plan. All of these figures are documented in our [fact ledger](/about); where sources disagree, this site displays the manufacturer's figure and says so.",
    faqs: [
      {
        question: "How much does the 2026 Winnebago Solis cost?",
        answer:
          "Winnebago lists the Solis 59P from $156,254 and the 59PX from $180,487 on its own site, base before options, taxes and delivery. Dealer stickers track those figures closely; Camping World has listed the 59P at $156,840.",
      },
      {
        question: "Does the Winnebago Solis have a cassette toilet?",
        answer:
          "Yes. Both floorplans have an enclosed wet bath with a swiveling cassette toilet, 5-gallon cassette, per Winnebago's Solis brochure. There is no black-water tank: the cassette lifts out and empties at a dump station or toilet, which is a large part of the Solis's appeal for families and for buyers who do not want to queue at a dump station with a hose.",
      },
      {
        question: "How many people can sleep in a Winnebago Solis?",
        answer:
          "Four, on both floorplans, per Winnebago's rating: two in the rear bed (a Murphy+ bed on the 59P, a fold-down bed on the 59PX) and two in the pop-top sleeping loft. The loft suits kids and smaller adults best. The Solis also seats up to six with seat belts for travel days.",
      },
      {
        question: "How much fresh water does the Winnebago Solis hold?",
        answer:
          "20 gallons, on both floorplans, per Winnebago's Solis brochure, re-verified on October 16, 2026. Gray water is also 20 gallons by the brochure; some dealer spec feeds list 30 gallons, and that disagreement is logged in our fact ledger.",
      },
      {
        question: "Can you use a Winnebago Solis in winter?",
        answer:
          "It is equipped for cold weather: ceiling-to-floor insulation, interior coach waterlines, a freeze-resistant exterior water fill, and Truma Combi Eco heat and hot water. But Winnebago attaches a winter-use-guidelines asterisk and recommends following its winterization procedures in freezing conditions, so we rate the Solis cold-capable and extended season rather than a true four-season van.",
      },
    ],
    relatedSlugs: [
      "class-b-vans-that-sleep-four",
      "solis-vs-sequence",
      "class-b-vans-with-cassette-toilets",
      "best-class-b-vans-under-175k",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["winnebago-solis"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "thor-sequence",
    tagline: "2027 · Ram ProMaster value van · 20L, 20U and 20Y floor plans",
    intro:
      "The Thor Sequence is the value benchmark among factory Class B vans: a Ram ProMaster camper, built by Thor Motor Coach in three floor plans, with an enclosed wet bath in every one and a published starting price lower than any Winnebago. Thor prices the line from $151,060 on its own Sequence page, for the 20L. Fresh water runs 22, 27 or 35 gallons depending on floor plan, the manufacturer's figures, the toilet is a cassette on the 20U and a gravity flush into a black tank on the 20L and 20Y, and every floor plan sleeps two. It trades the Winnebago name and dealer depth for Thor's dealer network, Thule roof kit as standard, and the lowest entry price in our comparison pool.",
    whoFor: [
      "The Sequence is the factory answer for budget-conscious couples and first-time Class B buyers. It drives like the cargo van it is based on, parks in a normal space, runs on gasoline, and comes with the campground kit already fitted: power awning, roof ladder and rack, a generator, solar on the roof and a Truma system for heat and hot water. If your travel is weekends, state parks and long paved trips for two, and the budget is the budget, this is the van the value end of the segment is measured against.",
      "The compromises are the price of the price. There is no all-wheel drive at any price and no factory winter package: Thor fits heat pads to the holding tanks but publishes no insulation rating, so we rate it extended season. Only the 20U gets a cassette toilet; the 20L and 20Y use black tanks. And buyers who need real sleeping for four should look at the Winnebago Solis, which sleeps four in every floor plan, before falling for the lower sticker.",
    ],
    priceStory:
      "Thor publishes Sequence pricing in the structured data on its own model page: the line runs from $151,060 for the 20L, with the 20U's bases at $162,120 to $165,060 and the 20Y at $162,960, each from Thor's floor plan pages. One wrinkle, documented in our [fact ledger](/about): Thor's class-B lineup page lists a flat $161,560 MSRP for the Sequence. Where the manufacturer's pages disagree, this site displays the dedicated model page figure, $151,060. Against its closest rival, the [Winnebago Solis](/models/winnebago-solis), which starts at $156,254 and sleeps four, the Sequence undercuts it by about $5,000 in base form and answers with a third floor plan and, in the 20Y, nearly twice the fresh water, and gives up the Solis's fourth berth and standard pop-top to do it. Thor's sister line, the [Tellaro](/models/thor-tellaro), shares the Sequence's three floor plans and toilet split, and starts lower, from $140,560.",
    faqs: [
      {
        question: "How much does the Thor Sequence cost?",
        answer:
          "Thor publishes the Sequence line from $151,060 (the 20L) in the structured data on its own model page, re-verified on October 16, 2026. The 20U's published bases run $162,120 to $165,060 and the 20Y's is $162,960. Thor's class-B lineup page lists a flat $161,560 for the line; that disagreement is logged in our fact ledger, and this site displays the model page figure.",
      },
      {
        question: "What is the difference between a Winnebago Solis and a Thor Sequence?",
        answer:
          "They share the Ram ProMaster 3500 chassis, front-wheel drive and the 3.6L V6 gasoline engine, and differ almost everywhere else. The Solis sleeps four in both of its floor plans, two of them in a standard pop-top loft; the Sequence sleeps two in all three of its floor plans, with an optional Sky Bunk pop-top on the 20L. Both have enclosed wet baths, but the Solis uses a cassette toilet throughout, while the Sequence fits a cassette only on the 20U and gravity-flush toilets with black tanks on the 20L and 20Y. The Solis carries 20 gallons of fresh water; the Sequence carries 22, 27 or 35 depending on floor plan. On power, the Solis offers an optional 5 kWh EcoFlow lithium kit, while Thor's standards list gives the Sequence AGM house batteries and a 2,800W generator, with a 400Ah lithium Re(Li)able Power Pack as the factory option. The Sequence starts lower: $151,060 against $156,254.",
      },
      {
        question: "How much fresh water does the Thor Sequence hold?",
        answer:
          "It depends on the floor plan, per Thor's own specification pages: 22 gallons on the 20L, 27 on the 20U and 35 on the 20Y, re-verified on October 16, 2026. Gray water runs 13, 20 and 28 gallons in the same order. Any single-number answer for the Sequence is a floor plan answer in disguise.",
      },
      {
        question: "How many people can sleep in a Thor Sequence?",
        answer:
          "Two, on every floor plan, per Thor's specification tables: an expanding sleeper sofa on the 20L and 20U and a rear bed arrangement on the 20Y. The 20L offers an optional Sky Bunk pop-top that adds a bunk over the cab, but Thor still rates the 20L at two, and two is the figure this site publishes. Families who need four rated berths should look at the Winnebago Solis.",
      },
      {
        question: "Can you use a Thor Sequence in winter?",
        answer:
          "It has cold-weather hardware: heat pads on the holding tanks and a Truma Combi Eco furnace and water heater (identical to its sister line, the Thor Tellaro). Because Thor publishes no winter package and no insulation rating for the Sequence, we rate it extended season: suited for cold nights and shoulder-season trips, not a van to leave plumbed and un-winterized through a deep sub-zero northern winter.",
      },
    ],
    relatedSlugs: [
      "solis-vs-sequence",
      "class-b-vans-that-sleep-four",
      "best-class-b-vans-under-175k",
      "class-b-van-bathrooms-wet-bath-dry-bath",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["thor-sequence"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "thor-tellaro",
    tagline: "2027 · Ram ProMaster 3500 value Class B · 20L, 20U, 20Y & Tellaro Sport trims",
    intro:
      "The Thor Tellaro is the lowest-priced factory Class B in our comparison pool: a 20-foot 11-inch × 81-inch Ram ProMaster 3500 XT camper (9,350 lbs GVWR, 5,000-lb hitch / 12,000 lbs GCWR, 4 belted seats) built by Thor Motor Coach in three floor plans—20L, 20U, and 20Y—with an enclosed wet bath in every one. Thor's Tellaro model-page structured data spans $140,560 to $164,500 (anchored at $140,560 by base and dealer-packaged Tellaro Sport value trims, while MY2027 floor plan cards list 20L at $161,560, 20U at $162,120, and 20Y at $162,960). Fresh water runs 22, 27, or 35 gallons depending on floor plan; the toilet is a 4.75-gallon cassette on the 20U and a gravity flush into a 13.5–14 gallon black tank on the 20L and 20Y; and every floor plan sleeps two, with Thor's optional Sky Bunk pop-top on the 20L and 20U raising sleeping capacity to four.",
    whoFor: [
      "The Tellaro is the factory answer for buyers who want a real enclosed bathroom and a real bed at the lowest published price in the segment. It drives like the cargo van it is based on, parks in a normal space, runs on gasoline, and comes with the campground kit fitted: 12-foot Thule power awning, 11,000 BTU low-profile roof A/C, Rapid Camp+ 7-inch multiplex touchscreen, a 2,800W gas generator (or optional Re(Li)able lithium pack), 200W solar on the roof, and a Truma Combi Eco system for heat and hot water. If your travel is weekends, state parks, and long paved trips for two, and the budget leads the decision, this is where the value end of the segment starts.",
      "The compromises are the price of the price. There is no all-wheel drive at any price and no factory winter package: Thor fits heat pads to the holding tanks but publishes no insulation rating, so we rate it extended season. Only the 20U gets a cassette toilet; the 20L and 20Y use black tanks. The base interior (especially on cost-reduced Tellaro Sport dealer trims) is simpler than the Winnebago competition's, and buyers who need four berths as standard should look at the Winnebago Solis, which sleeps four in every floor plan, before falling for the lower sticker.",
    ],
    priceStory:
      "Thor publishes Tellaro pricing in the structured data on its own model page: the AggregateOffer across 142 units runs from $140,560 to $164,500, while Thor's MY2027 floor plan cards list the 20L at $161,560, the 20U at $162,120, and the 20Y at $162,960 (matching Thor's class-B lineup page $161,560 figure). Where the manufacturer's pages disagree, this site displays the dedicated model page low figure, $140,560, and logs the disagreement openly in our [fact ledger](/about)—with dealer-packaged Tellaro Sport (20LS / 20US / 20YS) value trims frequently clearing on dealer lots around ~$98,000 to $118,000, while optioned Re(Li)able lithium or Sky Bunk builds sticker higher (such as $167,426 on an optioned 20U). Against its sister line, the [Thor Sequence](/models/thor-sequence) ($151,060+), the Tellaro undercuts it by $10,500 at published base floor, and against the [Winnebago Solis](/models/winnebago-solis) ($156,254+), it starts $15,694 lower while giving up the Solis's standard four-berth pop-top.",
    faqs: [
      {
        question: "How much does the Thor Tellaro cost?",
        answer:
          "Thor publishes the Tellaro line from $140,560 to $164,500 in the structured data on its own model page (re-verified December 28, 2026), while MY2027 floor plan cards list the 20L at $161,560, the 20U at $162,120, and the 20Y at $162,960. Because Thor dealerships routinely discount 22% to 30% off MSRP, actual lot transaction prices on standard and Tellaro Sport trims commonly land between ~$98,000 and $128,000 depending on lithium and Sky Bunk options.",
      },
      {
        question: "What is the Thor Tellaro Sport (20LS, 20US, 20YS), and how does it differ from a standard Tellaro?",
        answer:
          "Shoppers frequently see dealer listings for a \"Thor Tellaro Sport\" (20LS, 20US, or 20YS) even though Thor's main website only displays the standard 20L, 20U, and 20Y floorplans. Tellaro Sport is Thor's dealer-packaged value trim built on the exact same 20' 11\" Ram ProMaster 3500 XT chassis (9,350 lbs GVWR, 276 hp 3.6L Pentastar V6, identical tank capacities, and 5,000-lb hitch) that hits the $140,560 MSRP floor—and ~$98k–$118k dealer clearance pricing—by pairing simplified flat-panel cabinetry and pressed countertops with the base dual-AGM + 2.8 kW gas generator setup instead of Thor's optional Re(Li)able lithium or Sky Bunk packages.",
      },
      {
        question: "Can you get a lithium battery system instead of the gas generator on the Thor Tellaro?",
        answer:
          "Yes. While standard Tellaro and Tellaro Sport units ship with two Group 31 AGM house batteries, a 1,000W inverter, 200W rooftop solar, and an under-mounted 2,800W Onan gasoline generator, Thor offers its optional Re(Li)able lithium power system on factory orders and select dealer stock to run the 11,000 BTU roof air conditioner and outlets silently without generator noise or maintenance.",
      },
      {
        question: "How much fresh water does the Thor Tellaro hold?",
        answer:
          "It depends on the floor plan, per Thor's own specification pages: 22 gallons on the 20L, 27 on the 20U and 35 on the 20Y, re-verified on October 16, 2026. The single figure of 27 gallons often quoted for the Tellaro is the 20U's number generalized to the whole line; it overstates the 20L by 5 gallons and understates the 20Y by 8. Gray water runs 13, 20 and 28 gallons in the same order.",
      },
      {
        question: "Does the Thor Tellaro have a cassette toilet?",
        answer:
          "Only on one floor plan. The 20U has a cassette toilet (4.75-gallon cassette) in its enclosed wet bath; the 20L and 20Y use gravity-flush toilets running to black tanks of 13.5 and 14 gallons. Thor states the split outright in its Tellaro brochure. Buyers who want a cassette on every floor plan should look at the Winnebago Solis; the Thor Sequence, the Tellaro's sister line, has the identical split.",
      },
      {
        question: "How many people can sleep in a Thor Tellaro?",
        answer:
          "Two, on every floor plan, per Thor's specification tables: an expanding sleeper sofa on the 20L and 20U and a rear bed arrangement on the 20Y. Thor's brochure also lists an optional Sky Bunk pop-top on the 20L and 20U that raises sleeping capacity to four. Families who need four berths without options should look at the Winnebago Solis, which sleeps four in every floor plan.",
      },
      {
        question: "What is the difference between the Thor Tellaro and the Thor Sequence?",
        answer:
          "Very little underneath, and that is the point: the two are sister lines on the same Ram ProMaster 3500 chassis, with the same three floor plans (20L, 20U, 20Y), the same fresh water figures (22, 27 and 35 gallons), the same toilet split (cassette on the 20U, black tanks on the 20L and 20Y) and the same Truma heat and hot water. The published differences are price and packaging: the Tellaro starts at $140,560 against the Sequence's $151,060, and Thor's Tellaro brochure lists the Sky Bunk pop-top option on both the 20L and 20U, where Thor advertises it on the Sequence 20L. Interior colors and dealer stock differ; the vans underneath are the same program. Read both guides and buy on price, options and the dealer you trust.",
      },
    ],
    relatedSlugs: [
      "class-b-vans-that-sleep-four",
      "best-class-b-vans-under-175k",
      "class-b-van-bathrooms-wet-bath-dry-bath",
      "promaster-vs-sprinter-vs-transit-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["thor-tellaro"],
    verifiedDate: "2026-12-28",
  },
  {
    slug: "remote-vans-t45",
    tagline: "2026 · Sub-$175k AWD Sprinter entry adventure van · T-45 Series",
    intro:
      "The Remote Vans T-45 is the entry rung of the Cincinnati builder's four-model lineup and the only all-wheel-drive Mercedes-Benz Sprinter in our verified pool that starts under $175,000: Remote Vans publishes a $174,900 Manufacturer Direct price on its comparison page. Built on the high-roof Sprinter 144 AWD platform, it keeps the core electrical architecture of its pricier siblings—a 51V Lithionics NEVERDIE battery system at 8.4 kWh, a 48V 100A second alternator, a 3,000W inverter with 5,500W boost, and a 48V Nomadic Cooling X2 rooftop air conditioner—alongside 30 gallons of fresh water and a 24-gallon heated gray tank. To hit $174,900, it halves the house battery from 16.8 kWh to 8.4 kWh, omits the recirculating loop on the stowable Cyber Shower, leaves Starlink pre-wired rather than factory-installed, and skips the overhead shelf.",
    whoFor: [
      "The T-45 is built for buyers who want genuine Sprinter diesel all-wheel drive and 51-volt off-grid air conditioning without crossing $190,000 for bundled bumpers, satellite dishes, or expedition shock packages they may never use. Because it retains the same 48V 100A Lithionics generator alternator as the $247,900 Aegis, driving between trailheads refills the 8.4 kWh battery rapidly, and 8.4 kWh still matches the standard lithium capacity of the $192,206 Storyteller Overland Classic MODE OG and the redesigned Winnebago Travato.",
      "The trade-offs are transparent and intentional. Like every Remote Vans model, there is no fixed enclosed wet bath: the Cyber Shower stows inside its cabinet with a portable Thetford cassette toilet, and on the T-45 specifically the Cyber Shower runs straight from the 30-gallon fresh tank without water recirculation. Cabin USB-C outlets drop to two, there is no overhead storage shelf, Starlink is compatibility-only rather than fitted hardware, and the conversion warranty is one year or 20,000 miles for the original owner.",
    ],
    priceStory:
      "Remote Vans publishes a see-through Manufacturer Direct starting price of $174,900 for the T-45 Series on its comparison page, verified October 16, 2026. That single figure changes the sub-$175,000 Class B conversation: every other verified model below $175,000—the [Thor Tellaro](/models/thor-tellaro) from $140,560, the [Thor Sequence](/models/thor-sequence) from $151,060, and the [Winnebago Solis](/models/winnebago-solis) 59P at $156,254—rides on the front-wheel-drive gasoline Ram ProMaster. Stepping through the four-model Remote Vans ladder shows exactly where every dollar goes on the same Sprinter 144 AWD shell: from the $174,900 T-45, a $20,000 step to the [Friday Series](/models/remote-vans-friday) ($194,900 direct) doubles the 51V Lithionics battery to 16.8 kWh, adds water recirculation to the Cyber Shower, fits a Starlink Mini standard, and restores full cabin storage; another $30,000 to the [Oasis Series](/models/remote-vans-oasis) ($224,900 direct) adds Van Compass 4.3 piggyback shocks, 275/70 R17 tires, a front bumper with ARB twin onboard air, armor, Alpine audio, dual Rixen blowers, the larger Nomadic X3 A/C, and a Starlink Standard dish; and a final $23,000 to the flagship [Aegis Series](/models/remote-vans-aegis) ($247,900 direct) adds Inverted Rally Struts, full underbody skid plates, rear bumper hardware, and Starlink High-Performance. In the Inland Northwest, shoppers can inspect the lineup locally through [Yozzy Overland in Post Falls, Idaho](/builders/yozzy-overland).",
    faqs: [
      {
        question: "How much does the 2026 Remote Vans T-45 cost?",
        answer:
          "Remote Vans publishes a Manufacturer Direct starting price of $174,900 on its adventure-van comparison page, verified October 16, 2026. That makes the T-45 the lowest-priced Remote Vans model by $20,000 and the only all-wheel-drive Mercedes-Benz Sprinter in our 19-model verified pool with a published manufacturer starting price under $175,000.",
      },
      {
        question: "What does the T-45 give up compared with the $194,900 Remote Vans Friday?",
        answer:
          "Both ride on the AWD Sprinter 144 high-roof platform with 30 gallons of fresh water, a 24-gallon heated gray tank, a 48V 100A second alternator, a 3,000W inverter/charger, Nomadic Cooling X2 48V A/C, and BFGoodrich KO2/KO3 245/70 R17 tires. Saving $20,000 on the T-45 cuts the 51V Lithionics battery in half from 16.8 kWh to 8.4 kWh, removes the recirculating pump mode from the Cyber Shower, omits the factory-fitted Starlink Mini (leaving Starlink compatibility only), omits the overhead storage shelf, and fits two USB-C outlets.",
      },
      {
        question: "How much battery and water capacity does the Remote Vans T-45 have?",
        answer:
          "8.4 kWh of 51V Lithionics NEVERDIE lithium battery capacity (backed by Lithionics' 5-year / 2,000-cycle warranty), paired with a 3,000W inverter (5,500W boost), a 48V 100A generator alternator, and a 200W roof solar panel with an exterior solar port. Water capacity matches the rest of the Remote Vans lineup at 30 gallons of fresh water and a heated 24-gallon gray tank.",
      },
      {
        question: "Does the Remote Vans T-45 have an enclosed wet bath or recirculating shower?",
        answer:
          "Neither. Like every Remote Vans model, the T-45 replaces a permanent wet-bath closet with the stowable indoor Cyber Shower and a portable Thetford cassette toilet stored inside the shower box, plus an exterior shower. Unlike the Friday, Oasis, and Aegis, the recirculating shower function is not available on the T-45.",
      },
      {
        question: "How does the Remote Vans T-45 compare with the Storyteller MODE and Winnebago Revel?",
        answer:
          "At $174,900 direct, the T-45 undercuts the Storyteller Overland Classic MODE OG ($192,206) by $17,306 and the Winnebago Revel ($261,808 published MSRP) by $86,908 while keeping Sprinter AWD and matching the 8.4 kWh 51V lithium capacity of both the MODE and the current Winnebago Power MAX Revel. The Revel counters with a permanent enclosed wet bath, 35 gallons of fresh water, and nationwide Winnebago service; the MODE counters with 37 gallons of fresh water, 10.5 inches of published ground clearance, and an explicit four-season rating.",
      },
    ],
    relatedSlugs: [
      "why-remote-vans-builds-professional-off-grid-tools-not-rv-park-cruisers",
      "remote-vans-vs-winnebago-revel-vs-storyteller-mode",
      "premier-camper-van-system-builders-vs-mass-market-rv-quality",
      "class-b-vans-that-sleep-four",
      "remote-vans-review",
      "best-class-b-vans-for-winter",
      "off-grid-power-systems-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["remote-vans-t45"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "remote-vans-friday",
    tagline: "2026 · AWD Sprinter remote-work van · Friday Series",
    intro:
      "The Remote Vans Friday is the work-from-the-road benchmark among factory Class B vans: a Cincinnati-built camper on the all-wheel-drive Mercedes-Benz Sprinter 2500 chassis, with a 16.8 kWh battery, the largest in our comparison pool, a fitted Starlink Mini as standard and a stowable Cyber Shower in place of a fixed bath. Remote Vans publishes a manufacturer direct price of $194,900 for the Friday under its see-through pricing; the window sticker prints a $272,900 MSRP. It carries 30 gallons of fresh water, the manufacturer's figure, sleeps two to four, and trades a conventional bathroom and a deep dealer network for the power system and connectivity people who earn a living from the road actually need.",
    whoFor: [
      "The Friday is built for remote workers, boondockers and couples who work from the road. The spec sheet reads like a home office that happens to move: a battery sized for nights of off-grid air conditioning, an inverter that runs the A/C, microwave and cooktop together, an alternator that refills the bank while you drive, and satellite internet fitted at the factory rather than left to the aftermarket. If your travel is forest roads, dispersed camping and long stays away from hookups, with workdays in between, this is the van the connected end of the segment is measured against.",
      "The compromises are deliberate, and they are real. There is no fixed bathroom in any Remote Vans model: the shower stows away and the toilet is a portable cartridge unit, which frees the floor plan and will end the conversation for some buyers on sight. The conversion warranty is one year or 20,000 miles, average rather than generous, and Remote Vans is a young company, founded in 2021, with a dealer network in the dozens rather than the hundreds. Buyers who want an enclosed wet bath and service everywhere should cross-shop the Winnebago Revel; buyers who want the four-season rating should weigh the Storyteller MODE.",
    ],
    priceStory:
      "Remote Vans publishes its pricing outright, under what it calls see-through, Manufacturer Direct pricing: the Friday lists at $194,900, and that is the figure this site displays. One wrinkle, documented in our [fact ledger](/about): the manufacturer's own window sticker for the Friday prints an MSRP of $272,900. The direct price is the headline figure on Remote Vans' site, and dealers can and do sell below it; one dealer has advertised a 2026 Friday at $175,610 after a factory rebate and a dealer discount. Remote Vans publishes no standing rebate of its own, so treat lower figures quoted elsewhere as dealer prices, not the manufacturer's. The rest of the lineup is published on the same comparison page: the entry [T-45](/models/remote-vans-t45) at $174,900, the [Oasis](/models/remote-vans-oasis) at $224,900 and the flagship [Aegis](/models/remote-vans-aegis) at $247,900, all on the same Sprinter 144 AWD platform with the same 30 gallons of fresh water. Against its Sprinter rivals, the Friday starts $66,908 below the [Winnebago Revel](/models/winnebago-revel)'s $261,808 published MSRP and about $2,700 above the [Storyteller Overland MODE](/models/storyteller-overland-mode) at $192,206, and answers both with double their standard 8.4 kWh lithium bank (16.8 kWh) and factory-fitted satellite internet. Our full [Remote Vans review](/blog/remote-vans-review) covers the range, the warranty agreement and the catches in depth.",
    faqs: [
      {
        question: "How much does the 2026 Remote Vans Friday cost?",
        answer:
          "Remote Vans publishes a Manufacturer Direct price of $194,900 for the Friday Series under its see-through pricing, re-verified on remotevans.com on October 16, 2026. The manufacturer's own window sticker prints a $272,900 MSRP for the same van, and dealers can sell below the direct price; one dealer has advertised $175,610 after a factory rebate and dealer discount. Both manufacturer figures are logged in our fact ledger, and this site displays the direct price.",
      },
      {
        question: "What Class B vans does Remote Vans make, and what do they cost?",
        answer:
          "Four series, all on the Mercedes-Benz Sprinter 144 all-wheel-drive platform, all with 30 gallons of fresh water and the same queen bed and stowable shower arrangement. Per Remote Vans' published direct pricing, re-verified October 16, 2026: the entry T-45 at $174,900, with half the battery at 8.4 kWh; the Friday at $194,900; the Oasis at $224,900; and the flagship Aegis at $247,900. The Friday, Oasis and Aegis carry the 16.8 kWh battery; the steps buy battery, air conditioning size, Starlink hardware and off-road kit.",
      },
      {
        question: "How much water and power does the Remote Vans Friday carry?",
        answer:
          "30 gallons of fresh water and a 24-gallon gray tank with a heating loop, per Remote Vans' published specifications. The power system is the headline: a 16.8 kWh 51V Lithionics battery, 100 percent usable with a built-in reserve, a 3,000W inverter and charger with a 5,500W boost, a 48V 100A generator alternator that refills the bank while driving, and a single 200W roof solar panel with an exterior expansion port. The solar is a maintainer; the alternator does the heavy refilling.",
      },
      {
        question: "How many people can sleep in a Remote Vans Friday?",
        answer:
          "Remote Vans rates the Friday at seats and sleeps four: a queen bed for two adults, plus the Vanhalla rotating sleeper seat, which converts to a second bed sized for two smaller children. We record the figure as 2-4, the manufacturer's rating with its own asterisk attached. Some dealer listings say two or three; the disagreement is logged in our fact ledger.",
      },
      {
        question: "How does the Remote Vans Friday compare to the Winnebago Revel and Storyteller MODE?",
        answer:
          "All three are all-wheel-drive Sprinter 144 vans, and they split on philosophy. The Revel ($261,808 published MSRP, often discounted heavily on dealer lots) is the factory benchmark with a fixed wet bath, a cassette toilet, 35 gallons of fresh water, 8.4 kWh Power MAX lithium standard, and the deepest dealer network. The MODE ($192,206, Storyteller's figure) is the overland pick, with 37 gallons of fresh water carried inside the cabin, 10.5 inches of ground clearance and a four-season rating. The Friday ($194,900 direct) answers with the power and connectivity neither rival matches standard: a 16.8 kWh battery, double both rivals' standard 8.4 kWh bank, and a factory-fitted Starlink Mini, and gives up the Revel's fixed bathroom and both rivals' dealer depth to get it. The Friday also has no fixed bath, like the MODE: a stowable Cyber Shower and a portable cartridge toilet instead.",
      },
    ],
    relatedSlugs: [
      "why-remote-vans-builds-professional-off-grid-tools-not-rv-park-cruisers",
      "remote-vans-vs-winnebago-revel-vs-storyteller-mode",
      "premier-camper-van-system-builders-vs-mass-market-rv-quality",
      "class-b-vans-that-sleep-four",
      "remote-vans-review",
      "best-class-b-vans-for-winter",
      "off-grid-power-systems-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["remote-vans-friday"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "remote-vans-oasis",
    tagline: "2026 · AWD Sprinter overland & remote-work sweet spot · Oasis Series",
    intro:
      "The Remote Vans Oasis is the $224,900 overland bridge between the road-focused Friday ($194,900) and the full-armor Aegis ($247,900), undercutting the $261,808 MSRP Winnebago Revel by $36,908 on published manufacturer figures. Built on the 20-foot all-wheel-drive Mercedes-Benz Sprinter 144 high-roof platform with 9.5 inches of rear-differential ground clearance, it pairs Remote Vans' full 16.8 kWh 51V Lithionics NEVERDIE power bank and 48V 100A second alternator with Van Compass 4.3 adjustable piggyback shocks, Baja brackets, 275/70 R17 BFGoodrich KO2/KO3 tires, a front bumper with an ARB twin onboard air compressor, exterior armor, Alpine audio, dual Rixen hydronic blowers, the larger Nomadic Cooling X3 48V air conditioner, a recirculating Cyber Shower, and a factory-fitted Starlink Standard dish.",
    whoFor: [
      "The Oasis is built for remote professionals and four-season boondockers who actually air down on washboard forest roads and desert two-tracks—buyers who want Van Compass 4.3 suspension damping, ARB twin air, 275-section all-terrain rubber, and the higher-output Nomadic X3 48V A/C installed under one factory build sheet rather than piecing together $25,000 of aftermarket shop invoices after delivery.",
      "The compromises mirror the rest of the Remote Vans family. Even at $224,900 there is no permanent enclosed wet bath: you get the stowable recirculating Cyber Shower and a portable Thetford cassette toilet inside the shower box, which opens up the cabin and Vanhalla swing-seat workspace at the expense of walk-in bathroom privacy. And the conversion warranty remains one year or 20,000 miles for the original owner, backed by individual component warranties such as Lithionics' 5-year / 2,000-cycle battery coverage.",
    ],
    priceStory:
      "Remote Vans publishes a Manufacturer Direct starting price of $224,900 for the Oasis Series on its comparison page, verified October 16, 2026. Placed inside the four-rung Remote Vans ladder—[T-45](/models/remote-vans-t45) ($174,900), [Friday](/models/remote-vans-friday) ($194,900), Oasis ($224,900), and [Aegis](/models/remote-vans-aegis) ($247,900)—the $30,000 step up from the Friday buys real mechanical and thermal hardware: Van Compass 4.3 piggyback shocks with Baja brackets and rear bump-stop upgrades, wider 275/70 R17 BFGoodrich tires, the front bumper, armor kit, ARB twin air compressor, Alpine audio system, a second Rixen hydronic heater blower, the larger Nomadic Cooling X3 48V A/C (up from the X2), and a Starlink Standard dish (up from the Mini). Stopping at the Oasis rather than spending another $23,000 for the Aegis skips Inverted Rally Struts, full engine/transmission/diff skid plates, the rear bumper package, and the Starlink High-Performance dish. Head-to-head against the [Winnebago Revel](/models/winnebago-revel) ($261,808 published MSRP, often discounted into the low-$200k band on dealer lots), the Oasis starts $36,908 below Revel's MSRP while delivering double the standard Revel Power MAX lithium capacity (16.8 kWh vs. 8.4 kWh), Van Compass 4.3 shocks, onboard air, and Starlink included—whereas the Revel counters with an enclosed wet bath, a 35-gallon fresh tank (vs. 30 gal), and Winnebago's nationwide service network. Pacific Northwest buyers can compare the Remote Vans series locally through [Yozzy Overland in Post Falls, Idaho](/builders/yozzy-overland).",
    faqs: [
      {
        question: "How much does the 2026 Remote Vans Oasis cost?",
        answer:
          "Remote Vans publishes a Manufacturer Direct starting price of $224,900 for the Oasis Series on its adventure-van comparison page, verified October 16, 2026. That positions the Oasis $30,000 above the Friday Series ($194,900), $23,000 below the flagship Aegis Series ($247,900), and $36,908 below the Winnebago Revel's $261,808 published base MSRP.",
      },
      {
        question: "Does the Remote Vans Oasis hold 30 gallons or 32 gallons of fresh water?",
        answer:
          "30 gallons, per Remote Vans' own published comparison page, alongside a heated 24-gallon gray tank. One RV Universe dealer listing claims 32 gallons while carrying other stale launch-generation specifications; that conflict is logged in our fact ledger and resolved in favor of the manufacturer's 30-gallon figure.",
      },
      {
        question: "What does the Oasis add over the $194,900 Remote Vans Friday, and what does the $247,900 Aegis add over the Oasis?",
        answer:
          "All three share the Sprinter 144 AWD chassis, 16.8 kWh 51V Lithionics battery, 48V 100A second alternator, 3,000W inverter, 30-gallon fresh tank, 24-gallon heated gray tank, and recirculating Cyber Shower. Over the Friday, the Oasis ($30,000 step) adds Van Compass 4.3 adjustable piggyback shocks with Baja brackets, larger 275/70 R17 BFGoodrich KO2/KO3 tires, a front bumper, armor kit, ARB twin onboard air compressor, Alpine audio, dual Rixen hydronic blowers, the larger Nomadic Cooling X3 48V A/C, and a Starlink Standard dish. Stepping another $23,000 to the Aegis adds Inverted Rally Struts, full underbody skid plates (engine, transmission, rear differential), rear bumper hardware, and the Starlink High-Performance dish.",
      },
      {
        question: "What are the verified exterior length and ground clearance of the Remote Vans Oasis?",
        answer:
          "Remote Vans' manufacturer window sticker lists exterior length at 20 feet and ground clearance at 9.5 inches measured at the rear differential. Remote Vans does not publish an explicit suspension lift height in inches.",
      },
      {
        question: "Should I buy the Remote Vans Oasis ($224,900 Direct) or the Winnebago Revel ($261,808 MSRP)?",
        answer:
          "The Oasis ($224,900 transparent Manufacturer Direct price) undercuts the Revel's $261,808 published MSRP by $36,908—though dealer lot discounts often bring street Revel prices closer. Choose the Oasis if you work remotely or run air conditioning off-grid and want 16.8 kWh of 51V lithium standard (double the Revel's 8.4 kWh base pack), recirculating 90-gallon Cyber Shower capability, Van Compass 4.3 suspension, ARB twin onboard air, and Starlink fitted from the factory. Choose the Revel if a permanent enclosed walk-in wet bath with a cassette toilet, 35 gallons of fresh water, and a nationwide factory RV dealer network matter more.",
      },
    ],
    relatedSlugs: [
      "why-remote-vans-builds-professional-off-grid-tools-not-rv-park-cruisers",
      "remote-vans-vs-winnebago-revel-vs-storyteller-mode",
      "premier-camper-van-system-builders-vs-mass-market-rv-quality",
      "class-b-vans-that-sleep-four",
      "remote-vans-review",
      "best-class-b-vans-for-winter",
      "off-grid-power-systems-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["remote-vans-oasis"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "remote-vans-aegis",
    tagline: "2026 · AWD Sprinter flagship adventure van · Aegis Series",
    intro:
      "The Remote Vans Aegis is the flagship of the Remote Vans line and the most completely equipped factory Class B in our comparison pool: a Cincinnati-built camper on the all-wheel-drive Mercedes-Benz Sprinter 2500 chassis, with the range's full off-road build (Van Compass 4.3 suspension with Inverted Rally Struts, skid plates and onboard air), a 16.8 kWh battery, a Starlink High-Performance dish fitted as standard and a stowable Cyber Shower in place of a fixed bath. Remote Vans publishes a manufacturer direct price of $247,900 for the Aegis under its see-through pricing; the window sticker prints a $346,900 MSRP. It carries 30 gallons of fresh water, the manufacturer's figure, sleeps two to four, and trades a conventional bathroom and a deep dealer network for the most complete factory off-road and remote-work package in the segment.",
    whoFor: [
      "The Aegis is built for full-time travelers, serious overlanders and remote professionals who want everything included from day one. Nothing on the spec sheet is an options conversation: the rally suspension, the skid plates, the bumpers and armor, the onboard air, the biggest air conditioner in the range, the High-Performance Starlink and the standing-desk home office all arrive fitted. If your travel is rough roads to remote campsites, with full workdays in between and weeks between hookups, this is the van the top end of the segment is measured against.",
      "The compromises are the same ones the whole Remote Vans line makes, at the highest price. There is still no fixed bathroom: the shower stows away and the toilet is a portable cassette unit, which will end the conversation for some buyers no matter how long the equipment list runs. The conversion warranty is the same one year or 20,000 miles as the $174,900 T-45, and Remote Vans is a young company, founded in 2021, with a dealer network in the dozens rather than the hundreds. Buyers who want an enclosed wet bath and service everywhere should cross-shop the Winnebago Revel; buyers who want a four-season rating and more water for less money should weigh the Storyteller MODE.",
    ],
    priceStory:
      "Remote Vans publishes its pricing outright, under what it calls see-through, Manufacturer Direct pricing: the Aegis lists at $247,900, and that is the figure this site displays. One wrinkle, documented in our [fact ledger](/about): the manufacturer's own window sticker for the Aegis prints an MSRP of $346,900, and a manufacturer-hosted rebate-program sticker shows $223,110 after a $24,790 rebate. The rebate is a program price applied to individual units, not standing pricing, so treat it the way you would a dealer discount, not as the manufacturer's price. The rest of the lineup is published on the same comparison page: the entry [T-45](/models/remote-vans-t45) at $174,900, the [Friday](/models/remote-vans-friday) at $194,900 and the [Oasis](/models/remote-vans-oasis) at $224,900, all on the same Sprinter 144 AWD platform with the same 30 gallons of fresh water, the same battery on Friday/Oasis/Aegis (8.4 kWh on T-45) and the same bed and shower arrangement. The $53,000 step from the Friday to the Aegis buys hardware, not living space: the full Van Compass 4.3 suspension with Inverted Rally Struts and skid plates, the larger Nomadic X3 air conditioner, the Starlink High-Performance dish in place of the Mini, and the bumpers, armor, onboard air and lighting packages fitted as standard. Against its Sprinter rivals, the Aegis starts $13,908 below the [Winnebago Revel](/models/winnebago-revel)'s $261,808 published MSRP and about $55,700 above the [Storyteller Overland MODE](/models/storyteller-overland-mode) at $192,206, and lands within about $5,000 of Storyteller's BEAST MODE OG at $252,821. It answers all of them with the joint-largest battery in our pool, the deepest factory off-road build, and satellite internet fitted at the factory. Our full [Remote Vans review](/blog/remote-vans-review) covers the range, the warranty agreement and the catches in depth.",
    faqs: [
      {
        question: "How much does the 2026 Remote Vans Aegis cost?",
        answer:
          "Remote Vans publishes a Manufacturer Direct price of $247,900 for the Aegis Series under its see-through pricing, re-verified on remotevans.com on October 16, 2026. The manufacturer's own window sticker prints a $346,900 MSRP for the same van, and a manufacturer-hosted rebate-program sticker shows $223,110 after a $24,790 rebate; the rebate is a program price on individual units, not standing pricing. Both manufacturer figures are logged in our fact ledger, and this site displays the direct price.",
      },
      {
        question: "What does the Aegis add over the Remote Vans Friday?",
        answer:
          "Hardware, not living space: the two vans share the Sprinter 144 AWD platform, the 16.8 kWh battery, the 30-gallon fresh water system, the queen bed, the Vanhalla swing seat and the recirculating Cyber Shower, and the same 1-year or 20,000-mile conversion warranty. The $53,000 step to the Aegis buys the full Van Compass 4.3 suspension with Inverted Rally Struts (the Friday runs an Opti-Leaf spring pack), skid plates under the engine, transmission and rear differential, the larger Nomadic Cooling X3 air conditioner in place of the X2, a Starlink High-Performance dish in place of the Mini, and the front and rear bumpers, armor kit, ARB onboard air compressor, roof rack and full exterior lighting fitted as standard.",
      },
      {
        question: "How much water and power does the Remote Vans Aegis carry?",
        answer:
          "30 gallons of fresh water and a 24-gallon gray tank with a heating loop, per Remote Vans' published specifications. The power system matches the Friday and Oasis: a 16.8 kWh 51V Lithionics battery, 100 percent usable with a built-in reserve, a 3,000W inverter and charger with a 5,500W boost, a 48V 100A generator alternator that refills the bank while driving, and a single 200W roof solar panel with an exterior expansion port. The solar is a maintainer; the alternator does the heavy refilling.",
      },
      {
        question: "How many people can sleep in a Remote Vans Aegis?",
        answer:
          "Remote Vans rates the Aegis at seats and sleeps four: a queen bed for two adults, plus the Vanhalla rotating sleeper seat, which converts to a second bed sized for two smaller children, or one adult combined with a swivel seat. We record the figure as 2-4, the manufacturer's rating with its own asterisk attached. Some dealer listings say two or three; the disagreement is logged in our fact ledger.",
      },
      {
        question: "How does the Remote Vans Aegis compare to the Winnebago Revel and Storyteller MODE?",
        answer:
          "All three are all-wheel-drive Sprinter 144 vans, and they split on philosophy. The Revel ($261,808 published MSRP) is the factory benchmark with a fixed wet bath, a cassette toilet and the deepest dealer network, with 35 gallons of fresh water (21 gal on pre-2024.5 builds) and 8.4 kWh Power MAX lithium standard. The MODE ($192,206, Storyteller's figure) is the overland pick, with 37 gallons of fresh water carried inside the cabin, 10.5 inches of ground clearance and a four-season rating. The Aegis ($247,900 direct) answers with the most complete factory off-road build of the three (Van Compass 4.3 suspension with rally struts, skid plates, onboard air), the joint-largest battery at 16.8 kWh, and a factory-fitted Starlink High-Performance dish, and gives up the Revel's fixed bathroom, the MODE's water and winter rating, and both rivals' dealer depth to get it. Like the MODE, it has no fixed bath: a stowable Cyber Shower and a portable cassette toilet instead.",
      },
    ],
    relatedSlugs: [
      "why-remote-vans-builds-professional-off-grid-tools-not-rv-park-cruisers",
      "remote-vans-vs-winnebago-revel-vs-storyteller-mode",
      "premier-camper-van-system-builders-vs-mass-market-rv-quality",
      "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
      "class-b-vans-that-sleep-four",
      "remote-vans-review",
      "best-class-b-vans-for-winter",
      "off-grid-power-systems-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["remote-vans-aegis"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "coachmen-nova",
    tagline: "2027 · Ram ProMaster insulation leader · 20C, 20D and 20RB floor plans",
    intro:
      "The Coachmen Nova is the insulation leader among factory ProMaster campers: a Ram ProMaster 3500 Class B from Coachmen, a Forest River brand, built in three floor plans (20C, 20D and 20RB), every one with an enclosed wet bath, a fiberglass shower and a flush toilet running to a black tank, and wrapped in R-15 Rockwool insulation that Coachmen bills as the best insulation fitted to any ProMaster. Fresh water is 27 gallons on all three floor plans, per Coachmen's own spec pages. Coachmen publishes no price for the Nova; the dealer MSRP for the 2026 20RB starts at $178,801, and that is the figure this site displays, labeled as a dealer figure wherever it appears. It sleeps two, offers an optional pop-top berth on every floor plan, and trades the cassette toilets of its ProMaster rivals for insulation, hardwood cabinetry and a conventional RV bathroom.",
    whoFor: [
      "The Nova is built for couples who camp cold and value a quiet, well-finished cabin: cold-climate campers first. The R-15 Rockwool insulation is standard rather than a package, the fresh and black tanks ride above the floor inside the heated envelope, the windows are dual-pane acrylic, and the Truma Combi Eco Plus handles heat and hot water; the optional Cozy Wrap insulation package and grey-tank heaters extend the season further. Inside, the solid hardwood cabinetry and the fiberglass shower sit a class above the price point, which is why we class the Nova as value-premium: premium materials at a mid-market, dealer-negotiated price, with Sumo Springs front and rear smoothing the ride.",
      "The compromises start with the drivetrain: front-wheel drive only, with no all-wheel drive at any price, so the Nova is a pavement camper and the Sumo Springs are ride quality, not off-road kit. Coachmen publishes no price, so every figure is a dealer's and negotiation is part of the purchase. The optional tank heaters cover the grey tank only. And where the Winnebago Solis sleeps four as standard, the Nova is a two-person layout whose extra berth, the pop-top, is an extra-cost option on every floor plan.",
    ],
    priceStory:
      "Coachmen publishes no MSRP for the Nova, so there is no manufacturer price to display, and we will not dress a dealer's number up as one. The figure this site displays, $178,801, is the dealer MSRP for the 2026 20RB recorded in our [fact ledger](/about) from two independent dealers and re-corroborated in current dealer listings on October 16, 2026; it is labeled a dealer listing wherever it appears on this page. Current 2027 20RB units list higher (one dealer lists a 2027 at $195,170), lithium-equipped units sticker higher still, and advertised sale prices run far below MSRP across the line, so treat $178,801 as the opening position of a negotiation, not the transaction price. Against its ProMaster rivals, that dealer MSRP sits above Thor's published manufacturer prices (the [Tellaro](/models/thor-tellaro) from $140,560 and the [Sequence](/models/thor-sequence) from $151,060) and just below the [Winnebago Travato](/models/winnebago-travato) at $183,783, also a dealer figure, and the [Winnebago Solis](/models/winnebago-solis) 59PX at $180,487, a manufacturer price, though the entry Solis 59P at $156,254 undercuts it. What the Nova's money buys that none of those match is the insulation package and the interior finish. Coachmen's other Class B, the [Coachmen Galleria](/models/coachmen-galleria), carries the same insulation-and-hardwood formula to the long Sprinter chassis at dealer stickers from $236,822. Our [chassis comparison](/blog/promaster-vs-sprinter-vs-transit-class-b) covers how the ProMaster all of these vans share stacks up against the Sprinter and the Transit.",
    faqs: [
      {
        question: "How much does the Coachmen Nova cost?",
        answer:
          "Coachmen publishes no MSRP for the Nova, so there is no manufacturer price. The figure this site displays, $178,801, is the dealer MSRP for the 2026 20RB, recorded from two independent dealers and re-corroborated in current dealer listings on October 16, 2026, and it is labeled a dealer listing wherever it appears. A 2027 20RB lists at $195,170 at one dealer, lithium-equipped units sticker higher, and advertised sale prices run well below MSRP across the line, so the honest answer is a negotiation range with $178,801 near the top of it for a standard unit.",
      },
      {
        question: "How much fresh water does the Coachmen Nova hold?",
        answer:
          "27 gallons, on all three floor plans, per Coachmen's own specification pages, re-verified on October 16, 2026. Gray water is 20 gallons on the 20C and 20D and 23 gallons on the 20RB; black water is 19 gallons on the 20C and 20D and 10 gallons on the 20RB. Coachmen mounts the fresh and black tanks above the floor, inside the heated envelope, which is part of why the Nova is the cold-climate pick of the ProMaster group: the Solis carries 20 gallons, and the Thor Sequence and Tellaro vary by floor plan from 22 to 35.",
      },
      {
        question: "Does the Coachmen Nova have a cassette toilet?",
        answer:
          "No. Every Nova floor plan has an enclosed wet bath with a fiberglass shower and a flush toilet running to a black tank (19 gallons on the 20C and 20D, 10 gallons on the 20RB), per Coachmen's published specifications. That splits the ProMaster group cleanly: the Winnebago Solis is cassette throughout, the Thor Sequence and Tellaro fit a cassette on their 20U floor plans only, and the Nova is the conventional-bathroom entry, with dump-station emptying instead of a carry-out cassette.",
      },
      {
        question: "How many people can sleep in a Coachmen Nova?",
        answer:
          "Two, as the van leaves the factory in standard form. Coachmen's published spec tables list no sleeping capacity; dealer spec tables rate the Nova at two, and we publish two with that sourcing stated. Every floor plan offers an optional pop-top with an upper berth (it carries its own 190W solar panel and air conditioning), which is how a Nova sleeps a third or fourth person, as an extra-cost option rather than standard equipment. Buyers who need four berths included should look at the Winnebago Solis, which sleeps four in both floor plans.",
      },
      {
        question: "How does the Coachmen Nova compare with the Winnebago Solis and the Thor Sequence and Tellaro?",
        answer:
          "All four share the Ram ProMaster 3500 chassis, front-wheel drive and the 3.6L V6 gasoline engine, and split on equipment philosophy. The Nova's ground is insulation and finish: R-15 Rockwool standard where Thor publishes no insulation rating, dual-pane acrylic windows, a fiberglass shower where the competition uses ABS plastic, solid hardwood cabinetry, and a black tank on every floor plan. The Solis ($156,254 to $180,487, Winnebago's published prices) answers with a cassette toilet and four berths as standard. The Thor pair answer with price transparency: published manufacturer starting prices of $151,060 (Sequence) and $140,560 (Tellaro) against a Coachmen line whose only figures are dealers'. The Travato remains the premium benchmark of the group at $183,783 (a dealer figure), with the Nova's dealer MSRP of $178,801 just beneath it.",
      },
    ],
    relatedSlugs: [
      "best-class-b-vans-for-winter",
      "class-b-van-bathrooms-wet-bath-dry-bath",
      "class-b-fresh-water-capacity-compared",
      "how-much-does-a-class-b-van-cost",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["coachmen-nova"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "coachmen-galleria",
    tagline: "2026 · Sprinter 3500 EXT luxury tourer · 24A, 24FL, 24Q and 24RB floor plans",
    intro:
      "The Coachmen Galleria is the luxury touring coach of the factory Class B pool: a 24-foot camper on the long Mercedes-Benz Sprinter 3500 EXT chassis (170-inch wheelbase) from Coachmen, a Forest River brand, built in four floor plans (24A, 24FL, 24Q and 24RB), every one with a wet bath, a porcelain flush toilet running to a black tank, high-gloss hardwood cabinetry and R-15 insulation with Truma Combi heat and hot water. Fresh water is 26 gallons on all four floor plans, per Coachmen's own spec pages. All four are diesel, rear-wheel drive as standard with all-wheel drive optional. Coachmen publishes no price for the Galleria; the lowest verified dealer sticker is $236,822, and that is the figure this site displays, labeled as a dealer figure wherever it appears. It sleeps two, and it is built for couples who tour long distances on pavement and judge a van by its finish.",
    whoFor: [
      "The Galleria is built for long-distance tourers who want the Sprinter's diesel range and ride in the longest factory footprint in this pool, finished like furniture: custom high-gloss hardwood cabinetry with radius doors, a true lay-flat memory-foam power sofa, solid-surface countertops and a porcelain toilet. The equipment list runs deep as standard, 330W of solar, a 330 Ah AGM battery bank, a 2,000W Victron inverter, an Onan LP generator and Sumo Springs, with a 640 Ah lithium system and all-wheel drive on the options list, and a Forest River dealer network behind it. If your trips are long highway days between full-hookup stops and the cabin has to feel like a small luxury apartment at the end of them, this is the van.",
      "The compromises are size, price opacity and purpose. At 24 feet it has the biggest footprint in this pool, which buys the living space and costs parking ease and trail access; the all-wheel drive is an extra-cost option and this remains a touring coach, not a trail build. Coachmen publishes no price, so every figure is a dealer's, stickers for the same line spread tens of thousands of dollars apart, and advertised sale prices run far below sticker, which makes negotiation part of the purchase. It sleeps two, period, with no pop-top or extra berth at any price. And it is priced against the Airstream Interstate 24GLX and the Grech Terreno, and judged on finish.",
    ],
    priceStory:
      "Coachmen publishes no MSRP for the Galleria, so there is no manufacturer price to display, and we will not dress a dealer's number up as one. The figure this site displays, $236,822, is the dealer MSRP on a 2026 24QM listed by General RV Center, recorded in our [fact ledger](/about) on October 14, 2026 and re-corroborated in the same live listing on October 16, 2026; it is labeled a dealer listing wherever it appears on this page. Stickers on the current floor plans run higher (a 2026 24FL at $240,810, a 2026 24A at $255,756, 2026 24RB units to $271,962), and advertised sale prices run $70,000 to $105,000 below sticker across the line, so treat $236,822 as the opening position of a negotiation, not the transaction price. Against the Sprinter pool, that dealer sticker sits above the [Storyteller Overland MODE](/models/storyteller-overland-mode) at $192,206 (Storyteller's figure) and below the [Winnebago Revel](/models/winnebago-revel)'s $261,808 published MSRP, the [Grech Terreno](/models/grech-terreno) at $290,400, and the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx)'s ~$312,600 optioned sticker. Against its own sibling it is a $58,000 step up from the [Coachmen Nova](/models/coachmen-nova) at $178,801 (also a dealer figure), and the step buys the Sprinter chassis, four more feet of van and the luxury finish; the insulation-first formula underneath is shared. Our [chassis comparison](/blog/promaster-vs-sprinter-vs-transit-class-b) covers how the Sprinter stacks up against the Transit and the ProMaster.",
    faqs: [
      {
        question: "How much does the Coachmen Galleria cost?",
        answer:
          "Coachmen publishes no MSRP for the Galleria, so there is no manufacturer price. The figure this site displays, $236,822, is the dealer MSRP on a 2026 24QM, recorded from a General RV Center listing on October 14, 2026 and re-corroborated in the same live listing on October 16, 2026, and it is labeled a dealer listing wherever it appears. Stickers on the current floor plans (24A, 24FL, 24Q, 24RB) run from $240,810 to $271,962 by floor plan and options, and advertised sale prices run $70,000 to $105,000 below sticker, so the honest answer is a negotiation range that starts near $236,822 at sticker and lands far lower at sale.",
      },
      {
        question: "How much fresh water does the Coachmen Galleria hold?",
        answer:
          "26 gallons, on all four floor plans, per Coachmen's own specification pages, re-verified on October 16, 2026. Some dealer spec sheets claim 27 gallons; the disagreement is logged in our fact ledger, and we publish the manufacturer's figure. Gray water is 24 gallons on the 24A, 24FL and 24Q and 26 on the 24RB; black water runs 19 gallons (24A), 24 (24FL), 12 (24Q) and 26 (24RB). The 26-gallon fresh tank is mid-pack for a touring coach: more than the Solis's 20 and Airstream Interstate's 23, less than the current Revel 44E's 35 and Storyteller MODE's 37.",
      },
      {
        question: "Does the Coachmen Galleria have a cassette toilet?",
        answer:
          "No. Every Galleria floor plan has an enclosed wet bath with a sink and shower and a porcelain flush toilet running to a black tank (19 gallons on the 24A, 24 on the 24FL, 12 on the 24Q, 26 on the 24RB), per Coachmen's published specifications, with a black tank flush fitted as standard. That matches its ProMaster sibling, the Coachmen Nova, and splits the pool the same way: the Winnebago Solis is cassette throughout, the Thor Sequence and Tellaro fit a cassette on their 20U floor plans only, and the Galleria is a conventional-bathroom coach, with dump-station emptying instead of a carry-out cassette.",
      },
      {
        question: "How many people can sleep in a Coachmen Galleria?",
        answer:
          "Two. Coachmen's published spec tables list no sleeping capacity; dealer spec tables rate every Galleria floor plan at two, and we publish two with that sourcing stated. The berths are the true lay-flat memory-foam power sofa or, in the 24RB, convertible rear twin beds, and there is no pop-top or extra berth on the options list, so unlike its sibling the Coachmen Nova, which offers an optional pop-top berth on every floor plan, a Galleria cannot be made to sleep a third person. Buyers who need four berths included should look at the Winnebago Solis, which sleeps four in both floor plans.",
      },
      {
        question: "How does the Coachmen Galleria compare with the Coachmen Nova?",
        answer:
          "They are one brand's two answers to the same brief, split by chassis. Underneath, the formula is shared: R-15 insulation as standard, Truma Combi Eco Plus heat and hot water, hardwood cabinetry, a wet bath with a flush toilet and a black tank, and no published price on either. The Nova ($178,801, a dealer MSRP) is the smaller, cheaper van: a 20-foot-11-inch Ram ProMaster with front-wheel drive and a gasoline V6, an optional pop-top berth, and cold-climate hardware that makes it the insulation pick of the ProMaster group. The Galleria ($236,822, a dealer sticker) is the luxury tourer: a 24-foot-3-inch Sprinter 3500 EXT with a 2.0L turbo diesel, rear-wheel drive with all-wheel drive optional, a lay-flat power sofa, a porcelain toilet and a finish aimed at Airstream and Grech buyers. The roughly $58,000 step buys length, diesel torque, the Sprinter chassis and the interior finish; buyers who camp cold and drive short will not miss what it buys, and buyers who tour long distances will not miss what the Nova saves.",
      },
    ],
    relatedSlugs: [
      "best-class-b-vans-for-winter",
      "class-b-van-bathrooms-wet-bath-dry-bath",
      "how-much-does-a-class-b-van-cost",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["coachmen-galleria"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "grech-terreno",
    tagline: "2027 · Sprinter 3500XD luxury flagship · Terreno-ion AWD, Tour floor plan",
    intro:
      "The Grech Terreno is the luxury flagship of the factory Class B pool: for 2027 it is sold only as the Terreno-ion AWD, a hand-built coach on the Mercedes-Benz Sprinter 3500XD chassis (170-inch wheelbase, non-extended) with all-wheel drive and air suspension as standard, a lithium-ion power system in place of a generator, and the highest level of standard equipment in its class. Grech publishes its price: the 2027 MSRP starts at $290,400, the highest published manufacturer MSRP in our Class B pool. The one floor plan Grech's page publishes is the Tour—marketed as '22 ft' class (measuring 22 feet 10 inches / 274 inches bumper-to-bumper on the non-extended 170-inch Sprinter body), seating up to five and sleeping two, with a wet bath, a porcelain toilet on a macerator pump and Timberline diesel hydronic heat and hot water. Fresh water is 26 gallons, per Grech's owner's manual.",
    whoFor: [
      "The Terreno-ion is built for full-time luxury travelers and cold-climate tourers who want everything standard. There is effectively no options game to play: a 16.8 kWh Lithionics lithium system with a 3,000W Victron inverter replaces the generator entirely, all three tanks (fresh 26 gallons, gray 27, black 13) are 12V heated, the Timberline system handles heat and hot water, and the cabin is finished in hardwood cabinetry with radius doors, UltraLeather seating, a memory-foam power sofa bed and solid-surface countertops. Air suspension rides standard on the Sprinter 3500XD chassis, and Grech backs the conversion with a 3-year/36,000-mile limited warranty, the longest conversion coverage in this pool. If your travel is long-distance touring in any season and the van has to feel hand-made at the end of the day, this is the benchmark.",
      "The compromises are price, sleeping count and purpose. At $290,400 to start it is the most expensive van in this pool, and the discounting visible in Grech's own inventory feed (2027 units advertised from $256,500) means the transaction price is a negotiation the MSRP only opens. It seats up to five but sleeps two, period, with no pop-top or extra berth at any price. And while all-wheel drive and air suspension make it a confident all-weather tourer, Grech publishes no lift or off-road package, so it is a luxury road coach, not a trail build. Buyers cross-shopping it will judge it against the Airstream Interstate 24GLX and the Coachmen Galleria on finish, and on that ground the Terreno's standard-equipment list is its whole argument.",
    ],
    priceStory:
      "Grech does something its luxury rivals mostly do not: it publishes the price. The 2027 Terreno-ion AWD's MSRP starts at $290,400 on [Grech's model page](https://grechrv.com/model/2027-terreno-ion-awd/), and that manufacturer figure is what this site displays; a dealer unit in Grech's own inventory feed matches it exactly. What dealers actually ask is another matter: units in the same feed are advertised from $256,500 to $262,200, with one at the full $290,400 sticker, so treat the MSRP as the ceiling of a negotiation, not the transaction price, and never confuse a dealer's discount with Grech's figure. At $290,400 the Terreno-ion is the most expensive starting point in this pool: above the [Remote Vans Aegis](/models/remote-vans-aegis) at $247,900 direct (whose window sticker, for reference, runs to $346,900) and above the [Coachmen Galleria](/models/coachmen-galleria) at $236,822, a dealer sticker, since Coachmen publishes no price at all. The third luxury Sprinter, the [Airstream Interstate 24GLX](/models/airstream-interstate-24glx), stickers higher still at dealers, around $312,600 for an optioned unit, again with no factory figure. What the premium buys is specification as standard: the lithium power system, the heated tanks, the air suspension and the hand-finished cabin are the base van, not a packages list. Our [fact ledger](/about) records the figure and its sources.",
    faqs: [
      {
        question: "How much does the Grech Terreno cost?",
        answer:
          "Grech publishes the price: the 2027 Terreno-ion AWD's MSRP starts at $290,400 on Grech's own model page, and that manufacturer figure is the one this site displays. Dealer asking prices run lower: units in Grech's own inventory feed are advertised from $256,500 to $262,200, with one listed at the full $290,400 sticker, and those discounts are dealer prices, not Grech's. At $290,400 the Terreno-ion is the most expensive starting point in this pool, ahead of the Remote Vans Aegis at $247,900 direct and the Coachmen Galleria at $236,822, a dealer sticker.",
      },
      {
        question: "How much fresh water does the Grech Terreno hold?",
        answer:
          "26 gallons, per Grech's owner's manual, and the tank is 12V heated, as are the 27-gallon gray and 13-gallon black tanks, which makes the Terreno one of the few luxury coaches with genuine four-season plumbing. The 26-gallon fresh figure matches the Coachmen Galleria's 26 and sits ahead of the Airstream Interstate 24GLX's 23, below the Remote Vans pair's 30, the current Revel 44E's 35, and the Storyteller MODE's 37. Grech's 2027 model page publishes no tank capacities, so the manual is the manufacturer's record for them, re-verified on October 16, 2026.",
      },
      {
        question: "How many people can sleep in a Grech Terreno?",
        answer:
          "Two. Grech's 2027 page rates the Tour floor plan at seats up to five, sleeps up to two, and the only bed is the memory-foam power sofa bed (66 by 76 inches); there is no pop-top, bunk or extra berth on the specification at any price. That is the luxury Sprinter pattern in this pool: the Coachmen Galleria and the Airstream Interstate 24GLX also sleep two. Buyers who need four berths included should look at the Winnebago Solis, which sleeps four in both floor plans.",
      },
      {
        question: "What kind of bathroom and toilet does the Grech Terreno have?",
        answer:
          "A full wet bath with a window, a sink and a shower, and a porcelain toilet running through a macerator pump to a 13-gallon black tank, per Grech's published specifications; there is no cassette toilet. That splits the luxury Sprinter pair from the overland vans: the Coachmen Galleria is also a porcelain flush toilet to a black tank, while the Winnebago Solis is cassette throughout, the Storyteller MODE carries a portable toilet, and the Thor Sequence and Tellaro fit a cassette on their 20U floor plans only. The macerator means the Terreno empties at a dump station like a conventional motorhome, with the pump assisting the discharge.",
      },
      {
        question: "How does the Grech Terreno compare with the Coachmen Galleria and the Airstream Interstate 24GLX?",
        answer:
          "The three are the pool's luxury Sprinter tier, and they split on price transparency, size and specification. The Terreno ($290,400, Grech's published MSRP) is the shortest at 22 feet on the non-extended 170-inch chassis, the only one with all-wheel drive standard, and the only one with a full lithium system as standard equipment; its 3-year/36,000-mile conversion warranty is also the longest of the three. The Galleria ($236,822, a dealer sticker, since Coachmen publishes no price) is the longest at 24 feet 3 inches on the extended chassis, rear-wheel drive standard with all-wheel drive optional, with R-15 insulation, hardwood finish and an AGM battery bank as standard where the Terreno is lithium. The Interstate 24GLX is Airstream's entry on the same extended Sprinter chassis; Airstream publishes no base MSRP for it either, and optioned dealer units sticker around $312,600, above even the Terreno's published figure. All three sleep two and run a porcelain toilet to a black tank; the Terreno's argument is that everything is standard and the price is published.",
      },
    ],
    relatedSlugs: [
      "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
      "best-class-b-vans-for-winter",
      "class-b-fresh-water-capacity-compared",
      "how-much-does-a-class-b-van-cost",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["grech-terreno"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "airstream-interstate-24glx",
    tagline: "2027 · Sprinter 3500 Extended luxury tourer · seats seven, sleeps two",
    intro:
      "The Airstream Interstate 24GLX is the luxury tourer of the factory Class B pool: a 24-foot-9-inch coach on the Mercedes-Benz Sprinter 3500 Extended chassis (170-inch wheelbase) with all-wheel drive, air ride suspension and the segment's benchmark fit and finish. Its party trick is seating: belted places for up to seven, the most in this pool, wrapped around a lounge interior with Ultraleather seating, power day/night shades and two smart TVs, while the sleeping count stays at two on the 70-by-82-inch bed the power rear sofa folds into. Airstream publishes no base MSRP for the 24GLX; an optioned 2027 unit at Airstream of Minnesota stickers at $312,600, and that dealer figure is what this site displays, labeled as such. Fresh water is 23 gallons, per Airstream's own specification page. It is built for couples who tour long distances in first class and bring people along for the day.",
    whoFor: [
      "The 24GLX is built for luxury travelers who use the van as a vehicle, not just a bedroom: couples who tour long distances, host family on travel days and tailgate in comfort. Nothing else in the pool belts seven people, and the cabin backs the claim up, with swivel cab seats, a modular pedestal table, marine woven flooring and Airstream's signature aluminum ceiling and trim. The running gear is the touring spec: Sprinter 3500 Extended with all-wheel drive, a 2.0L high-output turbo diesel (208 hp, 332 lb-ft), air ride suspension, all-terrain tires and a 5,000-pound tow rating. Off-grid equipment is standard and serious: a 10.3 kWh heated lithium bank (17.2 kWh optional), 400W of solar, a 3,000W inverter, heated fresh and gray tanks and diesel hydronic heat and hot water, under a 2-year Airstream limited warranty. If the travel itself is the luxury, this is the benchmark.",
      "The compromises are price, length and sleeping count. There is no manufacturer base price to anchor on: the $312,600 figure is one dealer's sticker on an optioned unit, so every transaction is a negotiation that starts from whatever sticker the unit in front of you carries. At 24 feet 9 inches on the extended chassis it is the longest van in this pool, with the parking and maneuvering manners to match, and its 1,267-pound net carrying capacity is modest once seven seats are filled. And it sleeps two, period: seven belted seats make it a group day vehicle that hosts a couple overnight, not a family camper. Buyers who need berths should look at the Winnebago Solis; buyers who want this finish with a published price and a smaller footprint should look at the Grech Terreno.",
    ],
    priceStory:
      "Airstream publishes no base MSRP for the Interstate 24GLX, so there is no manufacturer price to display, and we will not dress a dealer's number up as one. The figure this site displays, $312,600, is the MSRP sticker on an optioned 2027 unit at Airstream of Minnesota, recorded in our [fact ledger](/about) on October 14, 2026 and re-corroborated in the same live listing on October 16, 2026; it is labeled a dealer listing wherever it appears on this page. For lineup context, Airstream does publish a starting price for the sibling Interstate 24GL, from $274,900, which is the closest thing to a factory anchor the 24-foot Interstate family has. Against the luxury Sprinter pool, the 24GLX's dealer sticker sits above the [Grech Terreno](/models/grech-terreno) at $290,400, which is Grech's published MSRP, and above the [Coachmen Galleria](/models/coachmen-galleria) at $236,822, also a dealer sticker, since Coachmen publishes no price either. What the 24GLX premium buys is the Airstream cabin, the seven-seat layout and the brand's dealer and service network, the deepest of the three. Our [chassis comparison](/blog/promaster-vs-sprinter-vs-transit-class-b) covers how the Sprinter stacks up against the Transit and the ProMaster.",
    faqs: [
      {
        question: "How much does the Airstream Interstate 24GLX cost?",
        answer:
          "Airstream publishes no base MSRP for the 24GLX, so there is no manufacturer price. The figure this site displays, $312,600, is the MSRP sticker on an optioned 2027 unit at Airstream of Minnesota, recorded on October 14, 2026 and re-corroborated in the same live listing on October 16, 2026, and it is labeled a dealer listing wherever it appears. Airstream does publish a starting price for the sibling Interstate 24GL, from $274,900. At $312,600 the 24GLX carries the highest figure in this pool, above the Grech Terreno's published $290,400 MSRP, with the caveat that one number is a dealer's sticker on an optioned unit and the other is a manufacturer's starting price.",
      },
      {
        question: "How much fresh water does the Airstream Interstate 24GLX hold?",
        answer:
          "23 gallons, per Airstream's own specification page, re-verified on October 16, 2026; the tank is 12V heated, as is the 24-gallon gray tank, and the waste tank is 11 gallons. That puts the 24GLX just below the Grech Terreno's 26 gallons and the Coachmen Galleria's 26, and below the adventure Sprinters (Remote Vans at 30, Revel 44E at 35, Storyteller MODE at 37).",
      },
      {
        question: "How many people can sleep and sit in an Airstream Interstate 24GLX?",
        answer:
          "It sleeps two and seats up to seven, both per Airstream's specification page. The seven belted positions are the most in this pool, and the two berths are the 70-by-82-inch bed formed by the power rear sofa and ottoman. That split is the 24GLX's identity: a group touring vehicle for the day that hosts a couple at night. The Grech Terreno seats up to five and the Coachmen Galleria up to four, and both also sleep two; buyers who need four berths included should look at the Winnebago Solis, which sleeps four in both floor plans.",
      },
      {
        question: "What kind of bathroom and toilet does the Airstream Interstate 24GLX have?",
        answer:
          "A space-saving wet bath with a shower and a foot-flush toilet running to an 11-gallon waste tank, per Airstream's specification page; the tank empties through a macerator pump system with an electric retract, and there is no cassette toilet. That matches the luxury Sprinter pattern in this pool: the Grech Terreno and Coachmen Galleria also run flush toilets to black tanks, while the Winnebago Solis is cassette throughout and the Thor Sequence and Tellaro fit a cassette on their 20U floor plans only. The macerator means the 24GLX empties at a dump station like a conventional motorhome, with the pump assisting the discharge.",
      },
      {
        question: "How does the Airstream Interstate 24GLX compare with the Grech Terreno and the Coachmen Galleria?",
        answer:
          "The three are the pool's luxury Sprinter tier, and they split on size, seating and price transparency. The 24GLX ($312,600, a dealer sticker on an optioned unit, since Airstream publishes no base MSRP) is the largest at 24 feet 9 inches on the extended chassis, the only one that seats seven, and the only one with all-wheel drive and air suspension standard at this size, with the strongest dealer network of the three. The Terreno ($290,400, Grech's published MSRP) is the shortest at 22 feet on the non-extended chassis, seats up to five, carries the largest standard battery of the three at 16.8 kWh against the 24GLX's 10.3, and backs the conversion for 3 years against Airstream's 2. The Galleria ($236,822, a dealer sticker) is the insulation-first entry at 24 feet 3 inches, rear-wheel drive standard, with an AGM bank as standard where both rivals are lithium. All three sleep two and run a flush toilet to a black tank; the 24GLX's argument is the cabin, the seating and the badge.",
      },
    ],
    relatedSlugs: [
      "best-class-b-vans-for-winter",
      "class-b-van-bathrooms-wet-bath-dry-bath",
      "how-much-does-a-class-b-van-cost",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["airstream-interstate-24glx"],
    verifiedDate: "2026-10-16",
  },
  {
    slug: "thor-palladium",
    tagline: "2027 · Compact Ford Transit 350 AWD adventure van · 1920 floor plan",
    intro:
      "The Thor Motor Coach Palladium is the compact, sub-$190,000 Ford Transit AWD entry in our 19-model verified pool: a 19-foot-8-inch high-roof Transit 350 with Ford's 310-horsepower 3.5L EcoBoost V6, a 31-gallon extended-range fuel tank, and a towering 6-foot-7-inch interior standing height that beats every Sprinter and ProMaster in this class. Thor publishes a $189,560 to $190,960 starting MSRP range on its own site for the 1920 floor plan—complete with 400Ah (~5.1 kWh) of Re(Li)able lithium storage, a 3,000W inverter, Timberline hydronic heat, and an enclosed wet bath with a 4.75-gallon cassette toilet.",
    whoFor: [
      "The Palladium is built for tall buyers and solo or couple adventure travelers who want genuine all-wheel drive and an enclosed wet bath inside a parking-lot-friendly 19-foot-8-inch footprint without stepping into Mercedes-Benz diesel maintenance or DEF systems. That 6' 7\" interior ceiling and 31-gallon gas tank make highway days and forest-road weekends feel effortless, and Ford's nationwide commercial service network sits behind the EcoBoost powertrain.",
      "The trade-offs are clear on the spec sheet. Standing 10 feet 4 inches tall at the roof shroud, the Palladium requires a 12-foot RV shop door and will not fit under standard 10-foot residential openings. Ford's Intelligent AWD delivers confident snow and graded-gravel traction, not two-speed low-range rock crawling, and the single 1920 floor plan sleeps two only with no pop-top option.",
    ],
    priceStory:
      "Thor Motor Coach publishes a $189,560 to $190,960 MSRP range on its official Palladium page, giving buyers a concrete factory anchor that Coachmen and Entegra withhold on their Transit models. At $189,560, the Palladium undercuts the [Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22) ($207,995) and [Grand Design Lineage Series VT](/models/grand-design-lineage-vt) ($208,813) by roughly $18,400–$19,200, and sits $72,248 below the AWD diesel [Winnebago Revel](/models/winnebago-revel)'s $261,808 published MSRP—making it the lowest-priced verified AWD Ford Transit in our [side-by-side comparison tool](/compare).",
    faqs: [
      {
        question: "How much does the 2027 Thor Palladium cost?",
        answer:
          "Thor Motor Coach publishes a starting MSRP range of $189,560 to $190,960 on its official Palladium product page for the 1920 floor plan, making it the lowest-priced verified Ford Transit AWD model in our 19-model pool.",
      },
      {
        question: "How tall is the Thor Palladium inside and outside?",
        answer:
          "Interior standing height is a class-leading 6 feet 7 inches, ideal for tall travelers. Exterior height is 10 feet 4 inches, meaning it exceeds 10-foot garage doors and requires a 12-foot RV shop opening for indoor storage.",
      },
      {
        question: "What battery and heating system does the Thor Palladium include?",
        answer:
          "It comes equipped with a 400Ah 12V Re(Li)able lithium bank (~5.1 kWh), a 3,000W pure sine wave inverter, 200W of rooftop solar, and a Timberline hydronic heating and hot water system with heated holding tanks.",
      },
      {
        question: "Does the Thor Palladium have a cassette toilet or a black tank?",
        answer:
          "It uses an enclosed wet bath with a 4.75-gallon cassette toilet alongside 23 gallons of fresh water and 20 gallons of gray water, so you can empty waste without an RV sewer hose.",
      },
      {
        question: "How does the Thor Palladium compare with the Grand Design Lineage VT and Winnebago Revel?",
        answer:
          "The Palladium ($189,560) wins on entry price, interior standing height (6' 7\"), and its 31-gallon fuel tank in a 19' 8\" body. The Grand Design Lineage VT ($208,813) steps up to 34 gallons of fresh water, 8.4 kWh of 51V lithium, under-chassis A/C, and an optional 4-sleeper pop-top, while the Winnebago Revel ($261,808 published MSRP) shifts to the Mercedes-Benz Sprinter diesel platform with 35 gallons of fresh water.",
      },
    ],
    relatedSlugs: [
      "best-transit-based-class-b-vans",
      "promaster-vs-sprinter-vs-transit-class-b",
      "class-b-vans-with-cassette-toilets",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["thor-palladium"],
    verifiedDate: "2026-12-03",
  },
  {
    slug: "pleasure-way-ontour-22",
    tagline: "2026 · Hand-crafted Ford Transit 350HD DRW AWD tourer · 5-year coach warranty",
    intro:
      "The Pleasure-Way Ontour 2.2 is the craftsmanship and warranty benchmark of the Ford Transit Class B segment: a 21-foot-10-inch hand-built touring coach on the dual-rear-wheel Transit 350HD AWD chassis (11,000 lbs GVWR), backed by a 5-year / 60,000-mile coach warranty—the longest factory conversion coverage in our 19-model pool. Pleasure-Way publishes a USD starting MSRP of $207,995 and equips it as a complete touring package: 460Ah (~5.9 kWh) of Eco-Ion self-heating lithium, a 3,000W Xantrex inverter, 300W of solar, Truma VarioHeat and AquaGo instant hot water, 28.2 gallons of fresh water, and 6 feet 6 inches of interior standing height.",
    whoFor: [
      "The Ontour 2.2 is built for couples who spend weeks on interstate highways, national park loops, and mountain passes and judge a Class B by cabinetry fit, quiet ride control, and long-term factory backing. The dual-rear-wheel Transit 350HD chassis resists crosswind sway far better than single-rear-wheel vans, Ford's 310-hp EcoBoost V6 runs on regular unleaded gas with service dealers everywhere, and the private enclosed wet bath uses a residential-style porcelain flush toilet.",
      "The trade-offs reflect its touring focus. While fresh water is generous at 28.2 gallons, the gray water holding tank is 15 gallons—so long showers fill gray capacity well before the fresh tank runs dry. It sleeps two only on its power memory-foam rear sofa/queen bed, and the dual-rear-wheel touring geometry favors snowy highways and graded dirt over tight technical two-tracks.",
    ],
    priceStory:
      "Pleasure-Way publishes a transparent $207,995 USD starting MSRP for the Ontour 2.2 AWD, placing it almost dollar-for-dollar alongside the [Grand Design Lineage Series VT](/models/grand-design-lineage-vt) ($208,813) while undercutting dealer baseline stickers on the [Entegra Coach Expanse](/models/entegra-expanse) (~$213,713) and [Coachmen Beyond](/models/coachmen-beyond) (~$215,000). Compared with luxury Sprinter tourers like the [Coachmen Galleria](/models/coachmen-galleria) (~$236,822) and [Grech Terreno-ion](/models/grech-terreno) ($290,400), the Ontour 2.2 delivers bespoke-grade finish, 5-year warranty protection, and standard self-heating lithium at tens of thousands less.",
    faqs: [
      {
        question: "How much does the 2026 Pleasure-Way Ontour 2.2 AWD cost?",
        answer:
          "Pleasure-Way publishes a starting USD MSRP of $207,995 for the Ontour 2.2 AWD on the Ford Transit 350HD dual-rear-wheel chassis.",
      },
      {
        question: "What warranty comes with the Pleasure-Way Ontour 2.2?",
        answer:
          "Pleasure-Way backs the Ontour 2.2 with a 5-year / 60,000-mile coach warranty plus a 5-year battery warranty on its Eco-Ion lithium system—the longest factory coach warranty across all 19 verified models on Starry Van.",
      },
      {
        question: "What lithium battery and solar system come standard on the Ontour 2.2?",
        answer:
          "Standard electrical hardware includes 460Ah of Eco-Ion self-heating LiFePO4 batteries (~5.9 kWh), a 3,000W Xantrex Freedom XC Pro inverter/charger, and 300W of rooftop solar with an MPPT controller.",
      },
      {
        question: "What are the water and bathroom specs on the Pleasure-Way Ontour 2.2?",
        answer:
          "It carries 28.2 gallons of fresh water, a 15-gallon gray tank, and an 11-gallon black tank serving a private enclosed wet bath with a porcelain flush toilet.",
      },
      {
        question: "Should I buy the Pleasure-Way Ontour 2.2 or the Coachmen Beyond?",
        answer:
          "Both ride on the Ford Transit 350HD 148\" EXT DRW AWD chassis with 310 hp EcoBoost V6 power and 15-gallon gray tanks. Choose the Ontour 2.2 ($207,995 published MSRP) for its 5-year / 60,000-mile warranty, standard 460Ah self-heating lithium, and hand-built cabinetry. Choose the Coachmen Beyond (~$215,000 dealer baseline) if you specifically want the 22D twin/king dinette or 22RB rear-bath floor plans or the optional Li3 640Ah lithium pack.",
      },
    ],
    relatedSlugs: [
      "best-transit-based-class-b-vans",
      "promaster-vs-sprinter-vs-transit-class-b",
      "off-grid-power-systems-class-b",
      "class-b-van-bathrooms-wet-bath-dry-bath",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["pleasure-way-ontour-22"],
    verifiedDate: "2026-12-03",
  },
  {
    slug: "grand-design-lineage-vt",
    tagline: "2026 · Four-season Ford Transit 350HD AWD · 8.4 kWh 51V & optional 4-sleeper pop-top",
    intro:
      "The Grand Design Lineage Series VT is the most technically ambitious factory Ford Transit AWD Class B on the market—bringing 51-volt off-grid power, four-season diesel hydronic heating, and an optional 4-sleeper pop-top to Ford's 310-horsepower EcoBoost chassis. Grand Design publishes a base MSRP of $208,813 for the 20-foot-11-inch Lineage VT, pairing an 8.4 kWh 51V Lithionics lithium bank and 3,000W inverter with a quiet 20,000 BTU under-chassis split air conditioner that leaves the roof open for Merlin solar or the optional LVT1-POP sleeping loft, alongside 34 gallons of fresh water and the AquaHaven expandable wet bath.",
    whoFor: [
      "The Lineage Series VT is built for four-season adventure buyers and families who want serious boondocking endurance (34 gal fresh water, 8.4 kWh 51V heated lithium, diesel hydronic heat, internal water lines) without paying $225,000–$290,000 for a Mercedes-Benz Sprinter diesel or dealing with DEF emissions systems. Adding the optional LVT1-POP integrated pop-top turns it into one of the only AWD, four-season, enclosed-wet-bath Class B vans in North America capable of sleeping four.",
      "The trade-offs deserve careful inspection. As a newer motorized entry from Grand Design, long-term 5-to-10-year owner reliability data is thinner than Winnebago's or Pleasure-Way's. Mounting the 20,000 BTU split A/C beneath the chassis keeps the roof whisper-quiet and uncluttered, though buyers driving deep rutted forest tracks should check underbody clearance, and adding the LVT1-POP pop-top pushes out-the-door pricing above the $208,813 base figure.",
    ],
    priceStory:
      "Grand Design publishes a $208,813 base MSRP on granddesignrv.com, positioning the Lineage Series VT right beside the [Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22) ($207,995) and $52,995 below the Sprinter-based [Winnebago Revel](/models/winnebago-revel)'s $261,808 published MSRP. Against the Revel, the Lineage VT matches 8.4 kWh of 51V heated Lithionics storage and nearly matches fresh water (34 gal vs. 35 gal) while adding a spacious AquaHaven expandable wet bath and optional 4-person pop-top sleeping—put them head to head in our [3-chassis comparison preset](/compare?vans=winnebago-revel,grand-design-lineage-vt,winnebago-travato).",
    faqs: [
      {
        question: "How much does the 2026 Grand Design Lineage Series VT cost?",
        answer:
          "Grand Design publishes a base MSRP of $208,813 on granddesignrv.com for the Lineage Series VT on the Ford Transit 350HD AWD chassis. Adding the optional LVT1-POP pop-top or other packages increases final sticker price.",
      },
      {
        question: "Can the Grand Design Lineage Series VT sleep 4 people?",
        answer:
          "Yes, when ordered with the optional LVT1-POP integrated rooftop pop-top loft. Standard builds sleep 2; adding the pop-top expands sleeping capacity to 4 while retaining AWD and an enclosed wet bath.",
      },
      {
        question: "How does the Lineage VT's air conditioner and 51V lithium system work?",
        answer:
          "Instead of a bulky rooftop A/C shroud, Grand Design fits a quiet 20,000 BTU under-chassis split A/C powered by an 8.4 kWh (8,448 Wh) 51V Lithionics lithium battery bank and 3,000W pure sine inverter, leaving roof space free for Merlin solar panels or the optional pop-top.",
      },
      {
        question: "How much fresh water does the Grand Design Lineage VT carry?",
        answer:
          "34 gallons of fresh water—the largest fresh water tank among all five verified Ford Transit Class B models—paired with a 23-gallon gray tank and a 4.7-gallon Thetford electric-flush cassette toilet inside the AquaHaven expandable wet bath.",
      },
      {
        question: "Is the Grand Design Lineage Series VT a four-season camper van?",
        answer:
          "Yes—we rate it four-season based on its diesel hydronic cabin and water heating system, internal protected water lines, and heated 51V Lithionics lithium battery bank.",
      },
    ],
    relatedSlugs: [
      "best-transit-based-class-b-vans",
      "class-b-vans-that-sleep-four",
      "off-grid-power-systems-class-b",
      "best-class-b-vans-for-winter",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["grand-design-lineage-vt"],
    verifiedDate: "2026-12-03",
  },
  {
    slug: "entegra-expanse",
    tagline: "2027 · Ford Transit 350HD 148\" EXT AWD · 21B power sofa & 21T twin/king layouts",
    intro:
      "The Entegra Coach Expanse brings two clean, livable 22-foot floor plans to the high-capacity Ford Transit 350HD 148\" EXT AWD chassis (11,000 lbs GVWR, 3.73 limited-slip axle): the 21B power rear sofa with an Onan 2,800W gas generator and the 21T twin-to-king layout with an optional 48V smart lithium package. Entegra Coach publishes no web MSRP; verified dealer baseline stickers start near ~$213,713 (spanning ~$213,713–$222,225 with frequent lot discounts), backed by a 2-year / 24,000-mile limited warranty, 6' 6\" standing headroom, and balanced 26-gallon fresh and 26-gallon gray tanks.",
    whoFor: [
      "The Expanse fits couples who want an extended 22-foot Ford Transit AWD touring van with genuine tank balance (26 gal fresh, 26 gal gray, and 16 gal black—solving the tiny 15-gallon gray tank bottleneck on several Transit competitors), 6' 6\" of standing room, and a 2-year / 24,000-mile warranty. Choosing between the traditional generator-equipped 21B and the all-electric 48V-lithium-optioned 21T lets buyers tailor electrical complexity to their exact travel style.",
      "The trade-offs center on pricing transparency and standard battery spec. Like Coachmen, Entegra Coach publishes no MSRP online, forcing buyers to compare dealer quotes carefully. Standard builds ship with dual 12V AGM batteries rather than lithium, so boondockers who want silent off-grid A/C need to budget specifically for the 21T's optional 48V lithium package.",
    ],
    priceStory:
      "Entegra Coach publishes no base MSRP on entegracoach.com, so this site transparently labels ~$213,713 as a dealer MSRP baseline rather than a manufacturer sticker. Typical 21B and 21T window stickers cluster between $213,713 and $222,225, though high-volume Entegra dealers frequently discount lot inventory well below sticker. Cross-shop it directly against its closest 22-foot Ford Transit 350HD peers: the [Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22) ($207,995 published MSRP) and [Coachmen Beyond](/models/coachmen-beyond) (~$215,000 dealer baseline).",
    faqs: [
      {
        question: "How much does the 2027 Entegra Coach Expanse cost?",
        answer:
          "Entegra Coach publishes no MSRP on its website. Verified dealer MSRP baselines start around $213,713 and run up to roughly $222,225 across 21B and 21T configurations, with substantial dealer discounts common on in-stock units.",
      },
      {
        question: "What is the difference between the Expanse 21B and 21T floor plans?",
        answer:
          "Both are 22' 0\" Ford Transit 350HD AWD vans sleeping two. The 21B pairs a power rear sofa bed with a propane galley and 2,800W Onan gas generator, while the 21T features twin beds that convert to a king and offers an optional 48V smart lithium all-electric package.",
      },
      {
        question: "How big are the holding tanks on the Entegra Expanse?",
        answer:
          "The Expanse carries 26 gallons of fresh water (24–26 gal across production sheets), a full 26-gallon gray tank, and a 16-gallon black tank—one of the best balanced tank ratios in the 22-foot Transit class.",
      },
      {
        question: "Does the Entegra Expanse come with lithium batteries standard?",
        answer:
          "No. Dual 12V AGM batteries are standard (paired with 200W solar and a 2,000W–3,000W inverter depending on trim); a 48V smart lithium package is available as an option on the 21T floor plan.",
      },
      {
        question: "What warranty covers the Entegra Coach Expanse?",
        answer:
          "Entegra Coach backs the Expanse with a 2-year / 24,000-mile limited coach warranty alongside Ford's factory Transit powertrain and bumper-to-bumper coverage.",
      },
    ],
    relatedSlugs: [
      "best-transit-based-class-b-vans",
      "promaster-vs-sprinter-vs-transit-class-b",
      "class-b-fresh-water-capacity-compared",
      "how-much-does-a-class-b-van-cost",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["entegra-expanse"],
    verifiedDate: "2026-12-03",
  },
  {
    slug: "coachmen-beyond",
    tagline: "2026 · Ford Transit 350HD DRW AWD · 22C, 22D & 22RB floor plans + Li3 lithium option",
    intro:
      "The Coachmen Beyond is the veteran floor-plan specialist of the Ford Transit AWD Class B world: a 22-foot-2-inch dual-rear-wheel Transit 350HD coach offered in three distinct layouts—the 22C power sofa, the 22D twin-to-king rear dinette, and the 22RB full-width rear bathroom—paired with Truma Combi Eco Plus heating and an optional Li3 640Ah (~8.2 kWh) Lithionics lithium system. Coachmen publishes no web MSRP; dealer base stickers start near ~$215,000 (with Li3 lithium builds stickering higher and lot discounts running deep).",
    whoFor: [
      "The Beyond is built for touring couples who already know the exact interior layout they want—especially buyers seeking the 22RB's full rear dry-entry bathroom layout or the 22D's twin-bed flexibility—on Ford's 310-hp EcoBoost AWD dually chassis. At 9 feet 11 inches tall, it also keeps a slightly sleeker roof profile than 10-foot-4-inch adventure Transits, and optioning the Li3 640Ah Lithionics package deletes the Onan generator in favor of quiet 3,000W Victron inversion and 12V DC air conditioning.",
      "The trade-offs mirror Coachmen's Nova and Galleria lines. Coachmen publishes no MSRP, so sticker-to-sale spreads are wide and negotiation matters. Standard gray water capacity is 15 gallons against 27–28 gallons of fresh water, and Coachmen's 12-month / 12,000-mile conversion warranty is shorter than Pleasure-Way's 5-year or Entegra's 2-year coverage.",
    ],
    priceStory:
      "Consistent with Coachmen's policy on the [Coachmen Nova](/models/coachmen-nova) and [Coachmen Galleria](/models/coachmen-galleria), Coachmen publishes no web MSRP for the Beyond. Our displayed ~$215,000 figure is transparently labeled a dealer MSRP baseline ($215,000–$225,000 base stickers, climbing when equipped with the Li3 640Ah Lithionics package, with steep dealer discounts off MSRP across the country). Compare it side by side with the [Pleasure-Way Ontour 2.2](/models/pleasure-way-ontour-22) and [Grand Design Lineage VT](/models/grand-design-lineage-vt) in our [Ford Transit AWD Trio preset](/compare?vans=grand-design-lineage-vt,pleasure-way-ontour-22,coachmen-beyond).",
    faqs: [
      {
        question: "How much does the 2026 Coachmen Beyond AWD cost?",
        answer:
          "Coachmen publishes no MSRP on coachmenrv.com. Dealer base MSRP stickers start around $215,000 to $225,000 (and run higher with the optional Li3 640Ah Lithionics lithium package), though advertised dealer sale prices routinely discount sharply below sticker.",
      },
      {
        question: "What are the three Coachmen Beyond floor plans?",
        answer:
          "Coachmen builds the 22' 2\" Beyond in three layouts: the 22C (power rear sofa), the 22D (rear twin beds / dinette converting to a king), and the 22RB (full rear bathroom with twin beds forward).",
      },
      {
        question: "What is the Coachmen Beyond Li3 lithium package?",
        answer:
          "Standard Beyond builds use dual AGM batteries with an Onan generator and a 2,000W Xantrex inverter. The optional Li3 package upgrades to a 640Ah Lithionics lithium bank (~8.2 kWh), a 3,000W Victron inverter/charger, dedicated alternator charging, and a 12V DC air conditioner while deleting the gas generator.",
      },
      {
        question: "How tall is the Coachmen Beyond inside and out?",
        answer:
          "Exterior height is 9 feet 11 inches across the line; interior standing height measures 6 feet 3 inches on the 22C and 22RB floor plans and 6 feet 6 inches on the 22D.",
      },
      {
        question: "How does the Coachmen Beyond compare with the Coachmen Galleria?",
        answer:
          "Both are Coachmen touring vans with Truma Combi Eco Plus heat and optional 640Ah Lithionics lithium. The Beyond (~$215,000 dealer baseline) rides on the 22' 2\" Ford Transit 350HD AWD gas chassis with Ford serviceability, while the Galleria (~$236,822 dealer baseline) stretches to 24' 3\" on the Mercedes-Benz Sprinter 3500 EXT diesel chassis.",
      },
    ],
    relatedSlugs: [
      "best-transit-based-class-b-vans",
      "promaster-vs-sprinter-vs-transit-class-b",
      "off-grid-power-systems-class-b",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["coachmen-beyond"],
    verifiedDate: "2026-12-03",
  },
  {
    slug: "winnebago-ekko-22a",
    tagline: "2026 · Ford Transit AWD Cutaway · 50-gal heated water & 65.3 cu. ft. gear garage",
    intro:
      "The Winnebago EKKO 22A (often transcribed as \"Winnebago Echo\" in voice search) is the zero-slide composite crossover that created a new category between Class B vans and traditional Class C motorhomes: built on the 310-hp Ford Transit AWD dual-rear-wheel cutaway, it carries 50 gallons of fresh water, 51 gallons of gray water, a 65.3-cubic-foot heated pass-through gear garage, and a pivoting-wall dry/wet bath in a 23-foot footprint. Winnebago lists the 2026 EKKO 22A from $215,551 base MSRP before freight, pop-top, or options.",
    whoFor: [
      "The EKKO 22A is built for couples and families who tried a steel-body Class B van and immediately hit its water, insulation, and bike-storage ceilings—without wanting the bulk or mechanical complexity of slide-out Class C motorhomes. Putting all tanks and water lines inside a heated above-floor compartment while enclosing a full pass-through gear garage changes multi-day mountain and ski travel.",
      "The physical trade-offs versus a steel Class B van are real and worth measuring before you buy. At 86.5 inches wide and 10 feet 6 inches tall, the EKKO 22A overhangs tight urban parking spots, catches branches on narrow forest two-tracks, and strictly requires a 12-foot RV shop door. Winnebago also ships all-season tires standard and does not publish ground clearance.",
    ],
    priceStory:
      "Winnebago publishes a $215,551 base MSRP for the 2026 EKKO 22A on winnebago.com before destination, pop-top, batwing awning, or lithium/generator-delete options. At that starting number, it undercuts the steel-body [Winnebago Revel](/models/winnebago-revel) ($261,808 published MSRP) by $46,257 while carrying 15 more gallons of fresh water (50 gal vs. 35 gal), more than double the gray water (51 gal vs. 21 gal), and a much larger gear garage, and sits $34,463 below its Sprinter diesel sibling, the [Winnebago EKKO 23B](/models/winnebago-ekko-23b) ($250,014). Compare it against the direct-to-consumer [AEONrv](/models/aeonrv) ($229,500) and [Winnebago Revel](/models/winnebago-revel) in our [Crossover vs. Van benchmark](/compare?vans=winnebago-ekko-22a,aeonrv,winnebago-revel) or verify every source link in our [fact ledger](/about).",
    faqs: [
      {
        question: "How much does the 2026 Winnebago EKKO 22A cost?",
        answer:
          "Winnebago publishes a $215,551 base MSRP for the 2026 EKKO 22A before freight, pop-top loft, awning, and electrical options. Optioned dealer stickers commonly run higher, though nationwide Winnebago dealer discounting varies by season.",
      },
      {
        question: "Will a Winnebago EKKO 22A fit in a 10-foot garage door?",
        answer:
          "No. The EKKO 22A measures 10 feet 6 inches tall, 23 feet 0 inches long, and 7 feet 2.5 inches (86.5 inches) wide. It never fits a 7-foot, 8-foot, or 10-foot garage door and strictly requires a 12-foot RV shop door.",
      },
      {
        question: "How much fresh and gray water does the Winnebago EKKO 22A hold?",
        answer:
          "The EKKO 22A carries 50 gallons of fresh water and 51 gallons of gray water—all mounted above the floor inside a heated compartment—plus a 5-gallon swiveling cassette toilet (compared with 35 gal fresh / 21 gal gray on the current Winnebago Revel 44E).",
      },
      {
        question: "Can the Winnebago EKKO 22A sleep four people?",
        answer:
          "Standard rear 32-by-76-inch WinnSleep twin/flex beds sleep two adults, and adding Winnebago's optional pop-top loft expands sleeping capacity to four (with an optional inflatable cab bed also available).",
      },
      {
        question: "How does the EKKO 22A electrical system work?",
        answer:
          "Winnebago equips the EKKO 22A with a 320Ah (~4.1 kWh) heated Lithionics lithium battery, a 2,000W pure sine wave inverter, a dedicated second under-hood alternator, 455W of rooftop solar (220W flexible with the pop-top), and a 2,800W gas generator that can be deleted in favor of a second 320Ah lithium pack.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "class-b-fresh-water-capacity-compared",
      "best-class-b-vans-for-winter",
      "best-transit-based-class-b-vans",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["winnebago-ekko-22a"],
    verifiedDate: "2026-12-04",
  },
  {
    slug: "winnebago-ekko-23b",
    tagline: "2026 · Mercedes-Benz Sprinter 3500 AWD Cutaway · 530W solar & 3–5 sleeper lounge",
    intro:
      "The Winnebago EKKO 23B (often transcribed as \"Winnebago Echo\" in voice search) takes the EKKO zero-slide composite blueprint and moves it onto the elevated 170-inch Mercedes-Benz Sprinter 3500 AWD cutaway chassis, adding standard all-terrain tires, 530W of rooftop solar, a 4-mode multifunctional front lounge, and sleeping for three standard—or up to five with the optional pop-top. Winnebago lists the 2026 EKKO 23B from $250,014 base MSRP.",
    whoFor: [
      "The EKKO 23B is aimed at buyers who want Mercedes-Benz diesel AWD range, longer 80-inch rear flex beds, and a true living lounge that seats four belted passengers and sleeps three without opening a pop-top. You keep the EKKO's signature 50-gallon fresh / 51-gallon gray heated tank core and 54.6-cubic-foot heated rear gear garage, backed by Winnebago's nationwide dealer network.",
      "Compared with a 144-inch steel Sprinter van, the EKKO 23B asks for real real-estate compromises: 24 feet 6 inches long, 86.5 inches wide, and 10 feet 11 inches tall. It strictly demands a 12-foot RV shop door for indoor storage, uses dual 20-pound propane cylinders for heating and hot water, and Winnebago does not publish a ground clearance number.",
    ],
    priceStory:
      "Winnebago publishes a $250,014 starting MSRP for the 2026 EKKO Sprinter 23B—$34,463 above the Ford Transit [Winnebago EKKO 22A](/models/winnebago-ekko-22a) ($215,551) and roughly $10,365 below the dealer-sourced starting sticker of its direct Sprinter AWD composite rival, the [Tiffin Open Trail 25 AO](/models/tiffin-open-trail-25ao) (~$260,379). Compare both zero-slide Sprinter crossovers side by side in our [Sprinter AWD Crossover Showdown](/compare?vans=winnebago-ekko-23b,tiffin-open-trail-25ao) and inspect every verified receipt in our [fact ledger](/about).",
    faqs: [
      {
        question: "How much does the 2026 Winnebago EKKO 23B Sprinter cost?",
        answer:
          "Winnebago publishes a $250,014 starting MSRP for the 2026 EKKO 23B before options such as the pop-top loft, 630Ah lithium upgrade with generator delete, and freight.",
      },
      {
        question: "What are the key differences between the EKKO 22A and EKKO 23B?",
        answer:
          "The EKKO 22A ($215,551) rides on the 23' 0\" Ford Transit EcoBoost gas AWD cutaway with 455W solar and 65.3 cu. ft. of garage volume. The EKKO 23B ($250,014) moves to the 24' 6\" Mercedes-Benz Sprinter 3500 diesel AWD cutaway with standard all-terrain tires, 530W solar, longer 80-inch rear beds, a 4-mode lounge sleeping 3 standard (5 with pop-top), and a 54.6 cu. ft. heated gear garage (64 cu. ft. total exterior storage).",
      },
      {
        question: "What garage door height is required for a Winnebago EKKO 23B?",
        answer:
          "At 10 feet 11 inches tall and 86.5 inches wide, the EKKO 23B requires a 12-foot RV shop door. It will not fit inside standard residential garages or 10-foot doors.",
      },
      {
        question: "Can you get the EKKO 23B without a generator?",
        answer:
          "Yes. Standard equipment includes a 320Ah (~4.1 kWh) heated Lithionics battery and a 2,500W LP generator, and Winnebago offers an optional 630Ah (~8.1 kWh) Lithionics upgrade paired with a generator delete.",
      },
      {
        question: "Does Winnebago publish ground clearance for the EKKO 23B?",
        answer:
          "No. Winnebago specifies an elevated Mercedes-Benz Sprinter 3500 AWD cutaway stance with standard all-terrain tires and a 11,030-lb GVWR, but does not publish an official ground clearance figure on winnebago.com.",
      },
    ],
    relatedSlugs: [
      "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
      "best-compact-4x4-class-c-rvs",
      "best-sprinter-awd-camper-vans",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "class-b-vans-that-sleep-four",
      "class-b-fresh-water-capacity-compared",
      "best-class-b-vans-for-winter",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["winnebago-ekko-23b"],
    verifiedDate: "2026-12-04",
  },
  {
    slug: "aeonrv",
    tagline: "2026 · Ford Transit AWD 1-Ton SRW (156\" WB) · R-15 all-electric cabin, 1,600 lb OCCC & 2\" lift",
    intro:
      "Built factory-direct in Reno, Nevada, the AEONrv is an all-electric, 100% propane-free Ford Transit AWD 1-Ton single-rear-wheel (156\" wheelbase) composite crossover engineered from the ground up for four-season off-grid travel. Priced at $229,500 plus options and taxes (4 to 8 week lead time), every 22-foot AEONrv ships standard with a thermal-transfer-free R-15 composite cabin, 1,600 lbs of OCCC payload before options (9,950 lbs GVWR), Van Compass Stage 3 Topo 2.0 2-inch lift with Falcon 2.1 shocks, BFG KO3 tires, 59 gallons of internal fresh water, 800W of rigid solar, a 5.12 kWh 24V Victron Energy NG battery mounted inside the heated R-15 cabin envelope (expandable to 10.24 or 15.36 kWh), and a 65+ cubic-foot heated bike garage.",
    whoFor: [
      "The AEONrv is tailor-made for ski-town boondockers, remote workers, and cyclists who want genuine R-15 composite thermal integrity on nimble single rear wheels without propane tanks or noisy generators. Because its Victron Energy NG lithium bank and PEX-A plumbing sit inside the R-15 insulated thermal envelope—separated from the cab glass by a lockable insulated sliding door—the batteries stay warm with the living space without wasting parasitic pad energy, while a quiet 26–37 dB 9,000 BTU mini-split heat pump (to -13°F) and Espar S3 B2L gas heater (to 13,000 ft) manage four-season climate.",
      "Shoppers should weigh direct-to-consumer logistics, towing, and bed layout against its extended dually sibling. At 22' 0\" long, 84\" (7' 0\") wide, and ~10' 0\" tall, the SRW AEONrv sleeps 2–3 (60\" × 80\" queen + dinette), tows up to 3,500 lbs (350-lb tongue), and needs a 12-foot RV shop door. Buyers wanting 4 belted seats, north-south twin/king beds, 70 gallons of fresh water, 2,350 lbs OCCC, and 10.24 kWh / 1,200W solar standard should step up to the separate [AEONrv EXT](/models/aeonrv-ext) ($239,500).",
    ],
    priceStory:
      "AEONrv sells factory-direct at $229,500 plus options and taxes for the 22-foot single-rear-wheel AEONrv (4 to 8 week lead time), with additional 5.12 kWh Victron Energy NG lithium modules priced at $3,000 each (up to 15.36 kWh). Stepping up $10,000 to the separate 23' 6\" dual-rear-wheel [AEONrv EXT](/models/aeonrv-ext) ($239,500) doubles standard lithium to 10.24 kWh, boosts solar to 1,200W, expands fresh water to 70 gallons, and raises OCCC payload to 2,350 lbs before options ([compare AEONrv vs. AEONrv EXT](/compare/aeonrv-vs-aeonrv-ext) or [Winnebago EKKO 22A vs. AEONrv](/compare/winnebago-ekko-22a-vs-aeonrv)).",
    faqs: [
      {
        question: "How much does a 2026 AEONrv cost and what is the lead time?",
        answer:
          "AEONrv publishes a $229,500 factory-direct base price (plus options and taxes) for the 22' 0\" single-rear-wheel AEONrv, with a 4 to 8 week factory lead time. The separate 23' 6\" dual-rear-wheel AEONrv EXT starts at $239,500. Optional 5.12 kWh Victron Energy NG battery expansions add $3,000 each.",
      },
      {
        question: "What are the GVWR, OCCC payload, and towing capacity of the AEONrv?",
        answer:
          "Per AEONrv's December 16, 2026 Data Sheet, the 22-foot single-rear-wheel AEONrv carries a 9,950-lb GVWR, 1,600 lbs of OCCC payload before options, and a 3,500-lb max towing rating (350 lbs tongue weight) with an integrated 7-pin harness and Class 3 hitch.",
      },
      {
        question: "How much fresh water, battery capacity, and solar does the AEONrv include?",
        answer:
          "The AEONrv holds 59 gallons of internal fresh water with Clearsource two-stage filtration and a 25-gallon freeze-protected gray tank. Electrical starts at 5.12 kWh (25.6V 200Ah Victron Energy NG) mounted in-cabin within the R-15 thermal envelope, paired with a 3,000VA 24V Victron inverter/charger, 800W rigid solar, and up to 1,400W of dual Victron Orion XS alternator charging (upgradeable to 10.24 or 15.36 kWh).",
      },
      {
        question: "Are the AEONrv's lithium batteries heated for winter camping?",
        answer:
          "Rather than strapping exposed batteries underneath the chassis, AEONrv mounts its Victron Energy NG batteries and electrical system inside the conditioned R-15 insulated cabin thermal envelope, keeping them warm alongside the living space without requiring separate battery heating pads.",
      },
      {
        question: "How does the AEONrv differ from the AEONrv EXT?",
        answer:
          "The AEONrv EXT ($239,500) is a separate model built on the longer 178\" wheelbase Ford Transit AWD 1-Ton dual-rear-wheel cutaway (23' 6\" × 7' 2\", 11,000 lbs GVWR, 2,350 lbs OCCC, 4,500-lb towing), adding 70 gal fresh / 35 gal gray water, 10.24 kWh Victron NG lithium and 1,200W solar standard, 4 belted travel seats, and rear twin/king beds sleeping 3–4.",
      },
    ],
    relatedSlugs: [
      "aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper",
      "best-compact-4x4-class-c-rvs",
      "premier-camper-van-system-builders-vs-mass-market-rv-quality",
      "rvia-vs-noah-custom-camper-van-insurance-financing-resale",
      "best-class-b-vans-for-winter",
      "off-grid-power-systems-class-b",
      "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["aeonrv"],
    verifiedDate: "2026-12-23",
  },
  {
    slug: "aeonrv-ext",
    tagline: "2026 · Ford Transit AWD 1-Ton DRW (178\" WB) · 2,350 lb OCCC, 70 gal water & 10.24 kWh / 1,200W solar",
    intro:
      "A standalone extended model rather than a trim package on the 22-foot SRW rig, the AEONrv EXT builds AEONrv's wood-free, thermal-transfer-free R-15 composite cabin onto the 178-inch-wheelbase Ford Transit AWD 1-Ton dual-rear-wheel cutaway (11,000 lbs GVWR). Priced at $239,500 factory direct plus options and taxes (4 to 8 week lead time), it delivers 2,350 lbs of OCCC payload before options, 70 gallons of internal fresh water, 35 gallons of freeze-protected gray water, 10.24 kWh (2 × 5.12 kWh) of in-cabin 24V Victron Energy NG lithium, 1,200W of rigid solar, 4 belted travel seats with child LATCH, and north-south rear twin beds sleeping 3 to 4.",
    whoFor: [
      "The AEONrv EXT is engineered for families of three or four, couples wanting twin-to-king beds without giving up four-season off-grid autonomy, and heavy-gear travelers who run out of payload in mass-market cutaway crossovers. Even with all 70 gallons of fresh water filled (584 lbs), 1,766 lbs of net OCCC payload remain for four travelers, e-bikes inside the 70+ cu. ft. heated garage, and a 450-lb tongue load (4,500-lb towing, 15,000-lb GCWR).",
      "Shoppers cross-shopping the Winnebago EKKO 22A or Entegra Condor 22T should weigh layout details and factory-direct service. At 23' 6\" long, 7' 2\" (86\") wide, and ~10' 0\" tall (over a foot lower than the 11' 1\" Condor/Granite Ridge), the EXT requires a 12-foot RV shop door and uses a single-room private bath with flip-up sink (offering a Separett Tiny, 4.75-gal Thetford cassette, or no toilet for custom owner installs) rather than a pivoting dry-wall partition. Ford dealers nationwide service the 3.5L EcoBoost AWD chassis, while AEONrv supports the coach directly from Reno.",
    ],
    priceStory:
      "At $239,500 factory direct (plus options and taxes, 4–8 week lead time), the AEONrv EXT costs only $10,000 more than the 22-foot [AEONrv](/models/aeonrv) ($229,500) while including a second 5.12 kWh Victron NG battery ($3,000 value on SRW), +400W extra rigid solar (1,200W total), Torque 16\" satin black aluminum dually wheels with Toyo Open Country A/T III tires, +750 lbs more OCCC (2,350 lbs), and +11 gallons more fresh water (70 gal). Stack it directly against the [Winnebago EKKO 22A](/compare/winnebago-ekko-22a-vs-aeonrv-ext) ($215,551+ base before lithium/solar options) and [22-ft SRW AEONrv](/compare/aeonrv-vs-aeonrv-ext).",
    faqs: [
      {
        question: "Is the AEONrv EXT a separate model or an option on the AEONrv?",
        answer:
          "The AEONrv EXT is a separate standalone model built on the 178-inch-wheelbase Ford Transit AWD 1-Ton dual-rear-wheel cutaway (23' 6\" L × 7' 2\" W, 11,000 lbs GVWR), distinct from the 22' 0\" 156-inch-wheelbase single-rear-wheel AEONrv (9,950 lbs GVWR).",
      },
      {
        question: "How much payload (OCCC) and towing capacity does the AEONrv EXT have?",
        answer:
          "Per AEONrv's December 16, 2026 EXT Data Sheet, the AEONrv EXT carries an 11,000-lb GVWR with 2,350 lbs of OCCC payload before options—leaving 1,766 lbs of net capacity even with a full 70-gallon (584-lb) fresh-water tank—plus a 4,500-lb max tow rating (450 lbs tongue weight, 15,000 lbs GCWR).",
      },
      {
        question: "What battery, solar, and heating systems come standard on the AEONrv EXT?",
        answer:
          "Every $239,500 AEONrv EXT includes 10.24 kWh (2 × 5.12 kWh 25.6V-200Ah Victron Energy NG batteries) mounted in-cabin within the R-15 insulated thermal envelope (upgradeable to 15.36 kWh for +$3,000), a 3,000VA 24V Victron inverter/charger, 1,200W rigid rooftop solar (Victron 150/45 MPPT), up to 1,400W dual Victron Orion XS alternator charging, a quiet 9K BTU mini-split heat pump (to -13°F), and an Espar S3 B2L 2kW gas heater.",
      },
      {
        question: "How many people can ride and sleep in the AEONrv EXT?",
        answer:
          "The AEONrv EXT provides seatbelts for 4 travelers (including two 3-point dinette belts with child safety seat LATCH) and sleeps 3 to 4 across two rear north-south twins (78\" × 32\" and 76\" × 32\", which join via a cuddle cushion, combine into an 82\" × 40\" east-west bed, or convert to an 82\" × 74\" King bed with the optional $650 kit) plus a 36\" × 71\" convertible dinette bed.",
      },
      {
        question: "How does the AEONrv EXT compare to the Winnebago EKKO 22A?",
        answer:
          "Both ride the 11,000-lb GVWR Ford Transit AWD dually cutaway with twin-bed layouts and heated rear bike garages, and real optioned street prices overlap closely around $239,500. The AEONrv EXT delivers more than double the standard lithium (10.24 kWh vs. ~4.1 kWh), 5.4× the base solar (1,200W vs. 220W), 20 extra gallons of fresh water (70 gal vs. 50 gal), wood-free R-15 walls, a standard 2\" Van Compass lift, and 2,350 lbs published OCCC, whereas the EKKO 22A offers Winnebago's pivoting dry-wall bath and nationwide RV dealer network.",
      },
    ],
    relatedSlugs: [
      "aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper",
      "best-compact-4x4-class-c-rvs",
      "winnebago-ekko-22a-vs-23b-price-payload-buying-guide",
      "premier-camper-van-system-builders-vs-mass-market-rv-quality",
      "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
      "best-class-b-vans-for-winter",
      "rvia-vs-noah-custom-camper-van-insurance-financing-resale",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["aeonrv-ext"],
    verifiedDate: "2026-12-23",
  },
  {
    slug: "tiffin-open-trail-25ao",
    tagline: "2027 · Mercedes-Benz Sprinter 3500XD AWD Cutaway · 93 cu. ft. basement & 84\" narrow body",
    intro:
      "The Tiffin Open Trail 25 AO brings Tiffin's motorhome cabinetry and massive 93-cubic-foot basement storage into an 84-inch-wide, zero-slide Mercedes-Benz Sprinter 3500XD AWD composite coach. Built with 48 gallons of fresh water, 48 gallons of gray water, dual-pane glass windows, a Victron MultiPlus-II 3,000W inverter, 310Ah Lithionics lithium, and optional Agile Offroad RIP Kit suspension, it targets buyers cross-shopping the Winnebago EKKO 23B. Tiffin publishes no factory MSRP; verified dealer MSRP stickers start near ~$260,379.",
    whoFor: [
      "The Open Trail 25 AO appeals to touring couples who want maximum dry gear storage (93 cubic feet across pass-through basement bays), a full 78-by-80-inch rear twin/king bed conversion, and Tiffin's interior finish in a trim 7-foot-wide zero-slide shell. Standard Starlink Mini prep, Nations secondary alternator charging, and a choice between a 4.0 kW LP or optional 3.2 kW diesel generator make it a versatile cross-country cruiser.",
      "Buyers should look closely at pricing transparency, dimensions, and options. Tiffin publishes no MSRP on tiffinmotorhomes.com, so negotiating off dealer stickers is essential (with lot prices frequently advertised well below window MSRP). At 25 feet 6 inches long and 11 feet 2 inches tall, it is the longest and tallest cutaway crossover in our lineup, requires a 12-foot RV shop door, and treats rooftop solar (400W) and Agile Offroad suspension as optional upgrades.",
    ],
    priceStory:
      "Consistent with Coachmen and Entegra Coach, Tiffin Motorhomes publishes no MSRP on tiffinmotorhomes.com or its Build Your Own tool. Our displayed ~$260,379 baseline is transparently marked dealer-sourced from verified window stickers (~$260,379–$270,207+ MSRP, with real-world dealer lot discounts often landing in the $170,000–$215,000 range). Compare it directly with the [Winnebago EKKO 23B](/models/winnebago-ekko-23b) ($250,014 factory MSRP) in our [Sprinter AWD Crossover Showdown](/compare?vans=winnebago-ekko-23b,tiffin-open-trail-25ao) and review the MY2027 spec sheet citation in our [fact ledger](/about).",
    faqs: [
      {
        question: "How much does a Tiffin Open Trail 25 AO cost?",
        answer:
          "Tiffin does not publish factory MSRP on tiffinmotorhomes.com. Verified dealer MSRP window stickers for the Open Trail 25 AO span roughly $260,379 to $270,207+, though advertised dealer sale prices frequently discount into the $170,000 to $215,000 band.",
      },
      {
        question: "What are the exterior dimensions of the Tiffin Open Trail 25 AO?",
        answer:
          "Per Tiffin's official MY2027 specification sheet, the Open Trail 25 AO measures 25 feet 6 inches long, 7 feet 0 inches (84 inches) wide, and 11 feet 2 inches tall, with 6 feet 8 inches of interior standing height and an 11,030-lb GVWR. It strictly requires a 12-foot RV shop door.",
      },
      {
        question: "How much fresh and gray water does the MY2027 Open Trail 25 AO hold?",
        answer:
          "Tiffin's MY2027 official spec sheet lists 48 gallons of in-house fresh water and 48 gallons of gray water on the 25 AO floor plan (38 gallons fresh on the sibling 25 CO), plus a 4.5-gallon Thetford C220 cassette toilet.",
      },
      {
        question: "Does the Open Trail 25 AO come with solar and off-road suspension standard?",
        answer:
          "Solar prep with a 30A controller and rear SumoSprings are standard; dual 200W (400W) rooftop solar panels and the Agile Offroad Premium RIP Kit with Bilstein struts and 7,500-lb leaf springs are factory options.",
      },
      {
        question: "What warranty covers the Tiffin Open Trail 25 AO?",
        answer:
          "Tiffin Motorhomes backs the Open Trail with a 12-month / 12,000-mile factory limited coach warranty alongside Mercedes-Benz chassis coverage.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "best-sprinter-awd-camper-vans",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "class-b-fresh-water-capacity-compared",
      "how-much-does-a-class-b-van-cost",
      "off-grid-power-systems-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["tiffin-open-trail-25ao"],
    verifiedDate: "2026-12-04",
  },
  {
    slug: "supertramp-paragon",
    tagline: "2026 · Ford F-350 4x4 Bed-Delete · Turnkey $199k vacuum-infused composite expedition truck",
    intro:
      "Built in Golden, Colorado, the Supertramp Paragon disrupts the expedition-truck price wall: a turnkey Ford F-350 4x4 long-bed bed-delete truck fitted with a one-piece vacuum-infused composite habitat starting at $199,000—less than many AWD Class B Sprinter vans. Standard hardware includes Ford's 7.3L Godzilla V8 gas engine, 4x4 low-range with a rear differential locker, 35-inch Falken Wildpeak AT4 tires, a towering 7-foot-0-inch interior ceiling, 40 gallons of fresh water, an enclosed wet bath, and a 50-square-foot pass-through bike garage.",
    whoFor: [
      "The Paragon is built for backcountry hunters, desert overlanders, and mountain families who need true solid-axle F-350 4x4 low-range traction and a rear locker—capability no unibody AWD Sprinter or Transit can match—without spending $385,000 to $505,000 on a boutique expedition rig. You can configure it from a nimble Regular Cab gas setup up to a Crew Cab 6.7L Power Stroke diesel with Carli Stage 2 suspension and 900Ah of lithium.",
      "Go in with clear eyes on spec transparency and options. Supertramp does not publish exterior length, body width, exterior roof height, GVWR, ground clearance, fuel capacity, or warranty term on its live /paragon/ pages—so you must verify exact build dimensions and payload directly with Golden before assuming 12-foot shop door clearance. Options like Crew Cab (+$5,100), Power Stroke diesel (+$14,590), Carli Stage 2 (+$14,500), air conditioning (+$5,300), and Stage 2 900Ah lithium (+$10,000) also push final out-the-door builds well above the $199,000 entry mark.",
    ],
    priceStory:
      "Supertramp Campers publishes a $199,000 turnkey introductory base price on supertrampcampers.com/paragon/ including the Regular Cab Ford F-350 4x4 truck and composite camper. That undercuts the [Winnebago Revel](/models/winnebago-revel)'s $261,808 published MSRP by $62,808 and sits nearly $186,000 below the [Rossmönster Baja Trail](/models/rossmonster-baja) ($384,979) and $306,222 below the [Storyteller GXV HILT](/models/storyteller-gxv-hilt) ($505,222). Compare all three expedition trucks side by side in our [4x4 Expedition Truck Trio](/compare?vans=supertramp-paragon,rossmonster-baja,storyteller-gxv-hilt) and check every omitted field in our [fact ledger](/about).",
    faqs: [
      {
        question: "How much does the Supertramp Paragon cost turnkey?",
        answer:
          "Supertramp Campers publishes a $199,000 turnkey introductory base price including the Regular Cab Ford F-350 4x4 7.3L gas truck and composite camper. Configurator options include Extended Cab (+$3,200), Crew Cab (+$5,100), 6.7L Power Stroke diesel (+$14,590), Carli Stage 1 (+$5,750) or Stage 2 (+$14,500), air conditioning (+$5,300), and 600Ah (+$6,000) or 900Ah (+$10,000) lithium.",
      },
      {
        question: "Does Supertramp publish exterior length, width, height, or GVWR for the Paragon?",
        answer:
          "No. As of December 4, 2026, Supertramp publishes the 7' 0\" (84\") interior ceiling height and 50 sq. ft. garage, but omits exterior length, body width, exterior height, ground clearance, GVWR, fuel capacity, cassette capacity, and warranty term on its live /paragon/ and /products/paragon/ pages. Confirm exact exterior height with Supertramp for 12-foot shop door clearance.",
      },
      {
        question: "How many people can sleep in the Supertramp Paragon?",
        answer:
          "The Paragon sleeps 2 to 4 via a 68-by-80-inch north-south Super-Queen cabover bed and a convertible rear dinette full bed, with optional twin-bed conversion (+$1,000) or an integrated rooftop tent (+$15,000).",
      },
      {
        question: "What bathroom and water tanks are in the Paragon?",
        answer:
          "Every Paragon includes a 40-gallon fresh water tank, up to 20 gallons of gray water, a full enclosed wet bath (32\" × 26\" with 6' 3\" shower height), a portable Thetford cassette toilet, and a 10-foot hot exterior/garage shower.",
      },
      {
        question: "Does the Supertramp Paragon come with air conditioning standard?",
        answer:
          "No. Air conditioning is a +$5,300 factory option on Supertramp's configurator; base builds include a 300Ah (~3.84 kWh) lithium battery, 3,000W inverter, 330W solar, and 50A DC-DC alternator charging.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "4x4-van-is-it-worth-it",
      "best-class-b-vans-for-winter",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "off-grid-power-systems-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["supertramp-paragon"],
    verifiedDate: "2026-12-04",
  },
  {
    slug: "supertramp-megatron",
    tagline: "2026 · EOG Ford F-550 4x4 · Production Hiatus (Not Accepting New Orders)",
    intro:
      "The Supertramp Megatron is Supertramp Campers' flagship Class 5 expedition truck built on an Elevation Off Grid (EOG) Black-Edition Ford F-550 4x4 with custom-tuned LiquidSpring Smart Suspension, 41-inch military-grade super-single tires, a Super 60 front axle, and a torsion-free one-piece vacuum-infused composite habitat starting at $495,975. Important availability notice: Supertramp states on supertrampcampers.com/megatron/ that the Megatron is on production hiatus and is not accepting new orders at this time.",
    whoFor: [
      "We document the Megatron in our verified ledger so shoppers comparing Class 5 41-inch-tire LiquidSpring expedition trucks—especially against the active Storyteller GXV HILT—can benchmark its published hardware and secondary-market specs honestly. Its EOG F-550 platform delivers 5,000 pounds of payload, 18,500 pounds of towing, a ~45-degree steering cut, Rixen hydronic radiant heated floors, and up to 60 gallons of fresh water.",
      "Because Supertramp has paused new Megatron orders, our Match Quiz automatically excludes it from active new-purchase recommendations. In addition, Supertramp's /megatron/ page omits exterior length, width, exterior/interior height, GVWR, battery Ah, inverter wattage, solar wattage, and warranty term—so anyone evaluating a pre-owned unit must inspect the specific build sheet and plan for Class 5 bay-door clearance (12-foot to 14-foot commercial doors).",
    ],
    priceStory:
      "Supertramp Campers lists a $495,975 turnkey starting price on supertrampcampers.com/megatron/ alongside its explicit production-hiatus notice. Buyers actively ordering a Class 5 LiquidSpring 41-inch-tire expedition truck today should cross-shop the actively produced [Storyteller Overland GXV HILT](/models/storyteller-gxv-hilt) ($505,222 See-Through price) or the smaller active [Rossmönster Baja Trail](/models/rossmonster-baja) ($384,979) and [Supertramp Paragon](/models/supertramp-paragon) ($199,000). Every verified and omitted specification is logged transparently in our [fact ledger](/about).",
    faqs: [
      {
        question: "Can I order a new Supertramp Megatron right now?",
        answer:
          "No. As verified on supertrampcampers.com/megatron/ on December 4, 2026, Supertramp states: 'Megatron is taking a hiatus from our production schedule, and we are not accepting new orders at this time.'",
      },
      {
        question: "How much did the Supertramp Megatron start at?",
        answer:
          "Supertramp publishes a $495,975 turnkey starting price on its Megatron page for the Elevation Off Grid Black-Edition Ford F-550 4x4 truck and one-piece infused composite habitat.",
      },
      {
        question: "What suspension and tires are on the Supertramp Megatron?",
        answer:
          "The Megatron rides on an EOG Black-Edition Ford F-550 4x4 with a Super 60 front axle (~45-degree steering angle), custom-tuned LiquidSpring Smart Suspension with 3 on-the-fly drive modes, a proprietary torsion-free subframe, and 41-inch military-grade super-single tires.",
      },
      {
        question: "Why do many Megatron rows show 'Not published by Supertramp Campers'?",
        answer:
          "StarryVan never backfills unpublished specs from third-party blogs. Supertramp's live /megatron/ page publishes price ($495,975), payload (5,000 lbs), towing (18,500 lbs), water (up to 60 gal fresh / 25 gal gray), and Rixen hydronic heated floors, but omits exterior dimensions, interior height, ground clearance, GVWR, battery Ah, solar, inverter, and warranty terms.",
      },
      {
        question: "How does the Megatron compare with the Storyteller GXV HILT?",
        answer:
          "Both are ~$500k Class 5 4x4 expedition trucks on 41-inch tires with LiquidSpring Smart Suspension and torsion-free composite shells. The key differences are availability and disclosure: the GXV HILT ($505,222) is actively built on a Ram 5500 Cummins with a full published window sticker (120 gal fresh water, 16.8 kWh lithium, 1,320W solar, 12' 7\" height), while the F-550 Megatron is currently on production hiatus.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "4x4-van-is-it-worth-it",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "best-class-b-vans-for-winter",
      "how-much-does-a-class-b-van-cost",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["supertramp-megatron"],
    verifiedDate: "2026-12-04",
  },
  {
    slug: "rossmonster-baja",
    tagline: "2027 · Ford F-350 Lariat 4x4 · 9' 11\" hard-sided actuated pop-top & 12.8 kWh lithium",
    intro:
      "Built in Longmont, Colorado, the 2027 Rossmönster Baja Trail solves the expedition-truck height penalty with an electrically actuated, hard-sided composite pop-top that drops driving height to 9 feet 11 inches—with zero soft canvas to flap or freeze in winter wind. Priced at $384,979 Adventure Ready on a Ford F-350 SuperDuty Lariat 4x4 6.7L Power Stroke diesel, it ships standard with Carli Pintop 3.5-inch suspension, 37-inch BFG KO3 tires, a 1,000Ah (~12.8 kWh) lithium bank, 600W solar, Rixen hydronic radiant heated floors, and a 24-by-36-inch insulated cab pass-through.",
    whoFor: [
      "The Baja Trail is engineered for adventurous couples and families of four who run tight mountain shelf roads where 12-foot-tall expedition boxes lean uncomfortably into branches and off-camber ruts. Because the pop-top walls are rigid insulated composite panels rather than tent fabric, you keep four-season thermal performance and quiet sleep while gaining 6 feet 6 inches of standing height at camp.",
      "Trade-offs center on price, gray water capacity, and lowered ceiling height. At $384,979, the Baja Trail costs nearly double a factory AWD Class B van, carries a modest 11-gallon gray tank against 40 gallons of fresh water unless optioned with the Infinity recirculating shower, and drops to 5 feet 2 inches of interior headroom when driving with the roof down. At 85 inches wide and 9 feet 11 inches lowered, it leaves just 1 inch of margin under a 10-foot door and realistically requires a 12-foot RV shop door.",
    ],
    priceStory:
      "Rossmönster publishes a $384,979 2027 Adventure Ready price for the F-350 Baja Trail on rossmonster.com/pages/baja—sitting squarely between the $199,000 base [Supertramp Paragon](/models/supertramp-paragon) and the $505,222 Class 5 [Storyteller GXV HILT](/models/storyteller-gxv-hilt). Buyers wanting Class 5 payload (19,500 lbs GVWR, 94-inch body width, 65 gallons fresh water, 800W solar) can step up to Rossmönster's Ram 5500 / Ford F-550 Baja Plus at $454,623. Compare all three expedition trucks in our [4x4 Expedition Truck Trio](/compare?vans=supertramp-paragon,rossmonster-baja,storyteller-gxv-hilt) or check our [fact ledger](/about).",
    faqs: [
      {
        question: "How much does the 2027 Rossmönster Baja Trail cost?",
        answer:
          "Rossmönster publishes a $384,979 2027 Adventure Ready price for the Ford F-350 Baja Trail. The larger Class 5 Baja Plus on a Ram 5500 or Ford F-550 chassis (94\" wide, 19,500 lbs GVWR) is published at $454,623.",
      },
      {
        question: "How tall is the Rossmönster Baja Trail for driving and garage storage?",
        answer:
          "With its actuated hard-sided pop-top lowered, the Baja Trail measures 9 feet 11 inches tall, 23 feet 6 inches long, and 7 feet 1 inch (85 inches) wide. That leaves only 1 inch under a 10-foot opening (before roof racks or tire pressure variation), so a 12-foot RV shop door is the safe storage standard.",
      },
      {
        question: "Does the Baja Trail have a cab pass-through and four-season heat?",
        answer:
          "Yes. Rossmönster builds a 24-by-36-inch insulated pass-through between the Ford F-350 cab and composite habitat, paired with diesel-fired Rixen hydronic radiant floor heating, on-demand hot water, hard insulated pop-top walls (zero canvas), and a 40-gallon insulated internal fresh water tank.",
      },
      {
        question: "What lithium battery and solar system come standard on the Baja Trail?",
        answer:
          "Standard electrical includes a 1,000Ah (~12.8 kWh) lithium battery bank, a 3,000VA inverter, 600W of roof-mounted solar, high-output alternator charging, an Eberspächer Breezonic Performance Plus HP air conditioner, and Starlink Mini wiring prep.",
      },
      {
        question: "What warranty covers the Rossmönster Baja Trail?",
        answer:
          "Rossmönster backs the Baja Trail with a 3-year / 36,000-mile Rossmönster Limited Warranty—one of the strongest conversion warranties in the expedition segment—alongside Ford's 5-year / 100,000-mile diesel powertrain warranty.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "4x4-van-is-it-worth-it",
      "best-class-b-vans-for-winter",
      "off-grid-power-systems-class-b",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["rossmonster-baja"],
    verifiedDate: "2026-12-04",
  },
  {
    slug: "storyteller-gxv-hilt",
    tagline: "2026 · Ram 5500 Crew Cab 4x4 · 120 gal fresh water, 16.8 kWh & 14-ft bay door clearance",
    intro:
      "The Storyteller Overland GXV HILT is the heavyweight flagship of our verified 33-model pool: a 19,500-lb GVWR Ram 5500 Crew Cab 4x4 (6.7L Cummins, 800 lb-ft) carrying a carbon-fiber and Kevlar vacuum-infused composite capsule on a no-torsion subframe with LiquidSpring Smart Suspension and 41-inch tires. With 120 gallons of internal fresh water, 74 gallons of diesel, 16.8 kWh of Lithionics M-Power lithium, 6,000W of dual inverters, and 1,320W of solar, Storyteller publishes a $505,222 See-Through Nationwide Sales Price (window-sticker MSRP $707,311.15).",
    whoFor: [
      "The GXV HILT is built for multi-week autonomous backcountry travel where steel Class B vans run out of water in three days and payload before the bikes are loaded. Carrying 120 gallons of purified fresh water, 74 gallons of diesel, a 20,000-lb front winch, dual ARB compressors, and two RV Queen beds, it bridges the gap between boutique million-dollar European expedition trucks and production dealer support.",
      "Do not confuse a Ram 5500 expedition truck with a camper van. At 29 feet 0 inches long, 96 inches wide (103 inches mirror-to-mirror), and 12 feet 7 inches tall, the GXV HILT cannot fit under standard 12-foot RV shop doors—it strictly requires a 14-foot commercial or agricultural bay door. It also needs wide forest corridors and careful gray-water pacing (40 gallons gray vs. 120 gallons fresh).",
    ],
    priceStory:
      "Storyteller Overland's official 2026.5 window sticker prints two numbers side by side: a $707,311.15 MSRP and a $505,222.25 Storyteller See-Through Nationwide Sales Price (destination included), matching the $505,222 price published on storytelleroverland.com/pages/gxv-hilt. Consistent with our Remote Vans policy, we display the published See-Through transaction price ($505,222) and log both figures in our [fact ledger](/about). Compare it directly against the [Supertramp Paragon](/models/supertramp-paragon) ($199,000) and [Rossmönster Baja Trail](/models/rossmonster-baja) ($384,979) in our [4x4 Expedition Truck Trio](/compare?vans=supertramp-paragon,rossmonster-baja,storyteller-gxv-hilt), or contrast its size with its nimble Class B sibling, the [Storyteller Classic MODE OG](/models/storyteller-overland-mode) ($192,206).",
    faqs: [
      {
        question: "How much does the 2026 Storyteller GXV HILT cost?",
        answer:
          "Storyteller publishes a $505,222 See-Through, No-Haggle Nationwide Sales Price on its website ($505,222.25 including destination on the 2026.5 window sticker). The same window sticker also prints a $707,311.15 MSRP; both figures are recorded in our fact ledger.",
      },
      {
        question: "Will the Storyteller GXV HILT fit in a 12-foot RV garage door?",
        answer:
          "No. At 12 feet 7 inches tall, 29 feet 0 inches long, and 8 feet 0 inches (96 inches) body width (103 inches mirror-to-mirror), the GXV HILT exceeds standard 12-foot RV shop doors and requires a 14-foot commercial or agricultural bay door.",
      },
      {
        question: "How much fresh water, fuel, and battery power does the GXV HILT carry?",
        answer:
          "The GXV HILT carries 120 gallons of internal fresh water with a Guzzle H2O purification system (40 gal gray, 4.75-gal freshwater-flushing cassette), 74 gallons of diesel (52 gal main + 22 gal auxiliary), a 16.8 kWh Lithionics M-Power lithium bank, dual 3,000W inverters (6,000W total), and 1,320W of rooftop solar.",
      },
      {
        question: "What chassis and suspension power the Storyteller GXV HILT?",
        answer:
          "It is built on a 197-inch-wheelbase Ram 5500 Crew Cab 4x4 (Laramie Level 2, 19,500 lbs GVWR) with a 6.7L Cummins turbo diesel (360 hp / 800 lb-ft), LiquidSpring Smart Suspension with Tru-Earth Leveling, a proprietary no-torsion subframe, 41-inch tires on forged wheels, 10.5 inches of ground clearance, and a 20,000-lb front winch.",
      },
      {
        question: "What warranty covers the Storyteller GXV HILT?",
        answer:
          "Per the official 2026.5 window sticker, the GXV HILT carries a 1-year / 15,000-mile Storyteller vehicle limited warranty, a 3-year / 36,000-mile composite capsule structural warranty, and a 5-year M-Power Lithionics battery warranty alongside Ram chassis coverage.",
      },
    ],
    relatedSlugs: [
      "rvia-vs-noah-custom-camper-van-insurance-financing-resale",
      "best-compact-4x4-class-c-rvs",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "4x4-van-is-it-worth-it",
      "class-b-fresh-water-capacity-compared",
      "off-grid-power-systems-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["storyteller-gxv-hilt"],
    verifiedDate: "2026-12-04",
  },
  {
    slug: "entegra-condor-22t",
    tagline: "2026–2027 · Ford Transit 350HD AWD Class C · Factory Van Compass lift, 53 gal water & 2-yr warranty",
    intro:
      "The Entegra Coach Condor 22T is Entegra's luxury answer to the Winnebago EKKO 22A: a zero-slide, 23-foot 5-inch compact AWD Class C built on the Ford Transit 350HD dual-rear-wheel cutaway (3.5L EcoBoost V6, 310 hp / 400 lb-ft, 11,000 lbs GVWR). Unlike the stock-height EKKO, the Condor 22T ships standard from the factory with a Van Compass suspension lift, Hellwig helper springs, Koni shocks, JRide stabilizer hardware, all-terrain tires, 53 gallons of heated fresh water, a 28\" × 81\" × 43\" heated rear gear garage, 3.9 kWh of Lithionics heated lithium, and Entegra's 2-year / 24,000-mile limited coach warranty.",
    whoFor: [
      "The Condor 22T targets couples and small families who love the compact Ford Transit AWD adventure-crossover formula—twin-to-king beds over a heated pass-through bike and ski garage, seamless fiberglass cap with zero cab-over bunk leak seams, and domestic Ford dealership serviceability—but want factory-installed Van Compass suspension hardware and double Winnebago's 1-year basic warranty.",
      "Weigh three real trade-offs before signing: first, the factory lift and roof equipment push exterior height to 11 feet 1 inch (7 inches taller than an EKKO 22A, strictly requiring a 12-foot RV shop door). Second, Entegra uses an all-in-one wet bath with a Showermiser and 4.75-gallon swiveling cassette toilet rather than Winnebago's pivoting dry-wall partition. Third, carrying 53 gallons of fresh water (442 lbs) on an 11,000-lb GVWR Transit cutaway demands disciplined gear loading.",
    ],
    priceStory:
      "Entegra Coach does not publish MSRPs on entegracoach.com; dealer window stickers for the Condor 22T start around a verified $246,443 baseline before options such as the rooftop pop-top. Because Entegra prices on traditional RV dealer MSRP margins, actual lot transaction prices routinely negotiate 20% to 26% below sticker—putting real street prices right alongside its mechanical twin, the [Jayco Granite Ridge 22T](/models/jayco-granite-ridge-22t) ($226,493 base MSRP), and the [Winnebago EKKO 22A](/models/winnebago-ekko-22a) ($215,551 base MSRP). Shoppers preferring Mercedes Sprinter 3500 AWD diesel torque can step up to its sibling [Entegra Condor 23S](/models/entegra-condor-23s) (or Entegra's new MY2027 60/40-rear-access Condor 23A floorplan).",
    faqs: [
      {
        question: "Is the Entegra Condor 22T a Class C or a Super C?",
        answer:
          "The Entegra Condor 22T is a compact All-Wheel Drive (AWD) Class C adventure crossover built on the 11,000-lb GVWR Ford Transit 350HD van cutaway chassis—not a Super C. Entegra's heavy-duty Super C is the Accolade XT, which rides on a 19,500-lb GVWR Ford F-550 or 22,000-lb F-600 4x4 commercial diesel truck chassis with a 2-speed low-range transfer case.",
      },
      {
        question: "How does the Entegra Condor 22T differ from the Winnebago EKKO 22A?",
        answer:
          "Both use the 156-inch-wheelbase Ford Transit 350HD AWD cutaway with zero slide-outs and twin rear beds over a heated gear garage. The Condor 22T adds a standard factory Van Compass suspension lift, Hellwig helper springs, Koni shocks, all-terrain tires, 53 gallons of fresh water (vs. 50 gal), a 1.5-inch narrower 85-inch body, and a 2-year / 24,000-mile warranty (vs. Winnebago's 1-year / 15,000-mile basic warranty), while the EKKO 22A sits 7 inches lower (10 ft 6 in vs. 11 ft 1 in) and offers a pivoting dry-wall bathroom partition.",
      },
      {
        question: "How does the Entegra Condor 22T compare to the Jayco Granite Ridge 22T?",
        answer:
          "Jayco and Entegra Coach are sister divisions that share the same 23-foot 5-inch chassis, Van Compass lift, 53-gallon fresh / 51-gallon gray tank split, 3.9 kWh Lithionics lithium bank, and 2-year / 24,000-mile warranty. Entegra positions the Condor 22T as the luxury-trimmed sibling with upgraded exterior graphics, upscale cabinetry finishes, and EZ-Drive sound/ride detailing at a roughly $20,000 higher base MSRP.",
      },
      {
        question: "Will the Entegra Condor 22T fit in a 10-foot garage door?",
        answer:
          "No. With its factory Van Compass suspension lift and rooftop air conditioner, the Condor 22T measures 11 feet 1 inch tall—requiring a 12-foot RV shop door or covered outdoor storage.",
      },
      {
        question: "What battery, solar, and bathroom setup come standard on the Condor 22T?",
        answer:
          "The Condor 22T includes a 3.9 kWh (310Ah 12V) Lithionics heated lithium battery bank, a 2,000W pure sine wave inverter, 360W (MY2026) to 400W (MY2027) of rooftop solar with a dual controller and portable solar port, Firefly Multiplex controls, Starlink prep, and an enclosed wet bath with an Aqua View Showermiser and 4.75-gallon swiveling cassette toilet.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "diesel-vs-gas-camper-van-dpf-def-mountain-passes",
      "class-b-fresh-water-capacity-compared",
      "off-grid-power-systems-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["entegra-condor-22t"],
    verifiedDate: "2026-12-28",
  },
  {
    slug: "entegra-condor-23s",
    tagline: "2026 · Mercedes-Benz Sprinter 3500 AWD Class C · 53 gal water, zero slides & 2-yr warranty",
    intro:
      "The Entegra Coach Condor 23S brings Entegra's zero-slide AWD Class C crossover habitat onto the 170-inch-wheelbase Mercedes-Benz Sprinter 3500 AWD dual-rear-wheel diesel cutaway (2.0L twin-turbo I4, 211 hp / 332 lb-ft, 11,030 lbs GVWR). Measuring 25 feet 2 inches long and 85 inches wide, it pairs 53 gallons of heated fresh water, a heated rear pass-through gear garage, 3.9 kWh of lithium, EZ-Drive suspension upgrades, and a 2-year / 24,000-mile coach warranty.",
    whoFor: [
      "The Condor 23S is built for long-haul mountain cruisers who want Mercedes Sprinter diesel torque and 9-speed highway refinement without stepping into a fragile slide-out motorhome. Compared with a steel Sprinter 170 Class B van, the 85-inch fiberglass shell unlocks twin-to-king beds, 53 gallons of fresh water, and an insulated gear garage while eliminating cab-over bunk seams.",
      "Pay close attention to door-sticker OCCC payload before loading up. At 25 feet 2 inches long on an 11,030-lb GVWR Sprinter 3500 cutaway, filling the 53-gallon fresh tank adds 442 lbs immediately—making lightweight packing essential for couples traveling with e-bikes or optional pop-top gear.",
    ],
    priceStory:
      "Dealer window stickers for the 2026 Entegra Condor 23S start around a verified $284,850 MSRP baseline (Entegra publishes no MSRP online), though competitive dealer lot discounts commonly bring street prices down 20% to 26%. Compare it directly against its Sprinter 3500 AWD rivals—the [Winnebago EKKO 23B](/models/winnebago-ekko-23b) ($250,014+ MSRP) and [Tiffin Open Trail 25 AO](/models/tiffin-open-trail-25ao) ($260,379+ MSRP)—or save roughly $38,000 on MSRP with the Ford EcoBoost-powered [Entegra Condor 22T](/models/entegra-condor-22t).",
    faqs: [
      {
        question: "What engine and AWD system power the Entegra Condor 23S?",
        answer:
          "The Condor 23S rides on the Mercedes-Benz Sprinter 3500 AWD dual-rear-wheel cutaway powered by the 2.0L high-output twin-turbo 4-cylinder diesel (211 hp / 332 lb-ft) paired with the 9G-TRONIC automatic transmission and Mercedes torque-on-demand AWD.",
      },
      {
        question: "How does the Entegra Condor 23S compare to the Winnebago EKKO 23B?",
        answer:
          "Both ride on the 170-inch Sprinter 3500 AWD cutaway with zero slide-outs, twin-to-king beds, and heated rear gear garages. The Condor 23S carries 53 gallons of fresh water (vs. 50 gal), a slightly narrower 85-inch body (vs. 86.5 in), and double the basic factory coach warranty (2 years / 24,000 miles vs. 1 year / 15,000 miles), while the EKKO 23B starts at a lower published base MSRP ($250,014) and offers 530W of standard solar.",
      },
      {
        question: "What is the exterior height of the Entegra Condor 23S?",
        answer:
          "11 feet 3 inches with rooftop equipment, meaning it will not clear 8-foot residential or 10-foot garage doors and requires a 12-foot RV shop bay.",
      },
      {
        question: "How much can the Entegra Condor 23S tow?",
        answer:
          "It carries a 5,000-lb rear receiver hitch rating within a 15,250-lb Gross Combined Weight Rating (GCWR), though tongue weight must always be subtracted from the coach's 11,030-lb GVWR payload allowance.",
      },
      {
        question: "Does the Condor 23S use a black tank or a cassette toilet?",
        answer:
          "It uses a 4.75-gallon swiveling cassette toilet inside an enclosed bath with an Aqua View Showermiser, allowing owners to empty waste into any restroom toilet year-round without relying on frozen winter dump stations.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "best-sprinter-awd-camper-vans",
      "diesel-vs-gas-camper-van-dpf-def-mountain-passes",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "class-b-fresh-water-capacity-compared",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["entegra-condor-23s"],
    verifiedDate: "2026-12-12",
  },
  {
    slug: "jayco-granite-ridge-22t",
    tagline: "2026 · Ford Transit 350HD AWD Class C · Van Compass lift, 53 gal water & $226.5k base MSRP",
    intro:
      "The Jayco Granite Ridge 22T is Jayco's direct counterpunch to the Winnebago EKKO 22A: a 23-foot 5-inch zero-slide AWD Class C on the Ford Transit 350HD cutaway (3.5L EcoBoost V6, 11,000 lbs GVWR) that ships from the factory with a standard Van Compass suspension lift, Koni shocks, JRide stabilizer tuning, all-terrain tires, 53 gallons of heated fresh water, 3.9 kWh of heated lithium, and Jayco's 2-year / 24,000-mile limited warranty—starting at a published $226,493 base MSRP.",
    whoFor: [
      "If you were pricing out a Winnebago EKKO 22A and immediately budgeting $5,000 to $8,000 in aftermarket Van Compass suspension work and all-terrain tires, the Granite Ridge 22T delivers that lifted stance right off the showroom floor with factory warranty protection and double the basic coach warranty duration.",
      "Compared with the EKKO 22A, you trade Winnebago's clever pivoting dry-wall sink partition for a traditional enclosed wet bath (with Showermiser and 4.75-gal cassette toilet), and you accept an 11-foot 1-inch roof height that strictly requires a 12-foot RV shop door.",
    ],
    priceStory:
      "Jayco publishes a $226,493 base MSRP for the 2026 Granite Ridge 22T on jayco.com—roughly $10,942 above the stock-suspension [Winnebago EKKO 22A](/models/winnebago-ekko-22a) ($215,551+) and nearly $20,000 below its luxury-trimmed corporate twin, the [Entegra Coach Condor 22T](/models/entegra-condor-22t) ($246,443+ dealer MSRP baseline). Because Jayco dealers frequently discount 20% to 27% below MSRP on lot inventory, real out-the-door street pricing is remarkably aggressive against direct-price crossovers like [AEONrv](/models/aeonrv) ($229,500+ direct).",
    faqs: [
      {
        question: "How much does the 2026 Jayco Granite Ridge 22T cost?",
        answer:
          "Jayco publishes a $226,493 starting MSRP for the MY2026 Granite Ridge 22T before freight, taxes, or optional upgrades like the pop-top sleeping loft. Actual dealer lot selling prices routinely discount 20% to 27% below window-sticker MSRP.",
      },
      {
        question: "What is the difference between the Jayco Granite Ridge 22T and Entegra Condor 22T?",
        answer:
          "Both are built by Jayco Inc. on the identical 156-inch Ford Transit 350HD AWD cutaway with the same factory Van Compass lift, 53-gallon fresh / 51-gallon gray tanks, 3.9 kWh lithium bank, and 2-year / 24,000-mile warranty. The Granite Ridge 22T starts roughly $20,000 lower in base MSRP with Jayco's adventure interior finishes, while the Entegra Condor 22T adds upscale cabinetry, exterior styling, and EZ-Drive trim details.",
      },
      {
        question: "Does the Jayco Granite Ridge 22T come with a suspension lift standard?",
        answer:
          "Yes. Jayco's JRide package on the Granite Ridge 22T includes a factory-installed Van Compass lift kit, Koni shocks, a heavy-duty rear stabilizer bar, and all-terrain tires standard.",
      },
      {
        question: "How much water and battery capacity does the Granite Ridge 22T carry?",
        answer:
          "It carries 53 gallons of heated fresh water, 51 gallons of gray water, a 4.75-gallon swiveling cassette toilet, a 3.9 kWh (310Ah 12V) heated lithium battery, a 2,000W inverter, and 360W of rooftop solar with an exterior portable solar port.",
      },
      {
        question: "What warranty comes with the Jayco Granite Ridge 22T?",
        answer:
          "Jayco backs the Granite Ridge with a 2-year / 24,000-mile limited camping warranty plus a 3-year structural warranty—twice the length of standard 1-year / 15,000-mile industry basic warranties.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "diesel-vs-gas-camper-van-dpf-def-mountain-passes",
      "class-b-fresh-water-capacity-compared",
      "how-much-does-a-class-b-van-cost",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["jayco-granite-ridge-22t"],
    verifiedDate: "2026-12-12",
  },
  {
    slug: "entegra-accolade-xt-29t",
    tagline: "2026 · Zero-Slide Ford F-550 4x4 Super C · 6.7L Power Stroke (950 lb-ft), 4WD Low-Range & 12,000-lb Hitch",
    intro:
      "The Entegra Coach Accolade XT 29T is Entegra's shortest, zero-slide heavy-duty 4x4 Super C diesel motorhome: a 29-foot 10-inch coach built on the 19,500-lb GVWR Ford F-550 4x4 commercial truck chassis powered by the 6.7L Power Stroke V8 turbo diesel (330 hp / 950 lb-ft). Unlike van-based AWD crossovers, the Accolade XT 29T gives you a true mechanical 2-speed 4WD transfer case (4-High and 4-Low), locking front hubs, a factory 2-inch BDS suspension lift with Hellwig helper springs and Koni shocks, zero slide-outs (dual rear 50-inch power sofas converting to an 80\" × 96\" bed plus a 750-lb cab-over bunk), a 12,000-lb towing hitch, 72 gallons of fresh water, a residential walk-in dry bath, standard factory Starlink, and Entegra's 2-year / 24,000-mile limited warranty.",
    whoFor: [
      "The Accolade XT 29T is the natural step-up for buyers who start shopping Sprinter Class B vans or Transit AWD crossovers and hit a hard physics wall: they need to tow an enclosed trailer, Jeep Wrangler, or 24-foot boat (12,000-lb hitch / 31,500-lb GCWR), carry 4 to 6 people without exceeding GVWR or dealing with slide-out seals, and enjoy a true walk-in dry shower and porcelain macerating toilet.",
      "Be honest about physical scale, model-year availability, and electrical architecture. At 12 feet 6 inches tall and 101 inches (8 feet 5 inches) wide, the Accolade XT will not clear a 12-foot RV shop door (it requires a 14-foot commercial bay). Note also that for MY2027, Entegra moved its Accolade XT catalog exclusively to the 22,000-lb Ford F-600 4x4 multi-slide 32U (2 slides) and 35L (3 slides) floorplans with 400W solar—meaning zero-slide 29T shoppers either buy remaining MY2026 Entegra 29T inventory or cross-shop its identical zero-slide twin, the [Jayco Seneca XT 29T](/models/jayco-seneca-xt-29t). And because base units pair dual 6V AGM batteries with a 6,000W diesel generator, budget for a lithium upgrade if you want silent overnight A/C.",
    ],
    priceStory:
      "Verified MY2026 dealer MSRP baselines for the zero-slide Entegra Accolade XT 29T start around $331,410 (while MY2027 F-600 4x4 multi-slide 32U and 35L floorplans sticker between $350,000 and $395,000+), with typical dealer street negotiations landing 22% to 28% below MSRP. Compare it directly against its corporate zero-slide twin, the [Jayco Seneca XT 29T](/models/jayco-seneca-xt-29t) ($306,300+ base MSRP), the full-wall-slide Ram 5500 Cummins-powered [Dynamax Isata 5 28SS 4x4](/models/dynamax-isata-5-28ss-4x4) ($284,518+ base MSRP), or the zero-slide expedition [Storyteller GXV HILT](/models/storyteller-gxv-hilt) ($505,222 See-Through).",
    faqs: [
      {
        question: "Does the Entegra Accolade XT 29T have slide-outs, and is it still offered for 2027?",
        answer:
          "No slide-outs—the 29' 10\" Accolade XT 29T (19,500-lb GVWR Ford F-550 4x4) is a zero-slide Super C floorplan using dual rear 50-inch power sofas that convert into an 80-by-96-inch bed alongside a 750-lb-capacity cab-over bunk. For MY2027, Entegra focused its Accolade XT catalog on the longer 22,000-lb GVWR Ford F-600 4x4 multi-slide 32U (34' 2\", 2 slides) and 35L (37' 3\", 3 slides) with 400W solar, while remaining MY2026 Accolade XT 29T units and corporate twin Jayco's Seneca XT 29T continue serving zero-slide F-550 buyers.",
      },
      {
        question: "Is the Entegra Accolade XT classified as a Super C?",
        answer:
          "Yes. Because the Accolade XT is built on a medium-duty Ford F-550 or F-600 4x4 commercial diesel truck cab and frame (19,500–22,000 lbs GVWR, 6.7L Power Stroke V8 with 950 lb-ft of torque, and 31,500–34,000 lbs GCWR) rather than a light-duty Sprinter or Transit van cutaway, it is a true 4x4 Super C motorhome.",
      },
      {
        question: "Does the Entegra Accolade XT 29T have true 4x4 with low-range gearing?",
        answer:
          "Yes. Unlike AWD camper vans and cutaway crossovers, the Ford F-550 4x4 chassis under the Accolade XT 29T features a true mechanical 2-speed transfer case (2H, 4H, and 4L low-range crawling) with manual locking front hubs and a factory 2-inch BDS suspension lift.",
      },
      {
        question: "How does Entegra prevent cab-over bunk water leaks on the Accolade XT?",
        answer:
          "Entegra molds the entire cab-over aerodynamic front cap from a single seamless piece of fiberglass integrated with a one-piece seamless fiberglass roof and TuffShell vacuum-bonded walls—eliminating the multi-piece corner trim seams that notoriously leak on budget Class C motorhomes.",
      },
      {
        question: "Will the Entegra Accolade XT 29T fit under a 12-foot RV garage door?",
        answer:
          "No. With its 2-inch BDS suspension lift, commercial 19.5-inch tires, and ducted rooftop A/C, the Accolade XT 29T stands 12 feet 6 inches tall and requires a 14-foot overhead bay door.",
      },
      {
        question: "How much can the Entegra Accolade XT 29T tow?",
        answer:
          "The 29T carries a 12,000-lb rear receiver hitch rating within a 31,500-lb Gross Combined Weight Rating (GCWR), powered by dual diesel fuel tanks totaling 66.5 gallons.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "4x4-van-is-it-worth-it",
      "diesel-vs-gas-camper-van-dpf-def-mountain-passes",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "class-b-van-bathrooms-wet-bath-dry-bath",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["entegra-accolade-xt-29t"],
    verifiedDate: "2026-12-28",
  },
  {
    slug: "jayco-seneca-xt-29t",
    tagline: "2026 · Zero-Slide Ford F-550 4x4 Super C · 950 lb-ft Power Stroke, 12,000-lb Hitch & $306.3k Base MSRP",
    intro:
      "The Jayco Seneca XT 29T delivers the exact zero-slide heavy-duty Ford F-550 4x4 commercial diesel foundation as the Entegra Accolade XT 29T—6.7L Power Stroke V8 (330 hp / 950 lb-ft), mechanical 2-speed 4WD low-range transfer case, 2-inch BDS suspension lift, Hellwig helper springs, Koni shocks, 19,500-lb GVWR, 12,000-lb towing hitch, 72-gallon fresh tank, standard Starlink, and 2-year / 24,000-mile warranty—at a roughly $25,000 lower published base MSRP of $306,300.",
    whoFor: [
      "For families, racers, snowmobilers, and anglers who need legitimate medium-duty truck towing and true 4WD low-range traction without slide-out seals or paying $450,000+ for a boutique expedition rig, the zero-slide sub-30-foot Seneca XT 29T is one of the highest-capability per-dollar Super Cs in North America.",
      "Just like its Entegra twin, plan your storage and trail routes around its commercial footprint: 29 feet 10 inches long, 101 inches wide, and 12 feet 6 inches tall (14-foot shop door required), with zero slide-outs (dual rear 50-inch power sofas converting into an 80\" × 96\" bed plus a 750-lb cab-over bunk; 2–3 slides live on the F-600 32U and 35L) and a 6,000W diesel generator electrical baseline that benefits from a lithium upgrade if you camp unplugged without generator hours.",
    ],
    priceStory:
      "Jayco publishes a $306,300 base MSRP for the zero-slide 2026 Seneca XT 29T (larger multi-slide F-600 4x4 32U and 35L floorplans climb into the $345,000–$375,000+ range). With typical dealer lot discounts of 20% to 27%, street transaction prices often dip into the mid-$230,000s—overlapping heavily with Sprinter 170 Class B vans while offering 3× the payload and towing. Compare it directly against its luxury twin [Entegra Accolade XT 29T](/models/entegra-accolade-xt-29t) ($331,410+) and the full-wall-slide Ram 5500-based [Dynamax Isata 5 28SS 4x4](/models/dynamax-isata-5-28ss-4x4) ($284,518+).",
    faqs: [
      {
        question: "How much does the 2026 Jayco Seneca XT 29T cost, and does it have slide-outs?",
        answer:
          "Jayco lists the 2026 Seneca XT 29T starting at $306,300 base MSRP before freight and options, with zero slide-outs (dual rear 50-inch power sofas convert to an 80-by-96-inch bed alongside a 750-lb cab-over bunk). Larger Ford F-600 4x4 floorplans (32U with 2 slides and 35L with 3 slides) sticker higher, and actual dealer selling prices routinely negotiate 20% to 27% below MSRP.",
      },
      {
        question: "What is the difference between the Jayco Seneca XT 29T and Entegra Accolade XT 29T?",
        answer:
          "Both share the identical zero-slide 29-foot 10-inch floorplan, Ford F-550 4x4 6.7L Power Stroke powertrain, 2-inch BDS lift, Hellwig helper springs, 72-gallon fresh / 43-gallon gray / 43-gallon black tank capacities, standard Starlink, and 2-year / 24,000-mile warranty. The Seneca XT 29T carries Jayco exterior graphics and interior trim at roughly $25,000 less in base MSRP than the luxury-appointed Entegra Accolade XT 29T.",
      },
      {
        question: "Does the Jayco Seneca XT include Starlink standard?",
        answer:
          "Yes. Jayco includes a factory-installed Starlink satellite internet system standard on the 2026 Seneca XT lineup alongside Firefly Multiplex cabin controls.",
      },
      {
        question: "What are the water tank and fuel capacities on the Seneca XT 29T?",
        answer:
          "The Seneca XT 29T holds 72 gallons of fresh water, 43 gallons of gray water, and 43 gallons of black water (served by a macerating porcelain flush toilet), plus dual diesel tanks totaling 66.5 gallons.",
      },
      {
        question: "What garage door height is needed to store a Jayco Seneca XT?",
        answer:
          "At 12 feet 6 inches tall, the Seneca XT exceeds standard 12-foot residential RV shop doors and requires a 14-foot commercial overhead door.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "4x4-van-is-it-worth-it",
      "diesel-vs-gas-camper-van-dpf-def-mountain-passes",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "how-much-does-a-class-b-van-cost",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["jayco-seneca-xt-29t"],
    verifiedDate: "2026-12-28",
  },
  {
    slug: "dynamax-isata-5-28ss-4x4",
    tagline: "2026 · Ram 5500 4x4 Super C · 6.7L Cummins, Xplorer 4-Season Lithium Option & 96\" Width",
    intro:
      "The Dynamax Isata 5 28SS 4x4 is the benchmark Ram 5500 Cummins Super C motorhome: built on the 19,500-lb GVWR Ram 5500 SLT 4x4 chassis (6.7L Cummins I6 turbo diesel, 360 hp / 800 lb-ft, BorgWarner 2-speed 4WD transfer case, 37,500-lb GCWR, and 10,000-lb hitch). At 31 feet 2 inches long and 96 inches (8 feet 0 inches) wide—5 inches narrower than 101-inch Ford F-550 Super Cs—it combines 78 gallons of fresh water, a walk-around queen suite, a residential dry bath, an 8,000W Onan diesel generator, and optional factory Xplorer (lithium/solar/4-season) and Extreme Edition (LiquidSpring + 41-inch super-single tires) packages.",
    whoFor: [
      "The Isata 5 28SS 4x4 hits a rare sweet spot between luxury highway Super Cs and $500,000+ expedition trucks. It rides on the exact same Ram 5500 6.7L Cummins 4x4 powerhouse as the Storyteller GXV HILT, yet offers a residential walk-around queen bed, dry bath, full-wall slide-out, and 10,000-lb towing starting over $220,000 lower in base trim—with the option to add factory LiquidSpring suspension and 41-inch tires via the Extreme Edition.",
      "Buyers serious about winter or silent boondocking should check the Xplorer Package box when ordering (upgrading the base battery/200W solar setup to 400Ah–720Ah of heated lithium, 800W–1,000W of solar, dual-pane windows, and an insulated utility bay). Also note that at 12 feet 4 inches tall standard (over 13 feet on the Extreme Edition) and carrying a 1-year / 12,000-mile basic warranty, it demands a 14-foot shop bay and thorough pre-delivery inspection.",
    ],
    priceStory:
      "Dynamax does not publish online pricing on dynamaxcorp.com; verified 2026 dealer base MSRPs for the Isata 5 28SS 4x4 start around $284,518, while builds optioned with the Xplorer off-grid package or Extreme Edition (LiquidSpring + 41-inch single rear tires) sticker between $355,000 and $395,000+ before 20% to 26% dealer discounts. Compare its Ram 5500 Cummins platform against the zero-slide [Storyteller GXV HILT](/models/storyteller-gxv-hilt) ($505,222 See-Through) or cross-shop Ford F-550 Power Stroke rivals like the [Entegra Accolade XT 29T](/models/entegra-accolade-xt-29t) ($331,410+) and [Jayco Seneca XT 29T](/models/jayco-seneca-xt-29t) ($306,300+).",
    faqs: [
      {
        question: "What chassis and engine power the Dynamax Isata 5 28SS 4x4?",
        answer:
          "The Isata 5 28SS 4x4 is built on the Ram 5500 SLT 4x4 commercial cab-chassis (19,500 lbs GVWR, 37,500 lbs GCWR) powered by the 6.7L Cummins inline-6 turbo diesel (360 hp / 800 lb-ft) mated to an AISIN heavy-duty 6-speed automatic transmission and a 2-speed 4WD low-range transfer case.",
      },
      {
        question: "What do the Dynamax Xplorer Package and Extreme Edition add?",
        answer:
          "The Xplorer Package upgrades off-grid and cold-weather performance with 400Ah to 720Ah of heated lithium house batteries, 800W to 1,000W of rooftop solar, dual-pane frameless windows, upgraded insulation, and heated tanks/utility bays. The Extreme Edition transforms off-road stance with LiquidSpring Smart Suspension, a chassis lift, and 41-inch single rear off-road tires.",
      },
      {
        question: "How does the Dynamax Isata 5 28SS 4x4 compare to the Entegra Accolade XT 29T?",
        answer:
          "The Isata 5 28SS rides on the Ram 5500 4x4 (6.7L Cummins I6, 800 lb-ft, 96-inch body width, 78 gal fresh water, 10,000-lb hitch, 8kW Onan diesel generator), whereas the Entegra Accolade XT 29T rides on the Ford F-550 4x4 (6.7L Power Stroke V8, 950 lb-ft, 10-speed transmission, 101-inch body width, 72 gal fresh water, 12,000-lb hitch, standard BDS 2-inch lift, standard Starlink, and a longer 2-year / 24,000-mile warranty vs. Dynamax's 1-year / 12,000-mile basic warranty).",
      },
      {
        question: "Will the Dynamax Isata 5 28SS fit in a 12-foot RV garage?",
        answer:
          "No. Standard exterior height is 12 feet 4 inches (and roughly 13 feet 1 inch with the Extreme Edition lift and 41-inch tires), requiring a 14-foot commercial bay door.",
      },
      {
        question: "How much fresh, gray, and black water does the Isata 5 28SS hold?",
        answer:
          "It carries 78 gallons of fresh water, 45 gallons of gray water, and 45 gallons of black water, paired with a 52-gallon diesel tank and 86-lb propane tank.",
      },
    ],
    relatedSlugs: [
      "best-compact-4x4-class-c-rvs",
      "4x4-van-is-it-worth-it",
      "diesel-vs-gas-camper-van-dpf-def-mountain-passes",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "off-grid-power-systems-class-b",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["dynamax-isata-5-28ss-4x4"],
    verifiedDate: "2026-12-12",
  },
  {
    slug: "rugged-mountain-denali-3s",
    tagline: "2026 · Factory-Direct RVIA Triple-Slide Class 5+ Flatbed Camper · 3S & 3SC Composite",
    intro:
      "The Rugged Mountain Denali 3S (and its zero-wood 1.5-inch full-composite sibling, the Denali 3SC) is Emmett, Idaho's factory-direct, RVIA-certified alternative to a $300,000+ 4x4 Super C motorhome: a triple-slide four-season flatbed truck camper that bolts onto any Class 5+ (550/5500-series and above) 4x4 truck—Ram 5500, Ford F-550, 22,000-lb Ford F-600 (including the 7.3L Godzilla gas V8), or Chevy 5500HD / 6500HD—fitted with a 9-foot or 11-foot flatbed. Rugged Mountain publishes transparent direct base prices starting at $99,400 for the Denali 3S ($92,150 single-slide 1S; $102,900 extended recliner 3S XL; $117,000 composite 3SC at 4,950 lbs dry), enabling either a Smart-Entry ~$125,000 to $160,000 rig on a clean $20,000–$40,000 pre-owned commercial 4x4 flatbed or a ~$195,000 to $245,000 rig on a brand-new Class 5 truck—both delivering 80 gallons of heated fresh water, 206–250 square feet of open living space, and a residential dry bath.",
    whoFor: [
      "The Denali 3S and 3SC fit travelers who stay parked for multi-day stretches—especially with family or dogs—and want 206–250 square feet of open floor space, a kitchen island, and 80 gallons of heated fresh water without inflated mega-dealer MSRPs or RV-dealership service queues. Because you can start on a clean $20,000–$40,000 used commercial flatbed today, unbolt four mounts years later, and slide a newer truck underneath, you never weld your living cabin's depreciation to one chassis VIN.",
      "Be realistic about three trade-offs: step up to the rigid zero-wood 1.5-inch composite Denali 3SC ($117,000) so wall flex never racks the three Lippert Schwintek in-wall slides; stay disciplined about leveling before cycling switches, keeping tracks bone dry, and sweeping snow off three slide roofs; and remember that stock commercial 19.5-inch duals are built for Forest Service gravel, winter passes, and towing—not ARKA Overland 41-inch rock-crawling—without $60,000–$90,000 in aftermarket chassis upfitting. Prefer zero slide-outs? Cross-shop Rugged Mountain's own [X12 / X14 & Composite X12C / X14C](/models/rugged-mountain-x12-x14).",
    ],
    priceStory:
      "Rugged Mountain publishes transparent factory-direct camper pricing on ruggedmountaincustomrv.com: $92,150 for the single-slide Denali 1S, $99,400 for the triple-slide Denali 3S (5,538 lbs dry), $102,900 for the extended theater-recliner Denali 3S XL, and $117,000 for the zero-wood 1.5-inch full-composite Denali 3SC (4,950 lbs dry, including a 314Ah lithium base). Because any 550/5500-series and heavier 9-ft or 11-ft flatbed truck works, buyers have two real-world budgets: the Smart-Entry Pre-Owned Flatbed Path (~$125,000–$160,000 all-in using a clean $20,000–$40,000 used commercial 4x4 flatbed you can upgrade years later) or the Brand-New Class 5 Truck Path (~$195,000–$245,000 all-in)—both well below the [2027 Winnebago ARKA 20Z](/models/winnebago-arka-20z) ($331,863+ MSRP), [Entegra Accolade XT 29T](/models/entegra-accolade-xt-29t) ($331,410+), and [Dynamax Isata 5 28SS 4x4](/models/dynamax-isata-5-28ss-4x4) ($284,518+).",
    faqs: [
      {
        question: "Is the Rugged Mountain Denali 3S RVIA certified?",
        answer:
          "Yes. Rugged Mountain Custom RV in Emmett, Idaho is an active RVIA member manufacturer, and every Denali 1S, 3S, 3S XL, and 3SC carries an official RVIA seal meeting NFPA 1192 safety, electrical, and plumbing codes—qualifying for RV truck-camper financing and written Agreed-Value insurance.",
      },
      {
        question: "How much does a Rugged Mountain Denali 3S or 3SC cost with a truck?",
        answer:
          "Factory-direct camper base prices start at $99,400 for the Denali 3S ($92,150 Denali 1S; $102,900 Denali 3S XL; $117,000 full-composite Denali 3SC) before expanded lithium and solar options. Pairing the camper with a clean $20,000 to $40,000 pre-owned commercial 4x4 flatbed puts you on the road for ~$125,000 to $160,000 all-in, while pairing with a brand-new Class 5 4x4 flatbed typically totals ~$195,000 to $245,000.",
      },
      {
        question: "What is the difference between the Denali 3S and Denali 3SC?",
        answer:
          "The $99,400 Denali 3S uses engineered wood-framed construction (5,538 lbs dry weight), whereas the $117,000 Denali 3SC builds the shell from 1.5-inch full-composite panels and aluminum extrusions—eliminating structural wood, dropping dry weight by 588 lbs to 4,950 lbs, keeping walls stiffer around the three Lippert Schwintek slides, and including a 314Ah lithium battery base.",
      },
      {
        question: "How much water does the Rugged Mountain Denali 3S hold?",
        answer:
          "The Denali 3S and 3SC carry 80 gallons of fresh water (667 lbs full), 78 gallons of gray water, and 36 gallons of black water enclosed inside a return-air-conditioned four-season heated basement.",
      },
      {
        question: "What truck is required to carry a Rugged Mountain Denali 3S?",
        answer:
          "Any Class 5 (550 or 5500 series) and heavier dual-rear-wheel 4x4 flatbed truck—including a Ram 5500, Ford F-550, 22,000-lb Ford F-600 (6.7L Power Stroke diesel or 7.3L Godzilla gas V8), or Chevy 5500HD or 6500HD—equipped with a 9-foot or 11-foot flatbed.",
      },
    ],
    relatedSlugs: [
      "winnebago-arka-20z-vs-rugged-mountain-x12-x14-denali-3s-class-5-4x4",
      "rugged-mountain-denali-3s-vs-4x4-super-c-flatbed-truck-camper",
      "best-compact-4x4-class-c-rvs",
      "rvia-vs-noah-custom-camper-van-insurance-financing-resale",
      "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["rugged-mountain-denali-3s"],
    verifiedDate: "2026-12-26",
  },
  {
    slug: "winnebago-arka-20z",
    tagline: "2027 · Ram 5500 4x4 Expedition Truck · Torsion-Free Mount, 11' 9\" Height & Overland 41\" Option",
    intro:
      "The 2027 Winnebago ARKA 20Z brings genuine torsion-free Class 5 expedition engineering down to the $331,863 to $331,901 base MSRP tier—roughly $173,000 below the Storyteller GXV HILT on the exact same 19,500-lb GVWR Ram 5500 4x4 Cummins chassis. Winnebago mounts its zero-slide composite cabin on a 4-point pillow-block torsion-free isolation mount so the Ram ladder frame can articulate over deep off-camber ruts without twisting the living box, packs a full-height heated rear barn-door L-track gear garage, carries a 15,000-lb tow rating, and keeps overall roof height at 11 feet 9 inches so it clears a standard 12-foot RV shop door.",
    whoFor: [
      "The ARKA 20Z is built for buyers who want real off-camber Class 5 4x4 trail physics, 15,000-lb towing, and turnkey factory warranty backing—without spending half a million dollars or building a 14-foot commercial shop bay. Adding the Overland Package brings a Buckstop 41-inch super-single wheel and tire conversion, heavy-duty steel bumper, and onboard air under one invoice, which costs essentially the same as upfitting a brand-new Class 5 truck and composite flatbed camper yourself at specialty shops.",
      "Be honest about its three compromises: like every integrated Super C, it comes strictly with the Ram 5500 6.7L Cummins diesel serviced through Winnebago RV dealerships; its house electrical runs on a proprietary EcoFlow 48V Power Hub Pro + WinnebagoConnect ecosystem rather than open modular Victron hardware; and inside, a zero-slide aisle with a hidden 24-by-38-inch shower and sliding-tray cassette wet bath feels tighter during multi-day storms than a dry-bath flatbed camper like the [Rugged Mountain X12 / X14](/models/rugged-mountain-x12-x14) or [Denali 3S / 3SC](/models/rugged-mountain-denali-3s).",
    ],
    priceStory:
      "Winnebago publishes a 2027 ARKA 20Z base MSRP / MAP of $331,863 to $331,901 before freight, taxes, and options, with optioned Overland Package stickers landing around $345,000 to $376,000. Realistic dealer street bands settle around $298,000 to $315,000 for standard trims and $320,000 to $345,000 equipped with the Buckstop 41-inch Overland Package—undercutting the [Storyteller GXV HILT](/models/storyteller-gxv-hilt) ($505,222 See-Through) by roughly $160,000 to $175,000 on the same Ram 5500 4x4 foundation. Compare it directly against [Storyteller GXV HILT](/compare/winnebago-arka-20z-vs-storyteller-gxv-hilt), [Rugged Mountain X12 / X14](/compare/winnebago-arka-20z-vs-rugged-mountain-x12-x14), or [Rugged Mountain Denali 3S](/compare/winnebago-arka-20z-vs-rugged-mountain-denali-3s).",
    faqs: [
      {
        question: "How much does the 2027 Winnebago ARKA 20Z cost?",
        answer:
          "The 2027 Winnebago ARKA 20Z carries a published base MSRP / MAP of $331,863 to $331,901 before freight and options, with optioned Overland Package stickers running $345,000 to $376,000. Realistic dealer street transactions land around $298,000 to $315,000 standard and $320,000 to $345,000 with the Overland Package.",
      },
      {
        question: "Will the 2027 Winnebago ARKA 20Z fit through a 12-foot RV shop door?",
        answer:
          "Yes. At 11 feet 9 inches tall overall, the ARKA 20Z clears a standard 12-foot RV shop door with three inches of margin—unlike 12-foot-7-inch to 13-foot-6-inch Class 5 rivals that require a 14-foot commercial bay door.",
      },
      {
        question: "What makes the Winnebago ARKA 20Z off-road capable?",
        answer:
          "Winnebago pairs the 19,500-lb Ram 5500 4x4 (6.7L Cummins, 800 lb-ft, 2-speed 4-Low transfer case) with a 4-point pillow-block torsion-free cabin mount that lets the chassis frame flex over deep ruts without twisting the composite box, plus an optional Overland Package adding 41-inch Buckstop super-single tires, a steel bumper, and onboard air.",
      },
      {
        question: "What water, heating, and battery systems come in the ARKA 20Z?",
        answer:
          "The ARKA 20Z is engineered for -10°F to 120°F with R-15 roof and floor insulation, R-12 walls, Elwell Timberline hydronic heat with heated floors, 60 gallons of heated fresh water (500 lbs full) with Guzzle H2O UV purification, 40 gallons of heated gray water, a sliding-tray cassette toilet, 800W to 1,200W solar, a 3,600W inverter, and 8.4 kWh (expandable up to ~15–16.8 kWh) of 51V Lithionics power through an EcoFlow 48V Power Hub Pro.",
      },
      {
        question: "How much can the Winnebago ARKA 20Z tow?",
        answer:
          "The ARKA 20Z carries a 15,000-lb rear receiver hitch rating within a 43,000-lb Gross Combined Weight Rating (GCWR) on its Ram 5500 6.7L Cummins 4x4 chassis.",
      },
    ],
    relatedSlugs: [
      "winnebago-arka-20z-vs-rugged-mountain-x12-x14-denali-3s-class-5-4x4",
      "best-compact-4x4-class-c-rvs",
      "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
      "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
      "diesel-vs-gas-camper-van-dpf-def-mountain-passes",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["winnebago-arka-20z"],
    verifiedDate: "2026-12-26",
  },
  {
    slug: "rugged-mountain-x12-x14",
    tagline: "2026 · Factory-Direct RVIA Zero-Slide Class 5+ Flatbed Camper · X12 / X14 & Composite X12C / X14C",
    intro:
      "The Rugged Mountain X12 / X14 (and zero-wood 1.5-inch composite X12C / X14C) is Emmett, Idaho's zero-slide, run-and-gun four-season flatbed camper built 100% factory-direct with full RVIA certification. Designed to bolt onto any Class 5+ (550/5500-series and above) 4x4 truck—Ram 5500, Ford F-550, 22,000-lb Ford F-600 (including the 7.3L Godzilla gas V8), or Chevy 5500HD / 6500HD—with a 9-foot (X12) or 11-foot (X12 / X14) flatbed, it packs 80 gallons of heated fresh water, a split residential dry bath, open Victron MultiPlus 3,000W electrical with 1,200W to 1,600W of rooftop solar, and an Elwell Timberline diesel hydronic heater running off its own 5-gallon tank, starting at ~$95,000 to $118,000 for the camper (~$125k–$160k all-in on a clean used flatbed or ~$195k–$245k on a brand-new truck).",
    whoFor: [
      "The X12 / X14 is built for backcountry travelers who pull into dark trailheads at 11 p.m. in a snowstorm, put the truck in Park, and want 100% of the cabin working immediately—with zero leveling required, zero slide motors to jam, and zero slide wiper seals to maintain. Choose the shorter X12 / X12C (11' 9\" floor, ~4,935 lbs dry) for tighter maneuverability and heavy trailer towing, or the X14 / X14C (14' 0\" floor, ~5,325 lbs dry) on an 11-foot flatbed for maximum zero-slide living room.",
      "Just like its triple-slide sibling [Denali 3S / 3SC](/models/rugged-mountain-denali-3s), stay honest about chassis physics: a stock commercial dually flatbed handles Forest Service roads, snowy ski highways, and heavy towing easily, but matching a [2027 Winnebago ARKA 20Z](/models/winnebago-arka-20z) Overland on technical off-camber rock trails requires $60,000 to $90,000 in aftermarket Buckstop 41-inch super-single, suspension, and kinetic torsion-free flatbed work. Mounted height (~12' 0\"–13' 0\") also requires a 14-foot bay door.",
    ],
    priceStory:
      "Rugged Mountain sells the X-Series 100% factory-direct from Emmett, Idaho starting around $95,000 for the X12, $101,000 for the X14, and up to $118,000 for the zero-wood 1.5-inch full-composite X14C (with X12C composite positioned right below). Because any 550/5500+ 9-ft or 11-ft flatbed truck works, buyers choose between two real-world totals: ~$125,000 to $160,000 all-in on a clean $20,000–$40,000 pre-owned commercial 4x4 flatbed (unbolt and upgrade the truck years later while keeping your paid-off camper) or ~$195,000 to $245,000 paired with a brand-new Class 5 truck. Compare it head-to-head against [Winnebago ARKA 20Z](/compare/winnebago-arka-20z-vs-rugged-mountain-x12-x14) or [Rugged Mountain Denali 3S / 3SC](/compare/rugged-mountain-x12-x14-vs-rugged-mountain-denali-3s).",
    faqs: [
      {
        question: "What is the difference between the Rugged Mountain X12 and X14?",
        answer:
          "Both are zero-slide, RVIA-certified four-season flatbed campers carrying 80 gallons of heated fresh water, a split residential dry bath, Victron MultiPlus 3,000W electrical, 1,200W to 1,600W solar, and Elwell Timberline diesel hydronic heat. The X12 (~4,935 lbs dry, 11' 9\" floor, from ~$95,000) trims two feet of rear overhang for tighter handling and towing on a 9-ft or 11-ft flatbed, while the X14 (~5,325 lbs dry, 14' 0\" floor, $101,000 wood / $118,000 composite X14C) maximizes interior lounge room on an 11-ft flatbed.",
      },
      {
        question: "What does the C mean on the Rugged Mountain X12C and X14C?",
        answer:
          "The C stands for full zero-wood 1.5-inch composite construction, replacing traditional wood framing with structural composite panels and aluminum extrusions to cut moisture risk and boost long-term backcountry rigidity.",
      },
      {
        question: "Can you mount a Rugged Mountain X12 or X14 on a gas-powered Ford F-550 or F-600?",
        answer:
          "Yes. Because the X12 and X14 carry a dedicated 5-gallon onboard diesel tank for the Elwell Timberline hydronic furnace and water heater, you can mount the camper on a Ford F-550 or 22,000-lb F-600 with the 7.3L Godzilla gas V8—skipping winter diesel DEF and DPF maintenance on the truck while keeping silent diesel cabin heat.",
      },
      {
        question: "How much does a complete Rugged Mountain X12 or X14 rig cost with a truck?",
        answer:
          "Pairing a new $95,000 to $118,000 factory-direct camper with a clean $20,000 to $40,000 used commercial 4x4 flatbed truck lands around $125,000 to $160,000 all-in, while pairing with a brand-new Class 5 4x4 flatbed truck typically runs $195,000 to $245,000.",
      },
      {
        question: "Should I pick the zero-slide X12 / X14 or the triple-slide Denali 3S / 3SC?",
        answer:
          "Pick the zero-slide X12C or X14C if you move camps frequently, arrive late in winter weather, and want zero slide-out motors or seals to maintain. Pick the composite Denali 3SC if you stay parked for multi-day stretches and want 206 to 250 square feet of open living space with a kitchen island and optional theater recliners.",
      },
    ],
    relatedSlugs: [
      "winnebago-arka-20z-vs-rugged-mountain-x12-x14-denali-3s-class-5-4x4",
      "rugged-mountain-denali-3s-vs-4x4-super-c-flatbed-truck-camper",
      "best-compact-4x4-class-c-rvs",
      "rvia-vs-noah-custom-camper-van-insurance-financing-resale",
      "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
    ],
    ledger: FACT_LEDGERS_BY_SLUG["rugged-mountain-x12-x14"],
    verifiedDate: "2026-12-26",
  },
];

export const MODEL_PAGE_SLUGS = modelPages.map((m) => m.slug);

export function getModelPage(slug: string) {
  return modelPages.find((m) => m.slug === slug);
}
