import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  activeListings,
  ampHoursToKwh,
  buildFacebookMarketplaceCopy,
  buildListingSchemaNodes,
  buildListingSpecSections,
  classifyGarageDoorFit,
  estimateOffGridAcHours,
  FOUNDER_REFERENCE_SHOWCASE,
  getListingByShortCode,
  getListingBySlug,
  getSpecCardSubject,
  resolveListingLedger,
} from "../src/lib/listings.ts";
import { buildQrSvgPath, generateQrMatrix } from "../src/lib/qr-svg.ts";
import {
  isNegotiablePath,
  renderMarkdownForPath,
} from "../src/lib/markdown.ts";
import { buildPageGraph } from "../src/lib/schema.ts";
import sitemap from "../src/app/sitemap.ts";

const ROOT = process.cwd();

test("ampHoursToKwh normalizes Ah x Volts cleanly across 12V, 24V, 48V, and 51.2V systems", () => {
  assert.equal(ampHoursToKwh(400, 12.8), 5.1);
  assert.equal(ampHoursToKwh(330, 51.2), 16.9);
  assert.equal(ampHoursToKwh(320, 12.8), 4.1);
  assert.equal(ampHoursToKwh(200, 25.6), 5.1);
  assert.equal(ampHoursToKwh(100, 48), 4.8);
  assert.equal(ampHoursToKwh(0, 12.8), 0);
  assert.equal(ampHoursToKwh(-50, 12.8), 0);
});

test("estimateOffGridAcHours computes transparent 85% DoD runtime against 1.1–1.3 kW A/C load", () => {
  assert.equal(estimateOffGridAcHours(16.8), "~11–13 hrs off-grid A/C");
  assert.equal(estimateOffGridAcHours(8.4), "~5–6 hrs off-grid A/C");
  assert.equal(
    estimateOffGridAcHours(1.8),
    "Shore power required for sustained A/C"
  );
  assert.equal(estimateOffGridAcHours(null), "Verify house kWh with seller");
  assert.equal(estimateOffGridAcHours(0), "Verify house kWh with seller");
});

test("classifyGarageDoorFit classifies measured exterior roof heights accurately", () => {
  assert.equal(classifyGarageDoorFit(88), "8-ft Home Door");
  assert.equal(classifyGarageDoorFit(92), "8-ft Home Door");
  assert.equal(classifyGarageDoorFit(112), "10-ft Door (Verify Apron)");
  assert.equal(classifyGarageDoorFit(114), "10-ft Door (Verify Apron)");
  assert.equal(classifyGarageDoorFit(126), "12-ft RV Shop Door");
  assert.equal(classifyGarageDoorFit(140), "12-ft RV Shop Door");
  assert.equal(classifyGarageDoorFit(150), "Measure Exact Rig");
  assert.equal(classifyGarageDoorFit(null), "Measure Exact Rig");
});

test("resolveListingLedger attaches verified manufacturer dossier and compare URLs", () => {
  const friday = resolveListingLedger({ linkedModelId: "remote-vans-friday" });
  assert.ok(friday);
  assert.equal(friday.van.maker, "Remote Vans");
  assert.equal(friday.van.priceFrom, 194900);
  assert.equal(friday.modelUrl, "/models/remote-vans-friday");
  assert.equal(
    friday.compareUrl,
    "/compare?vans=remote-vans-friday,winnebago-revel"
  );

  const revel = resolveListingLedger({ linkedModelId: "winnebago-revel" });
  assert.ok(revel);
  assert.equal(
    revel.compareUrl,
    "/compare?vans=winnebago-revel,storyteller-overland-mode"
  );

  assert.equal(resolveListingLedger({}), null);
  assert.equal(resolveListingLedger({ linkedModelId: "nonexistent-van" }), null);
});

test("activeListings starts empty with zero fake vehicles in sitemap or Offer JSON-LD", () => {
  assert.equal(
    activeListings.length,
    0,
    "activeListings must start empty (zero fake placeholder vehicles)"
  );
  assert.equal(getListingBySlug("demo"), undefined);
  assert.equal(getListingByShortCode("demo"), undefined);

  const entries = sitemap();
  const urls = entries.map((e) => e.url);
  assert.ok(urls.includes("https://starryvan.com/for-sale"));
  assert.ok(urls.includes("https://starryvan.com/sell"));
  assert.equal(
    urls.some((u) => u.startsWith("https://starryvan.com/for-sale/")),
    false,
    "sitemap must not contain fake /for-sale/[slug] URLs when activeListings is empty"
  );

  const byUrl = new Map(entries.map((e) => [e.url, e.lastModified]));
  for (const freshUrl of [
    "https://starryvan.com",
    "https://starryvan.com/blog",
    "https://starryvan.com/compare",
    "https://starryvan.com/builders",
    "https://starryvan.com/compare/winnebago-arka-20z-vs-rugged-mountain-x12-x14",
    "https://starryvan.com/compare/remote-vans-t45-vs-storyteller-mode",
  ]) {
    const lm = byUrl.get(freshUrl);
    assert.ok(lm instanceof Date, `Expected Date lastModified for ${freshUrl}`);
    assert.ok(
      lm.toISOString() >= "2026-12-26T00:00:00.000Z",
      `Expected dynamic non-stale lastModified on ${freshUrl}, got ${lm.toISOString()}`
    );
  }

  // Reference showcase resolves for Spec Card preview only, with zero Offer JSON-LD
  const demo = getSpecCardSubject("demo");
  assert.ok(demo);
  assert.equal(demo.status, "reference-preview");
  assert.equal(demo.priceUsd, null);
  assert.ok(
    fs.existsSync(path.join(ROOT, "public", demo.heroImage.src)),
    "FOUNDER_REFERENCE_SHOWCASE hero image must exist on disk"
  );

  const previewNodes = buildListingSchemaNodes(FOUNDER_REFERENCE_SHOWCASE);
  assert.equal(
    previewNodes.some((n) => n["@type"] === "Offer"),
    false,
    "reference-preview must never emit an Offer node"
  );

  const fbText = buildFacebookMarketplaceCopy(FOUNDER_REFERENCE_SHOWCASE);
  assert.ok(fbText.includes("NOT FOR SALE"));
  assert.ok(fbText.includes("StarryVan.com/v/demo"));
});

test("buildListingSchemaNodes emits multi-typed [Vehicle, Product] + deduplicated @id Offer for real listings", () => {
  const sampleListing = {
    ...FOUNDER_REFERENCE_SHOWCASE,
    slug: "2026-remote-vans-friday-demo-unit",
    shortCode: "101",
    status: "available",
    condition: "New",
    priceUsd: 194900,
    priceLabel: "$194,900",
    mileage: 185,
    vin: "W1Y4EBHY8PT000101",
    drivetrain: "AWD",
    seller: {
      name: "Sample Authorized Dealer",
      type: "Authorized Dealer",
      websiteUrl: "https://starryvan.com",
    },
  };

  const graph = buildPageGraph(buildListingSchemaNodes(sampleListing));
  const vehicleNode = graph["@graph"].find((n) =>
    Array.isArray(n["@type"]) && n["@type"].includes("Vehicle")
  );
  assert.ok(vehicleNode, "expected multi-typed Vehicle/Product node");
  assert.deepEqual(vehicleNode["@type"], ["Vehicle", "Product"]);
  assert.equal(vehicleNode.vehicleIdentificationNumber, "W1Y4EBHY8PT000101");
  assert.deepEqual(vehicleNode.offers, {
    "@id":
      "https://starryvan.com/for-sale/2026-remote-vans-friday-demo-unit#offer",
  });

  const offerNode = graph["@graph"].find((n) => n["@type"] === "Offer");
  assert.ok(offerNode, "expected Offer node in @graph");
  assert.equal(offerNode.price, 194900);
  assert.equal(offerNode.priceCurrency, "USD");
});

test("Markdown mirrors for /for-sale and /sell return 200 valid Markdown and /v/* is excluded from negotiation", () => {
  assert.equal(isNegotiablePath("/v/demo"), false);
  assert.equal(isNegotiablePath("/api/spec-card/demo"), false);
  assert.equal(isNegotiablePath("/api/window-sticker/demo"), false);

  for (const route of ["/for-sale", "/for-sale.md", "/sell", "/sell.md"]) {
    assert.equal(isNegotiablePath(route), true);
    const res = renderMarkdownForPath(route);
    assert.equal(res.status, 200, `${route} must return 200`);
    assert.ok(res.body.startsWith("---\n"));
    assert.ok(/\n# [^\n]+/.test(res.body));
    assert.equal(
      res.body.includes("undefined"),
      false,
      `${route} Markdown leaked literal "undefined"`
    );
  }

  // Reference preview slug must NOT resolve as a live /for-sale/demo listing
  const demoForSale = renderMarkdownForPath("/for-sale/demo");
  assert.equal(demoForSale.status, 404);

  // /for-sale.md reflects Instant Price & Spec Lookup + Simple Van Availability Request parity
  const forSaleMd = renderMarkdownForPath("/for-sale.md");
  assert.match(forSaleMd.body, /Looking for a Specific Van\?/);
  assert.match(forSaleMd.body, /Instant Price & Spec Lookup/);
  assert.match(forSaleMd.body, /Request an Available Van or Custom Build/);
  assert.match(forSaleMd.body, /intent=\{vetted-fulfillment-match\|quote-sanity-check\}/);
  assert.match(forSaleMd.body, /#buyer-alert/);
  assert.match(forSaleMd.body, /#spec-checker/);

  // Verify /for-sale UI contracts: hero image preserved, filter bar gated by listings.length > 0, and Spec Checker event wired
  const pageSrc = fs.readFileSync(
    path.join(ROOT, "src/app/for-sale/page.tsx"),
    "utf8"
  );
  const dirSrc = fs.readFileSync(
    path.join(ROOT, "src/components/ForSaleDirectory.tsx"),
    "utf8"
  );
  const checkerSrc = fs.readFileSync(
    path.join(ROOT, "src/components/MarketplaceSpecChecker.tsx"),
    "utf8"
  );

  assert.ok(
    pageSrc.includes('imageSrc="/images/heroes/sprinter-desert-mtb-hero.webp"')
  );
  assert.ok(pageSrc.includes('href="#buyer-alert"'));
  assert.ok(pageSrc.includes('href="#spec-checker"'));
  assert.equal(pageSrc.includes("ClippedScrollWindow"), false);
  assert.ok(dirSrc.includes("listings.length > 0 &&"));
  assert.ok(dirSrc.includes('id="buyer-alert"'));
  assert.ok(dirSrc.includes("custom-sportsmobile-sprinter-170"));
  assert.ok(checkerSrc.includes('id="spec-checker"'));
  assert.ok(checkerSrc.includes("starryvan:prefill-forsale-concierge"));
});

test("buildListingSpecSections generates 6 structured categories and 30 complete rows without placeholder leaks", () => {
  const sections = buildListingSpecSections(FOUNDER_REFERENCE_SHOWCASE);
  assert.equal(sections.length, 6);
  const allRows = sections.flatMap((s) => s.rows);
  assert.equal(allRows.length, 30);

  for (const sec of sections) {
    assert.equal(sec.rows.length, 5, `${sec.code} should contain 5 rows`);
    for (const row of sec.rows) {
      assert.ok(row.label.trim().length > 0);
      assert.ok(row.value.trim().length > 0);
      assert.equal(row.value.includes("undefined"), false);
      assert.equal(
        /tape-measure/i.test(`${row.label} ${row.value}`),
        false,
        "Zero tape-measure wording allowed"
      );
    }
  }

  // Also test automatic COMPARE_PROFILES fallback when buildSheet is omitted
  const linkedSections = buildListingSpecSections({
    ...FOUNDER_REFERENCE_SHOWCASE,
    linkedModelId: "remote-vans-friday",
    buildSheet: undefined,
  });
  assert.equal(linkedSections.length, 6);
  assert.equal(linkedSections.flatMap((s) => s.rows).length, 30);
});

test("generateQrMatrix and buildQrSvgPath produce valid ISO/IEC 18004 QR matrices with intact 7x7 finders", () => {
  const matrix = generateQrMatrix("https://starryvan.com/v/demo");
  assert.equal(matrix.length, 29);
  assert.equal(matrix[0].length, 29);

  const assertFinderAt = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        assert.equal(
          matrix[r0 + r][c0 + c],
          isBorder || isCore,
          `Finder mismatch at (${r0 + r},${c0 + c})`
        );
      }
    }
  };
  assertFinderAt(0, 0);
  assertFinderAt(0, 22);
  assertFinderAt(22, 0);

  const qrSvg = buildQrSvgPath(matrix, 3);
  assert.equal(qrSvg.viewBoxSize, 35);
  assert.ok(qrSvg.pathD.startsWith("M3 3h1v1h-1z"));
});
