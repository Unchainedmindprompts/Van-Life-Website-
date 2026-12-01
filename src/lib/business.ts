/**
 * Canonical single source of truth for Starry Van brand, founder,
 * editorial verification rules, contact details, and navigation topics.
 *
 * Consumed by visible JSX components, `src/lib/schema.ts`, and `src/lib/markdown.ts`
 * so human copy and machine-readable metadata never drift.
 */

export const ORIGIN = "https://starryvan.com";

export const BUSINESS = {
  name: "Starry Van",
  legalName: "Starry Van",
  alternateName: "StarryVan",
  origin: ORIGIN,
  slogan:
    "Manufacturer-verified Class B camper van comparisons, specs, and buyer guidance",
  description:
    "Starry Van is an independent Class B camper and adventure van buyer's guide founded by Mark Abplanalp in Post Falls, Idaho. Built on manufacturer-verified specification ledgers and real ownership of a 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile.",
  email: "mark@kodecite.ai",
  resendFromDefault: "Starry Van Website <inquiries@contact.kodecite.com>",
  foundingYear: "2024",
  publicAccess: false,
  address: {
    addressLocality: "Post Falls",
    addressRegion: "ID",
    postalCode: "83854",
    addressCountry: "US",
    display: "Post Falls, Idaho",
  },
  areaServed: "United States & Canada (National Class B Buyer Guide)",
  founder: {
    name: "Mark Abplanalp",
    jobTitle: "Founder & Class B Van Owner",
    location: "Post Falls, Idaho",
    vanOwned: "2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile",
    bio: "Owner of a 2013 Mercedes-Benz Sprinter 170 EXT built by Sportsmobile, based in Post Falls, Idaho. After starting in a self-converted Ford Transit work van and spending two years researching factory and custom builders, Mark built Starry Van to give Class B buyers one place where every specification is checked against manufacturer sources.",
  },
  editorialRules: [
    "Every published specification in our comparison pool traces to a manufacturer spec page, brochure, or explicitly labeled dealer sticker in our fact ledger.",
    "Where manufacturer pages and dealer sheets disagree, Starry Van publishes the manufacturer's figure and documents the conflict openly.",
    "Where a builder does not publish a figure (such as insulation R-value, exterior roof height, or base MSRP), we state that plainly rather than guessing from forums.",
    "Discontinued models (such as the Winnebago Boldt and Pleasure-Way Tofino) are excluded from the new-van comparison pool and covered specifically for used-market shoppers.",
  ],
  credit: {
    prefix: "Website by",
    name: "Kodecite",
    url: "https://www.kodecite.com/",
  },
  footerTopics: [
    { label: "Class B Buying Guides", href: "/blog?category=Buying+Guide" },
    { label: "Head-to-Head Comparisons", href: "/blog?category=Van+Comparison" },
    { label: "4x4 & Off-Road Capability", href: "/blog?category=Off-Road" },
    { label: "Owner & Builder Reviews", href: "/blog?category=Van+Review" },
    { label: "Suspension & Chassis Tech", href: "/blog?category=Tech+Deep+Dive" },
    { label: "Off-Grid Power & Systems", href: "/blog?category=Systems+%26+Gear" },
  ],
} as const;
