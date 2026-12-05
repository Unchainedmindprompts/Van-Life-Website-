import { vans, type VanModel, type VehicleType } from "./vans";

/* ─── Questionnaire data and matching engine ─────────────────
   Extracted from the quiz UI so the matching logic can be tested
   independently. Budget, group sleeping capacity, required wet
   bath, and production-hiatus status are hard constraints in
   rankVans, not preferences. */

export type VehicleScope = "all" | VehicleType;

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
  | "tiffin-open-trail-25ao"
  | "supertramp-paragon"
  | "supertramp-megatron"
  | "rossmonster-baja"
  | "storyteller-gxv-hilt";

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
  segment?: boolean; // segmentation-only question (timeline): no scoring
  options: Option[];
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
        scores: { "winnebago-solis": 3, "thor-tellaro": 3, "thor-sequence": 3, "remote-vans-t45": 3, "thor-palladium": 3, "winnebago-travato": 2, "coachmen-nova": 2, "storyteller-overland-mode": 2, "grand-design-lineage-vt": 2, "entegra-expanse": 2, "coachmen-beyond": 2, "winnebago-ekko-22a": 2, "aeonrv": 2, "supertramp-paragon": 2, "pleasure-way-ontour-22": 1, "winnebago-revel": 1, "airstream-interstate-24glx": 1, "coachmen-galleria": 1, "grech-terreno": 1, "remote-vans-friday": 1, "remote-vans-oasis": 1, "remote-vans-aegis": 1, "winnebago-ekko-23b": 1, "tiffin-open-trail-25ao": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1, "supertramp-megatron": 1 },
      },
      {
        id: "multiweek",
        label: "Multi-week adventures",
        sub: "Extended trips, a mix of campgrounds and boondocking",
        scores: { "winnebago-revel": 3, "storyteller-overland-mode": 3, "winnebago-travato": 3, "remote-vans-t45": 3, "remote-vans-friday": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "grand-design-lineage-vt": 3, "pleasure-way-ontour-22": 3, "thor-palladium": 3, "entegra-expanse": 3, "coachmen-beyond": 3, "winnebago-ekko-22a": 3, "winnebago-ekko-23b": 3, "aeonrv": 3, "tiffin-open-trail-25ao": 3, "supertramp-paragon": 3, "rossmonster-baja": 3, "storyteller-gxv-hilt": 3, "supertramp-megatron": 3, "winnebago-solis": 2, "coachmen-nova": 2, "coachmen-galleria": 2, "grech-terreno": 2, "airstream-interstate-24glx": 2, "thor-tellaro": 1, "thor-sequence": 1 },
      },
      {
        id: "fulltime",
        label: "Full-time van life",
        sub: "This is my home. It has to work every day",
        scores: { "grech-terreno": 3, "coachmen-galleria": 3, "airstream-interstate-24glx": 3, "remote-vans-friday": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "pleasure-way-ontour-22": 3, "grand-design-lineage-vt": 3, "coachmen-beyond": 3, "winnebago-ekko-22a": 3, "winnebago-ekko-23b": 3, "aeonrv": 3, "tiffin-open-trail-25ao": 3, "rossmonster-baja": 3, "storyteller-gxv-hilt": 3, "supertramp-megatron": 3, "entegra-expanse": 2, "winnebago-revel": 2, "storyteller-overland-mode": 2, "winnebago-travato": 2, "coachmen-nova": 2, "thor-palladium": 2, "supertramp-paragon": 2, "remote-vans-t45": 1, "winnebago-solis": 1 },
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
        scores: { "winnebago-travato": 3, "coachmen-galleria": 3, "grech-terreno": 3, "coachmen-nova": 3, "pleasure-way-ontour-22": 4, "coachmen-beyond": 4, "entegra-expanse": 4, "grand-design-lineage-vt": 3, "thor-palladium": 3, "tiffin-open-trail-25ao": 3, "winnebago-ekko-22a": 3, "winnebago-ekko-23b": 2, "aeonrv": 2, "airstream-interstate-24glx": 2, "thor-sequence": 2, "thor-tellaro": 2, "winnebago-solis": 2, "remote-vans-t45": 2, "remote-vans-friday": 1, "remote-vans-oasis": 1, "remote-vans-aegis": 1, "supertramp-paragon": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1 },
      },
      {
        id: "gravel",
        label: "Gravel and forest service roads",
        sub: "Rough terrain but not technical. Clearance helps",
        scores: { "storyteller-overland-mode": 4, "winnebago-revel": 4, "remote-vans-oasis": 4, "remote-vans-aegis": 4, "grand-design-lineage-vt": 4, "thor-palladium": 4, "winnebago-ekko-22a": 4, "winnebago-ekko-23b": 4, "aeonrv": 4, "tiffin-open-trail-25ao": 3, "supertramp-paragon": 4, "rossmonster-baja": 4, "storyteller-gxv-hilt": 3, "supertramp-megatron": 3, "remote-vans-t45": 3, "remote-vans-friday": 3, "airstream-interstate-24glx": 3, "pleasure-way-ontour-22": 3, "entegra-expanse": 3, "coachmen-beyond": 3, "grech-terreno": 2, "coachmen-galleria": 2, "winnebago-travato": 1, "coachmen-nova": 1, "winnebago-solis": 1 },
      },
      {
        id: "offroad",
        label: "Technical off-road",
        sub: "4WD-required routes, steep two-tracks, serious overlanding",
        scores: { "winnebago-revel": 5, "storyteller-overland-mode": 4, "remote-vans-oasis": 4, "remote-vans-aegis": 4, "supertramp-paragon": 5, "rossmonster-baja": 5, "storyteller-gxv-hilt": 5, "supertramp-megatron": 5, "aeonrv": 4, "winnebago-ekko-23b": 3, "winnebago-ekko-22a": 2, "tiffin-open-trail-25ao": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "airstream-interstate-24glx": 2, "thor-palladium": 2, "grand-design-lineage-vt": 2, "grech-terreno": 1, "coachmen-galleria": 1, "pleasure-way-ontour-22": 1, "entegra-expanse": 1, "coachmen-beyond": 1 },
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
        scores: { "winnebago-solis": 2, "thor-tellaro": 2, "thor-sequence": 2, "storyteller-overland-mode": 2, "winnebago-revel": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "remote-vans-oasis": 2, "remote-vans-aegis": 2, "thor-palladium": 2, "grand-design-lineage-vt": 2, "aeonrv": 2, "supertramp-paragon": 2, "winnebago-ekko-22a": 2, "winnebago-travato": 1, "coachmen-nova": 1, "airstream-interstate-24glx": 1, "coachmen-galleria": 1, "grech-terreno": 1, "pleasure-way-ontour-22": 1, "entegra-expanse": 1, "coachmen-beyond": 1, "winnebago-ekko-23b": 1, "tiffin-open-trail-25ao": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1, "supertramp-megatron": 1 },
      },
      {
        id: "couple",
        label: "Two people",
        sub: "A couple living and traveling together",
        scores: { "winnebago-travato": 3, "airstream-interstate-24glx": 3, "coachmen-galleria": 3, "grech-terreno": 3, "remote-vans-t45": 3, "remote-vans-friday": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "pleasure-way-ontour-22": 3, "grand-design-lineage-vt": 3, "entegra-expanse": 3, "coachmen-beyond": 3, "winnebago-ekko-22a": 3, "winnebago-ekko-23b": 3, "aeonrv": 3, "tiffin-open-trail-25ao": 3, "supertramp-paragon": 3, "rossmonster-baja": 3, "storyteller-gxv-hilt": 3, "supertramp-megatron": 3, "thor-palladium": 2, "winnebago-revel": 2, "storyteller-overland-mode": 2, "coachmen-nova": 2, "thor-sequence": 2, "thor-tellaro": 2, "winnebago-solis": 2 },
      },
      {
        id: "group",
        label: "3 or more",
        sub: "Family or group. Real sleeping capacity matters",
        scores: { "winnebago-solis": 5, "grand-design-lineage-vt": 4, "winnebago-ekko-23b": 5, "winnebago-ekko-22a": 4, "supertramp-paragon": 4, "rossmonster-baja": 4, "aeonrv": 3, "tiffin-open-trail-25ao": 3, "storyteller-gxv-hilt": 3, "thor-tellaro": 3, "storyteller-overland-mode": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "remote-vans-oasis": 2, "remote-vans-aegis": 2 },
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
        scores: { "thor-sequence": 2, "thor-tellaro": 2, "winnebago-solis": 2, "remote-vans-t45": 2, "thor-palladium": 1, "pleasure-way-ontour-22": 1, "grand-design-lineage-vt": 1, "entegra-expanse": 1, "coachmen-beyond": 1, "winnebago-travato": 1, "coachmen-nova": 1, "winnebago-revel": 1, "storyteller-overland-mode": 1, "coachmen-galleria": 1, "grech-terreno": 1, "airstream-interstate-24glx": 1, "remote-vans-friday": 1, "remote-vans-oasis": 1, "remote-vans-aegis": 1, "winnebago-ekko-22a": 1, "winnebago-ekko-23b": 1, "aeonrv": 1, "tiffin-open-trail-25ao": 1, "supertramp-paragon": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1, "supertramp-megatron": 1 },
      },
      {
        id: "occasional",
        label: "Occasional cold nights",
        sub: "Shoulder seasons and mild freezes, not deep winter",
        scores: { "winnebago-travato": 3, "coachmen-nova": 3, "pleasure-way-ontour-22": 3, "thor-palladium": 3, "entegra-expanse": 3, "coachmen-beyond": 3, "winnebago-ekko-22a": 3, "winnebago-ekko-23b": 3, "tiffin-open-trail-25ao": 3, "aeonrv": 3, "supertramp-paragon": 3, "rossmonster-baja": 3, "storyteller-gxv-hilt": 3, "grand-design-lineage-vt": 2, "winnebago-revel": 2, "thor-tellaro": 2, "winnebago-solis": 2, "coachmen-galleria": 2, "airstream-interstate-24glx": 2, "storyteller-overland-mode": 2, "grech-terreno": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "remote-vans-oasis": 3, "remote-vans-aegis": 2, "thor-sequence": 1, "supertramp-megatron": 2 },
      },
      {
        id: "serious",
        label: "Serious four-season use",
        sub: "Sustained freezing temps are part of the plan",
        scores: { "grech-terreno": 5, "aeonrv": 5, "rossmonster-baja": 5, "storyteller-gxv-hilt": 5, "supertramp-paragon": 5, "supertramp-megatron": 5, "storyteller-overland-mode": 4, "grand-design-lineage-vt": 4, "coachmen-galleria": 4, "coachmen-nova": 4, "winnebago-ekko-22a": 4, "winnebago-ekko-23b": 4, "tiffin-open-trail-25ao": 3, "airstream-interstate-24glx": 3, "winnebago-revel": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "pleasure-way-ontour-22": 3, "thor-palladium": 3, "entegra-expanse": 2, "coachmen-beyond": 2, "winnebago-travato": 2, "thor-tellaro": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "winnebago-solis": 1 },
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
        scores: { "winnebago-revel": 2, "winnebago-travato": 2, "winnebago-solis": 2, "airstream-interstate-24glx": 2, "coachmen-nova": 2, "thor-sequence": 2, "thor-tellaro": 2, "coachmen-galleria": 2, "grech-terreno": 2, "thor-palladium": 2, "pleasure-way-ontour-22": 2, "grand-design-lineage-vt": 2, "entegra-expanse": 2, "coachmen-beyond": 2, "winnebago-ekko-22a": 2, "winnebago-ekko-23b": 2, "aeonrv": 2, "tiffin-open-trail-25ao": 2, "supertramp-paragon": 2, "rossmonster-baja": 2, "storyteller-gxv-hilt": 2, "supertramp-megatron": 2 },
      },
      {
        id: "flexible",
        label: "Flexible",
        sub: "A shower system and a portable or cassette toilet are fine",
        scores: { "storyteller-overland-mode": 3, "remote-vans-t45": 3, "remote-vans-friday": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "winnebago-revel": 1, "winnebago-travato": 1, "winnebago-solis": 1, "airstream-interstate-24glx": 1, "coachmen-nova": 1, "thor-sequence": 1, "thor-tellaro": 1, "coachmen-galleria": 1, "grech-terreno": 1, "thor-palladium": 1, "pleasure-way-ontour-22": 1, "grand-design-lineage-vt": 1, "entegra-expanse": 1, "coachmen-beyond": 1, "winnebago-ekko-22a": 1, "winnebago-ekko-23b": 1, "aeonrv": 1, "tiffin-open-trail-25ao": 1, "supertramp-paragon": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1, "supertramp-megatron": 1 },
      },
      {
        id: "minimal",
        label: "Minimal is fine",
        sub: "Campground facilities or the outdoors work for me",
        scores: { "storyteller-overland-mode": 3, "winnebago-solis": 2, "remote-vans-t45": 3, "remote-vans-friday": 2, "remote-vans-oasis": 2, "remote-vans-aegis": 2, "winnebago-revel": 1, "winnebago-travato": 1, "airstream-interstate-24glx": 1, "coachmen-nova": 1, "thor-sequence": 1, "thor-tellaro": 1, "coachmen-galleria": 1, "grech-terreno": 1, "thor-palladium": 1, "pleasure-way-ontour-22": 1, "grand-design-lineage-vt": 1, "entegra-expanse": 1, "coachmen-beyond": 1, "winnebago-ekko-22a": 1, "winnebago-ekko-23b": 1, "aeonrv": 1, "tiffin-open-trail-25ao": 1, "supertramp-paragon": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1, "supertramp-megatron": 1 },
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
        sub: "Premium AWD vans & composite crossovers (EKKO, AEONrv, Open Trail)",
        scores: { "winnebago-revel": 4, "remote-vans-oasis": 4, "remote-vans-aegis": 4, "coachmen-galleria": 4, "pleasure-way-ontour-22": 4, "grand-design-lineage-vt": 4, "entegra-expanse": 4, "coachmen-beyond": 4, "winnebago-ekko-22a": 4, "winnebago-ekko-23b": 4, "aeonrv": 4, "tiffin-open-trail-25ao": 4, "supertramp-paragon": 2, "thor-palladium": 1, "airstream-interstate-24glx": 1, "storyteller-overland-mode": 1, "remote-vans-friday": 1, "remote-vans-t45": 1 },
      },
      {
        id: "275plus",
        label: "$275,000 and up",
        sub: "Top-tier luxury vans & 4x4 expedition trucks",
        scores: { "grech-terreno": 5, "airstream-interstate-24glx": 5, "rossmonster-baja": 5, "storyteller-gxv-hilt": 5, "supertramp-megatron": 4, "coachmen-galleria": 2, "remote-vans-aegis": 2, "pleasure-way-ontour-22": 2, "grand-design-lineage-vt": 2, "winnebago-ekko-23b": 2, "aeonrv": 2, "tiffin-open-trail-25ao": 2, "remote-vans-oasis": 1, "winnebago-revel": 1 },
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
        scores: { "winnebago-revel": 5, "storyteller-overland-mode": 5, "supertramp-paragon": 5, "rossmonster-baja": 5, "storyteller-gxv-hilt": 5, "supertramp-megatron": 5, "remote-vans-oasis": 4, "remote-vans-aegis": 4, "aeonrv": 4, "winnebago-ekko-23b": 3, "thor-palladium": 3, "grand-design-lineage-vt": 3, "winnebago-ekko-22a": 2, "tiffin-open-trail-25ao": 2, "remote-vans-t45": 2, "remote-vans-friday": 2, "airstream-interstate-24glx": 2, "grech-terreno": 1, "coachmen-galleria": 1, "pleasure-way-ontour-22": 1, "entegra-expanse": 1, "coachmen-beyond": 1 },
      },
      {
        id: "reliability",
        label: "Service network and support",
        sub: "When something breaks, I want a dealer who can fix it",
        scores: { "winnebago-travato": 4, "pleasure-way-ontour-22": 4, "coachmen-beyond": 4, "entegra-expanse": 4, "winnebago-ekko-22a": 4, "winnebago-ekko-23b": 4, "tiffin-open-trail-25ao": 3, "thor-palladium": 3, "grand-design-lineage-vt": 3, "winnebago-revel": 3, "winnebago-solis": 3, "airstream-interstate-24glx": 3, "coachmen-nova": 2, "coachmen-galleria": 2, "thor-sequence": 2, "thor-tellaro": 2, "aeonrv": 2, "rossmonster-baja": 2, "supertramp-paragon": 2, "storyteller-gxv-hilt": 2, "grech-terreno": 1, "storyteller-overland-mode": 1, "remote-vans-t45": 1, "remote-vans-friday": 1, "remote-vans-oasis": 1, "remote-vans-aegis": 1, "supertramp-megatron": 1 },
      },
      {
        id: "value",
        label: "Value for money",
        sub: "Maximum van for minimum spend",
        scores: { "thor-tellaro": 5, "thor-sequence": 4, "winnebago-solis": 4, "remote-vans-t45": 4, "supertramp-paragon": 4, "thor-palladium": 3, "coachmen-nova": 3, "winnebago-ekko-22a": 3, "aeonrv": 3, "grand-design-lineage-vt": 2, "winnebago-travato": 2, "remote-vans-friday": 2, "entegra-expanse": 2, "coachmen-beyond": 2, "pleasure-way-ontour-22": 2, "tiffin-open-trail-25ao": 2, "winnebago-ekko-23b": 2, "storyteller-overland-mode": 1, "remote-vans-oasis": 1, "remote-vans-aegis": 1, "rossmonster-baja": 1, "storyteller-gxv-hilt": 1 },
      },
      {
        id: "comfort",
        label: "Interior comfort and finish",
        sub: "I want it to feel like a premium living space",
        scores: { "grech-terreno": 5, "airstream-interstate-24glx": 5, "tiffin-open-trail-25ao": 4, "aeonrv": 4, "rossmonster-baja": 4, "storyteller-gxv-hilt": 4, "pleasure-way-ontour-22": 4, "coachmen-galleria": 4, "winnebago-ekko-23b": 3, "winnebago-ekko-22a": 3, "grand-design-lineage-vt": 3, "coachmen-beyond": 3, "entegra-expanse": 3, "remote-vans-oasis": 3, "remote-vans-aegis": 3, "supertramp-megatron": 3, "winnebago-travato": 2, "coachmen-nova": 2, "remote-vans-friday": 2, "thor-palladium": 2, "supertramp-paragon": 2, "winnebago-revel": 1, "storyteller-overland-mode": 1, "winnebago-solis": 1, "thor-sequence": 1, "thor-tellaro": 1, "remote-vans-t45": 1 },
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

const BUDGET_CEILINGS: Record<string, number> = {
  under150: 150000,
  "150to200": 200000,
  "200to275": 275000,
  "275plus": Number.POSITIVE_INFINITY,
};

/**
 * Ranking with hard constraints.
 * Budget, sleeping capacity for groups, a required wet bath, and
 * production-hiatus status are treated as constraints, not preferences:
 * a van outside the buyer's budget can only win when nothing inside it
 * fits the other answers, and it is flagged.
 */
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

  const scopedVans =
    vehicleScope === "all"
      ? vans
      : vans.filter((v) => v.vehicleType === vehicleScope);

  const ceiling = BUDGET_CEILINGS[answers["budget"]] ?? Number.POSITIVE_INFINITY;
  const stretch = Number.isFinite(ceiling) ? Math.round(ceiling * 1.1) : Number.POSITIVE_INFINITY;

  const ranked: (RankedVan & { hardExcluded: boolean })[] = scopedVans.map((van) => {
    const tier = van.priceFrom <= ceiling ? 0 : van.priceFrom <= stretch ? 1 : 2;
    const hardExcluded =
      van.orderStatus === "production-hiatus" ||
      (answers["bathroom"] === "full" && van.bathroom !== "Wet bath") ||
      (answers["party"] === "group" && van.sleepsMax < 3);
    return {
      van,
      total: totals[van.id].total,
      byStep: totals[van.id].byStep,
      tier,
      overBy: Number.isFinite(ceiling) ? Math.max(0, van.priceFrom - ceiling) : 0,
      hardExcluded,
    };
  });

  const eligible = ranked.filter((r) => !r.hardExcluded);
  const pool = eligible.length > 0 ? eligible : ranked;
  return pool
    .sort((a, b) => a.tier - b.tier || b.total - a.total)
    .map(({ hardExcluded: _hardExcluded, ...rest }) => {
      void _hardExcluded;
      return rest;
    });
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

