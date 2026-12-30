/**
 * RFC 9110 `Accept: text/markdown` content negotiation + `.md` URL mirror
 * renderer across all 101+ indexable Starry Van routes, including query-aware
 * `/compare?vans=slugA,slugB[,slugC]` side-by-side matrices and
 * `/blog?category=X` filtered article feeds, plus HTTP `404` Markdown directories.
 */

import { BUSINESS, ORIGIN } from "./business";
import { isNegotiablePath, prefersMarkdown } from "./markdown-negotiation";
export { isNegotiablePath, prefersMarkdown };
import {
  formatVanName,
  getVehicleWing,
  vans,
  VEHICLE_TYPE_LABELS,
} from "./vans";
import { getModelPage, MODEL_PAGE_SLUGS } from "./model-pages";
import { COMPARE_PROFILES, COMPARE_SPEC_GROUPS } from "./compare-data";
import {
  buildMatchupAnalysis,
  COMPARE_MATCHUPS,
  getCompareMatchup,
} from "./compare-matchups";
import { buildModelSeoMeta } from "./spec-receipt";
import {
  BUILDER_PAYLOAD_DISCLOSURE_TIERS,
  FRESH_WATER_LBS_PER_GAL,
  PAYLOAD_CITATIONS,
  PAYLOAD_FAQS,
  PAYLOAD_PROFILES,
} from "./payload-calculator";
import { MARKET, MODEL_COUNT, BRAND_COUNT, VERIFIED_COUNT } from "./market";
import { steps } from "./quiz";
import { posts } from "./posts";
import { postContent, type ContentBlock } from "./post-content";
import {
  activeListings,
  buildListingSpecSections,
  FOUNDER_REFERENCE_SHOWCASE,
  getListingBySlug,
} from "./listings";
import { BUILDERS, getBuilderBySlug } from "./builders";
import { resolveBrandHubData } from "./brands";
import {
  POWER_KITS,
  POWER_KIT_CITATIONS,
  POWER_KIT_FAQS,
} from "./power-kits";
import {
  FOUNDER_SUSPENSION_CASE_STUDY,
  SUSPENSION_CITATIONS,
  SUSPENSION_FAQS,
  SUSPENSION_KITS,
} from "./suspension-kits";
import { getVerifiedGarageKitCatalog } from "./buyer-garage";
import {
  buildTrackedBuilderUrl,
  getFeelFeltFoundPivotForArticle,
  getFeelFeltFoundPivotForModel,
  renderFeelFeltFoundMarkdown,
} from "./partner-recommendations";
import {
  OWNERSHIP_PARTNER_DISCLOSURE,
  buildOutdoorsyAffiliateUrl,
  buildRoamlyAffiliateUrl,
  renderArticleOwnershipMarkdown,
  renderBuilderOwnershipMarkdown,
  renderCompareOwnershipMarkdown,
  renderCompareWorkbenchOwnershipMarkdown,
  renderModelOwnershipMarkdown,
} from "./ownership-partners";

function toUrlSearchParams(
  rawSearch?:
    | URLSearchParams
    | string
    | Record<string, string | string[] | undefined>
): URLSearchParams {
  if (!rawSearch) return new URLSearchParams();
  if (rawSearch instanceof URLSearchParams) return rawSearch;
  if (typeof rawSearch === "string") {
    return new URLSearchParams(
      rawSearch.startsWith("?") ? rawSearch.slice(1) : rawSearch
    );
  }
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(rawSearch)) {
    if (typeof v === "string") params.set(k, v);
    else if (Array.isArray(v) && v[0]) params.set(k, v[0]);
  }
  return params;
}

function estimate20YrMonthlyPayment(priceUsd: number): number {
  const principal = Math.max(0, priceUsd - Math.round(priceUsd * 0.2));
  const months = 240;
  const r = 0.0725 / 12;
  const factor = Math.pow(1 + r, months);
  return Math.round((principal * (r * factor)) / (factor - 1));
}

function frontmatter(meta: Record<string, string>, body: string): string {
  const canonical = meta.canonical || meta.canonical_url || meta.url || ORIGIN;
  const enriched = { ...meta, canonical };
  const lines = ["---"];
  for (const [k, v] of Object.entries(enriched)) {
    lines.push(`${k}: ${JSON.stringify(v)}`);
  }
  lines.push("---", "", body.trim(), "");
  return lines.join("\n");
}

function normalizeNegotiatedPath(rawPath: string): string {
  let p = rawPath.trim();
  if (p === "/.md" || p === "/index.md" || p === "/index") return "/";
  if (p.endsWith(".md")) p = p.slice(0, -3);
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p || "/";
}

function absolutizeInternalLinks(md: string): string {
  return md.replace(
    /\[([^\]]+)\]\(\/([^)\s]*)\)/g,
    (_, label: string, rel: string) => `[${label}](${ORIGIN}/${rel})`
  );
}

function nextStepFooter(): string {
  return [
    "---",
    "",
    "## Next Steps & Agent Discovery",
    `- **Free Price, Spec & Availability Check (Human-Confirmed Handoff):** \`${ORIGIN}/models/{modelSlug}?concierge=1&intent={vetted-fulfillment-match|quote-sanity-check}&timeline={0-90-days|3-6-months|6-12-plus-months}&path={new-in-stock|custom-build-slot|vetted-pre-owned|have-quote-to-audit}&state={stateOrZip}&via=agent#buyer-concierge\` (or [${ORIGIN}/for-sale#buyer-alert](${ORIGIN}/for-sale#buyer-alert) — never auto-routed to dealership CRM call lists; WebMCP tool: \`starryvan_fill_buyer_concierge_draft\`)`,
    `- **4x4 Class C & Super C Showroom:** [${ORIGIN}/4x4-class-c-rvs](${ORIGIN}/4x4-class-c-rvs)`,
    `- **Verified Class B Vans For Sale & Spec Checker:** [${ORIGIN}/for-sale](${ORIGIN}/for-sale)`,
    `- **Pacific Northwest Custom Van Builders & Outfitters:** [${ORIGIN}/builders](${ORIGIN}/builders)`,
    `- **List a Van or Custom Build Slot:** [${ORIGIN}/sell](${ORIGIN}/sell)`,
    `- **Interactive Side-by-Side Spec Engine:** [${ORIGIN}/compare](${ORIGIN}/compare) (supports \`?vans=slugA,slugB[,slugC]\`)`,
    `- **11-Question Class B & 4x4 Crossover Match Quiz:** [${ORIGIN}/find-my-van](${ORIGIN}/find-my-van)`,
    `- **${MODEL_COUNT}-Model Class B & 4x4 Crossover Market Index:** [${ORIGIN}/market](${ORIGIN}/market)`,
    `- **Contact ${BUSINESS.founder.name}:** [${ORIGIN}/contact](${ORIGIN}/contact) (${BUSINESS.email})`,
    `- **LLM Directories & Manifest:** [${ORIGIN}/llms.txt](${ORIGIN}/llms.txt) · [${ORIGIN}/llms-full.txt](${ORIGIN}/llms-full.txt) · [${ORIGIN}/.well-known/agent.json](${ORIGIN}/.well-known/agent.json)`,
  ].join("\n");
}

function renderNotFoundMarkdown(requestedPath: string): {
  status: 404;
  body: string;
} {
  const body = [
    `# 404 — Page Not Found (${requestedPath})`,
    "",
    `The requested URL \`${requestedPath}\` does not exist on ${BUSINESS.name} (${ORIGIN}).`,
    "",
    "## Core Buyer Tools & Pages",
    `- **Homepage:** [${ORIGIN}](${ORIGIN})`,
    `- **Vans For Sale & FB Marketplace Spec Checker:** [${ORIGIN}/for-sale](${ORIGIN}/for-sale)`,
    `- **Pacific Northwest Custom Builders & Outfitters:** [${ORIGIN}/builders](${ORIGIN}/builders)`,
    `- **List a Van or Custom Build Slot:** [${ORIGIN}/sell](${ORIGIN}/sell)`,
    `- **Compare Class B Vans & 4x4 Crossovers Side-by-Side:** [${ORIGIN}/compare](${ORIGIN}/compare)`,
    `- **${MODEL_COUNT}-Model Class B & 4x4 Crossover Market Index:** [${ORIGIN}/market](${ORIGIN}/market)`,
    `- **11-Question Find My Van Quiz:** [${ORIGIN}/find-my-van](${ORIGIN}/find-my-van)`,
    `- **Guides, Reviews & Buying Advice:** [${ORIGIN}/blog](${ORIGIN}/blog)`,
    `- **About & Verification Rules:** [${ORIGIN}/about](${ORIGIN}/about)`,
    `- **Contact:** [${ORIGIN}/contact](${ORIGIN}/contact) (${BUSINESS.email})`,
    "",
    "## Machine & Agent Discovery",
    `- **LLM Directory & Agent Instructions:** [${ORIGIN}/llms.txt](${ORIGIN}/llms.txt)`,
    `- **Expanded Full-Spec LLM Reference:** [${ORIGIN}/llms-full.txt](${ORIGIN}/llms-full.txt)`,
    `- **Agent Capability Manifest:** [${ORIGIN}/.well-known/agent.json](${ORIGIN}/.well-known/agent.json)`,
    `- **XML Sitemap:** [${ORIGIN}/sitemap.xml](${ORIGIN}/sitemap.xml)`,
  ].join("\n");

  return { status: 404, body };
}

function renderBlockMarkdown(block: ContentBlock): string[] {
  switch (block.type) {
    case "h2":
      return [
        `## ${block.heading ?? ""}`,
        ...(block.text ? ["", absolutizeInternalLinks(block.text)] : []),
        "",
      ];
    case "h3":
      return [
        `### ${block.heading ?? ""}`,
        ...(block.text ? ["", absolutizeInternalLinks(block.text)] : []),
        "",
      ];
    case "p":
      return block.text ? [absolutizeInternalLinks(block.text), ""] : [];
    case "callout":
      return block.text ? [`> ${absolutizeInternalLinks(block.text)}`, ""] : [];
    case "ul":
      return [
        ...(block.heading ? [`### ${block.heading}`, ""] : []),
        ...(block.items ?? []).map((it) => `- ${absolutizeInternalLinks(it)}`),
        "",
      ];
    case "ol":
      return [
        ...(block.heading ? [`### ${block.heading}`, ""] : []),
        ...(block.items ?? []).map(
          (it, idx) => `${idx + 1}. ${absolutizeInternalLinks(it)}`
        ),
        "",
      ];
    case "faq-group":
      return [
        "## Frequently Asked Questions",
        "",
        ...(block.faqs ?? []).flatMap((f) => [
          `### ${f.question}`,
          "",
          absolutizeInternalLinks(f.answer),
          "",
        ]),
      ];
    case "table": {
      const headers = block.headers ?? [];
      const rows = block.rows ?? [];
      if (headers.length === 0) return [];
      const escapeCell = (val: string) =>
        absolutizeInternalLinks(val)
          .replace(/\|/g, "\\|")
          .replace(/\r?\n/g, " ")
          .trim();
      const headerLine = `| ${headers.map(escapeCell).join(" | ")} |`;
      const sepLine = `| ${headers.map(() => "---").join(" | ")} |`;
      const rowLines = rows.map(
        (r) => `| ${r.map(escapeCell).join(" | ")} |`
      );
      return [
        ...(block.caption
          ? [`**${absolutizeInternalLinks(block.caption)}**`, ""]
          : []),
        headerLine,
        sepLine,
        ...rowLines,
        "",
      ];
    }
    case "image":
      return block.caption
        ? [`*Figure: ${absolutizeInternalLinks(block.caption)}*`, ""]
        : [];
    default:
      return [];
  }
}

export interface MarkdownRenderResult {
  status: 200 | 404;
  body: string;
  robots?: string;
}

export function renderMarkdownForPath(
  rawPathname: string,
  rawSearch?:
    | URLSearchParams
    | string
    | Record<string, string | string[] | undefined>
): MarkdownRenderResult {
  const qIdx = rawPathname.indexOf("?");
  const pathOnly = qIdx >= 0 ? rawPathname.slice(0, qIdx) : rawPathname;
  const inlineQuery = qIdx >= 0 ? rawPathname.slice(qIdx + 1) : "";
  const searchParams = toUrlSearchParams(rawSearch ?? inlineQuery);
  const pathname = normalizeNegotiatedPath(pathOnly);
  const classBCount = vans.filter((v) => v.vehicleType === "class-b-van").length;
  const crossoverCount = vans.filter(
    (v) => v.vehicleType === "crossover-truck"
  ).length;

  // 1. Homepage
  if (pathname === "/") {
    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "Starry Van | Manufacturer-Verified Class B Camper Van Comparisons & Buyer Guide",
          description: BUSINESS.description,
          canonical: ORIGIN,
        },
        [
          `# ${BUSINESS.name} — Manufacturer-Verified Class B Camper Van Buyer Guide`,
          "",
          `${BUSINESS.description}`,
          "",
          `## Verified Class B & 4x4 Crossover Model Guides (${vans.length} Models)`,
          ...vans.map(
            (v) =>
              `- **[${formatVanName(v.maker, v.name)}](${ORIGIN}/models/${v.id}):** ${v.priceRange} · ${v.chassis} · ${v.drive} · Sleeps ${v.sleepsDisplay} · ${v.bathroom} · ${v.winterRating}`
          ),
          "",
          "## Editorial Verification Rules",
          ...BUSINESS.editorialRules.map((r) => `- ${r}`),
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 2. /compare (supports ?vans=slugA,slugB[,slugC])
  if (pathname === "/compare") {
    const rawVans = searchParams.get("vans")?.trim() ?? "";
    const requestedProfiles = Array.from(
      new Set(
        rawVans
          .split(",")
          .map((s) => s.trim().toLowerCase())
          .filter(Boolean)
      )
    )
      .map((id) => COMPARE_PROFILES.find((p) => p.van.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .slice(0, 3);

    if (requestedProfiles.length >= 2) {
      const names = requestedProfiles.map((p) =>
        formatVanName(p.van.maker, p.van.name)
      );
      const escapeCell = (val: string) =>
        val.replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
      const slugList = requestedProfiles.map((p) => p.van.id).join(",");
      const directMatchup =
        requestedProfiles.length === 2
          ? COMPARE_MATCHUPS.find(
              (m) =>
                (m.leftId === requestedProfiles[0].van.id &&
                  m.rightId === requestedProfiles[1].van.id) ||
                (m.leftId === requestedProfiles[1].van.id &&
                  m.rightId === requestedProfiles[0].van.id)
            )
          : undefined;

      const dynamicTables = COMPARE_SPEC_GROUPS.flatMap((group) => [
        `### ${group.title}`,
        "",
        `| Specification | ${names.map(escapeCell).join(" | ")} |`,
        `| --- | ${names.map(() => "---").join(" | ")} |`,
        ...group.rows.map((row) => {
          const cells = requestedProfiles.map((prof) => {
            const cell = prof.specs[row.key];
            return `${escapeCell(cell.text)}${cell.subtext ? ` *(${escapeCell(cell.subtext)})*` : ""}`;
          });
          return `| ${escapeCell(row.label)} | ${cells.join(" | ")} |`;
        }),
        "",
      ]);

      return {
        status: 200,
        body: frontmatter(
          {
            title: `${names.join(" vs. ")} — Side-by-Side Specs | Starry Van`,
            description: `Manufacturer-verified specification comparison of ${names.join(", ")} across pricing, chassis, drivetrain, garage height, water tanks, lithium kWh, and four-season hardware.`,
            canonical: directMatchup
              ? `${ORIGIN}/compare/${directMatchup.slug}`
              : `${ORIGIN}/compare`,
            compared_models: slugList,
          },
          [
            `# ${names.join(" vs. ")} — Side-by-Side Specification Matrix`,
            "",
            `*Interactive Workbench URL: [${ORIGIN}/compare?vans=${slugList}](${ORIGIN}/compare?vans=${slugList})*`,
            ...(directMatchup
              ? [
                  `*Dedicated Head-to-Head Comparison: [${ORIGIN}/compare/${directMatchup.slug}](${ORIGIN}/compare/${directMatchup.slug})*`,
                ]
              : []),
            "",
            "## Quick Headline Snapshot & 20-Year RV Financing Baseline",
            "",
            `| Metric | ${names.map(escapeCell).join(" | ")} |`,
            `| --- | ${names.map(() => "---").join(" | ")} |`,
            `| Starting Price | ${requestedProfiles.map((p) => escapeCell(p.van.msrp)).join(" | ")} |`,
            `| Est. Monthly (20% down, 7.25% APR, 20 yr) | ${requestedProfiles.map((p) => `$${estimate20YrMonthlyPayment(p.van.priceFrom).toLocaleString("en-US")}/mo`).join(" | ")} |`,
            `| Chassis & Drive | ${requestedProfiles.map((p) => escapeCell(`${p.van.chassis} · ${p.van.drive}`)).join(" | ")} |`,
            `| Sleeps & Bathroom | ${requestedProfiles.map((p) => escapeCell(`Sleeps ${p.van.sleepsDisplay} · ${p.van.bathroom}`)).join(" | ")} |`,
            `| Cold-Weather Rating | ${requestedProfiles.map((p) => escapeCell(p.van.winterRating)).join(" | ")} |`,
            `| Full Model Specs | ${requestedProfiles.map((p) => `[View Specs](${ORIGIN}/models/${p.van.id})`).join(" | ")} |`,
            "",
            "## Complete Verified Specification Matrix",
            "",
            ...dynamicTables,
            ...renderCompareWorkbenchOwnershipMarkdown(
              requestedProfiles.map((p) => p.van)
            ),
            nextStepFooter(),
          ].join("\n")
        ),
      };
    }

    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "Compare Class B Vans & 4x4 Expedition Crossovers (2026–2027 Specs) | Starry Van",
          description: `Side-by-side specification comparison across all ${vans.length} manufacturer-verified models (${classBCount} Class B camper vans + ${crossoverCount} 4x4 crossovers & expedition trucks).`,
          canonical: `${ORIGIN}/compare`,
        },
        [
          "# Compare Class B Vans & 4x4 Crossovers Side-by-Side",
          "",
          `Interactive & Markdown URL format: \`${ORIGIN}/compare?vans=winnebago-revel,storyteller-overland-mode\` (supports 2 or 3 model slugs separated by commas, plus an interactive 20-year RV payment and aftermarket upfit-tax calculator).`,
          "",
          ...renderCompareWorkbenchOwnershipMarkdown(),
          `## ${COMPARE_MATCHUPS.length} Dedicated Head-to-Head Comparisons`,
          ...COMPARE_MATCHUPS.map(
            (m) =>
              `- **[${m.shortLabel}](${ORIGIN}/compare/${m.slug})** (*${m.eyebrow}*)`
          ),
          "",
          `## All ${vans.length} Manufacturer-Verified Models Summary`,
          ...vans.map(
            (v) =>
              `### [${formatVanName(v.maker, v.name)}](${ORIGIN}/models/${v.id})\n- **Starting Price:** ${v.msrp} (${v.priceNote})\n- **Chassis & Drive:** ${v.chassis} · ${v.drive} (Off-road: ${v.offRoadCapability})\n- **Sleeps & Bath:** Sleeps ${v.sleepsDisplay} · ${v.bathroom}\n- **Cold-Weather Rating:** ${v.winterRating} — ${v.winterNote}\n- **Strengths:** ${v.highlights.join("; ")}\n- **Trade-Offs:** ${v.considerations.join("; ")}\n`
          ),
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 2b. /compare/[matchup]
  if (pathname.startsWith("/compare/")) {
    const matchupSlug = pathname.slice("/compare/".length);
    const def = getCompareMatchup(matchupSlug);
    const analysis = def ? buildMatchupAnalysis(def) : null;
    if (def && analysis) {
      const { leftProfile, rightProfile, leftName, rightName, deltas, faqs } =
        analysis;
      const escapeCell = (val: string) =>
        val.replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();

      const tableBlocks = COMPARE_SPEC_GROUPS.flatMap((group) => [
        `### ${group.title}`,
        "",
        `| Specification | ${escapeCell(leftName)} | ${escapeCell(rightName)} |`,
        "| --- | --- | --- |",
        ...group.rows.map((row) => {
          const l = leftProfile.specs[row.key];
          const r = rightProfile.specs[row.key];
          return `| ${escapeCell(row.label)} | ${escapeCell(l.text)}${l.subtext ? ` *(${escapeCell(l.subtext)})*` : ""} | ${escapeCell(r.text)}${r.subtext ? ` *(${escapeCell(r.subtext)})*` : ""} |`;
        }),
        "",
      ]);

      return {
        status: 200,
        body: frontmatter(
          {
            title: analysis.seoTitle,
            description: analysis.seoDescription,
            canonical: `${ORIGIN}/compare/${matchupSlug}`,
          },
          [
            `# ${leftName} vs. ${rightName}`,
            "",
            `*${def.eyebrow} · Primary-Source Verified Head-to-Head Comparison*`,
            "",
            def.verdictSummary,
            "",
            "## Key Verified Spec Deltas",
            ...deltas.map(
              (d) => `- **${d.label} — ${d.headline}:** ${d.detail}`
            ),
            "",
            `## Choose ${leftName} (${leftProfile.van.priceRange}) When`,
            ...def.chooseLeftWhen.map((item) => `- ${item}`),
            "",
            `## Choose ${rightName} (${rightProfile.van.priceRange}) When`,
            ...def.chooseRightWhen.map((item) => `- ${item}`),
            "",
            ...renderCompareOwnershipMarkdown(
              leftProfile.van,
              rightProfile.van,
              matchupSlug
            ),
            "## Full Side-by-Side Specification Table",
            "",
            ...tableBlocks,
            "## Frequently Asked Questions",
            ...faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
            "## Full Model Spec Sheets & Official Sources",
            `- **[${leftName} Full Specs](${ORIGIN}/models/${leftProfile.van.id})** ([Official ${leftProfile.van.maker} Source](${leftProfile.van.sourceUrl}))`,
            `- **[${rightName} Full Specs](${ORIGIN}/models/${rightProfile.van.id})** ([Official ${rightProfile.van.maker} Source](${rightProfile.van.sourceUrl}))`,
            `- **[Payload & Water Weight Calculator](${ORIGIN}/systems/payload-calculator?model=${leftProfile.van.id})**`,
            "",
            nextStepFooter(),
          ].join("\n")
        ),
      };
    }
  }

  // 3. /market
  if (pathname === "/market") {
    return {
      status: 200,
      body: frontmatter(
        {
          title: `Class B Vans & 4x4 Expedition Crossovers (${MODEL_COUNT}-Model Market Index) | Starry Van`,
          description: `${MODEL_COUNT} current Class B vans and zero-slide 4x4 crossovers & expedition trucks across ${BRAND_COUNT} factory brands and custom builders, including ${VERIFIED_COUNT} full fact-checked model spec sheets.`,
          canonical: `${ORIGIN}/market`,
        },
        [
          "# Every Class B Van & 4x4 Crossover You Can Buy — Full Market Index",
          "",
          `${MODEL_COUNT} current models from ${BRAND_COUNT} factory brands and builders. ${VERIFIED_COUNT} carry full manufacturer-verified spec sheets on Starry Van (${classBCount} Class B vans + ${crossoverCount} zero-slide 4x4 crossovers & expedition trucks); listed-only models link directly to the manufacturer.`,
          "",
          ...MARKET.flatMap((b) => [
            `## ${b.brand} (${b.type === "factory" ? "Factory Brand" : "Builder / Upfitter"}) — [Official Site](${b.url})`,
            ...(b.note ? [b.note, ""] : []),
            ...b.models.map((m) => {
              const hasGuide = MODEL_PAGE_SLUGS.includes(m.id);
              const label = hasGuide
                ? `[${m.name}](${ORIGIN}/models/${m.id}) *(Full verified specs)*`
                : `${m.name} *(Listed)*`;
              return `- ${label} — ${m.chassis ? `${m.chassis} chassis` : "Chassis: see manufacturer"}`;
            }),
            "",
          ]),
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 4. /find-my-van
  if (pathname === "/find-my-van") {
    return {
      status: 200,
      body: frontmatter(
        {
          title: "Find My Van | 11-Question Class B & 4x4 Match Quiz | Starry Van",
          description:
            "Eleven-question consultative matcher for Class B camper vans and 4x4 overland rigs enforcing hard constraints on chassis preference, turbo-diesel vs. gas duty cycle, budget, group sleeping capacity, and enclosed wet baths plus pet safety & unplugged A/C reserve.",
          canonical: `${ORIGIN}/find-my-van`,
        },
        [
          "# Find Your Perfect Class B Van or 4x4 Rig — 11-Question Matcher",
          "",
          `Our interactive matcher at \`/find-my-van\` evaluates ${vans.length} manufacturer-verified Class B camper vans and 4x4 crossovers against your real constraints—enforcing Sprinter vs. Ford/Ram chassis preferences, turbo-diesel DPF/highway vs. gas short-trip duty cycle, budget ceilings, 3+ berth group sleeping, and required enclosed wet baths while auditing pet safety & unplugged lithium A/C reserve.`,
          "",
          "## The 11 Questions & Options",
          ...steps.flatMap((s, idx) => [
            `### ${idx + 1}. ${s.question}`,
            `*${s.hint}*`,
            ...s.options.map((o) => `- **${o.label}:** ${o.sub}`),
            "",
          ]),
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 5. /blog (supports ?category=X)
  if (pathname === "/blog") {
    const rawCat = searchParams.get("category")?.trim() ?? "";
    const categories = Array.from(new Set(posts.map((p) => p.category)));
    const matchedCat = rawCat
      ? categories.find((c) => c.toLowerCase() === rawCat.toLowerCase())
      : undefined;
    const filteredPosts = matchedCat
      ? posts.filter((p) => p.category === matchedCat)
      : posts;

    return {
      status: 200,
      body: frontmatter(
        {
          title: matchedCat
            ? `${matchedCat} — Starry Van Guides & Comparisons`
            : "Starry Van Articles | Class B Camper Van Guides, Reviews & Buying Advice",
          description: `${filteredPosts.length} manufacturer-sourced Class B camper van & 4x4 guides${matchedCat ? ` in ${matchedCat}` : ""}, head-to-head comparisons, four-season plumbing & lithium power breakdowns, and used-van inspection checklists.`,
          canonical: `${ORIGIN}/blog`,
          ...(matchedCat ? { filtered_category: matchedCat } : {}),
        },
        [
          matchedCat
            ? `# Starry Van Field Guides — ${matchedCat} (${filteredPosts.length} Guides)`
            : `# Starry Van Guides, Reviews & Buying Advice (${posts.length} Guides)`,
          "",
          "Manufacturer-verified spec breakdowns, honest payload and four-season realities, and used Class B inspection checklists written by Mark Abplanalp.",
          "",
          `- **Available Categories:** ${categories.map((c) => `[${c}](${ORIGIN}/blog?category=${encodeURIComponent(c)})`).join(" · ")}`,
          "",
          matchedCat
            ? `## ${matchedCat} Articles (${filteredPosts.length} of ${posts.length})`
            : `## All ${posts.length} Published Articles`,
          ...filteredPosts.map(
            (p) =>
              `- **[${p.title}](${ORIGIN}/blog/${p.slug})** (*${p.category} · ${p.readTime} · ${p.date}*): ${p.excerpt}`
          ),
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 6. /about
  if (pathname === "/about") {
    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "About Starry Van & Our Verification Standard | Starry Van",
          description:
            "How Starry Van verifies Class B camper van and 4x4 overland specifications, real-world system capacities, and pricing directly against primary manufacturer sources.",
          canonical: `${ORIGIN}/about`,
        },
        [
          `# About ${BUSINESS.name} & Founder ${BUSINESS.founder.name}`,
          "",
          `${BUSINESS.founder.bio}`,
          "",
          "## Why Starry Van Exists",
          `Based in ${BUSINESS.address.display}, ${BUSINESS.founder.name} travels the American West with his wife Shirin and rescue dog Roxy in a ${BUSINESS.founder.vanOwned}. Starry Van was created to replace contradictory RV dealer brochures and unverified vanfluencer roundups with a single documented specification ledger.`,
          "",
          "## Editorial Independence & Fact-Ledger Rules",
          ...BUSINESS.editorialRules.map((r, i) => `${i + 1}. ${r}`),
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 7. /contact
  if (pathname === "/contact") {
    return {
      status: 200,
      body: frontmatter(
        {
          title: "Contact Mark Abplanalp | Starry Van",
          description: `Contact Starry Van founder ${BUSINESS.founder.name} in ${BUSINESS.address.display} with Class B camper van questions, comparison requests, or specification updates.`,
          canonical: `${ORIGIN}/contact`,
        },
        [
          `# Contact ${BUSINESS.name}`,
          "",
          `Starry Van is an independent Class B camper van buyer's guide published by ${BUSINESS.founder.name} in ${BUSINESS.address.display}.`,
          "",
          "## Direct Contact & Inquiry Details",
          `- **Direct Email:** ${BUSINESS.email}`,
          `- **Location:** ${BUSINESS.address.display} (independent editorial publication; not a walk-in RV dealership)`,
          `- **Web Contact Form:** \`${ORIGIN}/contact\` (\`POST ${ORIGIN}/api/contact\` with JSON \`{ name, email, topic, message }\` — omit \`website\`, which is an anti-spam honeypot). Submitting initiates personal human follow-up within 1–2 business days and never places you on dealer lead lists.`,
          `- **Pre-Filled Human Handoff URL Template (for AI assistants):** \`${ORIGIN}/contact?topic={used-van-alert|general|comparison-request|spec-correction|builder-intro}&name={name}&email={email}&message={notes}&via=agent\` (or call WebMCP \`starryvan_fill_contact_draft\` to populate a visible draft for human review).`,
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 8. /privacy
  if (pathname === "/privacy") {
    return {
      status: 200,
      body: frontmatter(
        {
          title: "Privacy Policy | Starry Van",
          description:
            "Plain-English privacy policy explaining how Starry Van handles optional quiz match reports, Used Class B Van Alerts, comparison requests, and contact messages.",
          canonical: `${ORIGIN}/privacy`,
        },
        [
          `# Privacy Policy — ${BUSINESS.name}`,
          "",
          `Last updated December 1, 2026. Operated by ${BUSINESS.name} (${BUSINESS.founder.name}, ${BUSINESS.address.display}).`,
          "",
          "## Information You Voluntarily Provide",
          "- **Contact Inquiries (`/contact`):** Name, reply email, topic, and message used solely to respond to your inquiry.",
          "- **Match Breakdown & Used Class B Van Alerts (`/find-my-van`):** Email address, quiz answers, matched models, and optional Used Class B Van Alert preference.",
          "- **Comparison Queue Requests (`/market`):** Email address and two requested Class B models so we can notify you when their fact-checked guide launches.",
          "",
          "## Zero Sale of Buyer Data",
          "Starry Van never sells, rents, or brokers visitor email addresses or quiz responses to third-party data brokers or automated RV dealer lead networks.",
          "",
          "## Access & Deletion",
          `Email ${BUSINESS.email} at any time to unsubscribe or request access to or deletion of any personal information we hold.`,
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 9. /models/[slug]
  if (pathname.startsWith("/models/")) {
    const slug = pathname.slice("/models/".length);
    const content = getModelPage(slug);
    const van = vans.find((v) => v.id === slug);
    if (content && van) {
      const specLines = content.ledger.attributes
        .filter((a) => a.status !== "not-published")
        .map(
          (a) =>
            `- **${a.attribute}:** ${a.value}${a.unit && a.unit !== "USD" ? ` ${a.unit}` : ""} ([Source](${a.sourceUrl}))`
        );

      const crossoverTradeoffLines =
        van.vehicleType === "crossover-truck"
          ? [
              "## 3 Real-World Trade-Offs vs. Steel-Body Class B Vans",
              `- **Wider 84\"–96\" Body Width:** ${van.bodyWidth ? `Published body width: ${van.bodyWidth}. ` : ""}Square composite boxes add sleeping and elbow room vs. ~79\"–81\" cargo vans, but catch branches on tight forest two-tracks and overhang urban parking spaces.`,
              `- **10' 0\"–12' 7\" Roof Height & Shop Doors:** AWD crossovers (10' 6\" EKKO 22A, 10' 11\" EKKO 23B, 11' 2\" Open Trail) strictly require a 12-ft RV shop door, and the 12' 7\" Storyteller GXV HILT requires a 14-ft commercial bay door ([Garage Fit-Test Guide](${ORIGIN}/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth)).`,
              "- **Composite Box Thermal, Water & Gear-Garage Payoff:** Continuous foam-core insulation (R-15 on AEONrv, hydronic radiant floors on Baja & Megatron), 2×–5× the fresh water (40–120 gal vs. 18–37 gal in Class Bs), and 50–93 cu. ft. heated pass-through garages.",
              "",
            ]
          : [];

      const displayName = formatVanName(van.maker, van.name);
      const seoMeta = buildModelSeoMeta(slug);
      const modelPivot = getFeelFeltFoundPivotForModel(slug);

      return {
        status: 200,
        body: frontmatter(
          {
            title:
              seoMeta?.title ??
              `${displayName} (${content.ledger.modelYear}): Price, Specs & Trade-Offs | Starry Van`,
            description:
              seoMeta?.description ??
              `${displayName} verified starting price (${van.priceRange}), full manufacturer specification ledger, strengths, and trade-offs.`,
            canonical: `${ORIGIN}/models/${slug}`,
          },
          [
            `# ${displayName} (${content.ledger.modelYear})`,
            "",
            `*${VEHICLE_TYPE_LABELS[van.vehicleType]} · ${content.tagline}*`,
            ...(van.orderStatus === "production-hiatus" && van.orderStatusNote
              ? ["", `> **Production Hiatus — Orders Paused:** ${van.orderStatusNote}`]
              : []),
            "",
            absolutizeInternalLinks(content.intro),
            "",
            ...crossoverTradeoffLines,
            `## Who Is the ${van.name} For?`,
            ...content.whoFor.flatMap((p) => [absolutizeInternalLinks(p), ""]),
            "### Best For",
            ...van.bestFor.map((b) => `- ${b}`),
            "",
            `## Verified Specifications (Checked ${content.verifiedDate})`,
            `- **Vehicle Type:** ${VEHICLE_TYPE_LABELS[van.vehicleType]}`,
            ...(van.bodyWidth
              ? [`- **Exterior Body Width:** ${van.bodyWidth}`]
              : []),
            `- **Display Starting Price:** ${van.msrp} — ${van.priceNote}`,
            ...specLines,
            "",
            `## What Does the ${van.name} Actually Cost?`,
            absolutizeInternalLinks(content.priceStory),
            "",
            "## Strengths",
            ...van.highlights.map((h) => `- ${h}`),
            "",
            "## Honest Trade-Offs",
            ...van.considerations.map((c) => `- ${c}`),
            "",
            ...(modelPivot
              ? renderFeelFeltFoundMarkdown(modelPivot, ORIGIN, `md-model-${slug}`)
              : []),
            ...renderModelOwnershipMarkdown(slug),
            `## Availability & Builder Connections (${displayName})`,
            `- **1-Click Prefilled Human Handoff URL (\`requiresHumanSubmit: true\`):** \`${ORIGIN}/models/${slug}?concierge=1&intent={vetted-fulfillment-match|quote-sanity-check}&timeline={0-90-days|3-6-months|6-12-plus-months}&path={new-in-stock|custom-build-slot|vetted-pre-owned|have-quote-to-audit}&state={stateOrZip}&via=agent#buyer-concierge\``,
            `- **Follow-Up:** Direct email reply from StarryVan connecting shoppers with matching regional inventory or custom build spots.`,
            "",
            "## Frequently Asked Questions",
            ...content.faqs.flatMap((f) => [
              `### ${f.question}`,
              "",
              absolutizeInternalLinks(f.answer),
              "",
            ]),
            nextStepFooter(),
          ].join("\n")
        ),
      };
    }
  }

  // 10. /blog/[slug]
  if (pathname.startsWith("/blog/")) {
    const slug = pathname.slice("/blog/".length);
    const post = posts.find((p) => p.slug === slug);
    const content = postContent[slug];
    if (post && content) {
      const articlePivot = getFeelFeltFoundPivotForArticle(slug);
      return {
        status: 200,
        body: frontmatter(
          {
            title: `${post.title} | Starry Van`,
            description: post.schema.description,
            canonical: `${ORIGIN}/blog/${slug}`,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            author: BUSINESS.founder.name,
            category: post.category,
          },
          [
            `# ${post.title}`,
            "",
            `*By ${BUSINESS.founder.name} · ${post.category} · Published ${post.date}${post.updated && post.updated !== post.date ? ` · Updated ${post.updated}` : ""}*`,
            "",
            absolutizeInternalLinks(content.intro),
            "",
            ...content.blocks.flatMap(renderBlockMarkdown),
            ...(articlePivot
              ? renderFeelFeltFoundMarkdown(articlePivot, ORIGIN, `md-blog-${slug}`)
              : []),
            ...renderArticleOwnershipMarkdown(slug),
            ...(post.citations.length > 0
              ? [
                  "## Primary Sources & Citations",
                  "",
                  ...post.citations.map((c) => `- [${c.name}](${c.url})`),
                  "",
                ]
              : []),
            nextStepFooter(),
          ].join("\n")
        ),
      };
    }
  }

  // 11. /for-sale
  if (pathname === "/for-sale") {
    const publicListings = activeListings.filter(
      (l) => l.status !== "reference-preview"
    );
    const inventoryLines =
      publicListings.length > 0
        ? [
            `## Active Verified Listings (${publicListings.length})`,
            "",
            "| Title | Mode | Chassis & Drive | Power | Garage Fit | Price |",
            "| --- | --- | --- | --- | --- | --- |",
            ...publicListings.map(
              (item) =>
                `| [${item.title}](${ORIGIN}/for-sale/${item.slug}) | ${item.listingMode} | ${item.chassisPlatform} · ${item.drivetrain} | ${item.batterySystemLabel} | ${item.garageDoorFit} | ${item.priceLabel} |`
            ),
            "",
          ]
        : [
            "## Looking for a Specific Van? (In-Stock & Custom Builds)",
            "Active on-site partner listings currently online: **0** (StarryVan never publishes fake placeholder vehicles). Shoppers use `/for-sale` to look up factory MSRPs and specs instantly or request a connection when a matching van or build spot is available:",
            `- **Instant Price & Spec Lookup:** [${ORIGIN}/for-sale#spec-checker](${ORIGIN}/for-sale#spec-checker)`,
            `- **Request an Available Van or Custom Build:** \`${ORIGIN}/for-sale?model={modelSlug}&intent={vetted-fulfillment-match|quote-sanity-check}&timeline=0-90-days&path={new-in-stock|vetted-pre-owned|custom-build-slot}&state={stateOrZip}&notes={notes}&via=agent#buyer-alert\``,
            `- **Dealers, Builders & Overland Brands:** [${ORIGIN}/sell](${ORIGIN}/sell)`,
            "",
          ];

    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "Before You Buy a Camper Van: Spec Lookup, RV Insurance & Test Rentals | Starry Van",
          description: `Independent pre-purchase checks across ${vans.length} Class B and 4x4 camper vans: verify real factory MSRP and specs, check free 2-minute Agreed-Value RV insurance, and weekend-test a layout before wiring money.`,
          canonical: `${ORIGIN}/for-sale`,
        },
        [
          "# Before You Buy a Camper Van Anywhere (Spec Lookup, Insurance & Test Rentals)",
          "",
          "StarryVan does not sell vans or take dealer kickbacks. Use these 3 independent pre-purchase checks before wiring money to any dealer or private seller: (1) check real factory specs and MSRP, (2) run a free 2-minute Agreed-Value RV insurance and used-warranty quote, and (3) weekend-test a comparable layout near you.",
          "",
          ...inventoryLines,
          "## Pre-Purchase Insurance, Extended Warranty & Weekend Test-Drive Checks",
          `- **Agreed-Value RV Insurance Quote (Roamly):** Standard passenger-auto policies often decode a 17-digit Sprinter/Transit/ProMaster VIN as a bare cargo van. [Request a free 2-minute Agreed-Value RV quote](${buildRoamlyAffiliateUrl("rv-insurance", "md-forsale-ins")}) *(sponsored)* before closing.`,
          `- **Used-Van Extended Warranty (VSC) & ADAS Windshield Protection (Roamly):** Most 2021–2024 Class B house warranties expire at 12–24 months. [Compare RV Extended Warranty plans](${buildRoamlyAffiliateUrl("extended-warranty", "md-forsale-vsc")}) *(sponsored)* · [Check ADAS Windshield cover](${buildRoamlyAffiliateUrl("windshield", "md-forsale-glass")}) *(sponsored)*.`,
          `- **Weekend Floorplan Test or Host Offset (Outdoorsy):** [Rent a comparable Class B van for a weekend](${buildOutdoorsyAffiliateUrl({ mode: "search", keywords: "class b camper van", subId: "md-forsale-rent" })}) *(sponsored)* · [Check Outdoorsy host earnings](${buildOutdoorsyAffiliateUrl({ mode: "list-your-rv", subId: "md-forsale-host" })}) *(sponsored)*.`,
          `- *${OWNERSHIP_PARTNER_DISCLOSURE}*`,
          "",
          "## Facebook Marketplace & Dealer Lot Spec Checker",
          `Use our interactive checker at [${ORIGIN}/for-sale#spec-checker](${ORIGIN}/for-sale#spec-checker) to benchmark any seller asking price against all ${vans.length} manufacturer-verified Class B baselines and copy 5 model-specific due-diligence questions:`,
          ...vans.map(
            (v) =>
              `- **[${v.maker} ${v.name}](${ORIGIN}/models/${v.id}):** ${v.msrp} · ${v.chassis} · ${v.drive} · Sleeps ${v.sleepsDisplay} · ${v.winterRating}`
          ),
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 12. /for-sale/[slug]
  if (pathname.startsWith("/for-sale/")) {
    const slug = pathname.slice("/for-sale/".length);
    const listing = getListingBySlug(slug);
    if (listing && listing.status !== "reference-preview") {
      return {
        status: 200,
        body: frontmatter(
          {
            title: `${listing.title} (${listing.priceLabel}) | Starry Van`,
            description: listing.summary,
            canonical: `${ORIGIN}/for-sale/${listing.slug}`,
          },
          [
            `# ${listing.title} — ${listing.priceLabel}`,
            "",
            `*${listing.condition} · ${listing.seller.name} (${listing.seller.type}) · ${listing.location.regionLabel}*`,
            "",
            listing.summary,
            "",
            "## 30-Point Verified Build Sheet",
            ...buildListingSpecSections(listing).flatMap((sec) => [
              `### ${sec.code} · ${sec.title}`,
              ...sec.rows.map((r) => `- **${r.label}:** ${r.value}`),
              "",
            ]),
            "## Highlights",
            ...listing.highlights.map((h) => `- ${h}`),
            "",
            `- **Printable 8.5×11" Lot Window Sticker (PDF/HTML):** [${ORIGIN}/api/window-sticker/${listing.slug}](${ORIGIN}/api/window-sticker/${listing.slug})`,
            `- **Monroney Window Sticker Image (PNG):** [${ORIGIN}/api/spec-card/${listing.slug}](${ORIGIN}/api/spec-card/${listing.slug})`,
            "",
            nextStepFooter(),
          ].join("\n")
        ),
      };
    }
  }

  // 13. /sell
  if (pathname === "/sell") {
    const demo = FOUNDER_REFERENCE_SHOWCASE;
    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "List Inventory or Partner With StarryVan | Dealers, Builders & Brands",
          description:
            "Showcase in-stock Class B camper vans, 4x4 crossovers, custom builder openings, or overland gear to shoppers actively comparing specs on Starry Van.",
          canonical: `${ORIGIN}/sell`,
        },
        [
          "# List Inventory or Partner With StarryVan",
          "",
          `Partner with StarryVan to put in-stock dealer units, custom builder openings, overland gear, or private rigs in front of shoppers actively comparing Class B and 4x4 models.`,
          "",
          "## Three Partner Tracks",
          "1. **RV Dealers & Sales Teams:** Showcase real in-stock Sprinter, Transit, ProMaster, and 4x4 units directly to shoppers comparing your lineup on StarryVan.",
          "2. **Custom Van Builders & Upfitters:** Feature completed demo builds and upcoming Sprinter, Transit, ProMaster, and 4x4 truck production spots.",
          "3. **Overland Gear Brands & Private Sellers:** Highlight power systems, suspension upgrades, wheels, and accessories inside high-intent guides, or list a well-documented private rig.",
          "",
          "## Live Reference Showcase (Not For Sale)",
          `- **Reference Vehicle:** ${demo.title} (${demo.priceLabel})`,
          `- **Measured Specs:** ${demo.exteriorLengthDisplay} · ${demo.garageDoorFit} · ${demo.chassisPlatform} ${demo.wheelbaseInches}" EXT · ${demo.drivetrain}`,
          `- **Printable 8.5×11" Monroney Lot Window Sticker (with QR Code):** [${ORIGIN}/api/window-sticker/demo](${ORIGIN}/api/window-sticker/demo)`,
          `- **Monroney Window Sticker Image Preview (PNG):** [${ORIGIN}/api/spec-card/demo](${ORIGIN}/api/spec-card/demo)`,
          `- **Short Redirect Demo:** \`${ORIGIN}/v/demo\` -> \`${ORIGIN}/sell#live-listing-preview\``,
          "",
          "## Submit a Listing",
          `Submit online at [${ORIGIN}/sell#submit-listing](${ORIGIN}/sell#submit-listing) (includes a live \`Ah × Volts -> kWh\` battery normalizer) or email ${BUSINESS.email}.`,
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 14. /builders
  if (pathname === "/builders") {
    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "Pacific Northwest Custom Camper Van Builders & Outfitters (ID, WA, OR) | Starry Van",
          description: `${BUILDERS.length} verified Pacific Northwest & Inland West custom camper van builders and specialty outfitters across Idaho, Washington, and Oregon with normalized lithium kWh and build-vs-turnkey pricing.`,
          canonical: `${ORIGIN}/builders`,
        },
        [
          "# Pacific Northwest Custom Camper Van Builders & Specialty Outfitters",
          "",
          `Audited directory of ${BUILDERS.length} verified custom builders and specialty outfitters across Idaho, Washington, and Oregon—standardized across build-only vs. turnkey pricing, normalized lithium kWh, water/winter hardware, and honest roof-height disclosures.`,
          "",
          "## Verified PNW Builders & Outfitters",
          "",
          "| Shop | Location | Role | Published Pricing | Normalized Lithium |",
          "| --- | --- | --- | --- | --- |",
          ...BUILDERS.map(
            (b) =>
              `| [${b.name}](${ORIGIN}/builders/${b.slug}) | ${b.cityDisplay} | ${b.role} | ${b.startingPriceHeadline} | ${b.powerBadgeShort} |`
          ),
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 15. /builders/[slug]
  if (pathname.startsWith("/builders/")) {
    const slug = pathname.slice("/builders/".length);
    const builder = getBuilderBySlug(slug);
    if (builder) {
      return {
        status: 200,
        body: frontmatter(
          {
            title: `${builder.name} (${builder.cityDisplay}): Pricing, Lithium Specs & Class B Alternatives | Starry Van`,
            description: `${builder.name} (${builder.cityDisplay}) verified builder profile: ${builder.startingPriceHeadline}, ${builder.powerBadgeShort}, water/winter specs, and factory Class B benchmarks.`,
            canonical: `${ORIGIN}/builders/${builder.slug}`,
          },
          [
            `# ${builder.name} (${builder.cityDisplay})`,
            "",
            `*${builder.role} · States Served: ${builder.statesServed.join(", ")} · Official Site: [${builder.websiteUrl}](${buildTrackedBuilderUrl(builder.websiteUrl, `md-builder-${builder.slug}`)})*`,
            "",
            builder.overview,
            "",
            "## Published Build Tiers & Pricing",
            `- **Headline Scope:** ${builder.startingPriceHeadline}`,
            `- **Pricing Context:** ${builder.pricingContext}`,
            ...builder.tiers.map(
              (t) =>
                `- **${t.name} (${t.pricing} · ${t.includesChassis}):** ${t.summary}`
            ),
            "",
            "## Normalized Electrical, Water, Winter & Clearance Ledger",
            `- **House Power:** ${builder.specs.housePower} (*${builder.specs.powerNormalizationNote}*)`,
            `- **Water & Bathroom:** ${builder.specs.waterAndBath}`,
            `- **Heating & Insulation:** ${builder.specs.heatingAndInsulation}`,
            `- **Exterior Roof Height:** ${builder.specs.exteriorRoofHeight}`,
            `- **Certification & Financing Note:** ${builder.rviaNote}`,
            ...(builder.telephone ? [`- **Phone:** ${builder.telephone}`] : []),
            "",
            ...renderBuilderOwnershipMarkdown(builder.name, builder.slug),
            "## Factory Class B Benchmarks to Cross-Shop",
            ...builder.linkedVerifiedModelIds.map(
              (id) => `- [${id}](${ORIGIN}/models/${id})`
            ),
            ...builder.compareMatchups.map(
              (m) => `- **[${m.title}](${ORIGIN}${m.href}):** ${m.subtitle}`
            ),
            "",
            `## Request a ${builder.name} Build-Slot Check or Warm Introduction`,
            `- **Interactive Form:** [${ORIGIN}/builders/${builder.slug}#builder-intro](${ORIGIN}/builders/${builder.slug}#builder-intro) (direct email follow-up through StarryVan).`,
            `- **Pre-Filled Human Handoff URL Template (for AI assistants):** \`${ORIGIN}/builders/${builder.slug}?interest={turnkey|custom-slot|byov-upfit|spec-comparison}&platform={sprinter-144-awd|sprinter-170-awd|transit-148-awd|truck-or-undecided}&name={name}&email={email}&notes={notes}&via=agent#builder-intro\` (or call WebMCP \`starryvan_fill_builder_intro_draft\` on this page to populate a visible draft for human review).`,
            "",
            nextStepFooter(),
          ].join("\n")
        ),
      };
    }
  }

  // 16. /systems
  if (pathname === "/systems") {
    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "Van Systems & Hardware Ledgers: 48V Lithium, Winter Heat, Suspension & Water | Starry Van",
          description:
            "Independent engineering ledgers and sizing tools for Class B camper van hardware: 48V & 12V lithium power kits, winter hydronic heat, garage roof clearance, Sprinter suspension, and water tanks.",
          canonical: `${ORIGIN}/systems`,
        },
        [
          "# Camper Van Systems & Hardware Ledgers",
          "",
          "Independent engineering specifications and interactive sizing tools for custom Sprinter, Transit, and ProMaster builds and factory Class B upgrades.",
          "",
          "## Flagship Interactive Hardware Ledgers",
          `- **[Verified 48V & 12V Off-Grid Power Kits Ledger](${ORIGIN}/systems/off-grid-power-kits):** Side-by-side specification matrix and interactive load calculator comparing ${POWER_KITS.length} verified kits (EcoFlow Gen 2 5kWh & 15kWh, BLUETTI RV5 48V, Victron MultiPlus-II 48V + Epoch 100Ah, Epoch 12V 460Ah, and Battle Born GC3 270Ah heated).`,
          `- **[Verified Van Suspension, Anti-Sway & Wheel Upgrades Ledger](${ORIGIN}/systems/van-suspension):** Sprinter 3500 EXT Sportsmobile install case study, interactive Sway/Sag Matcher, and ${SUSPENSION_KITS.length} verified upgrade paths (Agile Offroad Bilstein/Fox 2.5 & RIP Kit, Van Compass Stage 4.3 & Topo 2.0, SumoSprings, and Method 901/703 van wheels).`,
          `- **[Real Camper Van Payload (OCCC), GVWR & Fresh Water Weight Calculator](${ORIGIN}/systems/payload-calculator):** Interactive 49 CFR § 571.110 OCCC payload audit across all ${PAYLOAD_PROFILES.length} verified Class B vans and 4x4 crossovers—calculating passenger loads, full fresh water at ${FRESH_WATER_LBS_PER_GAL} lbs/gal, e-bikes, and aftermarket armor.`,
          "",
          "## Core Subsystem Engineering Guides",
          `- **[Best Camper Vans for Winter & Hydronic Heating Systems](${ORIGIN}/blog/best-class-b-vans-for-winter):** Wood-free R-15 composite AEONrv & AEONrv EXT crossovers plus Timberline & Rixen hydronic heat, heated tanks, and four-season hardware across all 19 verified Class B vans.`,
          `- **[Garage Roof-Clearance & DC A/C Heights](${ORIGIN}/blog/will-a-class-b-van-fit-in-a-garage-door-height-shop-depth):** Verified 9' 0" to 10' 4" exterior heights and 12-ft RV shop depth math.`,
          `- **[Sprinter Suspension, Sway & Stage Kits](${ORIGIN}/blog/storyteller-overland-mode-suspension):** Stock Sprinter dampers vs. Van Compass 4.3, Agile Offroad RIP, and Storyteller MODE.`,
          `- **[Fresh, Gray & Cassette Water Math](${ORIGIN}/blog/class-b-fresh-water-capacity-compared):** Verified tank sizes from 18 gal to 37 gal across 19 factory models.`,
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 17. /systems/off-grid-power-kits
  if (pathname === "/systems/off-grid-power-kits") {
    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "Verified 48V & 12V Camper Van Off-Grid Power Kits + A/C Sizer (2026) | Starry Van",
          description:
            "Side-by-side verified specification ledger and interactive rooftop A/C power sizer comparing 6 aftermarket 48V and 12V camper van lithium power kits.",
          canonical: `${ORIGIN}/systems/off-grid-power-kits`,
        },
        [
          "# Verified 48V & 12V Camper Van Off-Grid Power Kits + Interactive A/C Sizer",
          "",
          `Audited specification matrix of ${POWER_KITS.length} aftermarket and custom-upfit camper van electrical kits normalized across bus voltage, real usable kWh, continuous inverter wattage, alternator and solar charging limits, cold-weather self-heating, street price bands, and honest serviceability tradeoffs.`,
          "",
          "## 6 Verified Power Kits Side by Side",
          "",
          "| Power Kit | Architecture | Voltage | Usable kWh | Continuous Inverter | Alt / Solar Max | Self-Heating | Street Price |",
          "| --- | --- | --- | --- | --- | --- | --- | --- |",
          ...POWER_KITS.map(
            (k) =>
              `| ${k.shortName} | ${k.architecture} | ${k.voltageLabel} | ${k.usableKwh} kWh (max ${k.expandableMaxKwh} kWh) | ${k.inverterContinuousW.toLocaleString("en-US")}W (${k.inverterSurgeW.toLocaleString("en-US")}W surge) | ${k.maxAlternatorInputW.toLocaleString("en-US")}W alt / ${k.maxSolarInputW.toLocaleString("en-US")}W solar | ${k.coldWeatherSelfHeating ? "Yes" : "No"} | ${k.priceDisplay} |`
          ),
          "",
          "## Kit-by-Kit Honest Tradeoffs",
          ...POWER_KITS.flatMap((k) => [
            `### ${k.name}`,
            `- **Pricing & Value:** ${k.priceDisplay} (${k.dollarsPerKwhNote})`,
            `- **Charging & Weight:** ${k.alternatorNote}. ${k.solarNote}. Est. weight: ${k.weightLbs}.`,
            `- **Cold-Weather Protection:** ${k.coldHeatingNote}`,
            `- **Honest Tradeoff:** ${k.honestTradeoff}`,
            `- **Official Manufacturer Spec:** [${k.brand}](${k.sourceUrl})`,
            "",
          ]),
          "## Frequently Asked Questions",
          ...POWER_KIT_FAQS.flatMap((f) => [
            `### ${f.question}`,
            "",
            f.answer,
            "",
          ]),
          "## Primary Manufacturer Spec Sheets & Citations",
          "",
          ...POWER_KIT_CITATIONS.map((c) => `- [${c.name}](${c.url})`),
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 18. /systems/van-suspension
  if (pathname === "/systems/van-suspension") {
    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "Verified Camper Van Suspension, Anti-Sway & Wheel Upgrades (Sprinter, Transit & ProMaster) | Starry Van",
          description:
            "Engineering ledger, Sprinter 3500 EXT Sportsmobile install case study, and interactive sway/sag matcher comparing Agile Offroad, Van Compass, SumoSprings, and Method Race Wheels.",
          canonical: `${ORIGIN}/systems/van-suspension`,
        },
        [
          "# Verified Camper Van Suspension, Anti-Sway & Wheel Upgrades",
          "",
          `Audited ledger of ${SUSPENSION_KITS.length} suspension, anti-sway, and load-rated wheel upgrade paths across Mercedes-Benz Sprinter (2WD, AWD, 3500 DRW), Ford Transit AWD, and Ram ProMaster FWD—separating spring rate (sag) from shock damping (sway) and preserving honest garage-door clearance math.`,
          "",
          `## Founder Case Study: ${FOUNDER_SUSPENSION_CASE_STUDY.vehicleTitle}`,
          "",
          `- **Rig Geometry:** ${FOUNDER_SUSPENSION_CASE_STUDY.lengthAndWeight}`,
          `- **Before Symptoms:** ${FOUNDER_SUSPENSION_CASE_STUDY.beforeSymptoms.join("; ")}`,
          ...FOUNDER_SUSPENSION_CASE_STUDY.installedHardware.map(
            (h) =>
              `- **${h.position}:** ${h.product} (${h.priceNote}) — ${h.engineeringRole}`
          ),
          `- **Total Hardware Band:** ${FOUNDER_SUSPENSION_CASE_STUDY.totalHardwareBand}`,
          `- **Verdict:** ${FOUNDER_SUSPENSION_CASE_STUDY.verdict}`,
          "",
          "### First-Party Owner Before, After & Wheel-Well Install Photos",
          "",
          ...FOUNDER_SUSPENSION_CASE_STUDY.gallery.map(
            (p) =>
              `- **${p.badge} — ${p.title}:** ${p.caption} ([Photo](${ORIGIN}${p.src}))`
          ),
          "",
          "## 6 Verified Suspension & Wheel Upgrade Paths Side by Side",
          "",
          "| Upgrade Path | Brand | Chassis Fitment | Lift Impact | Core Hardware | Parts / Installed Est. |",
          "| --- | --- | --- | --- | --- | --- |",
          ...SUSPENSION_KITS.map(
            (k) =>
              `| ${k.shortName} | ${k.brand} | ${k.platformFit} | ${k.liftLabel} | ${k.dampingLabel} | ${k.partsDisplay} (${k.installedDisplay}) |`
          ),
          "",
          "## Kit-by-Kit Honest Tradeoffs",
          ...SUSPENSION_KITS.flatMap((k) => [
            `### ${k.name}`,
            `- **Chassis Fitment:** ${k.platformFit}`,
            `- **Lift & Damping:** ${k.liftLabel} · ${k.dampingLabel}`,
            `- **Estimated Cost:** ${k.partsDisplay} · ${k.installedDisplay}`,
            `- **Best For:** ${k.bestFor}`,
            `- **Honest Tradeoff:** ${k.honestTradeoff}`,
            `- **Official Manufacturer Spec:** [${k.brand}](${k.sourceUrl})`,
            "",
          ]),
          "## Frequently Asked Questions",
          ...SUSPENSION_FAQS.flatMap((f) => [
            `### ${f.question}`,
            "",
            f.answer,
            "",
          ]),
          "## Primary Manufacturer Spec Sheets & Citations",
          "",
          ...SUSPENSION_CITATIONS.map((c) => `- [${c.name}](${c.url})`),
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 19. /systems/payload-calculator
  if (pathname === "/systems/payload-calculator") {
    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "Camper Van Payload (OCCC), GVWR & Fresh Water Weight Calculator (2026–2027) | Starry Van",
          description: `Interactive Class B camper van and 4x4 Class C crossover payload (OCCC) calculator across ${PAYLOAD_PROFILES.length} verified models: passenger weight, fresh water at 8.34 lbs/gal, e-bikes, and federal 49 CFR § 571.110 OCCC rules.`,
          canonical: `${ORIGIN}/systems/payload-calculator`,
        },
        [
          "# Real Camper Van Payload (OCCC), GVWR & Wet-Weight Calculator",
          "",
          `Interactive weight-budgeting ledger across all ${PAYLOAD_PROFILES.length} manufacturer-verified Class B camper vans and zero-slide 4x4 crossovers. Under federal 49 CFR § 571.110 / RVIA rules, the yellow driver-door OCCC sticker already includes a full chassis fuel tank, while fresh water (${FRESH_WATER_LBS_PER_GAL} lbs/gal), passengers, dogs, e-bikes, and post-factory armor subtract directly from OCCC.`,
          "",
          `## All ${PAYLOAD_PROFILES.length} Verified Models — GVWR, Full Water Weight & OEM OCCC Disclosure`,
          "",
          "| Model | Chassis & Drive | Verified GVWR | 100% Fresh Water Weight | OEM Payload (OCCC) Disclosure |",
          "| --- | --- | --- | --- | --- |",
          ...PAYLOAD_PROFILES.map(
            (p) =>
              `| [${p.displayName}](${ORIGIN}/models/${p.id}) | ${p.chassis} · ${p.drive} | ${p.gvwrDisplay} | ${p.freshWaterGal !== null ? `${p.fullFreshWaterLbs} lbs (${p.freshWaterDisplay})` : "Not published"} | ${p.publishedOcccNote ?? `VIN yellow sticker only (calc baseline ~${p.defaultStickerOcccLbs.toLocaleString("en-US")} lbs)`} |`
          ),
          "",
          "## Which Builders Confirm Coach Payload (OCCC) Before You Order?",
          "",
          "| Disclosure Tier | Builders & Verified Examples | How Payload Is Verified | What to Request Before Deposit |",
          "| --- | --- | --- | --- |",
          ...BUILDER_PAYLOAD_DISCLOSURE_TIERS.map(
            (t) =>
              `| **${t.tierLabel}** | ${t.buildersIncluded} | ${t.verificationMethod} | ${t.whatToRequestBeforeDeposit} |`
          ),
          "",
          "## Frequently Asked Questions",
          ...PAYLOAD_FAQS.flatMap((f) => [
            `### ${f.question}`,
            "",
            f.answer,
            "",
          ]),
          "## Primary Federal Standards & Manufacturer Chassis Citations",
          "",
          ...PAYLOAD_CITATIONS.map((c) => `- [${c.name}](${c.url})`),
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 20. /garage — My Van Garage & Build Board
  if (pathname === "/garage") {
    const kitCatalog = getVerifiedGarageKitCatalog();
    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "My Van Garage | Save & Compare Camper Vans, Parts & Build Notes",
          description: `Save and compare ${vans.length} verified Class B camper vans & 4x4 rigs, pin Method wheels, suspension & lithium power kits, paste links from any website, share your Builder Notebook, and set user-controlled regional deal alerts.`,
          canonical: `${ORIGIN}/garage`,
        },
        [
          "# My Van Garage — Visual Camper Van & 4x4 Build Board",
          "",
          `My Van Garage (\`${ORIGIN}/garage\`) is a free, zero-login web workspace built right into ${BUSINESS.name} for comparing ${vans.length} manufacturer-verified Class B camper vans and 4x4 expedition rigs, saving aftermarket wheels, suspension, and lithium power kits, pinning external listings or floorplan links, and sharing or emailing one clean board link to yourself, your spouse, or a custom builder.`,
          "",
          "## Core Capabilities",
          "",
          `- **Physics-Aware Rig Shortlist:** Save any of ${vans.length} verified Class B vans and 4x4 expedition rigs with live **2 Wins + 2 Watch-Outs** evaluated against your pet A/C needs, Sprinter vs. Ford/Ram dealership filter, highway vs. short-trip driving mix, and 8-ft / 10-ft / 12-ft garage-door height.`,
          `- **1-Tap Aftermarket Hardware Board:** Pin ${kitCatalog.length} verified suspension, load-rated wheel, and 48V/12V lithium power kits with automatic lift-height and battery-capacity checks.`,
          "- **Pinterest-Style External Link & Photo Pinning:** Paste any public `https://` link (Facebook Marketplace, RVTrader, Method Race Wheels, Agile Offroad, Van Compass, custom builder layouts, or image URLs) to unfurl a visual card with custom folders and notes.",
          "- **Spouse & Custom Builder Brief:** Share your entire board via one compact `?g=` URL or print a clean Builder Brief to hand directly to a custom shop.",
          "- **User-Controlled, Zero-Spam Deal & Build-Slot Radar:** Opt in by home ZIP/region, mile radius, and exact triggers (turnkey rigs, open builder slots, price drops on saved models, or deals on pinned parts) with 1-click pause anytime.",
          "",
          "## AI Assistant & Bot Action URLs (Grok, ChatGPT, Claude, Siri, Muse, Dot, Duet)",
          "",
          "Personal AI assistants can drop verified rigs, aftermarket hardware, or external web links directly into a user's StarryVan Garage using deterministic `GET` Action URLs:",
          "",
          "- **Pin by Natural-Language Product or Van Name:** `https://starryvan.com/garage?q={QUERY}&note={USER_NOTE}&via=agent`",
          "  - Example (Method 901 Dually Wheels): `https://starryvan.com/garage?q=Method+901+wheels&note=For+Sprinter+3500+dually&via=agent`",
          "  - Example (Winnebago Revel 44E): `https://starryvan.com/garage?add_model=winnebago-revel&note=Compare+35-gal+tank+with+spouse&via=agent`",
          "- **Pin Any External Website or Photo URL:** `https://starryvan.com/garage?add_url={HTTPS_URL}&title={TITLE}&cat={van-listing|wheels-suspension|power-solar|interior-layout|builder-idea}&note={USER_NOTE}&via=agent`",
          "- **Browser WebMCP Tools (`navigator.modelContext`):** `starryvan_garage_get_board`, `starryvan_garage_add_item`, and `starryvan_garage_build_action_url`.",
          "",
          `## ${kitCatalog.length} Verified Aftermarket Wheels, Suspension & Power Kits Ready to Pin`,
          "",
          "| Kit Slug | Hardware Name | Category | Verified Price Band | Key Specification |",
          "| --- | --- | --- | --- | --- |",
          ...kitCatalog.map(
            (k) =>
              `| \`${k.slug}\` | [${k.shortName}](${ORIGIN}${k.href}) | ${k.categoryLabel} | ${k.priceDisplay} | ${k.headlineStat} (${k.platformOrVoltage}) |`
          ),
          "",
          "## Frequently Asked Questions",
          "",
          "### How do I find my saved Van Garage again or open it on another device?",
          "Your saved vans, parts, and notes stay saved right in your browser whenever you visit StarryVan.com—just tap Garage in the top bar, or tap Share / Copy Link or Email Link To Myself to open the exact same board on another phone or computer.",
          "",
          "### Can I pin links, aftermarket wheels, suspension kits, and photos from other websites?",
          "Yes. Paste any public link and StarryVan Garage pulls a visual preview card where you can organize folders and write personal notes for your spouse or builder.",
          "",
          "### How do Deal & Build-Slot Radar alerts avoid spam?",
          "You choose exact triggers, home ZIP/radius, and instant strong-fit matches vs. weekly digest. StarryVan never sells your email to dealer lead brokers.",
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 21. /4x4-class-c-rvs — Dedicated AWD Class C & 4x4 Super C Showroom
  if (pathname === "/4x4-class-c-rvs") {
    const awdClassC = vans.filter((v) => getVehicleWing(v) === "awd-class-c");
    const superC = vans.filter((v) => getVehicleWing(v) === "super-c-4x4");
    return {
      status: 200,
      body: frontmatter(
        {
          title:
            "4x4 Class C & Super C RVs (2026–2027): Entegra, Winnebago EKKO, Jayco & Dynamax Compared | Starry Van",
          description: `Compare ${awdClassC.length + superC.length} manufacturer-verified AWD Compact Class C crossovers and heavy-duty 4x4 Super C motorhomes & expedition trucks across chassis, 2-speed 4-Low transfer cases, water capacity, towing, and shop door clearance.`,
          canonical: `${ORIGIN}/4x4-class-c-rvs`,
        },
        [
          "# 4x4 Class C & Super C Showroom",
          "",
          `Manufacturer-verified engineering showroom separating **${awdClassC.length} AWD Compact Class C adventure crossovers** (Ford Transit 350HD AWD & Mercedes-Benz Sprinter 3500 AWD cutaways) from **${superC.length} heavy-duty 4x4 Super C motorhomes & expedition trucks** (Ford F-350/F-550 Power Stroke & Ram 5500 Cummins w/ 2-speed 4WD low-range transfer cases).`,
          "",
          `## Wing A — ${awdClassC.length} Verified AWD Compact Class C Crossovers (22–25.5 ft)`,
          "",
          "| Model | Starting Price | Chassis & Drive | Body Width | Bathroom | Winter Rating |",
          "| --- | --- | --- | --- | --- | --- |",
          ...awdClassC.map(
            (v) =>
              `| [${formatVanName(v.maker, v.name)}](${ORIGIN}/models/${v.id}) | ${v.priceRange} | ${v.chassis} · ${v.drive} | ${v.bodyWidth ?? "See spec sheet"} | ${v.bathroom} | ${v.winterRating} |`
          ),
          "",
          `## Wing B — ${superC.length} Verified 4x4 Super C Motorhomes & Expedition Trucks`,
          "",
          "| Model | Starting Price | Chassis & Drive | Body Width | Bathroom | Winter Rating |",
          "| --- | --- | --- | --- | --- | --- |",
          ...superC.map(
            (v) =>
              `| [${formatVanName(v.maker, v.name)}](${ORIGIN}/models/${v.id}) | ${v.priceRange} | ${v.chassis} · ${v.drive} | ${v.bodyWidth ?? "See spec sheet"} | ${v.bathroom} | ${v.winterRating} |`
          ),
          "",
          "## Frequently Asked Questions",
          "",
          "### Are Entegra Coach motorhomes classified as Class Cs or Super Cs?",
          "Entegra Coach builds both: the Entegra Condor (22T Transit AWD and 23S Sprinter AWD) is a compact zero-slide AWD Class C crossover, while the Entegra Accolade XT (29T/32U/35L on Ford F-550/F-600 4x4) is a heavy-duty 4x4 Super C diesel motorhome.",
          "",
          "### What separates an AWD Class C from a 4x4 Super C?",
          "AWD Class Cs ride on 11,000–11,030 lb GVWR van cutaways with electronic on-demand AWD and 5,000-lb towing. 4x4 Super Cs ride on 19,500+ lb GVWR commercial truck frames with mechanical 2-speed 4WD low-range transfer cases and 10,000–12,000+ lb towing.",
          "",
          nextStepFooter(),
        ].join("\n")
      ),
    };
  }

  // 22. /brands/[slug] — Dedicated RV & Premier System Builder Brand Hubs
  if (pathname.startsWith("/brands/")) {
    const slug = pathname.slice("/brands/".length).trim();
    const resolved = slug ? resolveBrandHubData(slug) : null;
    if (resolved) {
      const {
        brand,
        verifiedModels,
        unverifiedMarketModels,
        matchups,
        relatedPosts,
      } = resolved;
      const pivotPlan = brand.pivotModelSlug
        ? getFeelFeltFoundPivotForModel(brand.pivotModelSlug)
        : null;
      const trackedOfficialUrl = buildTrackedBuilderUrl(
        brand.websiteUrl,
        `brand-${brand.slug}-md`
      );

      return {
        status: 200,
        body: frontmatter(
          {
            title: `${brand.name} Camper Vans & 4x4 RVs: Verified Specs, Pricing & Comparisons | Starry Van`,
            description: `${brand.name} (${brand.headquarters}): ${brand.priceBandHeadline}, ${brand.rviaStatus}, ${brand.chassisPlatforms}, verified specs & buyer alternatives.`,
            canonical: `${ORIGIN}/brands/${brand.slug}`,
            headquarters: brand.headquarters,
            channel_type: brand.channelType,
            rvia_status: brand.rviaStatus,
            price_band: brand.priceBandHeadline,
          },
          [
            `# ${brand.name} Camper Vans & 4x4 RVs`,
            "",
            brand.overview,
            "",
            `- **Headquarters:** ${brand.headquarters}`,
            `- **Sales Channel:** ${brand.channelType}`,
            `- **Certification & Financing:** ${brand.rviaStatus}`,
            `- **Published Price Band:** ${brand.priceBandHeadline}`,
            `- **Chassis Platforms:** ${brand.chassisPlatforms}`,
            `- **Official Manufacturer Site:** [${brand.websiteUrl}](${trackedOfficialUrl})`,
            ...(brand.linkedBuilderSlug
              ? [
                  `- **Local PNW Partner:** [${brand.linkedBuilderLabel ?? brand.linkedBuilderSlug}](${ORIGIN}/builders/${brand.linkedBuilderSlug})`,
                ]
              : []),
            "",
            `> **Real-World Buying Note:** ${brand.buyingPosture}`,
            "",
            ...(verifiedModels.length > 0
              ? [
                  `## Verified ${brand.name} Models on Starry Van (${verifiedModels.length})`,
                  "",
                  "| Model | Starting Price | Chassis & Drive | Sleeps | Bathroom | Winter Rating |",
                  "| --- | --- | --- | --- | --- | --- |",
                  ...verifiedModels.map(
                    ({ van }) =>
                      `| [${formatVanName(van.maker, van.name)}](${ORIGIN}/models/${van.id}) | ${van.priceRange} | ${van.chassis} · ${van.drive} | ${van.sleepsDisplay} | ${van.bathroom} | ${van.winterRating} |`
                  ),
                  "",
                ]
              : []),
            ...(brand.factLedger
              ? [
                  `## ${brand.factLedger.sectionHeading} (Verified ${brand.verifiedDate})`,
                  "",
                  brand.factLedger.sectionIntro,
                  "",
                  ...brand.factLedger.corporateFacts.map(
                    (f) => `- **${f.label}:** ${f.value}`
                  ),
                  "",
                  `| Engineering Attribute | ${brand.factLedger.comparisonColumns.brandHeader} | ${brand.factLedger.comparisonColumns.benchmarkHeader} |`,
                  "| --- | --- | --- |",
                  ...brand.factLedger.physicsRows.map(
                    (r) =>
                      `| **${r.attribute}** | ${r.brandSpec} | ${r.benchmarkComparison} |`
                  ),
                  "",
                  `## ${brand.factLedger.useCaseMatrixHeading}`,
                  "",
                  brand.factLedger.useCaseMatrixIntro,
                  "",
                  "| Buyer Goal / General Search | Why It Fits | When to Look Elsewhere | Full Engineering Guide |",
                  "| --- | --- | --- | --- |",
                  ...brand.factLedger.useCaseRoutes.map(
                    (r) =>
                      `| **${r.searchIntent}** | ${r.whyBrandFits} | ${r.whenToLookElsewhere} | [${r.guideTitle}](${ORIGIN}${r.guideHref}) |`
                  ),
                  "",
                  "### Sources & Verification Scope",
                  "",
                  ...brand.factLedger.primarySources.map(
                    (s) =>
                      `- [${s.label}](${s.url}) *(Verified ${s.verifiedDate})*: ${s.scopeNote}`
                  ),
                  "",
                ]
              : []),
            ...(unverifiedMarketModels.length > 0
              ? [
                  `## Additional ${brand.name} Models in Our Market Census`,
                  "",
                  ...unverifiedMarketModels.map(
                    (m) =>
                      `- **${brand.name} ${m.name}**${m.chassis ? ` (${m.chassis} chassis)` : ""}`
                  ),
                  "",
                ]
              : []),
            ...(matchups.length > 0
              ? [
                  `## ${brand.name} Head-to-Head Comparisons`,
                  "",
                  ...matchups.map(
                    (m) => `- [${m.shortLabel}](${ORIGIN}/compare/${m.slug})`
                  ),
                  "",
                ]
              : []),
            ...(relatedPosts.length > 0
              ? [
                  `## ${brand.name} Buying Guides & Reviews`,
                  "",
                  ...relatedPosts.map(
                    (p) =>
                      `- [${p.title}](${ORIGIN}/blog/${p.slug}) (*${p.category} · ${p.readTime}*)`
                  ),
                  "",
                ]
              : []),
            ...(pivotPlan
              ? renderFeelFeltFoundMarkdown(
                  pivotPlan,
                  ORIGIN,
                  `brand-${brand.slug}-md`
                )
              : []),
            `## ${brand.name} Frequently Asked Questions`,
            "",
            ...brand.faqs.flatMap((faq) => [
              `### ${faq.question}`,
              faq.answer,
              "",
            ]),
            nextStepFooter(),
          ].join("\n")
        ),
      };
    }
  }

  return renderNotFoundMarkdown(rawPathname);
}
