# Starry Van (`https://starryvan.com`) — Engineering & Owner Handoff

## 1. Canonical Brand & Editorial Facts
All brand, founder, location (`Post Falls, Idaho`), ownership (`Mercedes-Benz Sprinter 3500 EXT Sportsmobile`), contact (`mark@starryvan.com`), editorial verification rules, and footer topic links live in **one** module:
- `src/lib/business.ts`

Both visible JSX components (`Nav`, `Footer`, `/about`, `/contact`, `/privacy`), unified JSON-LD (`src/lib/schema.ts`), and RFC 9110 Markdown negotiation (`src/lib/markdown.ts`) read from `src/lib/business.ts` so copy and machine data never drift.

## 2. Specification Ledgers, Models & Articles
- **Primary Manufacturer Fact Ledgers:** `data/facts/<slug>.json` (37 active verified model ledgers + `data/facts/reference/` research provenance ledgers)
- **37 Verified Comparison Models (19 Class B Vans + 18 4x4 Crossovers, Flatbeds & Super Cs):** `src/lib/vans.ts`, `src/lib/model-pages.ts`, and `src/lib/compare-data.ts`
- **10 Verified PNW & Idaho Custom Builders + 20 Manufacturer Brand Hubs + Single-Config Partner Pivot Roster:** `src/lib/builders.ts` (`/builders/[slug]`), `src/lib/brands.ts` (`/brands/[slug]`), and `src/lib/partner-recommendations.ts` (`PARTNER_ROSTER` controls `enabled`, `"editorial" | "affiliate-partner"` FTC status, `DECLINED_BUILDER_REDIRECTS`, and `?utm_source=starryvan.com` referral tags)
- **118-Model Class B & 4x4 Market Census:** `src/lib/market.ts`
- **11-Question Buyer Matching Engine:** `src/lib/quiz.ts` + `src/components/quiz/Quiz.tsx`
- **43 Owner-Led Guides & Comparisons + 28 Static Head-to-Head Matchup Comparisons:** `src/lib/posts.ts` + `src/lib/post-content.ts` + `src/lib/compare-matchups.ts` (rendered via `src/components/RichText.tsx` and sanitized via `src/lib/text-utils.ts` so raw `[label](url)` Markdown never leaks into HTML or JSON-LD)
- **Verified Marketplace & 1200×1200 Facebook Spec-Card Engine:** `src/lib/listings.ts` (`activeListings` + `FOUNDER_REFERENCE_SHOWCASE` + normalizers), `/for-sale` (`src/app/for-sale/page.tsx` + `MarketplaceSpecChecker.tsx` + `ForSaleDirectory.tsx`), `/for-sale/[slug]` (`src/app/for-sale/[slug]/page.tsx`), `/sell` (`src/app/sell/page.tsx` + `SellVanForm.tsx`), `/api/spec-card/[slug]` (`1200×1200` `next/og` PNG generator), and `/v/[code]` short-link redirects in `src/proxy.ts`

### How to Add a Verified Model or Article
1. Add the verified manufacturer JSON ledger under `data/facts/<slug>.json`.
2. Register the model in `src/lib/vans.ts`, `src/lib/model-pages.ts`, `src/lib/entities.ts`, and mark `verified: true` in `src/lib/market.ts` (or add a new post to `src/lib/posts.ts` and `src/lib/post-content.ts`).
3. `src/app/sitemap.ts` and `src/lib/markdown.ts` automatically pick up new entries. Update `public/llms.txt` and `public/llms-full.txt` when shipping major model additions, then run `npm test && npm run typecheck && npm run lint && npm run build`.

## 3. Forms, Validation & Delivery (`NEXT_PUBLIC_WEB3FORMS_KEY` + Resend Fallback)
- **Browser-Direct Web3Forms Transport (`src/lib/web3forms.ts`):**
  - Web3Forms' free tier blocks server-side Vercel data-center IPs (`403`) and requires `POST https://api.web3forms.com/submit` (`Content-Type: application/json`, `Accept: application/json`) directly from the visitor's browser.
  - When `NEXT_PUBLIC_WEB3FORMS_KEY` is set (linked via Vercel Shared Environment Variables), all three client forms (`src/components/ContactForm.tsx`, `src/components/quiz/Quiz.tsx`, and `src/components/CompareRequest.tsx`) validate inputs cleanly in the client, screen bots via `botcheck: ""`, and submit directly to Web3Forms with `from_name: "Starry Van Website"` and clear subject prefixes (`Starry Van Contact`, `Starry Van Quiz Match / Used Van Alert`, `Starry Van Comparison Request`).
- **Server-Side Fallback Endpoints (`src/lib/inquiry-validation.ts`):**
  - Used automatically only when `NEXT_PUBLIC_WEB3FORMS_KEY` is unset:
    - `POST /api/contact` — `/contact` general inquiries & spec update reports
    - `POST /api/subscribe` — `/find-my-van` optional match breakdown & Used Class B Van Alert sign-ups
    - `POST /api/compare-request` — `/market` unverified model comparison queue requests
- **Environment Variables (Vercel Project / Shared Settings):**
  - `NEXT_PUBLIC_WEB3FORMS_KEY` *(Primary browser-direct form transport across `/contact`, `/find-my-van`, and `/market`)*
  - `RESEND_API_KEY` *(Server-side form delivery for `/api/*`; when unset and `NEXT_PUBLIC_WEB3FORMS_KEY` is also unset, `/api/*` safely returns HTTP `503` with a direct `mailto:mark@starryvan.com` fallback—never a fake `200`)*
  - `RESEND_FROM_EMAIL` *(Optional; defaults to `Starry Van Website <inquiries@contact.kodecite.com>`)*
  - `RESEND_TO_EMAIL` *(Optional; defaults to `mark@starryvan.com`)*
  - `RESEND_AUDIENCE_ID` *(Optional; stores quiz and comparison queue contacts in Resend Audiences when using `/api/*`)*

## 4. Schema `@graph`, Agent Discovery & Verification Gates
- **Unified JSON-LD:** `src/lib/schema.ts` (`0` scripts in `src/app/layout.tsx`; `1` unified `@graph` per route with `512×512` `/logo.png`, `#organization` with `PostalAddress` + `ContactPoint`, `#website`, and `#founder`).
- **Markdown Negotiation:** `src/proxy.ts` + `src/lib/markdown.ts` + `next.config.ts` (`Accept: text/markdown` + `.md` URL mirrors + `404` Markdown directory).
- **Discovery Files:** `src/app/robots.ts`, `src/app/sitemap.ts`, `public/llms.txt`, `public/llms-full.txt`, and `public/agent.json` (rewritten at `/.well-known/agent.json`).
- **Automated Verification:** `npm test` (Node `--test` suite in `tests/*.test.mjs`), `npm run typecheck`, `npm run lint`, and `npm run build`.

## 5. Ownership & Deployment
- **Canonical Production Domain:** `https://starryvan.com` (`www.starryvan.com` redirects to `https://starryvan.com`)
- **GitHub Repository:** `Unchainedmindprompts/Van-Life-Website-` (Owner: Mark Abplanalp)
- **Hosting:** Vercel (auto-deploys production branch `claude/design-aesthetic-reference-TkZIC`)

## 6. Continued Authority & Monetization Build Plan (Standing Rules)
1. **First-Principles AI Trust & Outbound Corroboration:**
   - AI retrieval engines (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-User`, `Google AI`) optimize against hallucination liability. Every new guide and ledger must pair explicit entity `@id`s (`src/lib/entities.ts`), `sameAs` Knowledge Graph anchors (Wikidata, Wikipedia, official OEM URLs), dated primary citations (`.gov` building science like `energy.gov`, `49 CFR § 571.110`, `NFPA 1192`, and dated OEM spec PDFs with zero `rel="nofollow"`), and honest *"When to Look Elsewhere"* / *"Not published by manufacturer"* boundaries.
2. **Canonical Brand Fact Ledgers (`BrandFactLedger` on `/brands/[slug]`):**
   - Use the typed `factLedger` field in `src/lib/brands.ts` (live reference: `/brands/aeonrv`) to publish deep, non-menu, non-blog master engineering & physics reference tables with `CollectionPage.significantLink`, `citation`, `mentions`, and 100% GFM Markdown mirror parity—bridging factory-direct leaders into unbranded category searches without template slug hacks or shared `@id` drift.
3. **4-Slot Roundup Placement for Unbranded Category Wins (e.g., `"Best Camper Vans for Winter"`):**
   - Place priority engineering winners (such as AEONrv's R-15 composite crossovers for sub-zero winter and extreme heat) across all four extraction slots of general category guides: (1) `<title>` / `<h1>` (`2026–2027`) + Paragraph-1 `intro`, (2) Row #1 of Table 1 right below `intro`, (3) Dedicated top `<h2>`/`<h3>` physics & incumbent comparison section, and (4) `FAQPage` Questions #1 & #2—paired with aligned internal anchor text and `ARTICLE_PIVOT_MAP` in `src/lib/partner-recommendations.ts`.
4. **Editorial Voice, Two-Stage Neon Prompts & Standing Guardrails:**
   - **Voice:** Warm, consultative first-person American English (`"I / me / my"`), grounded in 30+ years of consultative high-ticket sales and real Sprinter 3500 Sportsmobile ownership (`BuyerConciergeCard.tsx`: `"Have a Question Before You Buy?"`—never dealer call lists, and never use banned clichés like `"gut-check"`, `"sanity-check"`, `"dossier"`, `"atelier"`, or `"X-ray"`).
   - **Long-Form Editorial Workflow:** Draft new first-person feature articles via Two-Stage Master Prompts (Stage 1 human draft review → Stage 2 repo wiring, schema, tests, deploy, and `npm run indexnow`).
   - **Sitemap & Indexing Rule:** `src/app/sitemap.ts` derives `lastModified` dynamically from `posts`, `modelPages`, `BRAND_HUBS`, and `BUILDERS`. **Never** manually resubmit `sitemap.xml` in Google Search Console (causes multi-day ranking dips); use single-URL GSC Inspection + `npm run indexnow`.
   - **Photo Card Safety:** Never convert a `VanVisualHeader.tsx` blueprint ID to `kind: "photo"` without first verifying no custom builder in `src/lib/builders.ts` borrows that `visualModelId`.
5. **Monetization & Category-Kingmaker Leverage:**
   - Monetize cleanly without display-ad clutter through: (a) authorized factory-direct & boutique builder referral / buyer-intro partnerships (`PARTNER_ROSTER` in `src/lib/partner-recommendations.ts`, e.g., AEONrv's `$2,000` buyer discount / `$1,000+` W-9 referrer framework, Remote Vans / Yozzy Overland, Field Van, Rugged Mountain, Cascade Vans, Zephyr Van), (b) consultative ownership protection & try-before-you-buy partner routing (`src/lib/ownership-partners.ts` + `src/components/OwnershipProtectionCard.tsx` for Roamly Agreed-Value RV insurance, VSC extended warranties, ADAS windshields, and Outdoorsy weekend test-drive rentals / host offsets with `rel="sponsored noopener noreferrer"`), (c) centralized `/systems/*` high-ticket power & suspension affiliate links (`src/lib/partner-links.ts`), and (d) using StarryVan's live Page-1 + AI-citation receipts as proof for Kodecite or an exclusive/in-house growth & AI-authority partnership with a zero-ad, zero-dealer direct builder like AEONrv.
