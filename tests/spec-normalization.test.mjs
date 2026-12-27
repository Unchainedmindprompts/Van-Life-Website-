import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { COMPARE_PROFILES } from "../src/lib/compare-data.ts";

const ROOT = process.cwd();

test("all 19 Class B COMPARE_PROFILES explicitly state tonnage and roof configuration in both van.chassis and specs.chassis.text (out of 37 total)", () => {
  assert.equal(COMPARE_PROFILES.length, 37);
  const classBProfiles = COMPARE_PROFILES.filter(
    (p) => p.van.vehicleType === "class-b-van"
  );
  assert.equal(classBProfiles.length, 19);
  const tonnageRe = /\b(2500|3500XD|3500\s*EXT|3500|350HD|350)\b/;
  const roofRe = /(High Roof|Pop-Top)/i;

  for (const p of classBProfiles) {
    assert.match(
      p.van.chassis,
      tonnageRe,
      `${p.van.id} van.chassis missing tonnage: "${p.van.chassis}"`
    );
    assert.match(
      p.van.chassis,
      roofRe,
      `${p.van.id} van.chassis missing roof configuration: "${p.van.chassis}"`
    );
    assert.match(
      p.specs.chassis.text,
      tonnageRe,
      `${p.van.id} specs.chassis.text missing tonnage: "${p.specs.chassis.text}"`
    );
    assert.match(
      p.specs.chassis.text,
      roofRe,
      `${p.van.id} specs.chassis.text missing roof configuration: "${p.specs.chassis.text}"`
    );
  }
});

test("all 6 Sprinter 2500 144\" AWD models share identical specs.chassis.text and specs.drivetrain.text (no false Show-Differences diffs)", () => {
  const sprinter144Ids = [
    "winnebago-revel",
    "storyteller-overland-mode",
    "remote-vans-t45",
    "remote-vans-friday",
    "remote-vans-oasis",
    "remote-vans-aegis",
  ];
  const sprinter144 = sprinter144Ids.map((id) => {
    const found = COMPARE_PROFILES.find((p) => p.van.id === id);
    assert.ok(found, `missing COMPARE_PROFILES entry for ${id}`);
    return found;
  });

  const chassisSet = new Set(sprinter144.map((p) => p.specs.chassis.text));
  assert.equal(
    chassisSet.size,
    1,
    `Expected all 6 Sprinter 144 AWD models to share 1 canonical specs.chassis.text, found: ${[...chassisSet].join(" | ")}`
  );

  const driveSet = new Set(sprinter144.map((p) => p.specs.drivetrain.text));
  assert.equal(
    driveSet.size,
    1,
    `Expected all 6 Sprinter 144 AWD models to share 1 canonical specs.drivetrain.text, found: ${[...driveSet].join(" | ")}`
  );

  const promasterIds = [
    "winnebago-travato",
    "winnebago-solis",
    "coachmen-nova",
    "thor-sequence",
    "thor-tellaro",
  ];
  const promasterDrives = new Set(
    promasterIds.map(
      (id) => COMPARE_PROFILES.find((p) => p.van.id === id)?.specs.drivetrain.text
    )
  );
  assert.equal(
    promasterDrives.size,
    1,
    `Expected all 5 Ram ProMaster FWD models to share 1 canonical specs.drivetrain.text, found: ${[...promasterDrives].join(" | ")}`
  );

  const transitAwdIds = [
    "thor-palladium",
    "pleasure-way-ontour-22",
    "grand-design-lineage-vt",
    "entegra-expanse",
    "coachmen-beyond",
  ];
  const transitDrives = new Set(
    transitAwdIds.map(
      (id) => COMPARE_PROFILES.find((p) => p.van.id === id)?.specs.drivetrain.text
    )
  );
  assert.equal(
    transitDrives.size,
    1,
    `Expected all 5 Ford Transit AWD models to share 1 canonical specs.drivetrain.text, found: ${[...transitDrives].join(" | ")}`
  );
});

test("zero specs.*.text strings contain duplicate trailing units or bare drivetrain stubs", () => {
  const dupUnitPatterns = [
    /\bW\s+W\b/i,
    /\bgal\s+gal\b/i,
    /\blbs\s+lbs\b/i,
    /\bkWh\s+kWh\b/i,
    /boost\s+W$/i,
  ];

  for (const p of COMPARE_PROFILES) {
    assert.ok(
      p.specs.drivetrain.text.length >= 20,
      `${p.van.id} specs.drivetrain.text is too short (${p.specs.drivetrain.text.length} chars): "${p.specs.drivetrain.text}"`
    );

    for (const [key, spec] of Object.entries(p.specs)) {
      for (const re of dupUnitPatterns) {
        assert.equal(
          re.test(spec.text),
          false,
          `${p.van.id} specs.${key}.text contains duplicate unit (${re}): "${spec.text}"`
        );
      }
    }
  }
});

test("exteriorHeight is populated on all 15 OEM-published models and core platform specs are populated across all 19 models", () => {
  const publishedHeightIds = [
    "winnebago-revel",
    "winnebago-travato",
    "winnebago-solis",
    "thor-sequence",
    "thor-tellaro",
    "coachmen-nova",
    "coachmen-galleria",
    "grech-terreno",
    "airstream-interstate-24glx",
    "storyteller-overland-mode",
    "thor-palladium",
    "pleasure-way-ontour-22",
    "grand-design-lineage-vt",
    "entegra-expanse",
    "coachmen-beyond",
  ];

  for (const id of publishedHeightIds) {
    const p = COMPARE_PROFILES.find((x) => x.van.id === id);
    assert.ok(p, `missing profile for ${id}`);
    assert.notEqual(
      p.specs.exteriorHeight.unpublished,
      true,
      `${id} exteriorHeight must be populated (not unpublished)`
    );
    assert.match(
      p.specs.exteriorHeight.text,
      /\d+'/,
      `${id} exteriorHeight should contain feet measurement: "${p.specs.exteriorHeight.text}"`
    );
  }

  const classBProfiles = COMPARE_PROFILES.filter(
    (p) => p.van.vehicleType === "class-b-van"
  );
  for (const p of classBProfiles) {
    for (const requiredKey of [
      "exteriorLength",
      "interiorHeight",
      "gvwr",
      "fuelCapacity",
      "houseBattery",
      "inverter",
    ]) {
      assert.notEqual(
        p.specs[requiredKey].unpublished,
        true,
        `${p.van.id} specs.${requiredKey} must not be unpublished`
      );
    }
  }
});

test("all 18 crossover-truck profiles populate published exteriorWidth/exteriorHeight and honor unpublished omissions on Supertramp", () => {
  const crossoverProfiles = COMPARE_PROFILES.filter(
    (p) => p.van.vehicleType === "crossover-truck"
  );
  assert.equal(crossoverProfiles.length, 18);

  const publishedDimsIds = [
    "winnebago-ekko-22a",
    "winnebago-ekko-23b",
    "aeonrv",
    "aeonrv-ext",
    "tiffin-open-trail-25ao",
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
  for (const id of publishedDimsIds) {
    const p = crossoverProfiles.find((x) => x.van.id === id);
    assert.ok(p, `missing crossover profile for ${id}`);
    assert.notEqual(
      p.specs.exteriorWidth.unpublished,
      true,
      `${id} exteriorWidth must be published`
    );
    assert.notEqual(
      p.specs.exteriorHeight.unpublished,
      true,
      `${id} exteriorHeight must be published`
    );
    assert.match(
      p.specs.exteriorHeight.text,
      /\d+'/,
      `${id} exteriorHeight should contain feet measurement: "${p.specs.exteriorHeight.text}"`
    );
  }

  const hilt = crossoverProfiles.find((x) => x.van.id === "storyteller-gxv-hilt");
  assert.ok(hilt);
  assert.match(hilt.specs.exteriorHeight.subtext ?? "", /14-ft/);

  const paragon = crossoverProfiles.find((x) => x.van.id === "supertramp-paragon");
  const megatron = crossoverProfiles.find((x) => x.van.id === "supertramp-megatron");
  assert.ok(paragon && megatron);

  for (const key of [
    "exteriorLength",
    "exteriorWidth",
    "exteriorHeight",
    "gvwr",
    "fuelCapacity",
    "groundClearance",
  ]) {
    assert.equal(
      paragon.specs[key].unpublished,
      true,
      `supertramp-paragon specs.${key} must remain transparently unpublished`
    );
    assert.equal(
      megatron.specs[key].unpublished,
      true,
      `supertramp-megatron specs.${key} must remain transparently unpublished`
    );
  }
  assert.equal(megatron.specs.houseBattery.unpublished, true);
  assert.equal(megatron.specs.inverter.unpublished, true);
});

test("VanVisualHeader renders remote-vans-friday with credited OEM photo and uses Verified Photo for photo cards", () => {
  const src = fs.readFileSync(
    path.join(ROOT, "src/components/VanVisualHeader.tsx"),
    "utf8"
  );
  const fridayBlock = src.match(
    /"remote-vans-friday":\s*\{[\s\S]*?\},/
  );
  assert.ok(fridayBlock, "missing remote-vans-friday entry in VanVisualHeader.tsx");
  assert.match(fridayBlock[0], /kind:\s*"photo"/);
  assert.match(fridayBlock[0], /photoCredit:\s*"Remote Vans"/);
  assert.equal(
    fridayBlock[0].includes("remote-vans-lineup.png"),
    false,
    "remote-vans-friday must not render the pricing bar chart image"
  );
  assert.ok(
    src.includes('"Verified Photo"') && src.includes('"Scale Profile"'),
    "VanVisualHeader must label photo cards Verified Photo and blueprint cards Scale Profile"
  );
});
