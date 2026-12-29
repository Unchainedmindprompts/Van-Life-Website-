import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  isNegotiablePath,
  prefersMarkdown,
  renderMarkdownForPath,
} from "../src/lib/markdown.ts";
import { MODEL_PAGE_SLUGS } from "../src/lib/model-pages.ts";
import { BUILDER_SLUGS } from "../src/lib/builders.ts";
import { BRAND_HUB_SLUGS } from "../src/lib/brands.ts";
import { ENTITIES, entityId } from "../src/lib/entities.ts";
import { COMPARE_MATCHUP_SLUGS } from "../src/lib/compare-matchups.ts";
import { posts } from "../src/lib/posts.ts";

const ROOT = process.cwd();

const ALL_INDEXABLE_ROUTES = [
  "/",
  "/4x4-class-c-rvs",
  "/garage",
  "/for-sale",
  "/sell",
  "/compare",
  "/systems",
  "/systems/off-grid-power-kits",
  "/systems/van-suspension",
  "/systems/payload-calculator",
  "/builders",
  "/market",
  "/find-my-van",
  "/blog",
  "/about",
  "/contact",
  "/privacy",
  ...COMPARE_MATCHUP_SLUGS.map((s) => `/compare/${s}`),
  ...MODEL_PAGE_SLUGS.map((s) => `/models/${s}`),
  ...BUILDER_SLUGS.map((s) => `/builders/${s}`),
  ...BRAND_HUB_SLUGS.map((s) => `/brands/${s}`),
  ...posts.map((p) => `/blog/${p.slug}`),
];

test("all 155 indexable routes render 200 Markdown with YAML frontmatter and H1", () => {
  assert.equal(
    ALL_INDEXABLE_ROUTES.length,
    155,
    "expected 155 indexable routes (17 core/showroom/garage/marketplace/systems/builders/trust + 28 compare matchups + 37 models + 10 builders + 20 brand hubs + 43 blog posts)"
  );

  for (const route of ALL_INDEXABLE_ROUTES) {
    assert.equal(isNegotiablePath(route), true, `${route} must be negotiable`);
    const res = renderMarkdownForPath(route);
    assert.equal(res.status, 200, `${route} returned status ${res.status}`);
    assert.ok(
      res.body.startsWith("---\n"),
      `${route} missing YAML frontmatter start`
    );
    assert.ok(
      res.body.includes("\ncanonical: "),
      `${route} missing canonical frontmatter`
    );
    assert.ok(/\n# [^\n]+/.test(res.body), `${route} missing Markdown H1`);
    assert.ok(
      res.body.length > 350,
      `${route} Markdown body too short (${res.body.length} chars)`
    );
  }
});

test(".md URL mirrors resolve cleanly to 200 Markdown", () => {
  for (const mirror of [
    "/index.md",
    "/4x4-class-c-rvs.md",
    "/garage.md",
    "/for-sale.md",
    "/sell.md",
    "/compare.md",
    "/compare/winnebago-revel-vs-storyteller-mode.md",
    "/compare/winnebago-ekko-22a-vs-aeonrv.md",
    "/compare/winnebago-ekko-22a-vs-aeonrv-ext.md",
    "/compare/aeonrv-vs-aeonrv-ext.md",
    "/systems/van-suspension.md",
    "/systems/payload-calculator.md",
    "/builders.md",
    "/builders/yozzy-overland.md",
    "/builders/zephyr-van.md",
    "/builders/rugged-mountain-rv.md",
    "/brands/winnebago.md",
    "/brands/remote-vans.md",
    "/brands/sportsmobile.md",
    "/brands/field-van.md",
    "/brands/aeonrv.md",
    "/market.md",
    "/about.md",
    "/contact.md",
    "/privacy.md",
    "/models/winnebago-revel.md",
    "/models/remote-vans-t45.md",
    "/models/remote-vans-oasis.md",
    "/models/grand-design-lineage-vt.md",
    "/models/pleasure-way-ontour-22.md",
    "/models/winnebago-ekko-22a.md",
    "/models/aeonrv.md",
    "/models/aeonrv-ext.md",
    "/models/supertramp-paragon.md",
    "/models/rossmonster-baja.md",
    "/models/storyteller-gxv-hilt.md",
    "/models/entegra-condor-22t.md",
    "/models/entegra-accolade-xt-29t.md",
    "/models/dynamax-isata-5-28ss-4x4.md",
    "/models/rugged-mountain-denali-3s.md",
    "/models/winnebago-arka-20z.md",
    "/models/rugged-mountain-x12-x14.md",
    "/compare/entegra-condor-22t-vs-winnebago-ekko-22a.md",
    "/compare/winnebago-arka-20z-vs-storyteller-gxv-hilt.md",
    "/compare/winnebago-arka-20z-vs-rugged-mountain-x12-x14.md",
    "/compare/winnebago-arka-20z-vs-rugged-mountain-denali-3s.md",
    "/compare/rugged-mountain-x12-x14-vs-rugged-mountain-denali-3s.md",
    "/blog/rent-camper-van-before-buying-or-list-on-outdoorsy-insurance-tax-math.md",
    "/blog/sprinter-camper-van-extended-warranty-windshield-roadside-insurance-guide.md",
    "/blog/aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper.md",
    "/blog/why-remote-vans-builds-professional-off-grid-tools-not-rv-park-cruisers.md",
    "/blog/winnebago-arka-20z-vs-rugged-mountain-x12-x14-denali-3s-class-5-4x4.md",
    "/blog/why-composite-box-rvs-are-outgrowing-steel-camper-vans.md",
    "/blog/factory-direct-camper-van-builders-vs-rv-dealers-vs-custom-art-vans.md",
    "/blog/rugged-mountain-denali-3s-vs-4x4-super-c-flatbed-truck-camper.md",
    "/blog/camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale.md",
    "/blog/rvia-vs-noah-custom-camper-van-insurance-financing-resale.md",
    "/blog/premier-camper-van-system-builders-vs-mass-market-rv-quality.md",
    "/blog/remote-vans-vs-winnebago-revel-vs-storyteller-mode.md",
    "/blog/revel-vs-travato.md",
    "/blog/field-van-vs-sportsmobile.md",
    "/blog/diesel-vs-gas-camper-van-dpf-def-mountain-passes.md",
    "/blog/best-compact-4x4-class-c-rvs.md",
    "/blog/best-sprinter-awd-camper-vans.md",
    "/blog/best-ram-promaster-class-b-vans.md",
  ]) {
    assert.equal(isNegotiablePath(mirror), true, `${mirror} must be negotiable`);
    const res = renderMarkdownForPath(mirror);
    assert.equal(res.status, 200, `${mirror} must return 200`);
    assert.ok(res.body.length > 350);
  }
});

test("unknown routes return 404 Markdown directory (>= 200 chars) with discovery links", () => {
  const missing = renderMarkdownForPath("/nonexistent-van-probe");
  assert.equal(missing.status, 404);
  assert.ok(missing.body.length >= 200);
  assert.ok(missing.body.includes("/llms.txt"));
  assert.ok(missing.body.includes("/llms-full.txt"));
  assert.ok(missing.body.includes("/.well-known/agent.json"));
  assert.ok(missing.body.includes("/sitemap.xml"));
});

test("prefersMarkdown honors RFC 9110 Accept quality weights", () => {
  assert.equal(prefersMarkdown("text/markdown"), true);
  assert.equal(prefersMarkdown("text/markdown, text/html;q=0.8"), true);
  assert.equal(
    prefersMarkdown(
      "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
    ),
    false
  );
  assert.equal(prefersMarkdown("text/html;q=0.9, text/markdown;q=0.5"), false);
  assert.equal(prefersMarkdown("text/markdown;q=0"), false);
  assert.equal(prefersMarkdown(null), false);
});

test("llms.txt and llms-full.txt publish When to use and When NOT to use sections", () => {
  for (const file of ["public/llms.txt", "public/llms-full.txt"]) {
    const text = fs.readFileSync(path.join(ROOT, file), "utf8");
    assert.ok(
      text.includes("## When to use StarryVan (Agent instructions)"),
      `${file} missing When to use heading`
    );
    assert.ok(
      text.includes("### When NOT to use StarryVan"),
      `${file} missing When NOT to use heading`
    );
    assert.ok(text.includes("https://starryvan.com/contact"));
    assert.ok(text.includes("https://starryvan.com/privacy"));
    assert.ok(
      text.includes(
        "https://starryvan.com/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth"
      ),
      `${file} missing garage fit-test flagship guide`
    );
  }
});

test("Markdown serializer emits valid GFM pipe tables across upgraded articles", () => {
  for (const slug of [
    "rent-camper-van-before-buying-or-list-on-outdoorsy-insurance-tax-math",
    "sprinter-camper-van-extended-warranty-windshield-roadside-insurance-guide",
    "aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper",
    "why-remote-vans-builds-professional-off-grid-tools-not-rv-park-cruisers",
    "winnebago-arka-20z-vs-rugged-mountain-x12-x14-denali-3s-class-5-4x4",
    "why-composite-box-rvs-are-outgrowing-steel-camper-vans",
    "factory-direct-camper-van-builders-vs-rv-dealers-vs-custom-art-vans",
    "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
    "rvia-vs-noah-custom-camper-van-insurance-financing-resale",
    "premier-camper-van-system-builders-vs-mass-market-rv-quality",
    "remote-vans-vs-winnebago-revel-vs-storyteller-mode",
    "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
    "revel-vs-travato",
    "solis-vs-sequence",
    "sportsmobile-vs-factory-class-b",
    "4x4-van-is-it-worth-it",
    "off-grid-power-systems-class-b",
    "field-van-vs-sportsmobile",
    "diesel-vs-gas-camper-van-dpf-def-mountain-passes",
    "best-compact-4x4-class-c-rvs",
    "best-sprinter-awd-camper-vans",
    "best-ram-promaster-class-b-vans",
    "winnebago-ekko-22a-vs-23b-price-payload-buying-guide",
    "entegra-condor-vs-accolade-xt-4x4-price-buying-guide",
    "best-camper-vans-for-remote-work-starlink-lithium-desks",
  ]) {
    const res = renderMarkdownForPath(`/blog/${slug}`);
    assert.equal(res.status, 200);
    assert.match(
      res.body,
      /\n\| [^\n]+\|\n\| --- \|/,
      `Expected GFM pipe table in Markdown mirror for /blog/${slug}`
    );
  }
});

test("query-aware Markdown negotiation renders tailored /compare?vans= matrices and /blog?category= feeds", () => {
  const compareMd = renderMarkdownForPath(
    "/compare",
    "vans=entegra-condor-22t,winnebago-ekko-22a,aeonrv"
  );
  assert.equal(compareMd.status, 200);
  assert.match(
    compareMd.body,
    /# Entegra Coach Condor 22T vs\. Winnebago EKKO 22A vs\. AEONrv/
  );
  assert.match(
    compareMd.body,
    /compared_models: "entegra-condor-22t,winnebago-ekko-22a,aeonrv"/
  );
  assert.match(compareMd.body, /\| Starting Price \|/);

  const blogCatMd = renderMarkdownForPath("/blog", "category=Van+Comparison");
  assert.equal(blogCatMd.status, 200);
  assert.match(blogCatMd.body, /filtered_category: "Van Comparison"/);
  assert.match(blogCatMd.body, /# Starry Van Field Guides — Van Comparison/);
});

test("every JSON-LD ENTITIES @id resolves to a live 200 indexable base route and IndexNow key exists", () => {
  const validRoutes = new Set(ALL_INDEXABLE_ROUTES);
  for (const key of Object.keys(ENTITIES)) {
    const uri = entityId(key);
    assert.ok(
      uri.startsWith("https://starryvan.com"),
      `${key} resolved outside origin: ${uri}`
    );
    const basePath = new URL(uri).pathname;
    assert.ok(
      validRoutes.has(basePath),
      `Entity "${key}" -> "${uri}" points to non-existent base route "${basePath}" (causes bot 404s!)`
    );
  }

  const indexNowKey = "c84f92a71d6e4b3085f1e2d90a74c6b3";
  const keyFile = path.join(ROOT, "public", `${indexNowKey}.txt`);
  assert.ok(fs.existsSync(keyFile), "missing IndexNow verification key file in public/");
  assert.equal(fs.readFileSync(keyFile, "utf8").trim(), indexNowKey);
});

test("AEONrv brand hub Markdown mirror renders full engineering fact ledger, use-case routing links, and primary citations", () => {
  const aeonMd = renderMarkdownForPath("/brands/aeonrv");
  assert.equal(aeonMd.status, 200);
  assert.match(
    aeonMd.body,
    /## AEONrv Verified Engineering & Thermal Physics Fact Ledger/
  );
  assert.match(aeonMd.body, /70,000 sq\. ft\. Reno, Nevada plant/);
  assert.match(aeonMd.body, /1,766 lbs net even w\/ full 70-gal water/);
  for (const requiredLink of [
    "/blog/aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper",
    "/blog/best-class-b-vans-for-winter",
    "/blog/off-grid-power-systems-class-b",
    "/blog/best-camper-vans-for-remote-work-starlink-lithium-desks",
    "/blog/best-compact-4x4-class-c-rvs",
    "/blog/factory-direct-camper-van-builders-vs-rv-dealers-vs-custom-art-vans",
    "https://www.energy.gov/energysaver/insulation-materials",
    "https://www.energy.gov/energysaver/ductless-mini-split-heat-pumps",
  ]) {
    assert.ok(
      aeonMd.body.includes(requiredLink),
      `/brands/aeonrv Markdown mirror missing ${requiredLink}`
    );
  }

  const winterMd = renderMarkdownForPath("/blog/best-class-b-vans-for-winter");
  assert.equal(winterMd.status, 200);
  assert.match(
    winterMd.body,
    /# Best Camper Vans for Winter \(2026–2027\)/
  );
  assert.match(
    winterMd.body,
    /#1 Overall Sub-Zero Ski & Extreme Cold/
  );
  assert.match(
    winterMd.body,
    /## #1 Overall for Sub-Zero Skiing & Extreme Cold: Why Van-Sized AEONrv & AEONrv EXT Beat Steel Camper Vans/
  );
  assert.match(
    winterMd.body,
    /### What are the best camper vans for winter and sub-zero ski camping\?/
  );
});
