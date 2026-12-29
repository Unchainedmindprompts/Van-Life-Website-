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
  "model:aeonrv-ext": {
    "@type": "Product",
    name: "AEONrv EXT",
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
  "org:outdoorsy": {
    "@type": "Brand",
    name: "Outdoorsy",
    sameAs: ["https://www.outdoorsy.com"],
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
  "model:rugged-mountain-x12-x14": {
    "@type": "Product",
    name: "Rugged Mountain X12 / X14",
  },
  "model:winnebago-arka-20z": {
    "@type": "Product",
    name: "Winnebago ARKA 20Z",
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
  "topic:thermal-bridging": {
    "@type": "Thing",
    name: "Thermal bridging and continuous R-15 composite RV insulation",
    sameAs: [
      "https://en.wikipedia.org/wiki/Thermal_bridge",
      "https://www.wikidata.org/wiki/Q1337691",
    ],
  },
  "topic:heat-pump-efficiency": {
    "@type": "Thing",
    name: "Ductless mini-split heat pump RV climate efficiency",
    sameAs: [
      "https://en.wikipedia.org/wiki/Heat_pump",
      "https://www.wikidata.org/wiki/Q131313",
    ],
  },
  "topic:peer-to-peer-rv-rental": {
    "@type": "Thing",
    name: "Peer-to-peer camper van rental, IRS Section 280A tax rules & commercial rental insurance",
    sameAs: ["https://www.law.cornell.edu/uscode/text/26/280A"],
  },
  "topic:rv-extended-warranty": {
    "@type": "Thing",
    name: "Motorhome vehicle service contract (VSC), ADAS windshield calibration & heavy-duty RV roadside towing",
    sameAs: ["https://www.law.cornell.edu/uscode/text/15/2301"],
  },
};

const UNVERIFIED_MODEL_ENTITY_URLS: Record<string, string> = {
  "sportsmobile-penthouse": `${SITE_URL}/brands/sportsmobile#sportsmobile-penthouse`,
  "sportsmobile-classic": `${SITE_URL}/brands/sportsmobile#sportsmobile-classic`,
  "field-van-shyft": `${SITE_URL}/brands/field-van#field-van-shyft`,
  "field-van-classic-4x4": `${SITE_URL}/brands/field-van#field-van-classic-4x4`,
  "winnebago-boldt": `${SITE_URL}/blog/winnebago-boldt-review#winnebago-boldt`,
  "thor-talavera": `${SITE_URL}/brands/thor-motor-coach#thor-talavera`,
  "forest-river-lucent": `${SITE_URL}/market#forest-river-lucent`,
  "vandoit-moov": `${SITE_URL}/market#vandoit-moov`,
  "modvans-cv1": `${SITE_URL}/market#modvans-cv1`,
};

const BUILDER_BACKED_ORG_SLUGS = new Set([
  "outside-van",
  "cascade-van",
  "rugged-mountain-rv",
  "zephyr-van",
  "yozzy-overland",
]);

const CHASSIS_ENTITY_URLS: Record<string, string> = {
  sprinter: `${SITE_URL}/blog/best-sprinter-awd-camper-vans#chassis-sprinter`,
  transit: `${SITE_URL}/blog/best-transit-based-class-b-vans#chassis-transit`,
  promaster: `${SITE_URL}/blog/best-ram-promaster-class-b-vans#chassis-promaster`,
  "ford-super-duty": `${SITE_URL}/4x4-class-c-rvs#chassis-ford-super-duty`,
  "ram-5500": `${SITE_URL}/blog/rugged-mountain-denali-3s-vs-4x4-super-c-flatbed-truck-camper#chassis-ram-5500`,
};

const TOPIC_ENTITY_URLS: Record<string, string> = {
  "class-b": `${SITE_URL}/blog/class-b-van-buying-guide#topic-class-b`,
  "class-c-4x4": `${SITE_URL}/4x4-class-c-rvs#topic-class-c-4x4`,
  "super-c-4x4": `${SITE_URL}/4x4-class-c-rvs#topic-super-c-4x4`,
  lifepo4: `${SITE_URL}/systems/off-grid-power-kits#topic-lifepo4`,
  "rvia-certification": `${SITE_URL}/blog/rvia-vs-noah-custom-camper-van-insurance-financing-resale#topic-rvia-certification`,
  "noah-certification": `${SITE_URL}/blog/rvia-vs-noah-custom-camper-van-insurance-financing-resale#topic-noah-certification`,
  "rv-insurance": `${SITE_URL}/blog/rvia-vs-noah-custom-camper-van-insurance-financing-resale#topic-rv-insurance`,
  "pex-plumbing": `${SITE_URL}/blog/premier-camper-van-system-builders-vs-mass-market-rv-quality#topic-pex-plumbing`,
  "gvwr-payload": `${SITE_URL}/systems/payload-calculator#topic-gvwr-payload`,
  "flatbed-truck-camper": `${SITE_URL}/blog/rugged-mountain-denali-3s-vs-4x4-super-c-flatbed-truck-camper#topic-flatbed-truck-camper`,
  "thermal-bridging": `${SITE_URL}/blog/aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper#topic-thermal-bridging`,
  "heat-pump-efficiency": `${SITE_URL}/blog/aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper#topic-heat-pump-efficiency`,
  "peer-to-peer-rv-rental": `${SITE_URL}/blog/rent-camper-van-before-buying-or-list-on-outdoorsy-insurance-tax-math#topic-peer-to-peer-rv-rental`,
  "rv-extended-warranty": `${SITE_URL}/blog/sprinter-camper-van-extended-warranty-windshield-roadside-insurance-guide#topic-rv-extended-warranty`,
};

export function entityId(key: string): string {
  const [kind, slug] = key.includes(":") ? key.split(":", 2) : ["topic", key];
  if (kind === "model") {
    return UNVERIFIED_MODEL_ENTITY_URLS[slug] ?? `${SITE_URL}/models/${slug}`;
  }
  if (kind === "chassis") {
    return (
      CHASSIS_ENTITY_URLS[slug] ??
      `${SITE_URL}/blog/promaster-vs-sprinter-vs-transit-class-b#chassis-${slug}`
    );
  }
  if (kind === "org") {
    if (slug === "roamly") {
      return `${SITE_URL}/blog/rvia-vs-noah-custom-camper-van-insurance-financing-resale#brand-roamly`;
    }
    if (slug === "outdoorsy") {
      return `${SITE_URL}/blog/rent-camper-van-before-buying-or-list-on-outdoorsy-insurance-tax-math#brand-outdoorsy`;
    }
    if (BUILDER_BACKED_ORG_SLUGS.has(slug)) {
      return `${SITE_URL}/builders/${slug}#brand`;
    }
    return `${SITE_URL}/brands/${slug}`;
  }
  const topicKey = slug ?? key;
  return (
    TOPIC_ENTITY_URLS[topicKey] ?? `${SITE_URL}/blog#topic-${topicKey}`
  );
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
