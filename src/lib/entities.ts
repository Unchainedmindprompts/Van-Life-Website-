import { ORIGIN } from "./business";

/* ─── Entity registry ────────────────────────────────────────
   The site's @id library. Articles name entities by key in posts.ts;
   route schema builders resolve them into the unified JSON-LD @graph
   so every page refers to the same entities consistently.
   Third-party manufacturers use `@type: "Brand"` so `#organization`
   remains the sole first-party `Organization` node on every page. */

export const SITE_URL = ORIGIN;

export interface EntityDef {
  "@type": string;
  name: string;
  sameAs?: string[];
}

export const ENTITIES: Record<string, EntityDef> = {
  "class-b": { "@type": "Thing", name: "Class B motorhome" },
  "chassis:sprinter": {
    "@type": "Thing",
    name: "Mercedes-Benz Sprinter",
    sameAs: ["https://en.wikipedia.org/wiki/Mercedes-Benz_Sprinter"],
  },
  "chassis:transit": {
    "@type": "Thing",
    name: "Ford Transit",
    sameAs: ["https://en.wikipedia.org/wiki/Ford_Transit"],
  },
  "chassis:promaster": {
    "@type": "Thing",
    name: "Ram ProMaster",
    sameAs: ["https://en.wikipedia.org/wiki/Ram_ProMaster"],
  },
  "chassis:ford-super-duty": {
    "@type": "Thing",
    name: "Ford Super Duty",
    sameAs: ["https://en.wikipedia.org/wiki/Ford_Super_Duty"],
  },
  "chassis:ram-5500": {
    "@type": "Thing",
    name: "Ram 5500 Chassis Cab",
    sameAs: ["https://en.wikipedia.org/wiki/Ram_pickup"],
  },
  "model:storyteller-overland-mode": {
    "@type": "Product",
    name: "Storyteller Overland MODE",
  },
  "model:winnebago-boldt": { "@type": "Product", name: "Winnebago Boldt" },
  "model:winnebago-revel": { "@type": "Product", name: "Winnebago Revel" },
  "model:winnebago-solis": { "@type": "Product", name: "Winnebago Solis" },
  "model:winnebago-travato": { "@type": "Product", name: "Winnebago Travato" },
  "model:thor-sequence": { "@type": "Product", name: "Thor Sequence" },
  "model:thor-tellaro": { "@type": "Product", name: "Thor Tellaro" },
  "model:coachmen-beyond": { "@type": "Product", name: "Coachmen Beyond" },
  "model:thor-palladium": { "@type": "Product", name: "Thor Palladium" },
  "model:thor-talavera": { "@type": "Product", name: "Thor Talavera" },
  "model:entegra-expanse": {
    "@type": "Product",
    name: "Entegra Coach Expanse",
  },
  "model:grand-design-lineage-vt": {
    "@type": "Product",
    name: "Grand Design Lineage Series VT",
  },
  "model:pleasure-way-ontour-22": {
    "@type": "Product",
    name: "Pleasure-Way Ontour 2.2",
  },
  "model:forest-river-lucent": {
    "@type": "Product",
    name: "Forest River Lucent",
  },
  "model:vandoit-moov": { "@type": "Product", name: "VanDOit MOOV" },
  "model:modvans-cv1": { "@type": "Product", name: "ModVans CV1" },
  "org:grand-design": {
    "@type": "Brand",
    name: "Grand Design",
    sameAs: ["https://www.granddesignrv.com"],
  },
  "org:pleasure-way": {
    "@type": "Brand",
    name: "Pleasure-Way",
    sameAs: ["https://pleasureway.com"],
  },
  "org:entegra-coach": {
    "@type": "Brand",
    name: "Entegra Coach",
    sameAs: ["https://www.entegracoach.com"],
  },
  "org:thor-motor-coach": {
    "@type": "Brand",
    name: "Thor Motor Coach",
    sameAs: ["https://www.thormotorcoach.com"],
  },
  "org:storyteller-overland": {
    "@type": "Brand",
    name: "Storyteller Overland",
    sameAs: ["https://storytelleroverland.com"],
  },
  "org:winnebago": {
    "@type": "Brand",
    name: "Winnebago",
    sameAs: ["https://www.winnebago.com"],
  },
  "org:sportsmobile": {
    "@type": "Brand",
    name: "Sportsmobile",
    sameAs: [
      "https://sportsmobile.com",
      "https://en.wikipedia.org/wiki/Sportsmobile",
    ],
  },
  "model:sportsmobile-penthouse": {
    "@type": "Product",
    name: "Sportsmobile Penthouse Pop Top",
  },
  "model:sportsmobile-classic": {
    "@type": "Product",
    name: "Sportsmobile Classic 4x4",
  },
  "org:field-van": {
    "@type": "Brand",
    name: "Field Van",
    sameAs: ["https://fieldvan.com"],
  },
  "model:field-van-shyft": {
    "@type": "Product",
    name: "Field Van SHYFT",
  },
  "model:field-van-classic-4x4": {
    "@type": "Product",
    name: "Field Van Classic 4x4",
  },
  "org:remote-vans": {
    "@type": "Brand",
    name: "Remote Vans",
    sameAs: ["https://remotevans.com"],
  },
  "model:remote-vans-t45": {
    "@type": "Product",
    name: "Remote Vans T-45 Series",
  },
  "model:remote-vans-friday": {
    "@type": "Product",
    name: "Remote Vans Friday Series",
  },
  "model:remote-vans-oasis": {
    "@type": "Product",
    name: "Remote Vans Oasis Series",
  },
  "model:remote-vans-aegis": {
    "@type": "Product",
    name: "Remote Vans Aegis Series",
  },
  "org:coachmen": {
    "@type": "Brand",
    name: "Coachmen",
    sameAs: ["https://coachmenrv.com"],
  },
  "model:coachmen-nova": { "@type": "Product", name: "Coachmen Nova" },
  "model:coachmen-galleria": {
    "@type": "Product",
    name: "Coachmen Galleria",
  },
  "org:grech-rv": {
    "@type": "Brand",
    name: "Grech RV",
    sameAs: ["https://grechrv.com"],
  },
  "model:grech-terreno": { "@type": "Product", name: "Grech Terreno" },
  "org:airstream": {
    "@type": "Brand",
    name: "Airstream",
    sameAs: ["https://www.airstream.com"],
  },
  "model:airstream-interstate-24glx": {
    "@type": "Product",
    name: "Airstream Interstate 24GLX",
  },
  "org:aeonrv": {
    "@type": "Brand",
    name: "AEONrv",
    sameAs: ["https://www.aeonrv.com"],
  },
  "org:tiffin": {
    "@type": "Brand",
    name: "Tiffin Motorhomes",
    sameAs: ["https://tiffinmotorhomes.com"],
  },
  "org:supertramp-campers": {
    "@type": "Brand",
    name: "Supertramp Campers",
    sameAs: ["https://supertrampcampers.com"],
  },
  "org:rossmonster": {
    "@type": "Brand",
    name: "Rossmönster",
    sameAs: ["https://rossmonster.com"],
  },
  "model:winnebago-ekko-22a": {
    "@type": "Product",
    name: "Winnebago EKKO 22A",
  },
  "model:winnebago-ekko-23b": {
    "@type": "Product",
    name: "Winnebago EKKO 23B",
  },
  "model:aeonrv": {
    "@type": "Product",
    name: "AEONrv",
  },
  "model:tiffin-open-trail-25ao": {
    "@type": "Product",
    name: "Tiffin Open Trail 25 AO",
  },
  "model:supertramp-paragon": {
    "@type": "Product",
    name: "Supertramp Campers Paragon",
  },
  "model:supertramp-megatron": {
    "@type": "Product",
    name: "Supertramp Campers Megatron",
  },
  "model:rossmonster-baja": {
    "@type": "Product",
    name: "Rossmönster Baja Trail",
  },
  "model:storyteller-gxv-hilt": {
    "@type": "Product",
    name: "Storyteller Overland GXV HILT",
  },
  "class-c-4x4": { "@type": "Thing", name: "4x4 Class C motorhome" },
  "super-c-4x4": { "@type": "Thing", name: "4x4 Super C motorhome" },
  "org:jayco": {
    "@type": "Brand",
    name: "Jayco",
    sameAs: [
      "https://www.jayco.com",
      "https://en.wikipedia.org/wiki/Jayco",
    ],
  },
  "org:dynamax": {
    "@type": "Brand",
    name: "Dynamax",
    sameAs: ["https://dynamaxcorp.com"],
  },
  "org:renegade-rv": {
    "@type": "Brand",
    name: "Renegade RV",
    sameAs: ["https://www.renegaderv.com"],
  },
  "org:earthroamer": {
    "@type": "Brand",
    name: "EarthRoamer",
    sameAs: [
      "https://earthroamer.com",
      "https://en.wikipedia.org/wiki/EarthRoamer",
    ],
  },
  "model:entegra-condor-22t": {
    "@type": "Product",
    name: "Entegra Coach Condor 22T",
  },
  "model:entegra-condor-23s": {
    "@type": "Product",
    name: "Entegra Coach Condor 23S",
  },
  "model:entegra-accolade-xt-29t": {
    "@type": "Product",
    name: "Entegra Coach Accolade XT 29T",
  },
  "model:jayco-granite-ridge-22t": {
    "@type": "Product",
    name: "Jayco Granite Ridge 22T",
  },
  "model:jayco-seneca-xt-29t": {
    "@type": "Product",
    name: "Jayco Seneca XT 29T",
  },
  "model:dynamax-isata-5-28ss-4x4": {
    "@type": "Product",
    name: "Dynamax Isata 5 28SS 4x4",
  },
  "topic:lifepo4": {
    "@type": "Thing",
    name: "Lithium iron phosphate battery",
    sameAs: ["https://en.wikipedia.org/wiki/Lithium_iron_phosphate_battery"],
  },
  "org:outside-van": {
    "@type": "Brand",
    name: "Outside Van",
    sameAs: ["https://www.outsidevan.com"],
  },
  "org:cascade-van": {
    "@type": "Brand",
    name: "Cascade Van",
    sameAs: ["https://www.cascadevan.com"],
  },
  "org:roamly": {
    "@type": "Brand",
    name: "Roamly",
    sameAs: ["https://www.roamly.com"],
  },
  "topic:rvia-certification": {
    "@type": "Thing",
    name: "RVIA certification (NFPA 1192)",
    sameAs: [
      "https://www.rvia.org",
      "https://en.wikipedia.org/wiki/RV_Industry_Association",
    ],
  },
  "topic:noah-certification": {
    "@type": "Thing",
    name: "NOAH Certified Camper Van",
    sameAs: ["https://noahcertified.org"],
  },
  "topic:rv-insurance": {
    "@type": "Thing",
    name: "Agreed-value RV & camper van insurance",
  },
  "topic:pex-plumbing": {
    "@type": "Thing",
    name: "Cross-linked polyethylene (PEX-A) plumbing",
    sameAs: ["https://en.wikipedia.org/wiki/Cross-linked_polyethylene"],
  },
  "topic:gvwr-payload": {
    "@type": "Thing",
    name: "Gross vehicle weight rating (GVWR) & axle weight distribution",
    sameAs: [
      "https://en.wikipedia.org/wiki/Gross_vehicle_weight_rating",
    ],
  },
  "org:rugged-mountain-rv": {
    "@type": "Brand",
    name: "Rugged Mountain Custom RV",
    sameAs: ["https://ruggedmountaincustomrv.com"],
  },
  "model:rugged-mountain-denali-3s": {
    "@type": "Product",
    name: "Rugged Mountain Denali 3S",
  },
  "org:zephyr-van": {
    "@type": "Brand",
    name: "Zephyr Van",
    sameAs: ["https://zephyrvan.com"],
  },
  "org:yozzy-overland": {
    "@type": "Brand",
    name: "Yozzy Overland",
    sameAs: ["https://www.yozzyoverland.com"],
  },
  "topic:flatbed-truck-camper": {
    "@type": "Thing",
    name: "Flatbed truck camper",
    sameAs: ["https://en.wikipedia.org/wiki/Truck_camper"],
  },
};

export function entityId(key: string): string {
  const [kind, slug] = key.includes(":") ? key.split(":", 2) : ["topic", key];
  if (kind === "model") return `${SITE_URL}/models/${slug}`;
  if (kind === "chassis") return `${SITE_URL}/chassis/${slug}`;
  if (kind === "org") return `${SITE_URL}/brands/${slug}`;
  return `${SITE_URL}/topics/${slug ?? key}`;
}

export function resolveEntity(key: string) {
  const def = ENTITIES[key];
  if (!def) return { "@type": "Thing", "@id": entityId(key), name: key };
  return {
    "@type": def["@type"],
    "@id": entityId(key),
    name: def.name,
    ...(def.sameAs ? { sameAs: def.sameAs } : {}),
  };
}

export function resolveReference(key: string) {
  const def = ENTITIES[key];
  if (def && def["@type"] === "Product") {
    return { "@type": "Thing", "@id": entityId(key), name: def.name };
  }
  return resolveEntity(key);
}
