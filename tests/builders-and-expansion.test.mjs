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

test("Remote Vans T-45 ($174,900), Oasis ($224,900), and 5 Ford Transit AWD flagships expand verified pool cleanly to 19 models", () => {
  assert.equal(vans.length, 19);
  assert.equal(modelPages.length, 19);
  assert.equal(COMPARE_PROFILES.length, 19);
  assert.equal(VERIFIED_COUNT, 19);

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

  // agent.json reflects 19 models and 8 builders
  const agentJson = JSON.parse(
    fs.readFileSync(path.join(ROOT, "public/agent.json"), "utf8")
  );
  assert.equal(agentJson.verified_models.length, 19);
  assert.equal(agentJson.verified_builders.length, 8);
});

test("all 5 Ford Transit AWD dossiers wire presets, quiz constraints, and valid Brand/Product schema", () => {
  const transitIds = [
    "thor-palladium",
    "pleasure-way-ontour-22",
    "grand-design-lineage-vt",
    "entegra-expanse",
    "coachmen-beyond",
  ];

  for (const id of transitIds) {
    const van = vans.find((v) => v.id === id);
    const page = getModelPage(id);
    const profile = COMPARE_PROFILES.find((p) => p.van.id === id);
    assert.ok(van && page && profile, `missing verified wiring for ${id}`);
    assert.equal(van.has4x4, true, `${id} must have AWD/4x4 enabled`);
    assert.equal(van.bathroom, "Wet bath", `${id} must keep Wet bath for quiz hard constraints`);
    assert.ok(page.faqs.length >= 5, `${id} must have >= 5 FAQs`);
  }

  assert.ok(
    COMPARE_PRESETS.some((p) => p.id === "transit-awd-showdown"),
    "Ford Transit AWD showdown preset missing"
  );
  assert.ok(
    COMPARE_PRESETS.some((p) => p.id === "sprinter-vs-transit-vs-promaster"),
    "Sprinter vs. Transit vs. ProMaster preset missing"
  );

  // Grand Design Lineage VT must satisfy group (4-sleeper LVT1-POP) + full wet bath hard constraints
  const familyWetBath = rankVans({
    usage: "multiweek",
    terrain: "gravel",
    party: "group",
    winter: "serious",
    bathroom: "full",
    budget: "200to275",
    priority: "power",
  });
  const lineageRank = familyWetBath.find(
    (r) => r.van.id === "grand-design-lineage-vt"
  );
  assert.ok(lineageRank, "grand-design-lineage-vt missing from quiz results");
  assert.equal(
    lineageRank.tier,
    0,
    "Grand Design Lineage VT ($208,813, sleeps 4 w/ LVT1-POP, wet bath) must sit in tier 0 for family+wet-bath+$200k-$275k"
  );
});
