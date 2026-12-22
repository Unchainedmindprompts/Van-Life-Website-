import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  buildStarryHandoffUrl,
  evaluateStarryPayload,
  matchStarryVans,
  parseBuilderPrefill,
  parseContactPrefill,
} from "../src/lib/agent-handoff.ts";

test("parseBuilderPrefill maps clean interest and platform slugs, clamps inputs, and strips unsafe schemes", () => {
  const prefill = parseBuilderPrefill(
    "?interest=custom-slot&platform=transit-148-awd&name=Alex+Morgan&email=alex@example.com&notes=Need+10kWh+for+dog+AC&via=agent"
  );
  assert.equal(prefill.interestType, "2026–2027 Custom Build Slot");
  assert.equal(prefill.chassisPref, "Ford Transit 148 AWD");
  assert.equal(prefill.name, "Alex Morgan");
  assert.equal(prefill.email, "alex@example.com");
  assert.equal(prefill.notes, "Need 10kWh for dog AC");
  assert.equal(prefill.via, "agent");
  assert.deepEqual(prefill.prefilledFields, [
    "name",
    "email",
    "interestType",
    "chassisPref",
    "notes",
  ]);

  const hostile = parseBuilderPrefill(
    `?name=${encodeURIComponent("Bob\r\nBcc:evil@x.com")}&notes=${encodeURIComponent("Check javascript:alert(1)")}`
  );
  assert.equal(hostile.name, "Bob Bcc:evil@x.com");
  assert.equal(hostile.notes.includes("javascript:"), false);
});

test("parseContactPrefill and buildStarryHandoffUrl generate permission-aware PNW builder & Used Van Alert links", () => {
  const builderLink = buildStarryHandoffUrl({
    target: "builder-intro",
    builderSlug: "cascade-van",
    interest: "custom-slot",
    platform: "transit-148-awd",
    notes: "Comparing Ford Transit AWD slot vs factory Class B.",
  });
  assert.equal(builderLink.builderName, "Cascade Van");
  assert.equal(builderLink.requiresHumanSubmit, true);
  assert.deepEqual(builderLink.missingRequiredFields, ["name", "email"]);
  assert.match(
    builderLink.url,
    /^https:\/\/starryvan\.com\/builders\/cascade-van\?.*interest=custom-slot.*platform=transit-148-awd.*via=agent#builder-intro$/
  );

  const alertLink = buildStarryHandoffUrl({
    target: "used-van-alert",
    name: "Sam",
    email: "sam@example.com",
    notes: "Looking for 2023+ AWD Transit under $165k in PNW.",
  });
  assert.deepEqual(alertLink.missingRequiredFields, []);
  assert.match(alertLink.url, /^https:\/\/starryvan\.com\/contact\?topic=used-van-alert&/);

  const parsedContact = parseContactPrefill(new URL(alertLink.url).search);
  assert.equal(parsedContact.topic, "used-van-alert");
  assert.equal(parsedContact.via, "agent");
  assert.equal(parsedContact.name, "Sam");
});

test("matchStarryVans and evaluateStarryPayload expose deterministic 34-model matching and 49 CFR payload math for WebMCP", () => {
  const matchRes = matchStarryVans({
    vehicleScope: "class-b-van",
    chassis: "ford-only",
    fuel: "gas-only",
    pets: "unplugged-ac-safety",
  });
  assert.equal(matchRes.evaluatedPoolCount, 34);
  assert.equal(matchRes.topMatches.length, 3);
  for (const m of matchRes.topMatches) {
    assert.match(m.chassis, /Ford Transit/i);
    assert.ok(m.dossierUrl.startsWith("https://starryvan.com/models/"));
  }
  assert.match(matchRes.compareUrl, /^https:\/\/starryvan\.com\/compare\?vans=/);
  assert.equal(matchRes.verifiedBuilders.length, 10);

  const payloadSafe = evaluateStarryPayload({
    modelId: "aeonrv",
    adultsCount: 2,
    avgAdultWeightLbs: 175,
    waterFillPct: 50,
    gearFoodToolsLbs: 200,
  });
  assert.equal(payloadSafe.ok, true);
  if (payloadSafe.ok) {
    assert.equal(payloadSafe.status, "safe");
    assert.ok(payloadSafe.remainingMarginLbs > 400);
  }

  const badModel = evaluateStarryPayload({ modelId: "non-existent-van" });
  assert.equal(badModel.ok, false);
});

test("agent.json and llms.txt stay synchronized on builder handoffs, honeypot safety, and WebMCP tools", () => {
  const agentJson = JSON.parse(fs.readFileSync("public/agent.json", "utf8"));
  assert.equal(agentJson.agent_interaction.autonomous_submission, false);
  assert.equal(
    agentJson.agent_interaction.human_handoff_urls.requires_human_submit,
    true
  );
  assert.equal(
    agentJson.agent_interaction.human_handoff_urls.builder_intro.builder_slugs.length,
    10
  );
  assert.deepEqual(agentJson.agent_interaction.webmcp_browser_tools.tools, [
    "starryvan_match_vans",
    "starryvan_calculate_payload",
    "starryvan_build_handoff_url",
    "starryvan_garage_get_board",
    "starryvan_garage_add_item",
    "starryvan_garage_build_action_url",
    "starryvan_fill_buyer_concierge_draft",
    "starryvan_fill_builder_intro_draft",
    "starryvan_fill_contact_draft",
  ]);
  assert.ok(
    agentJson.agent_interaction.human_handoff_urls.buyer_concierge_dossier.url_template.includes(
      "#buyer-concierge"
    )
  );
  assert.ok(
    agentJson.agent_interaction.human_handoff_urls.garage_pin_item_or_url.url_template.includes(
      "/garage?"
    )
  );

  const llms = fs.readFileSync("public/llms.txt", "utf8");
  assert.match(llms, /#buyer-concierge/);
  assert.match(llms, /#builder-intro/);
  assert.match(llms, /starryvan_match_vans/);
  assert.match(llms, /starryvan_calculate_payload/);
  assert.match(llms, /starryvan_garage_add_item/);
  assert.match(llms, /starryvan_fill_buyer_concierge_draft/);
});
