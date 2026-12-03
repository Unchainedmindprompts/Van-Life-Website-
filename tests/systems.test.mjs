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
