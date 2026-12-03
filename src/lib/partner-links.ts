/**
 * Centralized outbound hardware & power-kit routing dictionary.
 *
 * Every entry starts on its live-verified HTTP 200 official manufacturer URL with
 * `isAffiliate: false`. When Mark receives approved Impact, AvantLink, or ShareASale
 * tracking links, update `url` and flip `isAffiliate: true` in one place—every button
 * across `/systems`, `/systems/off-grid-power-kits`, and `/blog/off-grid-power-systems-class-b`
 * automatically updates its destination and adds `rel="sponsored noopener noreferrer"`.
 */

export type PartnerNetwork = "impact" | "avantlink" | "shareasale" | "direct";

export type PartnerKey =
  | "ecoflow-power-kit-5kwh-gen2"
  | "ecoflow-power-kit-15kwh-gen2"
  | "bluetti-rv5-5kwh-48v"
  | "victron-multiplus-ii-48v"
  | "epoch-48v-100ah-elite"
  | "epoch-12v-460ah-heated"
  | "battle-born-gc3-270ah-heated"
  | "agile-bilstein-2wd-fox25"
  | "agile-rip-kit-sprinter-awd"
  | "van-compass-stage-43-sprinter"
  | "van-compass-topo-20-transit"
  | "sumosprings-promaster-kit"
  | "method-901-703-van-wheels";

export interface PartnerLinkEntry {
  partnerKey: PartnerKey;
  brandName: string;
  productLabel: string;
  url: string;
  network: PartnerNetwork;
  isAffiliate: boolean;
}

export const PARTNER_LINKS: Record<PartnerKey, PartnerLinkEntry> = {
  "ecoflow-power-kit-5kwh-gen2": {
    partnerKey: "ecoflow-power-kit-5kwh-gen2",
    brandName: "EcoFlow",
    productLabel: "EcoFlow Power Kit Gen 2 (5kWh · 48V 5kVA)",
    url: "https://us.ecoflow.com/products/power-kits",
    network: "impact",
    isAffiliate: false,
  },
  "ecoflow-power-kit-15kwh-gen2": {
    partnerKey: "ecoflow-power-kit-15kwh-gen2",
    brandName: "EcoFlow",
    productLabel: "EcoFlow Power Kit Gen 2 (15kWh · 48V Builder Spec)",
    url: "https://us.ecoflow.com/products/power-kits",
    network: "impact",
    isAffiliate: false,
  },
  "bluetti-rv5-5kwh-48v": {
    partnerKey: "bluetti-rv5-5kwh-48v",
    brandName: "BLUETTI",
    productLabel: "BLUETTI RV5 5.12kWh 48V RV Power System",
    url: "https://www.bluettipower.com/",
    network: "shareasale",
    isAffiliate: false,
  },
  "victron-multiplus-ii-48v": {
    partnerKey: "victron-multiplus-ii-48v",
    brandName: "Victron Energy",
    productLabel: "Victron MultiPlus-II 48/3000/35-50 Inverter/Charger",
    url: "https://www.victronenergy.com/inverters-chargers/multiplus-ii",
    network: "avantlink",
    isAffiliate: false,
  },
  "epoch-48v-100ah-elite": {
    partnerKey: "epoch-48v-100ah-elite",
    brandName: "Epoch Batteries",
    productLabel: "Epoch 48V 100Ah V2 Elite Heated LiFePO4",
    url: "https://www.epochbatteries.com/collections/48v-lithium-batteries",
    network: "avantlink",
    isAffiliate: false,
  },
  "epoch-12v-460ah-heated": {
    partnerKey: "epoch-12v-460ah-heated",
    brandName: "Epoch Batteries",
    productLabel: "Epoch 12V 460Ah Heated LiFePO4 Single-Block Battery",
    url: "https://www.epochbatteries.com/products/12v-460ah-essentials-rv-lithium-battery",
    network: "avantlink",
    isAffiliate: false,
  },
  "battle-born-gc3-270ah-heated": {
    partnerKey: "battle-born-gc3-270ah-heated",
    brandName: "Battle Born Batteries",
    productLabel: "Battle Born 270Ah 12V GC3 Heated LiFePO4",
    url: "https://battlebornbatteries.com/shop/",
    network: "avantlink",
    isAffiliate: false,
  },
  "agile-bilstein-2wd-fox25": {
    partnerKey: "agile-bilstein-2wd-fox25",
    brandName: "Agile Offroad",
    productLabel: "Sprinter 2WD Front Coilover Bilstein Struts + Fox 2.5 Rear Shocks",
    url: "https://agileoffroad.com/products/agile-fox-2-5-rear-shocks-mercedes-sprinter-3500-rv-class-c",
    network: "direct",
    isAffiliate: false,
  },
  "agile-rip-kit-sprinter-awd": {
    partnerKey: "agile-rip-kit-sprinter-awd",
    brandName: "Agile Offroad",
    productLabel: "Sprinter AWD / 4x4 RIP Kit (Ride Improvement Package)",
    url: "https://agileoffroad.com/",
    network: "direct",
    isAffiliate: false,
  },
  "van-compass-stage-43-sprinter": {
    partnerKey: "van-compass-stage-43-sprinter",
    brandName: "Van Compass",
    productLabel: "Stage 4.3 System w/ Falcon 3.3 Fast Adjust Shocks (Sprinter)",
    url: "https://vancompass.com/collections/sprinter",
    network: "direct",
    isAffiliate: false,
  },
  "van-compass-topo-20-transit": {
    partnerKey: "van-compass-topo-20-transit",
    brandName: "Van Compass",
    productLabel: "Stage 2 / Stage 4 Topo 2.0 Lift & Falcon 3.3 Shocks (Ford Transit AWD)",
    url: "https://vancompass.com/products/stage-4-ford-transit-topo-2-0-2013-present-single-rear-wheel",
    network: "direct",
    isAffiliate: false,
  },
  "sumosprings-promaster-kit": {
    partnerKey: "sumosprings-promaster-kit",
    brandName: "SuperSprings International",
    productLabel: "SumoSprings Front & Rear Anti-Sway Helper Kit (ProMaster / Sprinter / Transit)",
    url: "https://superspringsinternational.com/products/sumosprings/",
    network: "avantlink",
    isAffiliate: false,
  },
  "method-901-703-van-wheels": {
    partnerKey: "method-901-703-van-wheels",
    brandName: "Method Race Wheels",
    productLabel: "Method MR901 Van Dually ($359/wheel) & MR703 Bead Grip HD Van Wheels",
    url: "https://www.methodracewheels.com/products/703-matte-black",
    network: "avantlink",
    isAffiliate: false,
  },
};

export interface PartnerLinkProps {
  href: string;
  target: "_blank";
  rel: string;
  isAffiliate: boolean;
}

export function getPartnerLinkProps(partnerKey: PartnerKey): PartnerLinkProps {
  const entry = PARTNER_LINKS[partnerKey];
  return {
    href: entry.url,
    target: "_blank",
    rel: entry.isAffiliate
      ? "sponsored noopener noreferrer"
      : "noopener noreferrer",
    isAffiliate: entry.isAffiliate,
  };
}

export const PARTNER_DISCLOSURE_TEXT =
  "Editorial Independence & Partner Link Disclosure: Every electrical, suspension, and wheel specification, sizing calculation, and honest tradeoff on Starry Van is verified independently against primary manufacturer documentation—never paid placements. Outbound hardware links currently point straight to official manufacturer pages; if affiliate partner links are enabled later, they will be explicitly marked rel=\"sponsored\" and will never change our engineering math or honest tradeoffs.";
