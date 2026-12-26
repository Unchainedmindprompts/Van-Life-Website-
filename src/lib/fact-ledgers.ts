import revelFacts from "../../data/facts/winnebago-revel.json" with { type: "json" };
import travatoFacts from "../../data/facts/winnebago-travato.json" with { type: "json" };
import solisFacts from "../../data/facts/winnebago-solis.json" with { type: "json" };
import sequenceFacts from "../../data/facts/thor-sequence.json" with { type: "json" };
import tellaroFacts from "../../data/facts/thor-tellaro.json" with { type: "json" };
import storytellerModeFacts from "../../data/facts/storyteller-overland-mode.json" with { type: "json" };
import t45Facts from "../../data/facts/remote-vans-t45.json" with { type: "json" };
import fridayFacts from "../../data/facts/remote-vans-friday.json" with { type: "json" };
import oasisFacts from "../../data/facts/remote-vans-oasis.json" with { type: "json" };
import aegisFacts from "../../data/facts/remote-vans-aegis.json" with { type: "json" };
import novaFacts from "../../data/facts/coachmen-nova.json" with { type: "json" };
import galleriaFacts from "../../data/facts/coachmen-galleria.json" with { type: "json" };
import terrenoFacts from "../../data/facts/grech-terreno.json" with { type: "json" };
import interstateFacts from "../../data/facts/airstream-interstate-24glx.json" with { type: "json" };
import palladiumFacts from "../../data/facts/thor-palladium.json" with { type: "json" };
import ontour22Facts from "../../data/facts/pleasure-way-ontour-22.json" with { type: "json" };
import lineageVtFacts from "../../data/facts/grand-design-lineage-vt.json" with { type: "json" };
import expanseFacts from "../../data/facts/entegra-expanse.json" with { type: "json" };
import beyondFacts from "../../data/facts/coachmen-beyond.json" with { type: "json" };
import ekko22aFacts from "../../data/facts/winnebago-ekko-22a.json" with { type: "json" };
import ekko23bFacts from "../../data/facts/winnebago-ekko-23b.json" with { type: "json" };
import aeonrvFacts from "../../data/facts/aeonrv.json" with { type: "json" };
import aeonrvExtFacts from "../../data/facts/aeonrv-ext.json" with { type: "json" };
import openTrail25aoFacts from "../../data/facts/tiffin-open-trail-25ao.json" with { type: "json" };
import paragonFacts from "../../data/facts/supertramp-paragon.json" with { type: "json" };
import megatronFacts from "../../data/facts/supertramp-megatron.json" with { type: "json" };
import bajaFacts from "../../data/facts/rossmonster-baja.json" with { type: "json" };
import gxvHiltFacts from "../../data/facts/storyteller-gxv-hilt.json" with { type: "json" };
import condor22tFacts from "../../data/facts/entegra-condor-22t.json" with { type: "json" };
import condor23sFacts from "../../data/facts/entegra-condor-23s.json" with { type: "json" };
import graniteRidge22tFacts from "../../data/facts/jayco-granite-ridge-22t.json" with { type: "json" };
import accoladeXt29tFacts from "../../data/facts/entegra-accolade-xt-29t.json" with { type: "json" };
import senecaXt29tFacts from "../../data/facts/jayco-seneca-xt-29t.json" with { type: "json" };
import isata528ssFacts from "../../data/facts/dynamax-isata-5-28ss-4x4.json" with { type: "json" };
import denali3sFacts from "../../data/facts/rugged-mountain-denali-3s.json" with { type: "json" };
import arka20zFacts from "../../data/facts/winnebago-arka-20z.json" with { type: "json" };
import x12x14Facts from "../../data/facts/rugged-mountain-x12-x14.json" with { type: "json" };

export interface FactAttribute {
  attribute: string;
  value: string | number;
  unit?: string;
  sourceUrl: string;
  sourceType: string;
  status: string;
  retrievedAt: string;
  note?: string;
}

export interface FactLedger {
  model: string;
  name: string;
  builder: string;
  modelYear: number;
  attributes: FactAttribute[];
  conflicts: {
    attribute: string;
    values: { value: number | string; sourceUrl: string }[];
    note?: string;
    chosen: { value: number | string; source: string };
  }[];
}

export const FACT_LEDGERS_BY_SLUG: Record<string, FactLedger> = {
  "winnebago-revel": revelFacts as unknown as FactLedger,
  "winnebago-travato": travatoFacts as unknown as FactLedger,
  "winnebago-solis": solisFacts as unknown as FactLedger,
  "thor-sequence": sequenceFacts as unknown as FactLedger,
  "thor-tellaro": tellaroFacts as unknown as FactLedger,
  "storyteller-overland-mode": storytellerModeFacts as unknown as FactLedger,
  "remote-vans-t45": t45Facts as unknown as FactLedger,
  "remote-vans-friday": fridayFacts as unknown as FactLedger,
  "remote-vans-oasis": oasisFacts as unknown as FactLedger,
  "remote-vans-aegis": aegisFacts as unknown as FactLedger,
  "coachmen-nova": novaFacts as unknown as FactLedger,
  "coachmen-galleria": galleriaFacts as unknown as FactLedger,
  "grech-terreno": terrenoFacts as unknown as FactLedger,
  "airstream-interstate-24glx": interstateFacts as unknown as FactLedger,
  "thor-palladium": palladiumFacts as unknown as FactLedger,
  "pleasure-way-ontour-22": ontour22Facts as unknown as FactLedger,
  "grand-design-lineage-vt": lineageVtFacts as unknown as FactLedger,
  "entegra-expanse": expanseFacts as unknown as FactLedger,
  "coachmen-beyond": beyondFacts as unknown as FactLedger,
  "winnebago-ekko-22a": ekko22aFacts as unknown as FactLedger,
  "winnebago-ekko-23b": ekko23bFacts as unknown as FactLedger,
  aeonrv: aeonrvFacts as unknown as FactLedger,
  "aeonrv-ext": aeonrvExtFacts as unknown as FactLedger,
  "tiffin-open-trail-25ao": openTrail25aoFacts as unknown as FactLedger,
  "supertramp-paragon": paragonFacts as unknown as FactLedger,
  "supertramp-megatron": megatronFacts as unknown as FactLedger,
  "rossmonster-baja": bajaFacts as unknown as FactLedger,
  "storyteller-gxv-hilt": gxvHiltFacts as unknown as FactLedger,
  "entegra-condor-22t": condor22tFacts as unknown as FactLedger,
  "entegra-condor-23s": condor23sFacts as unknown as FactLedger,
  "jayco-granite-ridge-22t": graniteRidge22tFacts as unknown as FactLedger,
  "entegra-accolade-xt-29t": accoladeXt29tFacts as unknown as FactLedger,
  "jayco-seneca-xt-29t": senecaXt29tFacts as unknown as FactLedger,
  "dynamax-isata-5-28ss-4x4": isata528ssFacts as unknown as FactLedger,
  "rugged-mountain-denali-3s": denali3sFacts as unknown as FactLedger,
  "winnebago-arka-20z": arka20zFacts as unknown as FactLedger,
  "rugged-mountain-x12-x14": x12x14Facts as unknown as FactLedger,
};

export function getFactLedger(slug: string): FactLedger | undefined {
  return FACT_LEDGERS_BY_SLUG[slug];
}

export function getFactAttr(
  slug: string,
  ...attributeKeys: string[]
): FactAttribute | undefined {
  const attrs = FACT_LEDGERS_BY_SLUG[slug]?.attributes;
  if (!attrs) return undefined;
  for (const key of attributeKeys) {
    const found = attrs.find((a) => a.attribute === key);
    if (found) return found;
  }
  return undefined;
}

export function formatLedgerAttr(attr?: FactAttribute): string | undefined {
  if (!attr) return undefined;
  if (attr.status === "not-published") return undefined;
  if (typeof attr.value === "number") {
    const num = attr.value.toLocaleString("en-US");
    return attr.unit ? `${num} ${attr.unit}` : num;
  }
  const str = String(attr.value).trim();
  if (attr.unit && attr.unit !== "USD") {
    const u = attr.unit.trim();
    const alreadyEndsWith = str.toLowerCase().endsWith(u.toLowerCase());
    const embeddedUnit =
      (u === "W" && /\d[\d,]*\s*W\b/i.test(str)) ||
      (u === "gal" && /\d[\d.]*\s*gal\b/i.test(str)) ||
      (u === "lbs" && /\d[\d,]*\s*lbs?\b/i.test(str)) ||
      (u === "kWh" && /\d[\d.]*\s*kWh\b/i.test(str));
    if (!alreadyEndsWith && !embeddedUnit) {
      return `${str} ${u}`;
    }
  }
  return str;
}
