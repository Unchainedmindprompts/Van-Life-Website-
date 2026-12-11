import type { Metadata } from "next";
import PageHeroBanner from "@/components/PageHeroBanner";
import GarageBuildBoard from "@/components/garage/GarageBuildBoard";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  organizationRef,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import { vans } from "@/lib/vans";

const PAGE_TITLE =
  "StarryVan Garage App (Free) | Compare Camper Vans, Pin Parts & Plan Your Build";
const PAGE_DESCRIPTION = `Get the free StarryVan Garage App ($0, zero login or dealer spam): compare ${vans.length} verified Class B camper vans & 4x4 expedition rigs, pin Method wheels, suspension & 48V lithium kits, save links from any website, share your Builder Notebook with your spouse or custom builder, and set user-controlled regional deal alerts.`;
const HERO_IMG =
  "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test.webp";
const HERO_OG =
  "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test-og-1200x630.jpg";
const HERO_ALT =
  "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile backed up to a 12-foot residential RV shop garage door during a physical clearance test";

export const GARAGE_APP_FAQS = [
  {
    question: "Is the StarryVan Garage App really free, and does it require an account?",
    answer:
      "Yes—StarryVan Garage is 100% free ($0) and works immediately in your browser or installed to your iPhone, Android, Mac, or Windows Home Screen without any login wall. Your saved vans, aftermarket parts, pinned web links, and Builder Notebook stay under your control, and you only enter an email if you choose to turn on regional Deal & Build-Slot Radar.",
  },
  {
    question: "Can I pin links, aftermarket wheels, suspension kits, and photos from other websites?",
    answer:
      "Yes. Paste any public link—such as Method Race Wheels, Agile Offroad or Van Compass suspension kits, Facebook Marketplace or RVTrader listings, builder floorplans, or image URLs—and StarryVan Garage automatically pulls a visual preview card where you can organize folders and write personal notes for your spouse or builder.",
  },
  {
    question: "How do I tell Siri, Grok, ChatGPT, Claude, Muse, or Dot to add gear to my StarryVan Garage?",
    answer:
      "Tell your AI assistant to save any van, wheel, suspension kit, or URL using StarryVan's open Action URL format (https://starryvan.com/garage?add_url=URL&title=NAME&note=NOTE&via=agent or https://starryvan.com/garage?q=Method+901+wheels&via=agent). Tapping that link—or letting a browser agent open it—pins the item straight onto your board and runs an automatic fitment and garage-door check.",
  },
  {
    question: "How do Deal & Build-Slot Radar alerts avoid spam?",
    answer:
      "You choose the exact triggers (local turnkey vans, open custom builder slots, price drops on your saved models, or seasonal deals on your pinned parts), your home ZIP code and travel radius, and instant strong-fit matches versus a calm weekly digest. StarryVan never sells your email to dealer lead brokers, and you can pause alerts in one tap.",
  },
] as const;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/garage",
  image: HERO_OG,
  imageAlt: HERO_ALT,
  keywords: [
    "camper van comparison app",
    "van build planner app",
    "free camper van garage app",
    "Class B RV comparison tool",
    "Sprinter van parts organizer",
    "custom van builder notebook",
    "StarryVan Garage",
  ],
});

const OFFER_ID = `${ORIGIN}/garage#free-app-offer`;

const jsonLd = buildPageGraph([
  {
    "@type": "WebPage",
    "@id": `${ORIGIN}/garage#webpage`,
    url: `${ORIGIN}/garage`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}${HERO_OG}`,
    },
    breadcrumb: { "@id": `${ORIGIN}/garage#breadcrumb` },
    mainEntity: { "@id": `${ORIGIN}/garage#app` },
  },
  {
    "@type": "Offer",
    "@id": OFFER_ID,
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${ORIGIN}/garage`,
  },
  {
    "@type": "WebApplication",
    "@id": `${ORIGIN}/garage#app`,
    name: "StarryVan Garage",
    alternateName: "StarryVan Free Camper Van & 4x4 Build Planner App",
    url: `${ORIGIN}/garage`,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS, Android, macOS, Windows (Installable Web App / PWA)",
    browserRequirements: "Requires modern web browser with local storage enabled",
    description: PAGE_DESCRIPTION,
    image: `${ORIGIN}${HERO_OG}`,
    publisher: organizationRef,
    offers: { "@id": OFFER_ID },
    featureList: [
      `Side-by-side shortlist and calm 2 Wins + 2 Watch-Outs fit advisor across ${vans.length} verified Class B vans and 4x4 expedition rigs`,
      "1-tap saving for verified aftermarket wheels (Method MR901/MR703), suspension kits (Agile Offroad, Van Compass, SumoSprings), and 48V/12V lithium systems",
      "Visual link and photo pinning from external websites with personal notes",
      "AI assistant and bot Action URLs plus browser WebMCP tools",
      "1-click shareable Spouse & Custom Builder Brief and printable build sheet",
      "User-controlled, zero-spam regional Deal & Build-Slot Radar",
    ],
  },
  {
    "@type": "BreadcrumbList",
    "@id": `${ORIGIN}/garage#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "My Van Garage App",
        item: `${ORIGIN}/garage`,
      },
    ],
  },
  {
    "@type": "FAQPage",
    "@id": `${ORIGIN}/garage#faq`,
    mainEntity: GARAGE_APP_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  },
]);

export default function GarageAppPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <PageHeroBanner
        breadcrumbLabel="My Van Garage App"
        eyebrow="Free Installable Web App ($0) · Pinterest-Style Build Board · AI Bot Ready"
        title="Your Personal Van Garage & Builder Notebook."
        subtitle={`Save your favorite Class B vans & 4x4 rigs, pin Method wheels, suspension & lithium power kits, paste links from any website, and share one clean Build Brief with your spouse or custom builder—100% free from ${BUSINESS.name} with zero login or spam.`}
        imageSrc={HERO_IMG}
        imageAlt={HERO_ALT}
        objectPosition="center 52%"
        size="compact"
        unoptimized
      />

      <GarageBuildBoard />

      {/* ─── Server-Rendered App FAQ Section (100% Visible Parity) ─── */}
      <section className="relative z-10 bg-chalk text-ink py-16 md:py-22 px-6 print:hidden">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[3px] bg-signal" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-signal-ink">
              06 // How StarryVan Garage Works
            </span>
          </div>
          <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-ink leading-[0.96] mb-8">
            Free App, Privacy &amp; AI Assistant Questions.
          </h2>

          <div className="space-y-4">
            {GARAGE_APP_FAQS.map((faq) => (
              <details
                key={faq.question}
                open
                className="group bg-stone-card border border-ink/16 rounded-sm p-5 sm:p-6"
              >
                <summary className="font-display font-bold uppercase text-lg sm:text-xl text-ink cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-signal-ink text-sm shrink-0"
                  >
                    +
                  </span>
                </summary>
                <p className="text-sm text-ink-muted leading-relaxed mt-3">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
