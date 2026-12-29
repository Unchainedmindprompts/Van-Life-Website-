import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { posts } from "../src/lib/posts.ts";
import { postContent } from "../src/lib/post-content.ts";
import { vans } from "../src/lib/vans.ts";
import { modelPages, MODEL_PAGE_SLUGS } from "../src/lib/model-pages.ts";
import { BUILDER_SLUGS } from "../src/lib/builders.ts";
import { BRAND_HUB_SLUGS } from "../src/lib/brands.ts";
import { COMPARE_MATCHUP_SLUGS } from "../src/lib/compare-matchups.ts";
import { ENTITIES } from "../src/lib/entities.ts";
import { stripInlineMarkdown } from "../src/lib/text-utils.ts";

const ROOT = process.cwd();

function walkSrc(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkSrc(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

test("zero customer-facing SEO / AEO / GEO meta-jargon or UTF-8 mojibake in src/", () => {
  const files = walkSrc(path.join(ROOT, "src"));
  for (const file of files) {
    const rel = path.relative(ROOT, file);
    const text = fs.readFileSync(file, "utf8");

    assert.equal(
      /Built for SEO|Built for AEO|AEO and GEO|Schema-structured for search/i.test(
        text
      ),
      false,
      `Found prohibited SEO/AEO meta-jargon in ${rel}`
    );

    assert.equal(
      /â€|Ã©|Ã¨|\uFFFD/.test(text),
      false,
      `Found broken UTF-8 mojibake in ${rel}`
    );
  }
});

test("Footer links Website by Kodecite to https://www.kodecite.com/ and includes trust anchors", () => {
  const footer = fs.readFileSync(
    path.join(ROOT, "src/components/Footer.tsx"),
    "utf8"
  );
  const business = fs.readFileSync(
    path.join(ROOT, "src/lib/business.ts"),
    "utf8"
  );

  assert.equal(/https:\/\/kodecite\.ai/i.test(footer), false);
  assert.ok(business.includes("https://www.kodecite.com/"));
  assert.ok(business.includes('name: "Kodecite"'));
  assert.ok(footer.includes('href: "/about"'));
  assert.ok(footer.includes('href: "/contact"'));
  assert.ok(footer.includes('href: "/privacy"'));
});

test("trust anchor pages /about, /contact, and /privacy each carry >= 500 chars of prose", () => {
  for (const route of ["about", "contact", "privacy"]) {
    const src = fs.readFileSync(
      path.join(ROOT, `src/app/${route}/page.tsx`),
      "utf8"
    );
    const proseOnly = src
      .replace(/<[^>]+>/g, " ")
      .replace(/import\s+[^\n]+/g, "")
      .replace(/\s+/g, " ")
      .trim();
    assert.ok(
      proseOnly.length >= 500,
      `src/app/${route}/page.tsx prose length too short (${proseOnly.length})`
    );
  }
});

test("stripInlineMarkdown cleans all FAQ answers across 43 blog posts and 37 model guides", () => {
  const rawMdLinkRe = /\[[^\]]+\]\([^)]+\)/;
  const rawBoldRe = /\*\*[^*\n]+\*\*/;

  assert.equal(posts.length, 43);
  for (const post of posts) {
    const content = postContent[post.slug];
    assert.ok(content, `missing postContent for ${post.slug}`);
    const faqs = content.blocks.find((b) => b.type === "faq-group")?.faqs ?? [];
    for (const faq of faqs) {
      const cleanedQ = stripInlineMarkdown(faq.question);
      const cleanedA = stripInlineMarkdown(faq.answer);
      assert.equal(
        rawMdLinkRe.test(cleanedQ) || rawMdLinkRe.test(cleanedA),
        false,
        `Raw markdown link remained after stripInlineMarkdown in ${post.slug}`
      );
      assert.equal(
        rawBoldRe.test(cleanedQ) || rawBoldRe.test(cleanedA),
        false,
        `Raw markdown bold remained after stripInlineMarkdown in ${post.slug}`
      );
    }

    const tables = content.blocks.filter((b) => b.type === "table");
    for (const [tIdx, tbl] of tables.entries()) {
      assert.ok(
        Array.isArray(tbl.headers) && tbl.headers.length >= 2,
        `Table #${tIdx + 1} in ${post.slug} must have >= 2 headers`
      );
      assert.ok(
        Array.isArray(tbl.rows) && tbl.rows.length >= 2,
        `Table #${tIdx + 1} in ${post.slug} must have >= 2 rows`
      );
      if (tbl.caption) {
        const cleanedCap = stripInlineMarkdown(tbl.caption);
        assert.equal(
          rawMdLinkRe.test(cleanedCap) || rawBoldRe.test(cleanedCap),
          false,
          `Raw markdown remained after stripInlineMarkdown in table caption of ${post.slug}`
        );
      }
      for (const h of tbl.headers) {
        const cleanedH = stripInlineMarkdown(h);
        assert.equal(
          rawMdLinkRe.test(cleanedH) || rawBoldRe.test(cleanedH),
          false,
          `Raw markdown remained after stripInlineMarkdown in table header of ${post.slug}`
        );
      }
      for (const [rIdx, row] of tbl.rows.entries()) {
        assert.equal(
          row.length,
          tbl.headers.length,
          `Table #${tIdx + 1} row #${rIdx + 1} in ${post.slug} has ${row.length} cells, expected ${tbl.headers.length}`
        );
        for (const cell of row) {
          const cleanedC = stripInlineMarkdown(cell);
          assert.equal(
            rawMdLinkRe.test(cleanedC) || rawBoldRe.test(cleanedC),
            false,
            `Raw markdown remained after stripInlineMarkdown in table cell of ${post.slug}`
          );
        }
      }
    }
  }

  assert.equal(modelPages.length, 37);
  for (const model of modelPages) {
    for (const faq of model.faqs) {
      const cleanedQ = stripInlineMarkdown(faq.question);
      const cleanedA = stripInlineMarkdown(faq.answer);
      assert.equal(
        rawMdLinkRe.test(cleanedQ) || rawMdLinkRe.test(cleanedA),
        false,
        `Raw markdown link remained after stripInlineMarkdown in model ${model.slug}`
      );
      assert.equal(
        rawBoldRe.test(cleanedQ) || rawBoldRe.test(cleanedA),
        false,
        `Raw markdown bold remained after stripInlineMarkdown in model ${model.slug}`
      );
    }
  }
});

test("prerendered HTML routes contain 0 raw markdown leaks, 1 JSON-LD block, and canonical links (when built)", (t) => {
  const buildAppDir = path.join(ROOT, ".next/server/app");
  if (!fs.existsSync(buildAppDir)) {
    t.skip(".next/server/app not present yet (run npm run build to exercise built HTML gate)");
    return;
  }

  function walkHtml(dir) {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walkHtml(full));
      else if (entry.name.endsWith(".html")) out.push(full);
    }
    return out;
  }

  const htmlFiles = walkHtml(buildAppDir).filter(
    (f) => !path.basename(f).startsWith("_")
  );
  assert.equal(
    htmlFiles.length,
    155,
    `expected 155 prerendered HTML pages, found ${htmlFiles.length}`
  );
  assert.ok(
    htmlFiles.some((f) => f.endsWith("4x4-class-c-rvs.html")),
    "expected prerendered 4x4-class-c-rvs.html in .next/server/app"
  );
  assert.ok(
    htmlFiles.some((f) => f.endsWith("garage.html")),
    "expected prerendered garage.html in .next/server/app"
  );
  for (const newGuideSlug of [
    "rent-camper-van-before-buying-or-list-on-outdoorsy-insurance-tax-math",
    "sprinter-camper-van-extended-warranty-windshield-roadside-insurance-guide",
    "aeonrv-yeti-cooler-on-wheels-best-extreme-weather-winter-camper",
    "why-remote-vans-builds-professional-off-grid-tools-not-rv-park-cruisers",
    "winnebago-arka-20z-vs-rugged-mountain-x12-x14-denali-3s-class-5-4x4",
    "why-composite-box-rvs-are-outgrowing-steel-camper-vans",
    "factory-direct-camper-van-builders-vs-rv-dealers-vs-custom-art-vans",
    "rugged-mountain-denali-3s-vs-4x4-super-c-flatbed-truck-camper",
    "camper-van-weight-distribution-gvwr-driver-side-lean-cat-scale",
    "rvia-vs-noah-custom-camper-van-insurance-financing-resale",
    "premier-camper-van-system-builders-vs-mass-market-rv-quality",
    "remote-vans-vs-winnebago-revel-vs-storyteller-mode",
    "winnebago-ekko-22a-vs-23b-price-payload-buying-guide",
    "entegra-condor-vs-accolade-xt-4x4-price-buying-guide",
    "best-camper-vans-for-remote-work-starlink-lithium-desks",
    "diesel-vs-gas-camper-van-dpf-def-mountain-passes",
    "best-compact-4x4-class-c-rvs",
    "best-sprinter-awd-camper-vans",
    "best-ram-promaster-class-b-vans",
  ]) {
    assert.ok(
      htmlFiles.some((f) => f.endsWith(`${newGuideSlug}.html`)),
      `expected prerendered blog/${newGuideSlug}.html in .next/server/app`
    );
  }
  assert.ok(
    htmlFiles.some((f) => f.endsWith("payload-calculator.html")),
    "expected prerendered systems/payload-calculator.html in .next/server/app"
  );
  assert.ok(
    htmlFiles.some((f) => f.endsWith("winnebago-ekko-22a-vs-aeonrv.html")),
    "expected prerendered compare/winnebago-ekko-22a-vs-aeonrv.html in .next/server/app"
  );
  assert.ok(
    htmlFiles.some((f) => f.endsWith("field-van-vs-sportsmobile.html")),
    "expected prerendered blog/field-van-vs-sportsmobile.html in .next/server/app"
  );
  for (const crossoverSlug of [
    "winnebago-ekko-22a",
    "winnebago-ekko-23b",
    "aeonrv",
    "tiffin-open-trail-25ao",
    "supertramp-paragon",
    "supertramp-megatron",
    "rossmonster-baja",
    "storyteller-gxv-hilt",
    "rugged-mountain-denali-3s",
    "winnebago-arka-20z",
    "rugged-mountain-x12-x14",
  ]) {
    assert.ok(
      htmlFiles.some((f) => f.endsWith(`${crossoverSlug}.html`)),
      `expected prerendered models/${crossoverSlug}.html in .next/server/app`
    );
  }
  assert.ok(
    htmlFiles.some((f) => f.endsWith("van-suspension.html")),
    "expected prerendered systems/van-suspension.html in .next/server/app"
  );
  for (const transitSlug of [
    "thor-palladium",
    "pleasure-way-ontour-22",
    "grand-design-lineage-vt",
    "entegra-expanse",
    "coachmen-beyond",
  ]) {
    assert.ok(
      htmlFiles.some((f) => f.endsWith(`${transitSlug}.html`)),
      `expected prerendered models/${transitSlug}.html in .next/server/app`
    );
  }
  assert.ok(
    htmlFiles.some((f) => f.endsWith("systems.html")),
    "expected prerendered systems.html in .next/server/app"
  );
  assert.ok(
    htmlFiles.some((f) => f.endsWith("off-grid-power-kits.html")),
    "expected prerendered systems/off-grid-power-kits.html in .next/server/app"
  );
  assert.ok(
    htmlFiles.some((f) => f.endsWith("for-sale.html")),
    "expected prerendered for-sale.html in .next/server/app"
  );
  assert.ok(
    htmlFiles.some((f) => f.endsWith("builders.html")),
    "expected prerendered builders.html in .next/server/app"
  );
  assert.ok(
    htmlFiles.some((f) => f.endsWith("yozzy-overland.html")),
    "expected prerendered builders/yozzy-overland.html in .next/server/app"
  );
  assert.ok(
    htmlFiles.some((f) => f.endsWith("sell.html")),
    "expected prerendered sell.html in .next/server/app"
  );

  const rawMdLinkRe = /\[[^\]]+\]\((?:https?:\/\/|\/)[^)]+\)/;

  for (const file of htmlFiles) {
    const rel = path.relative(buildAppDir, file);
    const html = fs.readFileSync(file, "utf8");

    // 1. Canonical link tag present & exactly 1 semantic <h1>
    assert.match(
      html,
      /<link rel="canonical" href="https:\/\/starryvan\.com[^"]*"/,
      `${rel} missing canonical link`
    );
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    assert.equal(
      h1Count,
      1,
      `${rel} expected exactly 1 <h1> element, found ${h1Count}`
    );

    // 2. Exactly 1 JSON-LD block with valid JSON and zero raw markdown inside Answer.text
    const ldMatches = [
      ...html.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
      ),
    ];
    assert.equal(
      ldMatches.length,
      1,
      `${rel} expected 1 JSON-LD script, found ${ldMatches.length}`
    );
    const parsed = JSON.parse(ldMatches[0][1]);
    assert.ok(Array.isArray(parsed["@graph"]), `${rel} missing @graph array`);

    const ids = parsed["@graph"]
      .map((n) => n["@id"])
      .filter((id) => typeof id === "string");
    assert.equal(
      ids.length,
      new Set(ids).size,
      `${rel} has duplicate @id nodes in JSON-LD @graph`
    );

    const orgNodes = parsed["@graph"].filter(
      (n) => n["@type"] === "Organization"
    );
    assert.equal(
      orgNodes.length,
      1,
      `${rel} must emit exactly 1 Organization node (#organization), found ${orgNodes.length}`
    );

    const faqNode = parsed["@graph"].find((n) => n["@type"] === "FAQPage");
    if (faqNode) {
      for (const q of faqNode.mainEntity || []) {
        assert.equal(
          rawMdLinkRe.test(q.acceptedAnswer?.text || ""),
          false,
          `${rel} leaked raw [label](url) inside FAQPage Answer.text`
        );
      }
    }

    // 3. Visible HTML text free of raw [label](url) leaks and SEO meta-jargon
    const visibleHtml = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ");

    assert.equal(
      rawMdLinkRe.test(visibleHtml),
      false,
      `${rel} leaked raw [label](url) Markdown in visible DOM`
    );
    assert.equal(
      /\*\*[^*\n]+\*\*/.test(visibleHtml),
      false,
      `${rel} leaked raw **bold** Markdown in visible DOM`
    );
    assert.equal(
      /`[^`\n]+`/.test(visibleHtml),
      false,
      `${rel} leaked raw backtick Markdown in visible DOM`
    );
    assert.equal(
      /Built for SEO|Built for AEO/i.test(visibleHtml),
      false,
      `${rel} leaked SEO/AEO jargon in visible DOM`
    );
  }
});

test("retired sprinter-vs-transit-vs-promaster slug is absent from content & llms files and permanently redirected in next.config.ts", () => {
  const postArticleRels = fs
    .readdirSync(path.join(ROOT, "src/lib/posts"))
    .filter((f) => f.endsWith(".ts"))
    .map((f) => `src/lib/posts/${f}`);

  for (const rel of [
    "src/lib/posts.ts",
    "src/lib/post-content.ts",
    ...postArticleRels,
    "src/lib/model-pages.ts",
    "public/llms.txt",
    "public/llms-full.txt",
  ]) {
    const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
    assert.equal(
      text.includes("sprinter-vs-transit-vs-promaster"),
      false,
      `Found retired slug sprinter-vs-transit-vs-promaster in ${rel}`
    );
  }

  const nextCfg = fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
  assert.ok(
    nextCfg.includes('source: "/blog/sprinter-vs-transit-vs-promaster"') &&
      nextCfg.includes('destination: "/blog/promaster-vs-sprinter-vs-transit-class-b"') &&
      nextCfg.includes("permanent: true"),
    "next.config.ts missing permanent redirect for /blog/sprinter-vs-transit-vs-promaster"
  );
  assert.ok(
    nextCfg.includes('source: "/blog/sprinter-vs-transit-vs-promaster.md"') &&
      nextCfg.includes('destination: "/blog/promaster-vs-sprinter-vs-transit-class-b.md"'),
    "next.config.ts missing permanent redirect for /blog/sprinter-vs-transit-vs-promaster.md"
  );
});

test("every article internal link, relatedSlugs entry, entity reference, and public image asset resolves cleanly", () => {
  const validRoutes = new Set([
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
  ]);
  const postSlugs = new Set(posts.map((p) => p.slug));

  let totalTableBlocks = 0;

  for (const post of posts) {
    // 1. Entity IDs in ENTITIES
    assert.ok(post.about.length >= 1, `${post.slug} must have >= 1 about entity`);
    for (const key of [...post.about, ...post.mentions]) {
      assert.ok(
        key in ENTITIES,
        `Unknown entity key "${key}" in posts.ts for ${post.slug}`
      );
    }

    // 2. Hero and optional OG image assets exist in public/
    assert.ok(
      fs.existsSync(path.join(ROOT, "public", post.image.src)),
      `Missing hero image public${post.image.src} for ${post.slug}`
    );
    if (post.image.ogSrc) {
      assert.ok(
        fs.existsSync(path.join(ROOT, "public", post.image.ogSrc)),
        `Missing OG image public${post.image.ogSrc} for ${post.slug}`
      );
    }

    const content = postContent[post.slug];
    assert.ok(content, `Missing postContent for ${post.slug}`);

    // 3. relatedSlugs resolve to real posts (and never self-reference)
    for (const rel of content.relatedSlugs) {
      assert.ok(
        postSlugs.has(rel),
        `Invalid relatedSlug "${rel}" in ${post.slug}`
      );
      assert.notEqual(
        rel,
        post.slug,
        `Self-referencing relatedSlug "${rel}" in ${post.slug}`
      );
    }

    // 4. Collect all rich-text strings and inline images
    const strings = [content.intro];
    for (const block of content.blocks) {
      if (block.type === "table") totalTableBlocks++;
      if (block.type === "image") {
        assert.ok(
          block.src && fs.existsSync(path.join(ROOT, "public", block.src)),
          `Missing inline image public${block.src} in ${post.slug}`
        );
      }
      if (block.heading) strings.push(block.heading);
      if (block.text) strings.push(block.text);
      if (block.caption) strings.push(block.caption);
      if (block.items) strings.push(...block.items);
      if (block.headers) strings.push(...block.headers);
      if (block.rows) for (const r of block.rows) strings.push(...r);
      if (block.faqs) {
        for (const f of block.faqs) strings.push(f.question, f.answer);
      }
    }

    const combined = strings.join("\n");
    for (const m of combined.matchAll(/\[[^\]]+\]\((\/[^)\s]*)\)/g)) {
      const rawHref = m[1];
      const pathname = rawHref.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
      assert.ok(
        validRoutes.has(pathname),
        `Broken internal link "${rawHref}" in blog post ${post.slug}`
      );
    }
  }

  assert.ok(
    totalTableBlocks >= 18,
    `Expected >= 18 structured table blocks across articles, found ${totalTableBlocks}`
  );

  for (const mp of modelPages) {
    for (const rel of mp.relatedSlugs) {
      assert.ok(
        postSlugs.has(rel),
        `Invalid relatedSlug "${rel}" in model page ${mp.slug}`
      );
    }
    const modelStrings = [
      mp.intro,
      ...mp.whoFor,
      mp.priceStory,
      ...mp.faqs.flatMap((f) => [f.question, f.answer]),
    ].join("\n");
    for (const m of modelStrings.matchAll(/\[[^\]]+\]\((\/[^)\s]*)\)/g)) {
      const rawHref = m[1];
      const pathname = rawHref.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
      assert.ok(
        validRoutes.has(pathname),
        `Broken internal link "${rawHref}" in model page ${mp.slug}`
      );
    }
  }
});

test("every blog post has a 100% unique cover image, founder Sprinter <= 3 posts, and VanVisualHeader cleared photos exist", () => {
  const uniqueImages = new Set(posts.map((p) => p.image.src));
  assert.equal(
    uniqueImages.size,
    posts.length,
    `Expected all ${posts.length} posts to carry 100% unique cover images, found ${uniqueImages.size}`
  );

  const founderSprinterRe =
    /^\/(?:DSC_0795\.jpeg|IMG_1329\.jpeg|IMG_2448\.jpeg)$|^\/images\/sportsmobile-interior-|^\/images\/garage-fit-test\/(?:sprinter-170|high-lift)/;
  const founderSprinterPosts = posts.filter((p) =>
    founderSprinterRe.test(p.image.src)
  );
  assert.ok(
    founderSprinterPosts.length <= 3,
    `Expected founder Sprinter photos on <= 3 posts, found ${founderSprinterPosts.length}: ${founderSprinterPosts.map((p) => p.slug).join(", ")}`
  );

  const headerSrc = fs.readFileSync(
    path.join(ROOT, "src/components/VanVisualHeader.tsx"),
    "utf8"
  );
  for (const m of headerSrc.matchAll(
    /(?:photoSrc|secondaryPhotoSrc):\s*"([^"]+)"/g
  )) {
    const assetRel = m[1];
    assert.ok(
      fs.existsSync(path.join(ROOT, "public", assetRel)),
      `Missing VanVisualHeader asset public${assetRel}`
    );
  }
});

test("all 13 navigation and core pages carry 100% unique hero images existing on disk", () => {
  const heroRoutes = [
    { rel: "src/app/page.tsx", pattern: /src="(\/DSC_0795\.jpeg)"/ },
    { rel: "src/app/garage/page.tsx", pattern: /HERO_IMG =\s*"([^"]+)"/ },
    { rel: "src/app/for-sale/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/compare/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/systems/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/systems/van-suspension/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/builders/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/market/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/blog/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/about/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/contact/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/find-my-van/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/sell/page.tsx", pattern: /imageSrc="([^"]+)"/ },
    { rel: "src/app/4x4-class-c-rvs/page.tsx", pattern: /imageSrc="([^"]+)"/ },
  ];

  const seenHeroes = new Set();
  for (const r of heroRoutes) {
    const srcText = fs.readFileSync(path.join(ROOT, r.rel), "utf8");
    const m = srcText.match(r.pattern);
    assert.ok(m, `Missing hero imageSrc in ${r.rel}`);
    const heroPath = m[1];
    assert.ok(
      fs.existsSync(path.join(ROOT, "public", heroPath)),
      `Missing hero image asset public${heroPath} referenced in ${r.rel}`
    );
    assert.equal(
      seenHeroes.has(heroPath),
      false,
      `Duplicate hero image "${heroPath}" found in ${r.rel}`
    );
    seenHeroes.add(heroPath);

    // Also verify metadata OpenGraph image exists in public/
    const ogMatch = srcText.match(/\bimage:\s*"([^"]+)"/);
    if (ogMatch) {
      assert.ok(
        fs.existsSync(path.join(ROOT, "public", ogMatch[1])),
        `Missing metadata OG image public${ogMatch[1]} in ${r.rel}`
      );
    }
  }
  assert.equal(seenHeroes.size, 14);
});

test("modelPages hub-to-spoke internal linking covers core sleeping & comparison guides with zero broken slugs", () => {
  const validSlugs = new Set(posts.map((p) => p.slug));
  const inboundCounts = new Map();

  assert.equal(modelPages.length, 37);
  for (const model of modelPages) {
    assert.ok(
      Array.isArray(model.relatedSlugs) && model.relatedSlugs.length >= 4,
      `model ${model.slug} must link to >= 4 related guides`
    );
    for (const slug of model.relatedSlugs) {
      assert.ok(
        validSlugs.has(slug),
        `model ${model.slug} references unknown relatedSlug "${slug}"`
      );
      inboundCounts.set(slug, (inboundCounts.get(slug) ?? 0) + 1);
    }
  }

  for (const requiredSpoke of [
    "class-b-vans-that-sleep-four",
    "revel-vs-travato",
    "solis-vs-sequence",
    "class-b-van-bathrooms-wet-bath-dry-bath",
    "best-class-b-vans-for-winter",
    "class-b-fresh-water-capacity-compared",
    "how-much-does-a-class-b-van-cost",
    "will-a-class-b-van-fit-in-a-garage-door-height-shop-depth",
  ]) {
    assert.ok(
      (inboundCounts.get(requiredSpoke) ?? 0) >= 1,
      `Core spoke "${requiredSpoke}" is orphaned from /models/* pages`
    );
  }
});

test("prerendered /blog/[slug] pages emit BlogPosting.citation (@type WebPage) and zero rel=nofollow on sources (when built)", (t) => {
  const blogBuildDir = path.join(ROOT, ".next/server/app/blog");
  if (!fs.existsSync(blogBuildDir)) {
    t.skip(".next/server/app/blog not present yet");
    return;
  }

  for (const post of posts) {
    const htmlPath = path.join(blogBuildDir, `${post.slug}.html`);
    assert.ok(
      fs.existsSync(htmlPath),
      `Missing prerendered blog HTML for ${post.slug}`
    );
    const html = fs.readFileSync(htmlPath, "utf8");
    const ldMatch = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
    );
    assert.ok(ldMatch, `${post.slug}.html missing JSON-LD script`);
    const parsed = JSON.parse(ldMatch[1]);
    const article = parsed["@graph"].find((n) => n["@type"] === "BlogPosting");
    assert.ok(article, `${post.slug}.html missing BlogPosting node`);
    assert.ok(
      Array.isArray(article.citation) && article.citation.length >= 2,
      `${post.slug}.html BlogPosting.citation must have >= 2 entries`
    );
    for (const c of article.citation) {
      assert.equal(
        c["@type"],
        "WebPage",
        `${post.slug}.html citation must use @type "WebPage"`
      );
      assert.match(
        c.url,
        /^https:\/\//,
        `${post.slug}.html citation URL must be https://`
      );
    }

    // Verify visible Primary Sources section has zero rel="nofollow"
    const sourcesSection = html.match(
      /id="primary-sources-heading"[\s\S]*?<\/section>/
    );
    assert.ok(
      sourcesSection,
      `${post.slug}.html missing visible Primary Sources section`
    );
    assert.equal(
      /rel="[^"]*nofollow[^"]*"/i.test(sourcesSection[0]),
      false,
      `${post.slug}.html Primary Sources links must not use rel="nofollow"`
    );
  }
});

test("zero stale legacy catalog/quiz/article counts across src/, agent.json, llms.txt, and HANDOFF.md", () => {
  const stalePhraseRe =
    /\b(?:27[- ](?:model|models|verified|rigs|dossiers)|19 Class B(?: vans)? \+ 8|81[- ](?:model|models)|112[- ](?:model|models)|8[- ]question|23 (?:owner-led )?guides|12[- ]model (?:verified|specification)|14[- ]model verified|12 Dedicated Head-to-Head|15 Dedicated Head-to-Head)\b/i;

  const checkPaths = [
    ...walkSrc(path.join(ROOT, "src")),
    path.join(ROOT, "public/agent.json"),
    path.join(ROOT, "public/llms.txt"),
    path.join(ROOT, "public/llms-full.txt"),
    path.join(ROOT, "HANDOFF.md"),
  ];

  for (const file of checkPaths) {
    const rel = path.relative(ROOT, file);
    const text = fs.readFileSync(file, "utf8");
    const match = text.match(stalePhraseRe);
    assert.equal(
      match,
      null,
      `Found stale hardcoded count phrase "${match?.[0] ?? ""}" in ${rel}`
    );
  }

  const agentJson = JSON.parse(
    fs.readFileSync(path.join(ROOT, "public/agent.json"), "utf8")
  );
  assert.ok(
    Array.isArray(agentJson.capabilities) &&
      agentJson.capabilities.some(
        (c) => c.url === "https://starryvan.com/4x4-class-c-rvs"
      ),
    "public/agent.json capabilities[] must include /4x4-class-c-rvs"
  );
});

test("data/facts/*.json maps 1-to-1 with active models, legacy color shims & dead public assets are removed, and per-article modules stay under 500 KB", () => {
  const activeFacts = fs
    .readdirSync(path.join(ROOT, "data/facts"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
  const expectedSlugs = modelPages.map((m) => m.slug).sort();
  assert.deepEqual(
    activeFacts,
    expectedSlugs,
    "data/facts/*.json must map 1-to-1 with active modelPages slugs"
  );

  const referenceFacts = fs
    .readdirSync(path.join(ROOT, "data/facts/reference"))
    .filter((f) => f.endsWith(".json"))
    .sort();
  assert.deepEqual(referenceFacts, [
    "forest-river-lucent.json",
    "sportsmobile-penthouse.json",
    "sportsmobile-sprinter.json",
  ]);

  assert.equal(fs.existsSync(path.join(ROOT, "public/logo.png")), true);
  assert.equal(
    fs.existsSync(path.join(ROOT, "public/images/logo-sv-header.png")),
    true
  );
  for (const deadRel of [
    "public/sw.js",
    "public/file.svg",
    "public/globe.svg",
    "public/next.svg",
    "public/vercel.svg",
    "public/window.svg",
    "public/images/logo-sv-lockup.png",
    "public/images/logo-sv-van.png",
    "public/images/logo-sv.png",
    "public/images/logo-swirl-full.png",
    "public/images/logo-swirl.png",
    "public/images/logo-van-star.png",
  ]) {
    assert.equal(
      fs.existsSync(path.join(ROOT, deadRel)),
      false,
      `Expected dead asset ${deadRel} to stay deleted`
    );
  }

  const legacyTokenRe =
    /(?:--color-|\b(?:bg|text|border|from|via|to|ring|divide|fill|stroke)-)(?:(?:charcoal|earth|forest|sand)-[0-9]+\b|(?:stone|sand)(?:\/|\b(?![-a-z])))/;
  for (const file of walkSrc(path.join(ROOT, "src"))) {
    const rel = path.relative(ROOT, file);
    const text = fs.readFileSync(file, "utf8");
    const match = text.match(legacyTokenRe);
    assert.equal(
      match,
      null,
      `Found legacy color token "${match?.[0] ?? ""}" in ${rel}`
    );
  }

  const postModuleFiles = fs
    .readdirSync(path.join(ROOT, "src/lib/posts"))
    .filter((f) => f.endsWith(".ts"));
  assert.equal(postModuleFiles.length, posts.length);
  for (const modFile of postModuleFiles) {
    const stat = fs.statSync(path.join(ROOT, "src/lib/posts", modFile));
    assert.ok(
      stat.size < 250_000,
      `Expected src/lib/posts/${modFile} (${stat.size} B) to stay well below Babel's 500 KB threshold`
    );
  }
});

test("cross-page factual parity: zero stale 12/14/27 pool counts in posts, zero internal links to retired /blog/sprinter-vs-transit-vs-promaster, and corporate twins share winterRating", () => {
  const stalePoolPatterns = [
    /\b(?:twelve|12|fourteen|14)\s+(?:verified|benchmarked)\s+(?:Class B\s+)?models\b/i,
    /\b(?:twelve|12)\s+models\s+we\s+track\b/i,
    /\b(?:twelve|12)\s+Class B\s+vans\s+we\s+track\b/i,
    /\b27-rig\s+pool\b/i,
    /\b27\s+verified\b/i,
  ];

  const postFiles = [
    path.join(ROOT, "src/lib/posts.ts"),
    ...fs
      .readdirSync(path.join(ROOT, "src/lib/posts"))
      .filter((f) => f.endsWith(".ts"))
      .map((f) => path.join(ROOT, "src/lib/posts", f)),
  ];

  for (const file of postFiles) {
    const rel = path.relative(ROOT, file);
    const text = fs.readFileSync(file, "utf8");
    for (const pattern of stalePoolPatterns) {
      const match = text.match(pattern);
      assert.equal(
        match,
        null,
        `Found stale pre-expansion pool-count phrase "${match?.[0] ?? ""}" in ${rel}`
      );
    }

    const staleTransitMatch = text.match(
      /\b(?:6\.1|7\.68|8\.6|10\.08|13\.8)\s*kWh\b|22'\s*5"|\b22\s+feet\s+5\s+inches\b/i
    );
    assert.equal(
      staleTransitMatch,
      null,
      `Found stale pre-ledger Ford Transit figure "${staleTransitMatch?.[0] ?? ""}" in ${rel}`
    );
  }

  function walkPublicText(dir) {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walkPublicText(full));
      else if (/\.(?:txt|md|json|html|xml|svg|js|webmanifest)$/i.test(entry.name)) {
        out.push(full);
      }
    }
    return out;
  }

  const linkCheckFiles = [
    ...walkSrc(path.join(ROOT, "src")),
    ...walkPublicText(path.join(ROOT, "public")),
  ];
  for (const file of linkCheckFiles) {
    const rel = path.relative(ROOT, file);
    const text = fs.readFileSync(file, "utf8");
    assert.equal(
      text.includes("/blog/sprinter-vs-transit-vs-promaster"),
      false,
      `Found internal link to legacy redirected slug /blog/sprinter-vs-transit-vs-promaster in ${rel}`
    );
  }

  const thorSequence = vans.find((v) => v.id === "thor-sequence");
  const thorTellaro = vans.find((v) => v.id === "thor-tellaro");
  assert.ok(thorSequence, "thor-sequence missing in src/lib/vans.ts");
  assert.ok(thorTellaro, "thor-tellaro missing in src/lib/vans.ts");
  assert.equal(
    thorSequence.winterRating,
    thorTellaro.winterRating,
    `Expected corporate twins thor-sequence ("${thorSequence.winterRating}") and thor-tellaro ("${thorTellaro.winterRating}") to share identical winterRating`
  );
  assert.equal(thorSequence.winterRating, "Extended season");
});
