import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  POWER_KITS,
  POWER_KIT_FAQS,
  POWER_KIT_CITATIONS,
  calculateOffGridPowerPlan,
} from "../src/lib/power-kits.ts";
import {
  FOUNDER_SUSPENSION_CASE_STUDY,
  SUSPENSION_KITS,
  SUSPENSION_FAQS,
  SUSPENSION_CITATIONS,
  calculateSuspensionPlan,
} from "../src/lib/suspension-kits.ts";
import {
  PARTNER_LINKS,
  getPartnerLinkProps,
} from "../src/lib/partner-links.ts";
import { renderMarkdownForPath } from "../src/lib/markdown.ts";
import { ORGANIZATION_ID } from "../src/lib/schema.ts";

const ROOT = process.cwd();

test("all 6 verified power kits carry valid https:// sourceUrls, usableKwh > 0, priceLowUsd <= priceHighUsd, and centralized partner links", () => {
  assert.equal(POWER_KITS.length, 6);
  const slugs = new Set();

  for (const kit of POWER_KITS) {
    assert.equal(slugs.has(kit.slug), false, `duplicate kit slug: ${kit.slug}`);
    slugs.add(kit.slug);

    assert.match(kit.sourceUrl, /^https:\/\//, `${kit.slug} sourceUrl must be https://`);
    assert.match(kit.brandUrl, /^https:\/\//, `${kit.slug} brandUrl must be https://`);
    assert.ok(kit.usableKwh > 0, `${kit.slug} usableKwh must be > 0`);
    assert.ok(
      kit.expandableMaxKwh >= kit.usableKwh,
      `${kit.slug} expandableMaxKwh must be >= usableKwh`
    );
    assert.ok(
      kit.priceLowUsd > 0 && kit.priceLowUsd <= kit.priceHighUsd,
      `${kit.slug} invalid price band: ${kit.priceLowUsd}–${kit.priceHighUsd}`
    );
    assert.ok(
      kit.honestTradeoff.length >= 40,
      `${kit.slug} must include a real honest tradeoff`
    );

    // Centralized partner link check
    const partner = PARTNER_LINKS[kit.partnerKey];
    assert.ok(partner, `${kit.slug} missing PARTNER_LINKS entry for ${kit.partnerKey}`);
    assert.match(partner.url, /^https:\/\//);
    const props = getPartnerLinkProps(kit.partnerKey);
    assert.equal(props.target, "_blank");
    assert.equal(
      props.rel,
      partner.isAffiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"
    );
  }

  assert.equal(POWER_KIT_FAQS.length, 6);
  assert.ok(POWER_KIT_CITATIONS.length >= 5);
});

test("calculateOffGridPowerPlan computes accurate daily draw, 15% reserve buffer, and 48V vs 12V kit matching", () => {
  // Scenario A: Heavy 8-hr 48V A/C + induction + Starlink, 3+ days parked -> must recommend 48V & >= 10 kWh
  const heavy = calculateOffGridPowerPlan({
    cooling: "dc-48v-8h",
    includeFridgeLights: true,
    includeInduction: true,
    includeStarlinkWork: true,
    stay: "3-plus-days",
    driving: "parked",
    subFreezingWinter: false,
    buildContext: "new-48v",
  });
  assert.equal(heavy.dailyDrawKwh, 8.05);
  assert.ok(
    heavy.recommendedUsableKwh >= 15,
    `Expected >= 15 kWh for heavy 3-day parked A/C scenario, got ${heavy.recommendedUsableKwh}`
  );
  assert.equal(heavy.recommendedVoltage, "48V / 51.2V Architecture");
  assert.equal(
    heavy.matchedKits[0].slug,
    "ecoflow-power-kit-15kwh-gen2",
    "Expected 15kWh EcoFlow Gen 2 as #1 match for heavy multi-night A/C"
  );

  // Scenario B: Existing 12V AGM Class B upgrade, no A/C, fridge + Starlink, 1 overnight -> must recommend 12V upgrade
  const light12v = calculateOffGridPowerPlan({
    cooling: "none",
    includeFridgeLights: true,
    includeInduction: false,
    includeStarlinkWork: true,
    stay: "1-night",
    driving: "moderate",
    subFreezingWinter: true,
    buildContext: "upgrade-12v",
  });
  assert.equal(light12v.dailyDrawKwh, 1.45);
  assert.equal(light12v.recommendedVoltage, "12V High-Density Upgrade");
  assert.equal(
    light12v.matchedKits[0].nominalVoltage,
    12,
    "Expected 12V drop-in upgrade as #1 match for light 12V Class B retrofit"
  );
});

test("/systems and /systems/off-grid-power-kits render 200 Markdown mirrors with GFM pipe table and primary citations", () => {
  const hub = renderMarkdownForPath("/systems");
  assert.equal(hub.status, 200);
  assert.ok(hub.body.includes("/systems/off-grid-power-kits"));

  const kits = renderMarkdownForPath("/systems/off-grid-power-kits");
  assert.equal(kits.status, 200);
  assert.match(kits.body, /\n\| Power Kit \| Architecture \|/);
  assert.ok(kits.body.includes("## Primary Manufacturer Spec Sheets & Citations"));
  assert.ok(kits.body.includes("EcoFlow Power Kit Gen 2"));
  assert.ok(kits.body.includes("BLUETTI RV5"));
  assert.ok(kits.body.includes("Victron"));
});

test("prerendered /systems and /systems/off-grid-power-kits preserve #organization as sole Organization and emit @type Brand Products (when built)", (t) => {
  const kitsHtmlPath = path.join(
    ROOT,
    ".next/server/app/systems/off-grid-power-kits.html"
  );
  const hubHtmlPath = path.join(ROOT, ".next/server/app/systems.html");
  if (!fs.existsSync(kitsHtmlPath) || !fs.existsSync(hubHtmlPath)) {
    t.skip("systems built HTML not present yet");
    return;
  }

  for (const file of [hubHtmlPath, kitsHtmlPath]) {
    const html = fs.readFileSync(file, "utf8");
    const ldMatch = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
    );
    assert.ok(ldMatch, `${path.basename(file)} missing JSON-LD`);
    const parsed = JSON.parse(ldMatch[1]);
    const serialized = JSON.stringify(parsed);

    // Ensure zero BuyAction or OrderAction
    assert.equal(
      /BuyAction|OrderAction/.test(serialized),
      false,
      `${path.basename(file)} must not emit BuyAction or OrderAction`
    );

    // Recursively count @type: "Organization" nodes across entire @graph
    const orgIds = [];
    function visit(node) {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) {
        node.forEach(visit);
        return;
      }
      const types = Array.isArray(node["@type"])
        ? node["@type"]
        : node["@type"]
          ? [node["@type"]]
          : [];
      if (types.includes("Organization")) {
        orgIds.push(node["@id"] || node.name || "unnamed");
      }
      Object.values(node).forEach(visit);
    }
    visit(parsed["@graph"]);
    assert.deepEqual(
      orgIds,
      [ORGANIZATION_ID],
      `${path.basename(file)} must have #organization as SOLE Organization node (found ${JSON.stringify(orgIds)})`
    );
  }

  // Verify 6 Product nodes with @type: "Brand" and AggregateOffer on /systems/off-grid-power-kits
  const kitsHtml = fs.readFileSync(kitsHtmlPath, "utf8");
  const kitsLd = JSON.parse(
    kitsHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
  );
  const itemList = kitsLd["@graph"].find((n) => n["@type"] === "ItemList");
  assert.ok(itemList);
  assert.equal(itemList.itemListElement.length, 6);
  for (const entry of itemList.itemListElement) {
    assert.equal(entry.item["@type"], "Product");
    assert.equal(entry.item.brand["@type"], "Brand");
    assert.equal(entry.item.offers["@type"], "AggregateOffer");
    assert.equal(entry.item.offers.priceCurrency, "USD");
  }
});

test("all 6 verified suspension kits, Founder case study, and partner links validate cleanly", () => {
  assert.equal(SUSPENSION_KITS.length, 6);
  assert.equal(FOUNDER_SUSPENSION_CASE_STUDY.installedHardware.length, 3);
  assert.equal(FOUNDER_SUSPENSION_CASE_STUDY.gallery.length, 4);
  for (const photo of FOUNDER_SUSPENSION_CASE_STUDY.gallery) {
    assert.ok(
      fs.existsSync(path.join(ROOT, "public", photo.src)),
      `Missing Founder case study image public${photo.src}`
    );
  }
  assert.equal(SUSPENSION_FAQS.length, 6);
  assert.ok(SUSPENSION_CITATIONS.length >= 5);

  const slugs = new Set();
  for (const kit of SUSPENSION_KITS) {
    assert.equal(slugs.has(kit.slug), false, `duplicate suspension slug: ${kit.slug}`);
    slugs.add(kit.slug);
    assert.match(kit.sourceUrl, /^https:\/\//);
    assert.match(kit.brandUrl, /^https:\/\//);
    assert.ok(kit.partsLowUsd > 0 && kit.partsLowUsd <= kit.partsHighUsd);
    assert.ok(kit.honestTradeoff.length >= 40);

    const partner = PARTNER_LINKS[kit.partnerKey];
    assert.ok(partner, `missing PARTNER_LINKS entry for ${kit.partnerKey}`);
    const props = getPartnerLinkProps(kit.partnerKey);
    assert.equal(props.target, "_blank");
    assert.equal(
      props.rel,
      partner.isAffiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"
    );
  }
});

test("calculateSuspensionPlan handles Sprinter 3500 DRW, Sprinter AWD, Transit AWD, ProMaster FWD, and 10-ft garage warnings", () => {
  // Sprinter 3500 DRW crosswind sway -> founder-tested Agile 2WD/dually highway stack first + Method wheels when toggled
  const dually = calculateSuspensionPlan({
    chassis: "sprinter-3500-drw",
    complaint: "crosswind-sway",
    weightBand: "heavy-dually",
    garageLimit: "rv-shop-12ft",
    includeWheels: true,
  });
  assert.equal(dually.matchedKits[0].slug, "agile-2wd-dually-highway-stack");
  assert.ok(
    dually.matchedKits.some((k) => k.slug === "method-901-703-hd-van-wheels")
  );
  assert.equal(dually.garageWarning, null);

  // Sprinter 2500 AWD washboard + tight 10-ft door -> must flag garage lift warning
  const sprinterAwd = calculateSuspensionPlan({
    chassis: "sprinter-2500-awd",
    complaint: "washboard-trail",
    weightBand: "full-class-b",
    garageLimit: "tight-10ft",
    includeWheels: false,
  });
  assert.equal(sprinterAwd.matchedKits[0].slug, "van-compass-stage-43-sprinter");
  assert.ok(
    sprinterAwd.garageWarning && /10-ft Garage Door Alert/i.test(sprinterAwd.garageWarning),
    `Expected 10-ft garage door alert, got: ${sprinterAwd.garageWarning}`
  );

  // Transit AWD washboard -> Van Compass Topo 2.0 first
  const transit = calculateSuspensionPlan({
    chassis: "transit-awd",
    complaint: "washboard-trail",
    weightBand: "full-class-b",
    garageLimit: "tight-10ft",
    includeWheels: false,
  });
  assert.equal(transit.matchedKits[0].slug, "van-compass-topo-20-transit");
  assert.ok(
    transit.garageWarning && /10-ft Garage Door Alert/i.test(transit.garageWarning)
  );

  // ProMaster FWD rear sag -> SumoSprings + HD dampers first, 0 lift
  const promaster = calculateSuspensionPlan({
    chassis: "promaster-fwd",
    complaint: "rear-sag",
    weightBand: "full-class-b",
    garageLimit: "tight-10ft",
    includeWheels: false,
  });
  assert.equal(promaster.matchedKits[0].slug, "sumosprings-damper-promaster");
  assert.ok(
    promaster.garageWarning && /Safe Path/i.test(promaster.garageWarning)
  );
});

test("/systems/van-suspension renders 200 Markdown mirror and prerendered HTML preserves sole #organization + Brand Products (when built)", (t) => {
  const md = renderMarkdownForPath("/systems/van-suspension");
  assert.equal(md.status, 200);
  assert.match(md.body, /\n\| Upgrade Path \| Brand \|/);
  assert.ok(md.body.includes("Agile Offroad"));
  assert.ok(md.body.includes("Van Compass"));
  assert.ok(md.body.includes("Method Race Wheels"));
  assert.ok(md.body.includes("SumoSprings"));

  const suspHtmlPath = path.join(
    ROOT,
    ".next/server/app/systems/van-suspension.html"
  );
  if (!fs.existsSync(suspHtmlPath)) {
    t.skip("van-suspension built HTML not present yet");
    return;
  }

  const html = fs.readFileSync(suspHtmlPath, "utf8");
  const ldMatch = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
  );
  assert.ok(ldMatch, "van-suspension.html missing JSON-LD");
  const parsed = JSON.parse(ldMatch[1]);
  const serialized = JSON.stringify(parsed);

  assert.equal(
    /BuyAction|OrderAction/.test(serialized),
    false,
    "van-suspension.html must not emit BuyAction or OrderAction"
  );

  const orgIds = [];
  function visit(node) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    const types = Array.isArray(node["@type"])
      ? node["@type"]
      : node["@type"]
        ? [node["@type"]]
        : [];
    if (types.includes("Organization")) {
      orgIds.push(node["@id"] || node.name || "unnamed");
    }
    Object.values(node).forEach(visit);
  }
  visit(parsed["@graph"]);
  assert.deepEqual(
    orgIds,
    [ORGANIZATION_ID],
    `van-suspension.html must keep #organization as SOLE Organization node (found ${JSON.stringify(orgIds)})`
  );

  const itemList = parsed["@graph"].find((n) => n["@type"] === "ItemList");
  assert.ok(itemList);
  assert.equal(itemList.itemListElement.length, 6);
  for (const entry of itemList.itemListElement) {
    assert.equal(entry.item["@type"], "Product");
    assert.equal(entry.item.brand["@type"], "Brand");
    assert.equal(entry.item.offers["@type"], "AggregateOffer");
    assert.equal(entry.item.offers.priceCurrency, "USD");
  }
});
