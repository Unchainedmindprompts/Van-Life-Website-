import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { posts } from "../src/lib/posts.ts";
import { postContent } from "../src/lib/post-content.ts";
import { modelPages } from "../src/lib/model-pages.ts";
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

test("stripInlineMarkdown cleans all FAQ answers across 23 blog posts and 12 model guides", () => {
  const rawMdLinkRe = /\[[^\]]+\]\([^)]+\)/;
  const rawBoldRe = /\*\*[^*\n]+\*\*/;

  assert.equal(posts.length, 23);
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
  }

  assert.equal(modelPages.length, 12);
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
    43,
    `expected 43 prerendered HTML pages, found ${htmlFiles.length}`
  );

  const rawMdLinkRe = /\[[^\]]+\]\((?:https?:\/\/|\/)[^)]+\)/;

  for (const file of htmlFiles) {
    const rel = path.relative(buildAppDir, file);
    const html = fs.readFileSync(file, "utf8");

    // 1. Canonical link tag present
    assert.match(
      html,
      /<link rel="canonical" href="https:\/\/starryvan\.com[^"]*"/,
      `${rel} missing canonical link`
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
      /Built for SEO|Built for AEO/i.test(visibleHtml),
      false,
      `${rel} leaked SEO/AEO jargon in visible DOM`
    );
  }
});
