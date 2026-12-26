import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  FOUNDER_ID,
  organizationEntity,
  buildPageGraph,
  serializeJsonLd,
  toUtcIso8601,
} from "../src/lib/schema.ts";
import { ENTITIES } from "../src/lib/entities.ts";
import { ORIGIN } from "../src/lib/business.ts";
import { posts } from "../src/lib/posts.ts";

const ROOT = process.cwd();

function walkPages(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkPages(full));
    else if (entry.name === "page.tsx") out.push(full);
  }
  return out;
}

test("src/app/layout.tsx emits zero JSON-LD script tags", () => {
  const layout = fs.readFileSync(
    path.join(ROOT, "src/app/layout.tsx"),
    "utf8"
  );
  assert.equal(
    /application\/ld\+json/i.test(layout),
    false,
    "src/app/layout.tsx must not emit JSON-LD scripts"
  );
});

test("every page.tsx route template emits exactly 1 JSON-LD script tag", () => {
  const pages = walkPages(path.join(ROOT, "src/app"));
  assert.ok(pages.length >= 10, "expected at least 10 page templates");
  for (const p of pages) {
    const src = fs.readFileSync(p, "utf8");
    const matches = src.match(/application\/ld\+json/gi) || [];
    assert.equal(
      matches.length,
      1,
      `${path.relative(ROOT, p)} must emit exactly 1 JSON-LD script (found ${matches.length})`
    );
  }
});

test("serializeJsonLd escapes < as \\u003c to prevent </script> breakout", () => {
  const raw = serializeJsonLd({
    "@context": "https://schema.org",
    name: "</script><script>alert(1)</script>",
  });
  assert.equal(raw.includes("<"), false);
  assert.equal(raw.includes("\\u003c/script>"), true);
});

test("#organization carries 512x512 1:1 /logo.png, PostalAddress, and ContactPoint", () => {
  assert.equal(organizationEntity["@id"], ORGANIZATION_ID);
  assert.equal(organizationEntity.logo.url, `${ORIGIN}/logo.png`);
  assert.equal(organizationEntity.logo.width, 512);
  assert.equal(organizationEntity.logo.height, 512);

  // Verify PNG binary IHDR dimensions in public/logo.png
  const logoBuf = fs.readFileSync(path.join(ROOT, "public/logo.png"));
  assert.equal(logoBuf[0], 0x89);
  assert.equal(logoBuf.toString("ascii", 1, 4), "PNG");
  const width = logoBuf.readUInt32BE(16);
  const height = logoBuf.readUInt32BE(20);
  assert.equal(width, 512, "public/logo.png width must be 512px");
  assert.equal(height, 512, "public/logo.png height must be 512px");

  assert.equal(organizationEntity.address["@type"], "PostalAddress");
  assert.equal(organizationEntity.address.addressLocality, "Post Falls");
  assert.equal(organizationEntity.address.addressRegion, "ID");
  assert.equal(organizationEntity.address.postalCode, "83854");

  const cps = [].concat(organizationEntity.contactPoint || []);
  assert.ok(cps.length >= 1);
  assert.equal(cps[0]["@type"], "ContactPoint");
  assert.equal(cps[0].url, `${ORIGIN}/contact`);
  assert.ok(cps[0].email);
});

test("all third-party manufacturers use @type Brand (never Organization)", () => {
  const orgEntries = Object.entries(ENTITIES).filter(([k]) =>
    k.startsWith("org:")
  );
  assert.ok(orgEntries.length >= 7);
  for (const [key, def] of orgEntries) {
    assert.equal(
      def["@type"],
      "Brand",
      `${key} must use @type "Brand" so #organization is the sole Organization node`
    );
  }
});

test("buildPageGraph injects core entities once and deduplicates repeated @id nodes", () => {
  const graphDoc = buildPageGraph([
    {
      "@type": "WebPage",
      "@id": `${ORIGIN}/about#webpage`,
      url: `${ORIGIN}/about`,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": FOUNDER_ID },
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: "Mark Abplanalp",
    },
  ]);

  assert.equal(graphDoc["@context"], "https://schema.org");
  const ids = graphDoc["@graph"]
    .map((n) => n["@id"])
    .filter((id) => typeof id === "string");
  const uniqueIds = new Set(ids);
  assert.equal(ids.length, uniqueIds.size, "zero duplicate @id nodes in @graph");
  assert.ok(uniqueIds.has(ORGANIZATION_ID));
  assert.ok(uniqueIds.has(WEBSITE_ID));
  assert.ok(uniqueIds.has(FOUNDER_ID));
  assert.ok(uniqueIds.has(`${ORIGIN}/about#webpage`));
});

test("toUtcIso8601 produces consistent UTC ISO 8601 timestamps", () => {
  assert.equal(toUtcIso8601("2026-11-05"), "2026-11-05T12:00:00Z");
  assert.equal(
    toUtcIso8601("2026-11-05T12:00:00Z"),
    "2026-11-05T12:00:00Z"
  );
});

test("all 39 blog posts carry >= 2 verified https:// primary citations", () => {
  assert.equal(posts.length, 39);
  for (const post of posts) {
    assert.ok(
      Array.isArray(post.citations) && post.citations.length >= 2,
      `${post.slug} must have >= 2 citations (found ${post.citations?.length ?? 0})`
    );
    for (const c of post.citations) {
      assert.ok(
        typeof c.name === "string" && c.name.trim().length >= 5,
        `${post.slug} has invalid citation name: ${JSON.stringify(c)}`
      );
      assert.match(
        c.url,
        /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i,
        `${post.slug} has non-https citation URL: ${c.url}`
      );
    }
  }
});

test("every built HTML @type Product node carries absolute https:// image, description, Brand, and Offer price/currency/availability (GSC Rich Results gate)", (t) => {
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

  let productCount = 0;

  for (const file of walkHtml(buildAppDir)) {
    const rel = path.relative(buildAppDir, file);
    const html = fs.readFileSync(file, "utf8");
    const m = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
    );
    assert.ok(m, `${rel} missing JSON-LD`);
    const graph = JSON.parse(m[1])["@graph"];
    const byId = new Map(
      graph.filter((n) => typeof n["@id"] === "string").map((n) => [n["@id"], n])
    );

    function inspect(node) {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) {
        node.forEach(inspect);
        return;
      }
      const types = Array.isArray(node["@type"])
        ? node["@type"]
        : node["@type"]
          ? [node["@type"]]
          : [];
      if (types.includes("Product")) {
        productCount++;
        const label = `${rel} -> Product "${node.name ?? node["@id"]}"`;
        assert.ok(
          typeof node.name === "string" && node.name.trim().length > 0,
          `${label} missing name`
        );
        const imgUrl = Array.isArray(node.image) ? node.image[0] : node.image;
        assert.match(
          String(imgUrl ?? ""),
          /^https:\/\/starryvan\.com\/.+/,
          `${label} missing absolute https://starryvan.com image URL (GSC critical field)`
        );
        assert.ok(
          typeof node.description === "string" &&
            node.description.trim().length >= 20,
          `${label} missing description`
        );

        const brandNode = node.brand?.["@id"]
          ? byId.get(node.brand["@id"])
          : node.brand;
        assert.ok(brandNode, `${label} missing brand`);
        assert.equal(
          brandNode["@type"],
          "Brand",
          `${label} brand must use @type "Brand"`
        );

        const offerNode = node.offers?.["@id"]
          ? byId.get(node.offers["@id"])
          : node.offers;
        assert.ok(offerNode, `${label} missing offers`);
        assert.equal(
          offerNode["@type"],
          "Offer",
          `${label} offer must use @type "Offer" (Google Merchant Listings rejects AggregateOffer)`
        );
        assert.equal(
          offerNode.priceCurrency,
          "USD",
          `${label} offer missing priceCurrency USD`
        );
        assert.ok(
          typeof offerNode.price === "number" && offerNode.price > 0,
          `${label} offer missing numeric price > 0`
        );
        assert.match(
          String(offerNode.availability ?? ""),
          /^https:\/\/schema\.org\/(?:InStock|OutOfStock|PreOrder|LimitedAvailability)$/,
          `${label} offer missing valid schema.org availability`
        );
      }

      for (const val of Object.values(node)) {
        if (val && typeof val === "object" && val !== node) inspect(val);
      }
    }

    inspect(graph);
  }

  // 37 /models/* + 56 across 28 /compare/* + 6 power kits + 6 suspension kits = 105 Product nodes
  assert.equal(
    productCount,
    105,
    `expected 105 validated Product nodes across built HTML, found ${productCount}`
  );
});
