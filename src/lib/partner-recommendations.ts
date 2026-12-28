/**
 * Single-Source-of-Truth Partner & Editorial Alternative Configuration.
 *
 * How Mark manages builder relationships in 30 seconds:
 * 1. `enabled: true | false` — Set to `false` to immediately remove a builder from all
 *    "Feel, Felt, Found" recommendation cards across model & article pages.
 * 2. `relationship: "editorial" | "affiliate-partner"` — Keep `"editorial"` while sending
 *    tracked UTM proof traffic (`?utm_source=starryvan.com`). Flip to `"affiliate-partner"`
 *    once a referral agreement is active to automatically enable FTC disclosure & partner CTAs.
 * 3. `DECLINED_BUILDER_REDIRECTS` — If a builder profiled at `/builders/[slug]` declines to
 *    partner, map their builder slug to an active `PartnerRosterId` here to keep their SEO
 *    page ranking on Google while routing visitors on that page to your active partner.
 */

export type PartnerRosterId =
  | "remote-vans-yozzy"
  | "sportsmobile"
  | "field-van"
  | "aeonrv"
  | "rugged-mountain"
  | "cascade-van"
  | "zephyr-van";

export type PartnerRelationship = "editorial" | "affiliate-partner";

export interface PartnerRosterEntry {
  id: PartnerRosterId;
  enabled: boolean;
  relationship: PartnerRelationship;
  name: string;
  laneBadge: string;
  locationBadge: string;
  priceBand: string;
  rviaBadge: string;
  internalHref: string;
  internalCtaLabel: string;
  externalUrl: string;
  externalLabel: string;
  whyBetterSummary: string;
}

export const PARTNER_ROSTER: Record<PartnerRosterId, PartnerRosterEntry> = {
  "remote-vans-yozzy": {
    id: "remote-vans-yozzy",
    enabled: true,
    relationship: "editorial",
    name: "Remote Vans (HQ & Yozzy Overland)",
    laneBadge: "Turnkey 51V AWD Sprinter 144",
    locationBadge: "Cincinnati, OH & Post Falls, ID",
    priceBand: "$174,900–$247,900 Direct",
    rviaBadge: "RVIA Certified · 20-Yr Loan Eligible",
    internalHref: "/models/remote-vans-oasis",
    internalCtaLabel: "Compare Remote Vans Specs",
    externalUrl: "https://www.yozzyoverland.com",
    externalLabel: "Yozzy Overland (ID/WA Dealer)",
    whyBetterSummary:
      "8.4–16.8 kWh 51V Lithionics battery power (2× a standard Revel on Friday/Oasis/Aegis), extruded aluminum cabinetry, expansion PEX-A plumbing, factory Starlink, and Van Compass 4.3 suspension on Oasis & Aegis at transparent no-haggle Direct pricing.",
  },
  sportsmobile: {
    id: "sportsmobile",
    enabled: true,
    relationship: "editorial",
    name: "Sportsmobile",
    laneBadge: "Factory-Direct Repeatable Systems",
    locationBadge: "IN · TX · AZ Factories",
    priceBand: "Custom Quoted ($185k–$265k+ Typical)",
    rviaBadge: "Factory-Direct · 60+ Yrs Proven",
    internalHref: "/blog/sportsmobile-review",
    internalCtaLabel: "Read Owner Sportsmobile Guide",
    externalUrl: "https://sportsmobile.com",
    externalLabel: "Sportsmobile.com",
    whyBetterSummary:
      "60+ years of repeatable CNC templates across Sprinter 144/170/3500 and Ford Transit AWD, PEX + brass plumbing, counterbalanced left-to-right weight distribution, Penthouse pop-top options, and direct factory service without mega-dealer waitlists.",
  },
  "field-van": {
    id: "field-van",
    enabled: true,
    relationship: "editorial",
    name: "Field Van",
    laneBadge: "West Coast System & Pop-Top Builder",
    locationBadge: "Fresno, CA & Reno, NV",
    priceBand: "Repeatable SHYFT & Custom AWD",
    rviaBadge: "RVIA on SHYFT · Factory-Direct",
    internalHref: "/blog/field-van-vs-sportsmobile",
    internalCtaLabel: "Field Van vs. Sportsmobile",
    externalUrl: "https://fieldvan.com",
    externalLabel: "FieldVan.com",
    whyBetterSummary:
      "Formerly Sportsmobile West (est. 1989): two full-scale California and Nevada manufacturing plants building repeatable Sprinter and Transit AWD layouts with heavy-duty bolted cabinetry and real multi-bay service capacity.",
  },
  aeonrv: {
    id: "aeonrv",
    enabled: true,
    relationship: "editorial",
    name: "AEONrv & AEONrv EXT",
    laneBadge: "R-15 Composite AWD Crossovers",
    locationBadge: "Reno, NV · 4–8 Wk Lead Time",
    priceBand: "$229,500 (SRW) · $239,500 (EXT DRW)",
    rviaBadge: "RVIA Certified · All-Electric",
    internalHref: "/brands/aeonrv",
    internalCtaLabel: "Compare AEONrv & EXT Specs",
    externalUrl: "https://www.aeonrv.com",
    externalLabel: "AEONrv.com",
    whyBetterSummary:
      "Wood-free R-15 composite cabins on Ford Transit AWD (serviceable at 3,000+ Ford dealers): zero propane, Van Compass 2\" lift, 59 gal water & 1,600 lb OCCC on the $229.5k SRW—or 70 gal water, 2,350 lb OCCC, 10.24 kWh Victron NG & 1,200W solar standard on the $239.5k DRW EXT.",
  },
  "rugged-mountain": {
    id: "rugged-mountain",
    enabled: true,
    relationship: "editorial",
    name: "Rugged Mountain Denali 3S / 3SC",
    laneBadge: "Class 5 4x4 Triple-Slide Flatbed",
    locationBadge: "Emmett, ID Factory-Direct",
    priceBand: "$99.4k–$117k Camper (~$200k–$245k w/ Truck)",
    rviaBadge: "RVIA Certified · 1.5\" Composite Option",
    internalHref: "/models/rugged-mountain-denali-3s",
    internalCtaLabel: "Compare Denali 3S / 3SC Specs",
    externalUrl: "https://ruggedmountaincustomrv.com",
    externalLabel: "RuggedMountainCustomRV.com",
    whyBetterSummary:
      "100% factory-direct Idaho RVIA build (no RV dealers): 206+ sq. ft. triple-slide space, 80 gal fresh / 78 gal gray / 36 gal black heated basement tanks, available zero-wood 1.5\" composite shell (3SC), and mounts on a 19,500-lb GVWR Ram 5500 or Ford F-550 4x4 serviced at any truck bay.",
  },
  "cascade-van": {
    id: "cascade-van",
    enabled: true,
    relationship: "editorial",
    name: "Cascade Van",
    laneBadge: "RVIA Semi-Custom Sprinter AWD",
    locationBadge: "Bend, OR",
    priceBand: "~$207,500 Turnkey ($88.5k+ Build-Only)",
    rviaBadge: "RVIA Certified · 20-Yr Loan Eligible",
    internalHref: "/builders/cascade-van",
    internalCtaLabel: "View Cascade Van Profile",
    externalUrl: "https://www.cascadevan.com",
    externalLabel: "CascadeVan.com",
    whyBetterSummary:
      "Bridges the custom-vs-financing gap: repeatable semi-custom Sprinter 144\" and 170\" AWD layouts in Bend, Oregon with full RVIA certification (unlocking 20-year RV loans and Agreed-Value insurance), R-10 insulation, Rixen hydronic heat, and up to 900Ah lithium.",
  },
  "zephyr-van": {
    id: "zephyr-van",
    enabled: true,
    relationship: "editorial",
    name: "Zephyr Van",
    laneBadge: "Welded-Aluminum Boutique Sprinter",
    locationBadge: "Coeur d'Alene, ID",
    priceBand: "From $189,000 Turnkey AWD",
    rviaBadge: "Direct North Idaho Craftsmanship",
    internalHref: "/builders/zephyr-van",
    internalCtaLabel: "View Zephyr Van Profile",
    externalUrl: "https://zephyrvan.com",
    externalLabel: "ZephyrVan.com",
    whyBetterSummary:
      "Powder-coated welded aluminum tube-frame cabinetry paired with alder/maple hardwood faces, quartz counters, 400Ah–660Ah Victron Smart Lithium, Nomadic A/C, Espar diesel heat, and Van Compass suspension—starting at $189,000 turnkey in Coeur d'Alene.",
  },
};

/**
 * Optional redirect map if a profiled `/builders/[slug]` shop declines to partner.
 * Leave empty while testing outbound traffic; add e.g. `"outside-van": "cascade-van"`
 * anytime you want a non-partner builder dossier to spotlight an active partner at the top.
 */
export const DECLINED_BUILDER_REDIRECTS: Partial<
  Record<string, PartnerRosterId>
> = {};

export function buildTrackedBuilderUrl(
  rawUrl: string,
  campaign: string
): string {
  try {
    const u = new URL(rawUrl);
    u.searchParams.set("utm_source", "starryvan.com");
    u.searchParams.set("utm_medium", "referral");
    u.searchParams.set(
      "utm_campaign",
      campaign.replace(/[^a-z0-9-_]/gi, "-").toLowerCase()
    );
    return u.toString();
  } catch {
    return rawUrl;
  }
}

export function getDeclinedBuilderRedirect(
  builderSlug: string
): PartnerRosterEntry | null {
  const targetId = DECLINED_BUILDER_REDIRECTS[builderSlug];
  if (!targetId) return null;
  const entry = PARTNER_ROSTER[targetId];
  return entry && entry.enabled ? entry : null;
}

export interface FeelFeltFoundPivotPlan {
  eyebrow: string;
  headline: string;
  fairCreditNote: string;
  feelFeltNarrative: string;
  foundLeadIn: string;
  recommendations: PartnerRosterEntry[];
  hasAffiliateDisclosure: boolean;
}

function resolveEnabledPicks(ids: PartnerRosterId[]): {
  recommendations: PartnerRosterEntry[];
  hasAffiliateDisclosure: boolean;
} {
  const recommendations = ids
    .map((id) => PARTNER_ROSTER[id])
    .filter((entry): entry is PartnerRosterEntry => Boolean(entry?.enabled));
  const hasAffiliateDisclosure = recommendations.some(
    (r) => r.relationship === "affiliate-partner"
  );
  return { recommendations, hasAffiliateDisclosure };
}

const SPRINTER_144_FACTORY_SLUGS = new Set([
  "winnebago-revel",
  "storyteller-overland-mode",
]);

const SPRINTER_170_TOURING_SLUGS = new Set([
  "grech-terreno",
  "airstream-interstate-24glx",
  "coachmen-galleria",
]);

const TRANSIT_AND_PROMASTER_FACTORY_SLUGS = new Set([
  "winnebago-travato",
  "winnebago-solis",
  "thor-sequence",
  "thor-tellaro",
  "coachmen-nova",
  "thor-palladium",
  "pleasure-way-ontour-22",
  "grand-design-lineage-vt",
  "entegra-expanse",
  "coachmen-beyond",
]);

const AWD_CROSSOVER_FACTORY_SLUGS = new Set([
  "winnebago-ekko-22a",
  "winnebago-ekko-23b",
  "tiffin-open-trail-25ao",
  "entegra-condor-22t",
  "entegra-condor-23s",
  "jayco-granite-ridge-22t",
]);

const SUPER_C_AND_EXPEDITION_SLUGS = new Set([
  "entegra-accolade-xt-29t",
  "jayco-seneca-xt-29t",
  "dynamax-isata-5-28ss-4x4",
  "rossmonster-baja",
  "storyteller-gxv-hilt",
  "winnebago-arka-20z",
]);

export function getFeelFeltFoundPivotForModel(
  modelSlug: string
): FeelFeltFoundPivotPlan | null {
  if (SPRINTER_144_FACTORY_SLUGS.has(modelSlug)) {
    const isRevel = modelSlug === "winnebago-revel";
    const { recommendations, hasAffiliateDisclosure } = resolveEnabledPicks([
      "remote-vans-yozzy",
      "cascade-van",
      "zephyr-van",
      "sportsmobile",
    ]);
    if (recommendations.length === 0) return null;
    return {
      eyebrow: "Before You Sign // What Experienced $190k–$230k Buyers Cross-Shop",
      headline: isRevel
        ? "Considering a Winnebago Revel? Compare 4 Repeatable & Custom Builders at the Same Real Budget."
        : "Cross-Shopping AWD Sprinter 144s? Compare Direct-Priced & Semi-Custom Alternatives.",
      fairCreditNote: isRevel
        ? "Fair credit first: if a permanent enclosed 31\"×26\" interior wet bath and negotiating 20%+ off MSRP on a local Winnebago lot tomorrow are your top priorities, the redesigned MY2026 Revel 44E (35-gal internal tank + 8.4 kWh Power MAX) legitimately checks that box."
        : "Fair credit first: Storyteller's See-Through $192,206 pricing, 37-gallon internal tank, and GrooveLounge second-row seating make the Classic MODE OG one of the strongest off-the-lot benchmarks in the Sprinter 144 class.",
      feelFeltNarrative:
        "Most $200,000+ buyers start with big showroom brands because a household RV nameplate feels like the safest bet. After spending two years van shopping personally—and watching friends deal with mass-market RV plastic plumbing fittings, rattling trim, and multi-month mega-dealer warranty queues before buying a Sportsmobile—we felt the exact same hesitation.",
      foundLeadIn:
        "What second-time owners consistently find is that for the exact same ~$189,000–$225,000 real-world outlay, repeatable system and welded-aluminum builders deliver 2× the 51V battery capacity, PEX/brass-grade plumbing, and direct shop support:",
      recommendations: recommendations.slice(0, 3),
      hasAffiliateDisclosure,
    };
  }

  if (SPRINTER_170_TOURING_SLUGS.has(modelSlug)) {
    const { recommendations, hasAffiliateDisclosure } = resolveEnabledPicks([
      "sportsmobile",
      "field-van",
      "cascade-van",
    ]);
    if (recommendations.length === 0) return null;
    return {
      eyebrow: "Before You Sign // Direct System & Semi-Custom Sprinter 170 Alternatives",
      headline:
        "Spending $220k–$310k on a Long-Wheelbase Sprinter? Compare Direct System Builders First.",
      fairCreditNote:
        "Fair credit first: luxury touring coaches like Grech RV (3-year coach warranty) and Airstream excel at quiet paved-highway cruising and plush rear-lounge seating.",
      feelFeltNarrative:
        "Many high-end buyers assume a luxury RV dealership showroom is the only place to get a finished, financeable Sprinter 170 or 3500 dually. We felt the same way until comparing how low-slung touring skirting, proprietary multiplex touchscreens, and dealer service bottlenecks hold up once pavement turns to washboard mountain gravel.",
      foundLeadIn:
        "What experienced long-wheelbase buyers find is that commissioning a repeatable system or RVIA semi-custom Sprinter 170/3500 at the same budget buys true off-grid clearance, serviceable Victron/Lithionics hardware, and direct factory accountability:",
      recommendations,
      hasAffiliateDisclosure,
    };
  }

  if (TRANSIT_AND_PROMASTER_FACTORY_SLUGS.has(modelSlug)) {
    const { recommendations, hasAffiliateDisclosure } = resolveEnabledPicks([
      "remote-vans-yozzy",
      "aeonrv",
      "sportsmobile",
    ]);
    if (recommendations.length === 0) return null;
    return {
      eyebrow: "Before You Sign // Transparent-Price System Builders in This Price Band",
      headline:
        "Shopping Factory ProMaster or Transit Vans? See What $175k–$230k Buys From System Builders.",
      fairCreditNote:
        "Fair credit first: domestic Ram ProMaster and Ford Transit Class B vans deliver easy small-town service access and lower step-in heights—and heavily discounted dealer stickers appeal to pavement-first road-trippers.",
      feelFeltNarrative:
        "First-time shoppers almost always gravitate toward Winnebago, Thor, Coachmen, or Entegra because they fill every regional RV superstore lot. Plenty of owners we talk with felt that was the simplest path—until they inspected stapled cabinet framing, small AGM or base 12V batteries that cannot run off-grid A/C, and 6-to-12-week dealer repair backlogs.",
      foundLeadIn:
        "What buyers quickly find when comparing net out-the-door numbers is that $174,900 to $229,500 puts you directly into an RVIA-certified AWD Sprinter or R-15 composite AWD Transit from a transparent direct builder:",
      recommendations,
      hasAffiliateDisclosure,
    };
  }

  if (AWD_CROSSOVER_FACTORY_SLUGS.has(modelSlug)) {
    const { recommendations, hasAffiliateDisclosure } = resolveEnabledPicks([
      "aeonrv",
      "rugged-mountain",
      "remote-vans-yozzy",
    ]);
    if (recommendations.length === 0) return null;
    return {
      eyebrow: "Before You Sign // Direct Wood-Free Composite & 4x4 Alternatives",
      headline:
        "Cross-Shopping an EKKO, Condor, or Open Trail? Compare Factory-Direct Composite & 4x4 Rigs.",
      fairCreditNote:
        "Fair credit first: AWD Class C crossovers like the Winnebago EKKO, Entegra Condor, Jayco Granite Ridge, and Tiffin Open Trail solve real Class B pain points with 50-gallon water tanks and heated rear bike garages.",
      feelFeltNarrative:
        "Shoppers outgrowing a narrow cargo van naturally feel drawn to big-brand AWD Class Cs on dealer lots. Experienced four-season owners felt the same pull—until comparing onboard propane/generator complexity, 1-to-2-year basic RV coach warranties, and $215k–$260k stickers that still lack mechanical 4WD low-range.",
      foundLeadIn:
        "Once buyers compare real street budgets (~$200k–$245k), many pivot to two factory-direct RVIA composite builders—or a 16.8 kWh 51V AWD Sprinter—with zero mega-dealer middlemen:",
      recommendations,
      hasAffiliateDisclosure,
    };
  }

  if (SUPER_C_AND_EXPEDITION_SLUGS.has(modelSlug)) {
    const { recommendations, hasAffiliateDisclosure } = resolveEnabledPicks([
      "rugged-mountain",
      "aeonrv",
      "field-van",
    ]);
    if (recommendations.length === 0) return null;
    return {
      eyebrow: "Before You Sign // Decoupled Class 5 Flatbed & Direct Composite Alternatives",
      headline:
        "Weighing a $285k–$500k+ 4x4 Super C? Check This $200k–$245k Idaho Factory-Direct Setup First.",
      fairCreditNote:
        "Fair credit first: factory 4x4 Super Cs on Ford F-550 and Ram 5500 frames offer effortless 10,000-to-12,000-lb trailer towing and cab-to-cabin walk-through convenience.",
      feelFeltNarrative:
        "Buyers needing 70–80+ gallons of heated water, residential dry-bath space, and a 19,500-lb GVWR commercial chassis often feel an integrated $300,000+ Super C motorhome is their only financeable RVIA option—until they try getting a 31-foot motorhome body onto a commercial Ford or Ram truck lift or wait months on RV slide/multiplex warranty claims.",
      foundLeadIn:
        "What veteran mountain boondockers found instead is that pairing a factory-intact Class 5 4x4 flatbed truck with an Idaho-built RVIA composite camper (or stepping into a 22-ft factory-direct R-15 composite crossover) saves $50,000+ and eliminates service finger-pointing:",
      recommendations,
      hasAffiliateDisclosure,
    };
  }

  return null;
}

const ARTICLE_PIVOT_MAP: Record<string, string> = {
  "revel-vs-travato": "winnebago-revel",
  "best-sprinter-awd-camper-vans": "winnebago-revel",
  "winnebago-boldt-review": "grech-terreno",
  "best-transit-based-class-b-vans": "grand-design-lineage-vt",
  "best-ram-promaster-class-b-vans": "winnebago-travato",
  "solis-vs-sequence": "winnebago-solis",
  "winnebago-ekko-22a-vs-23b-price-payload-buying-guide": "winnebago-ekko-22a",
  "best-compact-4x4-class-c-rvs": "winnebago-ekko-22a",
  "entegra-condor-vs-accolade-xt-4x4-price-buying-guide":
    "entegra-accolade-xt-29t",
  "best-class-b-vans-for-winter": "winnebago-ekko-22a",
  "class-b-vans-that-sleep-four": "winnebago-solis",
};

export function getFeelFeltFoundPivotForArticle(
  postSlug: string
): FeelFeltFoundPivotPlan | null {
  const mappedModel = ARTICLE_PIVOT_MAP[postSlug];
  if (!mappedModel) return null;
  return getFeelFeltFoundPivotForModel(mappedModel);
}

export function renderFeelFeltFoundMarkdown(
  plan: FeelFeltFoundPivotPlan,
  origin: string,
  campaign: string
): string[] {
  const lines: string[] = [
    `## ${plan.headline}`,
    "",
    `> ${plan.fairCreditNote}`,
    "",
    plan.feelFeltNarrative,
    "",
    plan.foundLeadIn,
    "",
  ];

  for (const rec of plan.recommendations) {
    const trackedExternal = buildTrackedBuilderUrl(rec.externalUrl, campaign);
    lines.push(
      `- **${rec.name}** (${rec.laneBadge} · ${rec.locationBadge} · **${rec.priceBand}** · ${rec.rviaBadge}): ${rec.whyBetterSummary} — [${rec.internalCtaLabel}](${origin}${rec.internalHref}) · [${rec.externalLabel}](${trackedExternal})`
    );
  }

  if (plan.hasAffiliateDisclosure) {
    lines.push(
      "",
      "*Partner disclosure: StarryVan may earn a referral fee from select partner builders if you book a build slot, at zero extra cost to you.*"
    );
  }

  lines.push("");
  return lines;
}
