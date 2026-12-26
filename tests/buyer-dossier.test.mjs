import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  formatBuyerDossierMessage,
  isPhoneEligibleForConcierge,
  scoreBuyerReadinessTier,
} from "../src/lib/buyer-dossier.ts";
import {
  buildStarryHandoffUrl,
  parseBuyerConciergePrefill,
} from "../src/lib/agent-handoff.ts";
import { validateInquiry } from "../src/lib/inquiry-validation.ts";

test("scoreBuyerReadinessTier classifies Tiers A/B/C and elevates have-quote-to-audit to Tier A", () => {
  assert.equal(
    scoreBuyerReadinessTier("0-90-days", "new-in-stock"),
    "Tier A (Ready 0–90d)"
  );
  assert.equal(
    scoreBuyerReadinessTier("3-6-months", "custom-build-slot"),
    "Tier B (3–6m)"
  );
  assert.equal(
    scoreBuyerReadinessTier("6-12-plus-months", "vetted-pre-owned"),
    "Tier C (6–12m+ Radar)"
  );
  assert.equal(
    scoreBuyerReadinessTier("6-12-plus-months", "have-quote-to-audit"),
    "Tier A (Ready 0–90d)"
  );
  assert.equal(
    scoreBuyerReadinessTier("3-6-months", "have-quote-to-audit"),
    "Tier A (Ready 0–90d)"
  );

  assert.equal(isPhoneEligibleForConcierge("0-90-days", "new-in-stock"), true);
  assert.equal(
    isPhoneEligibleForConcierge("6-12-plus-months", "have-quote-to-audit"),
    true
  );
  assert.equal(
    isPhoneEligibleForConcierge("3-6-months", "custom-build-slot"),
    false
  );
  assert.equal(
    isPhoneEligibleForConcierge("6-12-plus-months", "vetted-pre-owned"),
    false
  );
});

test("formatBuyerDossierMessage produces deterministic 1-Page Buyer Dossier passing buyer-concierge validation", () => {
  const dossier = formatBuyerDossierMessage({
    intent: "quote-sanity-check",
    timeline: "0-90-days",
    path: "have-quote-to-audit",
    targetModels: ["Entegra Coach Condor 22T"],
    configuredStreetBand: "$186,000–$198,000",
    selectedAddOns: ["Starlink Mini Roof Mount (+$1,450)"],
    quizEngineeringProfile: [
      "Chassis Rule: Ford Transit AWD Matched",
      "Pet Unplugged A/C Audit: 10+ kWh 48V Safe",
    ],
    garageProfileChips: ["12-ft Shop Door", "2 Dogs"],
    budgetBand: "$150,000 to $200,000",
    buyerName: "Alex Morgan",
    buyerEmail: "alex@example.com",
    stateOrZip: "ID / 83854",
    phone: "208-555-0199",
    notes: "Quoted $194,500 OTD — verify payload & javascript:alert(1) link safety",
    sourceRoute: "/models/entegra-condor-22t",
    via: "agent",
    timestampIso: "2026-12-13T17:00:00.000Z",
  });

  assert.match(dossier, /STARRYVAN 1-PAGE BUYER SPEC SUMMARY/);
  assert.match(dossier, /Readiness Tier: Tier A \(Ready 0–90d\)/);
  assert.match(
    dossier,
    /Concierge Intent: Independent Quote, Street-Price & Payload Check/
  );
  assert.match(dossier, /Target Models: Entegra Coach Condor 22T/);
  assert.match(dossier, /Configured Street-Price Band: \$186,000–\$198,000/);
  assert.match(
    dossier,
    /Selected Trail-Ready Add-Ons: Starlink Mini Roof Mount \(\+\$1,450\)/
  );
  assert.match(dossier, /Saved My Van Garage Profile: 12-ft Shop Door · 2 Dogs/);
  assert.match(dossier, /State \/ ZIP: ID \/ 83854/);
  assert.match(dossier, /Optional Phone: 208-555-0199/);
  assert.match(dossier, /Source Route: \/models\/entegra-condor-22t/);
  assert.match(dossier, /Referral Channel: agent/);
  assert.match(dossier, /Timestamp \(UTC\): 2026-12-13T17:00:00\.000Z/);
  assert.equal(dossier.includes("javascript:"), false);

  const validated = validateInquiry({
    name: "Alex Morgan",
    email: "alex@example.com",
    topic: "buyer-concierge",
    message: dossier,
    website: "",
    via: "agent",
  });
  assert.equal(validated.ok, true);
  if (validated.ok) {
    assert.equal(validated.data.topic, "buyer-concierge");
    assert.equal(validated.data.via, "agent");
  }

  // Non-ready window suppresses accidental phone capture
  const tierBDossier = formatBuyerDossierMessage({
    timeline: "3-6-months",
    path: "custom-build-slot",
    targetModels: ["Winnebago Revel"],
    stateOrZip: "WA",
    phone: "206-555-0100",
    sourceRoute: "/models/winnebago-revel",
    timestampIso: "2026-12-13T17:00:00.000Z",
  });
  assert.match(tierBDossier, /Optional Phone: Email-only \(no phone calls\)/);
});

test("buildStarryHandoffUrl and parseBuyerConciergePrefill round-trip model and /for-sale buyer-concierge URLs", () => {
  const modelHandoff = buildStarryHandoffUrl({
    target: "buyer-concierge",
    modelSlug: "entegra-condor-22t",
    intent: "quote-sanity-check",
    timeline: "0-90-days",
    path: "have-quote-to-audit",
    state: "ID 83854",
    name: "Alex Morgan",
    email: "alex@example.com",
    notes: "Have a $192k dealer quote to sanity-check.",
  });

  assert.equal(modelHandoff.target, "buyer-concierge");
  assert.equal(modelHandoff.requiresHumanSubmit, true);
  assert.equal(modelHandoff.modelSlug, "entegra-condor-22t");
  assert.equal(modelHandoff.readinessTier, "Tier A (Ready 0–90d)");
  assert.deepEqual(modelHandoff.missingRequiredFields, []);
  assert.match(
    modelHandoff.url,
    /^https:\/\/starryvan\.com\/models\/entegra-condor-22t\?concierge=1&.*#buyer-concierge$/
  );

  const parsed = parseBuyerConciergePrefill(new URL(modelHandoff.url).search);
  assert.equal(parsed.conciergeRequested, true);
  assert.equal(parsed.intent, "quote-sanity-check");
  assert.equal(parsed.timeline, "0-90-days");
  assert.equal(parsed.path, "have-quote-to-audit");
  assert.equal(parsed.stateOrZip, "ID 83854");
  assert.equal(parsed.name, "Alex Morgan");
  assert.equal(parsed.email, "alex@example.com");
  assert.equal(parsed.via, "agent");

  const generalHandoff = buildStarryHandoffUrl({
    target: "buyer-concierge",
    intent: "vetted-fulfillment-match",
    path: "vetted-pre-owned",
  });
  assert.match(
    generalHandoff.url,
    /^https:\/\/starryvan\.com\/for-sale\?.*#buyer-alert$/
  );
  assert.deepEqual(generalHandoff.missingRequiredFields, [
    "name",
    "email",
    "stateOrZip",
    "timeline",
  ]);

  // /for-sale Tab 2 quote-sanity-check handoff & prefill round-trip elevates to Tier A
  const forSaleQuoteHandoff = buildStarryHandoffUrl({
    target: "buyer-concierge",
    modelSlug: "sportsmobile-custom",
    intent: "quote-sanity-check",
    timeline: "6-12-plus-months",
    path: "have-quote-to-audit",
    state: "WA",
    name: "Jordan Lee",
    email: "jordan@example.com",
    notes: "RVTrader Sprinter 170 EXT asking $179,500",
  });
  assert.equal(forSaleQuoteHandoff.readinessTier, "Tier A (Ready 0–90d)");
  assert.match(
    forSaleQuoteHandoff.url,
    /^https:\/\/starryvan\.com\/for-sale\?model=sportsmobile-custom&.*intent=quote-sanity-check.*path=have-quote-to-audit.*#buyer-alert$/
  );

  const parsedForSale = parseBuyerConciergePrefill(
    new URL(forSaleQuoteHandoff.url).search
  );
  assert.equal(parsedForSale.modelSlug, "sportsmobile-custom");
  assert.equal(parsedForSale.intent, "quote-sanity-check");
  assert.equal(parsedForSale.path, "have-quote-to-audit");
  assert.equal(parsedForSale.stateOrZip, "WA");
  assert.equal(
    scoreBuyerReadinessTier(
      parsedForSale.timeline ?? "6-12-plus-months",
      parsedForSale.path ?? "have-quote-to-audit"
    ),
    "Tier A (Ready 0–90d)"
  );
});

test("conversion UI, concierge forms, and discovery files contain zero founder bio clichés or banned sales phrases", () => {
  const root = process.cwd();
  const auditedFiles = [
    "src/components/BuyerConciergeCard.tsx",
    "src/components/ForSaleDirectory.tsx",
    "src/components/ContactForm.tsx",
    "src/components/BuilderInquiryForm.tsx",
    "src/components/SellVanForm.tsx",
    "src/components/ListingToolkitAndInquiry.tsx",
    "src/components/MarketplaceSpecChecker.tsx",
    "src/components/quiz/Quiz.tsx",
    "src/components/StreetPriceAndPdiCockpit.tsx",
    "src/components/CompareWorkbench.tsx",
    "src/app/for-sale/page.tsx",
    "src/app/4x4-class-c-rvs/page.tsx",
    "src/app/compare/[matchup]/page.tsx",
    "src/lib/buyer-dossier.ts",
    "src/lib/agent-handoff.ts",
    "public/agent.json",
  ];

  const bannedRe =
    /buyer's[- ]side|buyer&apos;s[- ]side|13-year Sprinter|Sportsmobile owner|Founder Mark Abplanalp|Reviewed personally by Mark|Have Mark|Send to Mark|Send Mark a Note|Tell Mark|Mark reads|How Mark Works|Mark reviews|Only if you want Mark to|no-games|5-point|Your Logical Next Step|gut[- ]check/i;

  for (const rel of auditedFiles) {
    const content = fs.readFileSync(path.join(root, rel), "utf8");
    const match = content.match(bannedRe);
    assert.equal(
      match,
      null,
      `Found banned phrase "${match?.[0] ?? ""}" in ${rel}`
    );
  }

  const conciergeSource = fs.readFileSync(
    path.join(root, "src/components/BuyerConciergeCard.tsx"),
    "utf8"
  );
  assert.match(conciergeSource, /Have a Question Before You Buy\?/);
  assert.match(
    conciergeSource,
    /Your note comes straight to my inbox—never a dealer call list/
  );
  assert.equal(conciergeSource.includes("Check Availability"), false);
});
