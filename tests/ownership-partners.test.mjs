import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { vans } from "../src/lib/vans.ts";
import { posts } from "../src/lib/posts.ts";
import {
  OUTDOORSY_TUNE_BASE,
  OWNERSHIP_PARTNER_DISCLOSURE,
  OWNERSHIP_SPONSORED_LINK_PROPS,
  ROAMLY_LANDING_URL_IDS,
  ROAMLY_TUNE_BASE,
  TUNE_AFFILIATE_ID,
  buildOutdoorsyAffiliateUrl,
  buildOutdoorsyTuneDirectUrl,
  buildRoamlyAffiliateUrl,
  buildRoamlyTuneDirectUrl,
  getArticleOwnershipMode,
  getModelProtectionPlan,
  getModelRentalGuidance,
} from "../src/lib/ownership-partners.ts";
import {
  classifyPartnerClickRequest,
  resolvePartnerRedirect,
} from "../src/lib/partner-bot-shield.ts";
import {
  PARTNER_CLICK_COOKIE_NAME,
  PARTNER_CLICK_COOKIE_SCOPE,
  createPartnerClickProof,
} from "../src/lib/partner-click-proof.ts";
import { renderMarkdownForPath } from "../src/lib/markdown.ts";

const ROOT = process.cwd();

function mockReq(method, ua, extraHeaders = {}) {
  const lower = Object.fromEntries(
    Object.entries({ "user-agent": ua, ...extraHeaders }).map(([k, v]) => [
      k.toLowerCase(),
      v,
    ])
  );
  return {
    method,
    headers: {
      get(name) {
        return lower[name.toLowerCase()] ?? null;
      },
    },
  };
}

test("Roamly (offer_id=28) and Outdoorsy (offer_id=2) public builders emit Bot-Shielded /go/* links while direct builders preserve aff_id=3143, official url_ids, and server-postback macros", () => {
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
    const publicUrl = buildRoamlyAffiliateUrl(product, "Model Winnebago Revel!");
    assert.equal(
      publicUrl,
      `https://starryvan.com/go/roamly?p=${encodeURIComponent(product)}&sub=model-winnebago-revel`
    );

    const directUrl = buildRoamlyTuneDirectUrl(product, "Model Winnebago Revel!");
    assert.ok(directUrl.startsWith(ROAMLY_TUNE_BASE));
    assert.ok(directUrl.includes(`&url_id=${expectedUrlId}&`));
    assert.ok(
      directUrl.includes("&source=starryvan&aff_sub=model-winnebago-revel")
    );
  }

  const hostPublic = buildOutdoorsyAffiliateUrl({
    mode: "list-your-rv",
    subId: "blog-host",
  });
  assert.equal(
    hostPublic,
    "https://starryvan.com/go/outdoorsy?m=list-your-rv&sub=blog-host"
  );
  assert.equal(
    buildOutdoorsyTuneDirectUrl({ mode: "list-your-rv", subId: "blog-host" }),
    "https://outdoorsyinc.go2cloud.org/aff_c?offer_id=2&aff_id=3143&url_id=11&source=starryvan&aff_sub=blog-host"
  );

  const generalSearchPublic = buildOutdoorsyAffiliateUrl({
    mode: "search",
    subId: "forsale-hub",
  });
  assert.equal(
    generalSearchPublic,
    "https://starryvan.com/go/outdoorsy?m=search&sub=forsale-hub"
  );
  assert.equal(
    buildOutdoorsyTuneDirectUrl({ mode: "search", subId: "forsale-hub" }),
    "https://outdoorsyinc.go2cloud.org/aff_c?offer_id=2&aff_id=3143&url_id=51&source=starryvan&aff_sub=forsale-hub"
  );

  const keywordSearchPublic = buildOutdoorsyAffiliateUrl({
    mode: "search",
    keywords: "winnebago revel",
    subId: "model-revel",
  });
  assert.equal(
    keywordSearchPublic,
    "https://starryvan.com/go/outdoorsy?m=search&kw=winnebago%20revel&sub=model-revel"
  );

  const keywordSearchDirect = buildOutdoorsyTuneDirectUrl({
    mode: "search",
    keywords: "winnebago revel",
    subId: "model-revel",
  });
  assert.ok(keywordSearchDirect.startsWith(OUTDOORSY_TUNE_BASE));
  assert.ok(keywordSearchDirect.includes("aff_sub=model-revel"));
  const parsed = new URL(keywordSearchDirect);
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

test("Bot Shield forwards real human desktop/mobile/in-app browsers to Tune and shields Tune from crawlers, AI bots, HEAD probes, and prefetches", () => {
  const humanUAs = [
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/345.0.698756432 Mobile/15E148 Safari/604.1",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22C152 [FBAN/FBIOS;FBAV/492.0.0.45.106]",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0",
  ];

  const nowSec = Math.floor(Date.now() / 1000);
  const validCookieHeader = `${PARTNER_CLICK_COOKIE_NAME}=${createPartnerClickProof(PARTNER_CLICK_COOKIE_SCOPE, nowSec)}`;

  for (const ua of humanUAs) {
    const req = mockReq("GET", ua, {
      accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "sec-fetch-site": "same-origin",
      "sec-fetch-mode": "navigate",
      "sec-fetch-dest": "document",
      "x-vercel-ip-country": "US",
      cookie: validCookieHeader,
    });
    const c = classifyPartnerClickRequest(req, { subId: "model-revel-ins" });
    assert.equal(c.isBot, false, `Expected human browser for UA: ${ua}`);

    const roamlyProof = createPartnerClickProof("model-revel-ins", nowSec);
    const roamlyRes = resolvePartnerRedirect(
      "roamly",
      new URLSearchParams(`p=rv-insurance&sub=model-revel-ins&v=${roamlyProof}`),
      mockReq("GET", ua, {
        accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "sec-fetch-site": "same-origin",
        "sec-fetch-mode": "navigate",
        "sec-fetch-dest": "document",
        "x-vercel-ip-country": "US",
      })
    );
    assert.equal(roamlyRes.isBot, false);
    assert.equal(
      roamlyRes.destinationUrl,
      "https://outdoorsyinc.go2cloud.org/aff_c?offer_id=28&aff_id=3143&url_id=28&source=starryvan&aff_sub=model-revel-ins"
    );

    const outdoorsyRes = resolvePartnerRedirect(
      "outdoorsy",
      new URLSearchParams("m=search&kw=winnebago+revel&sub=model-revel-rent"),
      req
    );
    assert.equal(outdoorsyRes.isBot, false);
    assert.ok(
      outdoorsyRes.destinationUrl.startsWith(
        "https://outdoorsyinc.go2cloud.org/aff_c?offer_id=2&aff_id=3143"
      )
    );
  }

  const botCases = [
    mockReq(
      "HEAD",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
    ),
    mockReq(
      "GET",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      { "sec-purpose": "prefetch" }
    ),
    mockReq(
      "GET",
      "Mozilla/5.0 (compatible; Meta-WebIndexer/1.1; +https://developers.facebook.com/docs/sharing/webmasters/crawler)"
    ),
    mockReq(
      "GET",
      "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)"
    ),
    mockReq(
      "GET",
      "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot"
    ),
    mockReq(
      "GET",
      "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot"
    ),
    mockReq(
      "GET",
      "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0; +Claude-User@anthropic.com)"
    ),
    mockReq("GET", "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)"),
    mockReq("GET", "Mozilla/5.0 (compatible; YandexBot/3.0; +http://yandex.com/bots)"),
    mockReq("GET", "Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)"),
    mockReq("GET", "curl/8.7.1"),
    mockReq("GET", ""),
    // Stealth proxy scraper from Singapore/Brazil with valid Chrome UA + Sec-Fetch
    mockReq(
      "GET",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      {
        accept: "text/html,application/xhtml+xml",
        "sec-fetch-site": "same-origin",
        "sec-fetch-mode": "navigate",
        "sec-fetch-dest": "document",
        "x-vercel-ip-country": "SG",
      }
    ),
    // U.S. datacenter scraper forging Referer: https://www.google.com/
    mockReq(
      "GET",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      {
        accept: "text/html,application/xhtml+xml",
        "sec-fetch-site": "none",
        "sec-fetch-mode": "navigate",
        "sec-fetch-dest": "document",
        referer: "https://www.google.com/",
        "x-vercel-ip-country": "US",
      }
    ),
    // Raw Python/Go HTTP scraper spoofing modern Chrome UA without Sec-Fetch-Mode
    mockReq(
      "GET",
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      {
        "x-vercel-ip-country": "US",
      }
    ),
    // Background CORS/script probe rather than top-level browser navigation
    mockReq(
      "GET",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      {
        accept: "*/*",
        "sec-fetch-site": "cross-site",
        "sec-fetch-mode": "cors",
        "x-vercel-ip-country": "US",
      }
    ),
    // U.S. residential proxy scraper hitting bare SSR /go/* URL with real Chrome headers but zero human click proof
    mockReq(
      "GET",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      {
        accept: "text/html,application/xhtml+xml",
        "sec-fetch-site": "same-origin",
        "sec-fetch-mode": "navigate",
        "sec-fetch-dest": "document",
        referer: "https://starryvan.com/models/winnebago-revel",
        "x-vercel-ip-country": "US",
      }
    ),
    // U.S. residential proxy scraper sending impossible Sec-Fetch-Site: none + non-empty Referer
    mockReq(
      "GET",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      {
        accept: "text/html,application/xhtml+xml",
        "sec-fetch-site": "none",
        "sec-fetch-mode": "navigate",
        "sec-fetch-dest": "document",
        referer: "https://starryvan.com/",
        "x-vercel-ip-country": "US",
        cookie: validCookieHeader,
      }
    ),
  ];

  // Verify specific Bot Shield v3 rejection reasons on U.S. proxy scraper patterns
  assert.equal(
    classifyPartnerClickRequest(botCases[botCases.length - 2], {
      subId: "model-revel-vsc",
    }).reason,
    "missing_human_click_proof"
  );
  assert.equal(
    classifyPartnerClickRequest(botCases[botCases.length - 1], {
      subId: "model-revel-vsc",
    }).reason,
    "forged_sec_fetch_referer"
  );
  // Expired proof token (> 10 minutes old) is also rejected
  const expiredProof = createPartnerClickProof("model-revel-vsc", nowSec - 900);
  assert.equal(
    classifyPartnerClickRequest(botCases[botCases.length - 2], {
      subId: "model-revel-vsc",
      proofParam: expiredProof,
      nowSec,
    }).reason,
    "missing_human_click_proof"
  );

  // Canadian human shopper and legacy iOS Safari (no Sec-Fetch-Mode) still pass cleanly with human click proof
  const canadianSafari = mockReq(
    "GET",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 15_8 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.6.6 Mobile/15E148 Safari/604.1",
    {
      accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "x-vercel-ip-country": "CA",
      cookie: validCookieHeader,
    }
  );
  assert.equal(classifyPartnerClickRequest(canadianSafari).isBot, false);

  for (const req of botCases) {
    const roamlyRes = resolvePartnerRedirect(
      "roamly",
      new URLSearchParams("p=extended-warranty&sub=model-revel-vsc"),
      req
    );
    assert.equal(roamlyRes.isBot, true);
    assert.equal(roamlyRes.destinationUrl, "https://www.roamly.com/service-plan");
    assert.ok(!roamlyRes.destinationUrl.includes("go2cloud.org"));

    const outdoorsyRes = resolvePartnerRedirect(
      "outdoorsy",
      new URLSearchParams("m=search&kw=winnebago+revel&sub=model-revel-rent"),
      req
    );
    assert.equal(outdoorsyRes.isBot, true);
    assert.equal(
      outdoorsyRes.destinationUrl,
      "https://www.outdoorsy.com/rv-search?keywords=winnebago+revel"
    );
    assert.ok(!outdoorsyRes.destinationUrl.includes("go2cloud.org"));
  }
});

test("all 37 verified models receive honest rental availability guidance and tailored Bot-Shielded Roamly protection plans", () => {
  for (const van of vans) {
    const rental = getModelRentalGuidance(van);
    const protection = getModelProtectionPlan(van, "model");
    assert.ok(rental.headline.length >= 20);
    assert.ok(rental.explanation.length >= 40);
    assert.ok(rental.searchKeywords.trim().length >= 3);
    assert.ok(
      protection.insuranceUrl.startsWith(
        "https://starryvan.com/go/roamly?p=rv-insurance&sub="
      )
    );
    assert.ok(
      protection.warrantyUrl.startsWith(
        "https://starryvan.com/go/roamly?p=extended-warranty&sub="
      )
    );
  }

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
  assert.equal(
    getArticleOwnershipMode("best-transit-based-class-b-vans"),
    "rental-and-insurance"
  );
  assert.equal(
    getArticleOwnershipMode("best-class-b-vans-for-winter"),
    "rental-and-insurance"
  );
  assert.equal(
    getArticleOwnershipMode("promaster-vs-sprinter-vs-transit-class-b"),
    "warranty-and-glass"
  );

  // Every single one of the 43 articles resolves to a valid partner mode
  for (const post of posts) {
    const mode = getArticleOwnershipMode(post.slug);
    assert.ok(
      mode === "rental-and-insurance" ||
        mode === "insurance-focus" ||
        mode === "warranty-and-glass",
      `Post ${post.slug} missing valid ownership partner mode`
    );
  }
});

test("Markdown mirrors surface Bot-Shielded /go/* links, zero raw go2cloud.org links, and FTC disclosures across models, compare workbench, matchups, builders, for-sale, and all 43 articles", () => {
  for (const route of [
    "/models/winnebago-revel",
    "/models/aeonrv",
    "/compare",
    "/compare/winnebago-revel-vs-storyteller-mode",
    "/builders/zephyr-van",
    "/for-sale",
    ...posts.map((p) => `/blog/${p.slug}`),
  ]) {
    const md = renderMarkdownForPath(route);
    assert.equal(md.status, 200);
    assert.ok(
      md.body.includes("https://starryvan.com/go/"),
      `${route} Markdown missing Bot-Shielded /go/ partner URL`
    );
    assert.ok(
      !md.body.includes("go2cloud.org"),
      `${route} Markdown leaked raw go2cloud.org URL`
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

test("built HTML leaks zero raw go2cloud.org links and every /go/* partner link carries rel='sponsored noopener noreferrer' (when built)", (t) => {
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
  const shieldAnchorRe =
    /<a\s+[^>]*href="https:\/\/starryvan\.com\/go\/(?:roamly|outdoorsy)\?[^"]*"[^>]*>/gi;

  for (const file of walkHtml(buildAppDir)) {
    const rel = path.relative(buildAppDir, file);
    const html = fs.readFileSync(file, "utf8");
    assert.ok(
      !html.includes("outdoorsyinc.go2cloud.org"),
      `${rel} leaked raw outdoorsyinc.go2cloud.org URL in built HTML`
    );
    const matches = html.match(shieldAnchorRe) ?? [];
    for (const tag of matches) {
      sponsoredLinkCount++;
      assert.match(
        tag,
        /rel="sponsored noopener noreferrer"/,
        `${rel} /go/ partner link missing rel="sponsored noopener noreferrer": ${tag}`
      );
      assert.match(
        tag,
        /target="_blank"/,
        `${rel} /go/ partner link missing target="_blank": ${tag}`
      );
    }
    if (matches.length > 0) {
      assert.ok(
        html.includes("StarryVan may earn a referral fee from Roamly or Outdoorsy"),
        `${rel} rendered /go/ partner link without visible FTC disclosure`
      );
    }
  }

  assert.ok(
    sponsoredLinkCount >= 200,
    `Expected >= 200 verified sponsored /go/ partner anchors across built HTML, found ${sponsoredLinkCount}`
  );
});
