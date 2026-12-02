import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { vans } from "../src/lib/vans.ts";
import { modelPages, getModelPage } from "../src/lib/model-pages.ts";
import { COMPARE_PRESETS, COMPARE_PROFILES } from "../src/lib/compare-data.ts";
import { VERIFIED_COUNT } from "../src/lib/market.ts";
import { rankVans } from "../src/lib/quiz.ts";
import { BUILDERS, getBuilderBySlug } from "../src/lib/builders.ts";
import { buildPageGraph, ORGANIZATION_ID } from "../src/lib/schema.ts";
import { ORIGIN } from "../src/lib/business.ts";

const ROOT = process.cwd();

test("Remote Vans T-45 ($174,900) and Oasis ($224,900) expand verified pool cleanly to 14 models", () => {
  assert.equal(vans.length, 14);
  assert.equal(modelPages.length, 14);
  assert.equal(COMPARE_PROFILES.length, 14);
  assert.equal(VERIFIED_COUNT, 14);

  const t45 = vans.find((v) => v.id === "remote-vans-t45");
  const oasis = vans.find((v) => v.id === "remote-vans-oasis");
  assert.ok(t45 && oasis, "T-45 and Oasis must exist in vans.ts");
  assert.equal(t45.priceFrom, 174900);
  assert.equal(oasis.priceFrom, 224900);

  const t45Profile = COMPARE_PROFILES.find(
    (p) => p.van.id === "remote-vans-t45"
  );
  const oasisProfile = COMPARE_PROFILES.find(
    (p) => p.van.id === "remote-vans-oasis"
  );
  assert.ok(t45Profile && oasisProfile);
  assert.match(t45Profile.specs.houseBattery.text, /8\.4 kWh/);
  assert.match(oasisProfile.specs.houseBattery.text, /16\.8 kWh/);
  assert.equal(t45Profile.specs.freshWater.text, "30 gal");
  assert.equal(oasisProfile.specs.freshWater.text, "30 gal");
  assert.match(oasisProfile.specs.groundClearance.text, /9\.5/);
  assert.match(oasisProfile.specs.exteriorLength.text, /20 ft/);

  // Oasis conflict resolution preserved
  const oasisDossier = getModelPage("remote-vans-oasis");
  assert.ok(oasisDossier);
  assert.equal(oasisDossier.ledger.conflicts[0]?.chosen.value, 30);

  // Presets present
  assert.ok(
    COMPARE_PRESETS.some((p) => p.id === "sub-200k-awd-sprinters"),
    "Sub-$200k AWD Sprinters preset missing"
  );
  assert.ok(
    COMPARE_PRESETS.some((p) => p.id === "oasis-vs-revel"),
    "Oasis vs. Revel preset missing"
  );

  // Quiz budget tier verification
  const sub200Ranked = rankVans({
    usage: "multiweek",
    terrain: "gravel",
    party: "couple",
    winter: "occasional",
    bathroom: "flexible",
    budget: "150to200",
    priority: "value",
  });
  const t45Rank = sub200Ranked.find((r) => r.van.id === "remote-vans-t45");
  assert.ok(t45Rank);
  assert.equal(t45Rank.tier, 0, "T-45 ($174,900) must sit in tier 0 inside $150k–$200k");
});

test("all 8 PNW builder profiles carry verified specs, Yozzy links all 4 Remote Vans, and AutomotiveBusiness avoids Organization collision", () => {
  assert.equal(BUILDERS.length, 8);

  const expectedSlugs = [
    "yozzy-overland",
    "outside-van",
    "cascade-van",
    "benchmark-vehicles",
    "peace-vans",
    "freedom-vans",
    "wandervans",
    "custom-crafted-vans",
  ];
  assert.deepEqual(
    BUILDERS.map((b) => b.slug),
    expectedSlugs
  );

  const yozzy = getBuilderBySlug("yozzy-overland");
  assert.ok(yozzy);
  assert.equal(yozzy.address.streetAddress, "4089 N. Huetter Rd");
  assert.equal(yozzy.telephone, "(208) 262-7216");
  assert.deepEqual(yozzy.linkedVerifiedModelIds, [
    "remote-vans-t45",
    "remote-vans-friday",
    "remote-vans-oasis",
    "remote-vans-aegis",
  ]);

  for (const b of BUILDERS) {
    assert.ok(
      /not published/i.test(b.specs.exteriorRoofHeight),
      `${b.slug} must state unpublished exterior roof height transparently`
    );

    const pageUrl = `${ORIGIN}/builders/${b.slug}`;
    const graph = buildPageGraph([
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        mainEntity: { "@id": `${pageUrl}#automotive-business` },
      },
      {
        "@type": "AutomotiveBusiness",
        "@id": `${pageUrl}#automotive-business`,
        name: b.name,
        url: b.websiteUrl,
      },
    ]);

    const orgNodes = graph["@graph"].filter(
      (n) => n["@type"] === "Organization"
    );
    assert.equal(
      orgNodes.length,
      1,
      `${b.slug} graph must contain only #organization as Organization`
    );
    assert.equal(orgNodes[0]["@id"], ORGANIZATION_ID);
  }

  // agent.json reflects 14 models and 8 builders
  const agentJson = JSON.parse(
    fs.readFileSync(path.join(ROOT, "public/agent.json"), "utf8")
  );
  assert.equal(agentJson.verified_models.length, 14);
  assert.equal(agentJson.verified_builders.length, 8);
});
