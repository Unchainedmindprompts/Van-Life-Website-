import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { vans } from "../src/lib/vans.ts";
import {
  OUTDOORSY_TUNE_BASE,
  OWNERSHIP_PARTNER_DISCLOSURE,
  OWNERSHIP_SPONSORED_LINK_PROPS,
  ROAMLY_LANDING_URL_IDS,
  ROAMLY_TUNE_BASE,
  TUNE_AFFILIATE_ID,
  buildOutdoorsyAffiliateUrl,
  buildRoamlyAffiliateUrl,
  getArticleOwnershipMode,
  getModelProtectionPlan,
  getModelRentalGuidance,
} from "../src/lib/ownership-partners.ts";
import { renderMarkdownForPath } from "../src/lib/markdown.ts";

const ROOT = process.cwd();

test("Roamly (offer_id=28) and Outdoorsy (offer_id=2) affiliate builders preserve aff_id=3143, official url_ids, and server-postback macros", () => {
  assert.equal(TUNE_AFFILIATE_ID, "3143");
  assert.equal(
    ROAMLY_TUNE_BASE,
    "https://outdoorsyinc.go2cloud.org/aff_c?offer_id=28&aff_id=3143"
  );
  assert.equal(
    OUTDOORSY_TUNE_BASE,
    "https://outdoorsyinc.go2cloud.org/aff_c?offer_id=2&aff_id=3143"
  );
  assert.equal(
    OWNERSHIP_SPONSORED_LINK_PROPS.rel,
    "sponsored noopener noreferrer"
  );

  for (const [product, expectedUrlId] of Object.entries(
    ROAMLY_LANDING_URL_IDS
  )) {
    const url = buildRoamlyAffiliateUrl(product, "Model Winnebago Revel!");
    assert.ok(url.startsWith(ROAMLY_TUNE_BASE));
    assert.ok(url.includes(`&url_id=${expectedUrlId}&`));
    assert.ok(url.includes("&source=starryvan&aff_sub=model-winnebago-revel"));
  }

  const hostUrl = buildOutdoorsyAffiliateUrl({
    mode: "list-your-rv",
    subId: "blog-host",
  });
  assert.equal(
    hostUrl,
    "https://outdoorsyinc.go2cloud.org/aff_c?offer_id=2&aff_id=3143&url_id=11&source=starryvan&aff_sub=blog-host"
  );

  const generalSearchUrl = buildOutdoorsyAffiliateUrl({
    mode: "search",
    subId: "forsale-hub",
  });
  assert.equal(
    generalSearchUrl,
    "https://outdoorsyinc.go2cloud.org/aff_c?offer_id=2&aff_id=3143&url_id=51&source=starryvan&aff_sub=forsale-hub"
  );

  const keywordSearchUrl = buildOutdoorsyAffiliateUrl({
    mode: "search",
    keywords: "winnebago revel",
    subId: "model-revel",
  });
  assert.ok(keywordSearchUrl.startsWith(OUTDOORSY_TUNE_BASE));
  assert.ok(keywordSearchUrl.includes("aff_sub=model-revel"));
  const parsed = new URL(keywordSearchUrl);
  const deepTarget = parsed.searchParams.get("url") ?? "";
  assert.ok(
    deepTarget.startsWith(
      "https://www.outdoorsy.com/rv-search?keywords=winnebago+revel&hotid={transaction_id}"
    ),
    `Expected macro-preserving Outdoorsy deep target, got: ${deepTarget}`
  );
  assert.ok(deepTarget.includes("subcam=3143"));
  assert.ok(deepTarget.includes("aff_sub={aff_sub}"));
});

test("all 37 verified models receive honest rental availability guidance and tailored Roamly protection plans", () => {
  for (const van of vans) {
    const rental = getModelRentalGuidance(van);
    const protection = getModelProtectionPlan(van, "model");
    assert.ok(rental.headline.length >= 20);
    assert.ok(rental.explanation.length >= 40);
    assert.ok(rental.searchKeywords.trim().length >= 3);
    assert.ok(protection.insuranceUrl.includes("offer_id=28&aff_id=3143"));
    assert.ok(protection.warrantyUrl.includes("url_id=25"));
  }

  // Rentable factory staples use exact-model
  assert.equal(
    getModelRentalGuidance(vans.find((v) => v.id === "winnebago-revel"))
      .availability,
    "exact-model"
  );
  assert.equal(
    getModelRentalGuidance(vans.find((v) => v.id === "winnebago-ekko-22a"))
      .availability,
    "exact-model"
  );

  // Factory-direct & Class 5 expedition rigs state honestly that exact rentals are rare
  for (const directId of [
    "aeonrv",
    "aeonrv-ext",
    "remote-vans-oasis",
    "rugged-mountain-denali-3s",
    "storyteller-gxv-hilt",
  ]) {
    const guidance = getModelRentalGuidance(
      vans.find((v) => v.id === directId)
    );
    assert.equal(
      guidance.availability,
      "comparable-chassis",
      `${directId} must use honest comparable-chassis guidance`
    );
  }

  // High-intent ownership & buying articles map cleanly
  assert.equal(
    getArticleOwnershipMode(
      "rent-camper-van-before-buying-or-list-on-outdoorsy-insurance-tax-math"
    ),
    "rental-and-insurance"
  );
  assert.equal(
    getArticleOwnershipMode(
      "sprinter-camper-van-extended-warranty-windshield-roadside-insurance-guide"
    ),
    "warranty-and-glass"
  );
  assert.equal(
    getArticleOwnershipMode(
      "rvia-vs-noah-custom-camper-van-insurance-financing-resale"
    ),
    "insurance-focus"
  );
});

test("Markdown mirrors surface sponsored Roamly/Outdoorsy links and FTC disclosures across models, matchups, builders, for-sale, and articles", () => {
  for (const route of [
    "/models/winnebago-revel",
    "/models/aeonrv",
    "/compare/winnebago-revel-vs-storyteller-mode",
    "/builders/zephyr-van",
    "/for-sale",
    "/blog/rent-camper-van-before-buying-or-list-on-outdoorsy-insurance-tax-math",
    "/blog/sprinter-camper-van-extended-warranty-windshield-roadside-insurance-guide",
    "/blog/rvia-vs-noah-custom-camper-van-insurance-financing-resale",
  ]) {
    const md = renderMarkdownForPath(route);
    assert.equal(md.status, 200);
    assert.ok(
      md.body.includes("outdoorsyinc.go2cloud.org/aff_c?offer_id="),
      `${route} Markdown missing Tune affiliate URL`
    );
    assert.ok(
      md.body.includes("*(sponsored)*"),
      `${route} Markdown missing *(sponsored)* marker`
    );
    assert.ok(
      md.body.includes(OWNERSHIP_PARTNER_DISCLOSURE),
      `${route} Markdown missing FTC partner disclosure`
    );
  }
});

test("every built HTML go2cloud.org link carries rel='sponsored noopener noreferrer' (when built)", (t) => {
  const buildAppDir = path.join(ROOT, ".next/server/app");
  if (!fs.existsSync(buildAppDir)) {
    t.skip(".next/server/app not present yet");
    return;
  }

  function walkHtml(dir) {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walkHtml(full));
      else if (entry.name.endsWith(".html") && !entry.name.startsWith("_")) {
        out.push(full);
      }
    }
    return out;
  }

  let sponsoredLinkCount = 0;
  const anchorRe = /<a\s+[^>]*href="https:\/\/outdoorsyinc\.go2cloud\.org\/[^"]*"[^>]*>/gi;

  for (const file of walkHtml(buildAppDir)) {
    const rel = path.relative(buildAppDir, file);
    const html = fs.readFileSync(file, "utf8");
    const matches = html.match(anchorRe) ?? [];
    for (const tag of matches) {
      sponsoredLinkCount++;
      assert.match(
        tag,
        /rel="sponsored noopener noreferrer"/,
        `${rel} go2cloud.org link missing rel="sponsored noopener noreferrer": ${tag}`
      );
      assert.match(
        tag,
        /target="_blank"/,
        `${rel} go2cloud.org link missing target="_blank": ${tag}`
      );
    }
    if (matches.length > 0) {
      assert.ok(
        html.includes("StarryVan may earn a referral fee from Roamly or Outdoorsy"),
        `${rel} rendered go2cloud.org affiliate link without visible FTC disclosure`
      );
    }
  }

  assert.ok(
    sponsoredLinkCount >= 200,
    `Expected >= 200 verified sponsored go2cloud.org anchors across built HTML, found ${sponsoredLinkCount}`
  );
});
