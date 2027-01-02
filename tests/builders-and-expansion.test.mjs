import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { getVehicleWing, vans } from "../src/lib/vans.ts";
import {
  getStreetPriceIntelligence,
  resolveModelFloorplanGeometry,
} from "../src/lib/street-pricing.ts";
import { modelPages, getModelPage } from "../src/lib/model-pages.ts";
import { COMPARE_PRESETS, COMPARE_PROFILES } from "../src/lib/compare-data.ts";
import { VERIFIED_COUNT } from "../src/lib/market.ts";
import {
  steps,
  rankVans,
  buildPetAssessment,
  buildChassisAssessment,
  buildPowertrainAssessment,
  getChassisFamily,
  getFuelProfile,
  buildReasons,
} from "../src/lib/quiz.ts";
import { BUILDERS, getBuilderBySlug } from "../src/lib/builders.ts";
import { BRAND_HUBS, buildBrandSeoMeta } from "../src/lib/brands.ts";
import { buildPageGraph, ORGANIZATION_ID } from "../src/lib/schema.ts";
import { ORIGIN } from "../src/lib/business.ts";
import {
  COMPARE_MATCHUPS,
  buildMatchupAnalysis,
} from "../src/lib/compare-matchups.ts";
import {
  buildModelSeoMeta,
  buildModelSpecReceipt,
  getModelSchemaImageUrl,
} from "../src/lib/spec-receipt.ts";
import {
  PARTNER_ROSTER,
  buildTrackedBuilderUrl,
  getFeelFeltFoundPivotForArticle,
  getFeelFeltFoundPivotForModel,
  renderFeelFeltFoundMarkdown,
} from "../src/lib/partner-recommendations.ts";

const ROOT = process.cwd();

test("Remote Vans T-45 ($174,900), Oasis ($224,900), 5 Ford Transit AWD flagships, and 18 AWD Class C, Flatbed & 4x4 Super C/Expedition rigs expand verified pool cleanly to 37 models", () => {
  assert.equal(vans.length, 37);
  assert.equal(modelPages.length, 37);
  assert.equal(COMPARE_PROFILES.length, 37);
  assert.equal(VERIFIED_COUNT, 37);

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

test("all 10 PNW & Idaho builder profiles carry verified specs, Yozzy links all 4 Remote Vans, and AutomotiveBusiness avoids Organization collision", () => {
  assert.equal(BUILDERS.length, 10);

  const expectedSlugs = [
    "yozzy-overland",
    "zephyr-van",
    "outside-van",
    "cascade-van",
    "benchmark-vehicles",
    "peace-vans",
    "freedom-vans",
    "wandervans",
    "custom-crafted-vans",
    "rugged-mountain-rv",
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

  // agent.json reflects 37 models and 10 builders
  const agentJson = JSON.parse(
    fs.readFileSync(path.join(ROOT, "public/agent.json"), "utf8")
  );
  assert.equal(agentJson.verified_models.length, 37);
  assert.equal(agentJson.verified_builders.length, 10);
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

test("all 18 AWD Class C, Flatbed, 4x4 Super C & Expedition Truck dossiers enforce 3-wing counts, hiatus exclusion, vehicleScope filtering, street-price intelligence, and presets", () => {
  const classBVans = vans.filter((v) => v.vehicleType === "class-b-van");
  const crossoverTrucks = vans.filter((v) => v.vehicleType === "crossover-truck");
  const awdClassCWing = vans.filter((v) => getVehicleWing(v) === "awd-class-c");
  const superCWing = vans.filter((v) => getVehicleWing(v) === "super-c-4x4");
  assert.equal(classBVans.length, 19, "expected 19 Class B vans");
  assert.equal(crossoverTrucks.length, 18, "expected 18 4x4 Class C, Flatbed, Super C & expedition rigs");
  assert.equal(awdClassCWing.length, 8, "expected 8 AWD Compact Class C crossovers");
  assert.equal(superCWing.length, 10, "expected 10 4x4 Super C, Flatbed & Expedition Trucks");

  const expectedCrossoverIds = [
    "winnebago-ekko-22a",
    "winnebago-ekko-23b",
    "aeonrv",
    "aeonrv-ext",
    "tiffin-open-trail-25ao",
    "supertramp-paragon",
    "supertramp-megatron",
    "rossmonster-baja",
    "storyteller-gxv-hilt",
    "entegra-condor-22t",
    "entegra-condor-23s",
    "jayco-granite-ridge-22t",
    "entegra-accolade-xt-29t",
    "jayco-seneca-xt-29t",
    "dynamax-isata-5-28ss-4x4",
    "rugged-mountain-denali-3s",
    "winnebago-arka-20z",
    "rugged-mountain-x12-x14",
  ];
  assert.deepEqual(
    crossoverTrucks.map((v) => v.id),
    expectedCrossoverIds
  );

  for (const id of expectedCrossoverIds) {
    const van = vans.find((v) => v.id === id);
    const page = getModelPage(id);
    const profile = COMPARE_PROFILES.find((p) => p.van.id === id);
    const priceIntel = getStreetPriceIntelligence(id);
    assert.ok(van && page && profile && priceIntel, `missing dossier, compare profile, or price intel for ${id}`);
    assert.ok(page.faqs.length >= 5, `${id} must have >= 5 FAQs`);
    assert.equal(profile.specs.vehicleType.text, "4x4 Class C / Super C & Expedition");
    const geom = resolveModelFloorplanGeometry(van);
    assert.ok(geom.lengthInches >= 220 && geom.widthInches >= 78);
  }

  // Entegra Condor 22T is AWD Class C w/ factory Van Compass lift ($0 add-on); Entegra Accolade XT 29T is 4x4 Super C w/ Dry bath
  const condorIntel = getStreetPriceIntelligence("entegra-condor-22t");
  assert.equal(condorIntel.wing, "awd-class-c");
  assert.equal(condorIntel.architecture, "dealer-discounted-msrp");
  assert.equal(condorIntel.addOns.find((a) => a.id === "suspension")?.includedStandard, true);

  const accoladeIntel = getStreetPriceIntelligence("entegra-accolade-xt-29t");
  assert.equal(accoladeIntel.wing, "super-c-4x4");
  assert.equal(accoladeIntel.addOns.find((a) => a.id === "starlink-comms")?.includedStandard, true);

  for (const presetId of [
    "entegra-vs-jayco-vs-ekko",
    "super-c-4x4-showdown",
    "crossover-vs-van-benchmark",
    "sprinter-crossover-showdown",
    "expedition-truck-trio",
  ]) {
    assert.ok(
      COMPARE_PRESETS.some((p) => p.id === presetId),
      `missing crossover/truck compare preset: ${presetId}`
    );
  }

  // Megatron production-hiatus must be excluded from active quiz purchase rankings
  const truckAnswers = {
    usage: "multiweek",
    terrain: "offroad",
    party: "couple",
    winter: "serious",
    bathroom: "full",
    budget: "275plus",
    priority: "offroad",
  };
  const allRanked = rankVans(truckAnswers, "all");
  assert.equal(
    allRanked.some((r) => r.van.id === "supertramp-megatron"),
    false,
    "supertramp-megatron (production-hiatus) must be excluded from active quiz rankings"
  );

  const trucksOnly = rankVans(truckAnswers, "crossover-truck");
  assert.equal(trucksOnly.length, 17, "expected 17 active crossover-truck rigs in quiz");
  assert.ok(
    trucksOnly.every((r) => r.van.vehicleType === "crossover-truck"),
    "crossover-truck scope must return only crossover-truck models"
  );

  const classBOnly = rankVans(
    {
      usage: "multiweek",
      terrain: "gravel",
      party: "couple",
      winter: "occasional",
      bathroom: "flexible",
      budget: "275plus",
      priority: "comfort",
    },
    "class-b-van"
  );
  assert.equal(classBOnly.length, 19, "class-b-van scope must return all 19 Class B vans");
  assert.ok(
    classBOnly.every((r) => r.van.vehicleType === "class-b-van"),
    "class-b-van scope must never include crossover-truck models"
  );
});

test("all 28 static /compare/[matchup] dossiers and 37 model SERP titles / 5-line spec receipts generate verified, concise, duplicate-free output", () => {
  assert.equal(COMPARE_MATCHUPS.length, 28);
  const seenSlugs = new Set();

  for (const m of COMPARE_MATCHUPS) {
    assert.equal(seenSlugs.has(m.slug), false, `duplicate matchup slug: ${m.slug}`);
    seenSlugs.add(m.slug);
    assert.notEqual(m.leftId, m.rightId);

    const analysis = buildMatchupAnalysis(m);
    assert.ok(analysis, `failed to build analysis for ${m.slug}`);
    assert.equal(analysis.deltas.length, 4);
    assert.equal(analysis.faqs.length, 5 + (m.customFaqs?.length ?? 0));
    assert.ok(
      analysis.seoTitle.length <= 82,
      `${m.slug} seoTitle too long (${analysis.seoTitle.length}): ${analysis.seoTitle}`
    );
    assert.ok(
      analysis.seoDescription.length <= 165,
      `${m.slug} seoDescription too long (${analysis.seoDescription.length}): ${analysis.seoDescription}`
    );
    assert.equal(
      /comparison:\s+[a-z]/.test(analysis.seoDescription),
      false,
      `${m.slug} seoDescription leaked lowercased brand name`
    );
    assert.equal(
      /AEONrv AEONrv/.test(analysis.seoTitle),
      false,
      `${m.slug} seoTitle leaked duplicate brand prefix`
    );
  }

  const seenModelImages = new Set();
  for (const van of vans) {
    const seo = buildModelSeoMeta(van.id);
    const receipt = buildModelSpecReceipt(van.id);
    const imgUrl = getModelSchemaImageUrl(van.id);
    assert.ok(seo, `missing seo meta for ${van.id}`);
    assert.ok(seo.title.includes(van.priceRange), `${van.id} SERP title missing priceRange`);
    assert.ok(
      seo.title.length <= 72,
      `${van.id} SERP title too long (${seo.title.length}): ${seo.title}`
    );
    assert.ok(
      seo.description.length <= 175,
      `${van.id} SERP description too long (${seo.description.length}): ${seo.description}`
    );
    assert.equal(/AEONrv AEONrv/.test(seo.title), false);
    assert.equal(
      imgUrl.endsWith("/images/chassis-comparison.png"),
      false,
      `${van.id} Product/OG image must not fall back to generic chassis-comparison.png`
    );
    seenModelImages.add(imgUrl);
    assert.equal(receipt.split("\n").length, 5, `${van.id} spec receipt must be 5 lines`);
    assert.ok(receipt.includes(`${ORIGIN}/models/${van.id}`));
  }
  assert.equal(
    seenModelImages.size,
    vans.length,
    "every model must resolve a 100% unique Product/OG image URL"
  );

  // Targeted Page-1 SERP CTR hooks for ARKA 20Z and Storyteller Overland
  const arkaSeo = buildModelSeoMeta("winnebago-arka-20z");
  assert.match(arkaSeo.title, /MSRP/i);
  assert.match(arkaSeo.title, /Price/i);
  const modeSeo = buildModelSeoMeta("storyteller-overland-mode");
  assert.match(modeSeo.title, /Storyteller Overland MODE/);
  assert.match(modeSeo.title, /Price & Specs/);

  for (const brand of BRAND_HUBS) {
    const bSeo = buildBrandSeoMeta(brand);
    assert.ok(
      bSeo.title.length <= 68,
      `Brand hub ${brand.slug} SERP title too long (${bSeo.title.length}): ${bSeo.title}`
    );
    assert.ok(
      bSeo.description.length <= 172,
      `Brand hub ${brand.slug} SERP description too long (${bSeo.description.length}): ${bSeo.description}`
    );
  }
});

test("11-question Find My Van quiz evaluates pet travel, unplugged 48V A/C safety, and AGM pet-safety cautions accurately", () => {
  assert.equal(steps.length, 11, "expected 11 quiz steps including chassis, fuel, and pets");
  const petStep = steps.find((s) => s.id === "pets");
  assert.ok(petStep, "missing pets step in quiz");
  assert.deepEqual(
    petStep.options.map((o) => o.id),
    [
      "no-pets",
      "small-pet-with-us",
      "unplugged-ac-safety",
      "large-or-multi-dogs",
    ]
  );

  // Unplugged pet A/C in $200k–$275k Class B scope should prioritize high-kWh 51V lithium over AGM base vans
  const petAcRanked = rankVans(
    {
      usage: "multiweek",
      terrain: "gravel",
      party: "couple",
      pets: "unplugged-ac-safety",
      winter: "occasional",
      bathroom: "flexible",
      budget: "200to275",
      priority: "comfort",
    },
    "class-b-van"
  );
  const oasisIdx = petAcRanked.findIndex(
    (r) => r.van.id === "remote-vans-oasis"
  );
  const galleriaIdx = petAcRanked.findIndex(
    (r) => r.van.id === "coachmen-galleria"
  );
  assert.ok(
    oasisIdx >= 0 && galleriaIdx >= 0 && oasisIdx < galleriaIdx,
    "16.8 kWh 51V Oasis must rank ahead of AGM Galleria when unplugged pet A/C safety is selected"
  );

  const oasisWinner = petAcRanked[oasisIdx];
  const oasisPetAudit = buildPetAssessment(oasisWinner.van, {
    pets: "unplugged-ac-safety",
  });
  assert.ok(oasisPetAudit);
  assert.equal(oasisPetAudit.status, "strong");
  assert.ok(/16\.8 kWh/.test(oasisPetAudit.badge));

  const oasisReasons = buildReasons(oasisWinner.van, oasisWinner.byStep, {
    pets: "unplugged-ac-safety",
  });
  assert.ok(
    oasisReasons.some((r) => /furry crew/i.test(r)),
    "expected tailored furry-crew reason for high-lithium pet winner"
  );

  // Under-$150k budget forces AGM base Tellaro to win, which MUST emit a caution pet-safety alert
  const under150Pet = rankVans(
    {
      usage: "weekend",
      terrain: "pavement",
      party: "couple",
      pets: "unplugged-ac-safety",
      winter: "rarely",
      bathroom: "full",
      budget: "under150",
      priority: "value",
    },
    "class-b-van"
  );
  assert.equal(under150Pet[0].van.id, "thor-tellaro");
  const tellaroPetAudit = buildPetAssessment(under150Pet[0].van, {
    pets: "unplugged-ac-safety",
  });
  assert.ok(tellaroPetAudit);
  assert.equal(tellaroPetAudit.status, "caution");
  assert.ok(/cannot run rooftop air conditioning off-grid/i.test(tellaroPetAudit.climateNote));

  // No-pets returns null assessment
  assert.equal(
    buildPetAssessment(under150Pet[0].van, { pets: "no-pets" }),
    null
  );
});

test("5-option chassis preference enforces Sprinter-only, No-Sprinter, Ford-only, and ProMaster-only hard filters and conflict notes", () => {
  const chassisStep = steps.find((s) => s.id === "chassis");
  assert.ok(chassisStep, "missing chassis step");
  assert.deepEqual(
    chassisStep.options.map((o) => o.id),
    ["any", "sprinter-only", "no-sprinter", "ford-only", "promaster-only"]
  );

  // 1. No-Sprinter must never include a Mercedes-Benz Sprinter model
  const noSprinterAll = rankVans(
    {
      usage: "multiweek",
      terrain: "gravel",
      chassis: "no-sprinter",
      party: "couple",
      winter: "serious",
      bathroom: "full",
      budget: "200to275",
      priority: "reliability",
    },
    "all"
  );
  assert.ok(noSprinterAll.length > 0);
  assert.ok(
    noSprinterAll.every((r) => getChassisFamily(r.van) !== "sprinter"),
    "no-sprinter must exclude all Mercedes-Benz Sprinter rigs"
  );

  // 2. Sprinter-only + under $150k must keep the buyer on a Sprinter (Remote Vans T-45 at $174,900) rather than handing them a ProMaster
  const sprinterUnder150 = rankVans(
    {
      usage: "weekend",
      terrain: "gravel",
      chassis: "sprinter-only",
      party: "couple",
      winter: "occasional",
      bathroom: "flexible",
      budget: "under150",
      priority: "value",
    },
    "class-b-van"
  );
  assert.ok(
    sprinterUnder150.every((r) => getChassisFamily(r.van) === "sprinter"),
    "sprinter-only must return strictly Sprinter vans even when budget is under $150k"
  );
  assert.equal(sprinterUnder150[0].van.id, "remote-vans-t45");
  assert.equal(sprinterUnder150[0].overBy, 24900);
  const sprinterAudit = buildChassisAssessment(
    sprinterUnder150[0].van,
    { chassis: "sprinter-only", budget: "under150" },
    "class-b-van"
  );
  assert.ok(sprinterAudit);
  assert.equal(sprinterAudit.status, "caution");
  assert.ok(/\$174,900/.test(sprinterAudit.conflictNote ?? ""));

  // 3. Sprinter-only + Class B Vans Only + group (3+) + full wet bath must preserve Sprinter lock rather than falling back to Transit/ProMaster
  const sprinterGroupBath = rankVans(
    {
      usage: "multiweek",
      terrain: "gravel",
      chassis: "sprinter-only",
      party: "group",
      winter: "occasional",
      bathroom: "full",
      budget: "200to275",
      priority: "offroad",
    },
    "class-b-van"
  );
  assert.ok(
    sprinterGroupBath.every((r) => getChassisFamily(r.van) === "sprinter"),
    "sprinter-only precedence must hold even when group + rigid wet bath conflict in Class B scope"
  );

  // 4. Ford-only returns strictly Transit AWD and Ford F-350 4x4 models
  const fordOnly = rankVans(
    {
      usage: "multiweek",
      terrain: "gravel",
      chassis: "ford-only",
      party: "couple",
      winter: "serious",
      bathroom: "full",
      budget: "200to275",
      priority: "reliability",
    },
    "all"
  );
  assert.equal(fordOnly.length, 16, "expected 5 Transit Class B + 5 Transit crossovers + 6 active F-350/F-550/F-600 trucks");
  assert.ok(
    fordOnly.every((r) => {
      const f = getChassisFamily(r.van);
      return f === "transit" || f === "ford-truck";
    })
  );

  // 5. ProMaster-only + gravel emits FWD traction advisory
  const promasterGravel = rankVans(
    {
      usage: "weekend",
      terrain: "gravel",
      chassis: "promaster-only",
      party: "couple",
      winter: "occasional",
      bathroom: "full",
      budget: "150to200",
      priority: "reliability",
    },
    "class-b-van"
  );
  assert.equal(promasterGravel.length, 5);
  assert.ok(
    promasterGravel.every((r) => getChassisFamily(r.van) === "promaster")
  );
  const pmAudit = buildChassisAssessment(
    promasterGravel[0].van,
    { chassis: "promaster-only", terrain: "gravel" },
    "class-b-van"
  );
  assert.ok(pmAudit);
  assert.equal(pmAudit.status, "caution");
  assert.ok(/Front-Wheel Drive/i.test(pmAudit.conflictNote ?? ""));
});

test("5-option Diesel vs. Gas duty-cycle step enforces gas/diesel locks, short-trip DPF cautions, and highway regen protocol link", () => {
  const fuelStep = steps.find((s) => s.id === "fuel");
  assert.ok(fuelStep, "missing fuel step");
  assert.deepEqual(
    fuelStep.options.map((o) => o.id),
    [
      "auto-duty",
      "short-trips-lean-gas",
      "highway-passes-lean-diesel",
      "gas-only",
      "diesel-only",
    ]
  );

  // 1. Gas-only excludes diesel-only models (Sprinters & Ram 5500)
  const gasOnly = rankVans(
    {
      usage: "weekend",
      terrain: "gravel",
      chassis: "any",
      fuel: "gas-only",
      party: "couple",
      winter: "occasional",
      bathroom: "full",
      budget: "200to275",
      priority: "reliability",
    },
    "all"
  );
  assert.ok(gasOnly.length > 0);
  assert.ok(
    gasOnly.every((r) => getFuelProfile(r.van) !== "diesel-only"),
    "gas-only must exclude diesel-only Sprinters and Ram 5500"
  );

  // 2. Diesel-only excludes gas-only models (Transit & ProMaster)
  const dieselOnly = rankVans(
    {
      usage: "multiweek",
      terrain: "gravel",
      chassis: "any",
      fuel: "diesel-only",
      party: "couple",
      winter: "serious",
      bathroom: "full",
      budget: "200to275",
      priority: "offroad",
    },
    "all"
  );
  assert.ok(dieselOnly.length > 0);
  assert.ok(
    dieselOnly.every((r) => getFuelProfile(r.van) !== "gas-only"),
    "diesel-only must exclude gas-only Transit and ProMaster rigs"
  );

  // 3. Short-trip driver who locked Sprinter-only gets DPF highway regen caution + showRegenProtocolLink = true
  const shortTripSprinter = rankVans(
    {
      usage: "weekend",
      terrain: "gravel",
      chassis: "sprinter-only",
      fuel: "short-trips-lean-gas",
      party: "couple",
      winter: "occasional",
      bathroom: "flexible",
      budget: "200to275",
      priority: "offroad",
    },
    "class-b-van"
  );
  assert.equal(getChassisFamily(shortTripSprinter[0].van), "sprinter");
  const ptAudit = buildPowertrainAssessment(shortTripSprinter[0].van, {
    usage: "weekend",
    chassis: "sprinter-only",
    fuel: "short-trips-lean-gas",
  });
  assert.ok(ptAudit);
  assert.equal(ptAudit.status, "caution");
  assert.equal(ptAudit.showRegenProtocolLink, true);
  assert.ok(/30–45 minute/i.test(ptAudit.dutyCycleNote));

  // 4. Sprinter-only + gas-only surfaces MY2022 gas Sprinter discontinuation conflict note while keeping Sprinter chassis lock
  const sprinterGasConflict = rankVans(
    {
      usage: "weekend",
      terrain: "pavement",
      chassis: "sprinter-only",
      fuel: "gas-only",
      party: "couple",
      winter: "rarely",
      bathroom: "full",
      budget: "200to275",
      priority: "comfort",
    },
    "class-b-van"
  );
  assert.equal(getChassisFamily(sprinterGasConflict[0].van), "sprinter");
  const conflictAudit = buildPowertrainAssessment(
    sprinterGasConflict[0].van,
    { chassis: "sprinter-only", fuel: "gas-only" }
  );
  assert.ok(conflictAudit);
  assert.equal(conflictAudit.status, "caution");
  assert.ok(/MY2022/.test(conflictAudit.conflictNote ?? ""));

  // 5. Beginner-friendly plain-English rule: zero unexplained insider acronyms (DEF, DPF, PFDI, OCCC) in any quiz question, hint, or option
  for (const s of steps) {
    const promptText = [
      s.question,
      s.hint,
      ...s.options.flatMap((o) => [o.label, o.sub]),
    ].join(" ");
    assert.equal(
      /\b(?:DEF|DPF|PFDI|OCCC)\b/.test(promptText),
      false,
      `Quiz step "${s.id}" leaked insider acronym into beginner prompt: ${promptText}`
    );
  }
});

test("Feel-Felt-Found partner roster & UTM referral tracking generate balanced editorial pivots across mass-market models and guides", () => {
  assert.equal(Object.keys(PARTNER_ROSTER).length, 7);

  const tracked = buildTrackedBuilderUrl(
    "https://zephyrvan.com",
    "model-winnebago-revel"
  );
  assert.equal(
    tracked,
    "https://zephyrvan.com/?utm_source=starryvan.com&utm_medium=referral&utm_campaign=model-winnebago-revel"
  );

  // Revel pivots cleanly to Remote Vans/Yozzy, Cascade Van, and Zephyr Van while direct models omit self-pivots
  const revelPivot = getFeelFeltFoundPivotForModel("winnebago-revel");
  assert.ok(revelPivot);
  assert.equal(revelPivot.recommendations.length, 3);
  assert.deepEqual(
    revelPivot.recommendations.map((r) => r.id),
    ["remote-vans-yozzy", "cascade-van", "zephyr-van"]
  );
  assert.match(revelPivot.fairCreditNote, /Fair credit first/i);

  // EKKO & Accolade XT surface AEONrv and Rugged Mountain Denali
  const ekkoPivot = getFeelFeltFoundPivotForModel("winnebago-ekko-22a");
  assert.ok(ekkoPivot);
  assert.ok(ekkoPivot.recommendations.some((r) => r.id === "aeonrv"));
  assert.ok(ekkoPivot.recommendations.some((r) => r.id === "rugged-mountain"));

  const accoladePivot = getFeelFeltFoundPivotForModel(
    "entegra-accolade-xt-29t"
  );
  assert.ok(accoladePivot);
  assert.equal(accoladePivot.recommendations[0].id, "rugged-mountain");

  // Direct roster models do not clutter their own page with an alternative pivot
  assert.equal(getFeelFeltFoundPivotForModel("remote-vans-oasis"), null);
  assert.equal(getFeelFeltFoundPivotForModel("aeonrv"), null);
  assert.equal(
    getFeelFeltFoundPivotForModel("rugged-mountain-denali-3s"),
    null
  );

  // Article mapping & Markdown serialization carry utm_source=starryvan.com
  const articlePivot = getFeelFeltFoundPivotForArticle("revel-vs-travato");
  assert.ok(articlePivot);
  const mdLines = renderFeelFeltFoundMarkdown(
    articlePivot,
    ORIGIN,
    "md-blog-revel-vs-travato"
  ).join("\n");
  assert.match(mdLines, /utm_source=starryvan\.com/);
});
