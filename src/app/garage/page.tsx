import type { Metadata } from "next";
import GarageBuildBoard from "@/components/garage/GarageBuildBoard";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  organizationRef,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import { vans } from "@/lib/vans";

const PAGE_TITLE =
  "StarryVan Garage App (Free) | Save Camper Vans, Parts & Links";
const PAGE_DESCRIPTION = `Get the free StarryVan Garage App ($0, zero login or spam): save and compare ${vans.length} verified Class B camper vans & 4x4 rigs, pin Method wheels, suspension & lithium power kits, paste links from any website, share notes with your spouse or builder, and set local deal alerts.`;
const HERO_IMG =
  "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test.webp";
const HERO_OG =
  "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test-og-1200x630.jpg";
const HERO_ALT =
  "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile backed up to a 12-foot residential RV shop garage door";

export const GARAGE_APP_FAQS = [
  {
    question: "Is the StarryVan Garage App free, and how do I install it on my phone?",
    answer:
      "Yes—StarryVan Garage is 100% free ($0) with zero login required. Tap Download App at the top of the screen: on Android or Chrome it installs in one tap, and on iPhone Safari you tap Share at the bottom of your screen and choose Add to Home Screen to place the StarryVan icon right on your phone.",
  },
  {
    question: "Can I save links and photos from Facebook Marketplace, RVTrader, or parts sites?",
    answer:
      "Yes. Paste any link into the top bar and tap Save. StarryVan Garage automatically pulls a photo preview card where you can keep personal notes alongside your saved vans, wheels, and suspension kits.",
  },
  {
    question: "Can Siri, ChatGPT, Grok, or Claude add items to my Garage?",
    answer:
      "Yes. Open the Notes tab and tap Copy AI Setup to give your assistant StarryVan's 1-tap Action link format so it can save vans, Method wheels, suspension kits, or web links directly to your board.",
  },
  {
    question: "Will Deal Alerts spam me or share my email with dealers?",
    answer:
      "Never. Deal Alerts are off by default, never sold to dealers, and only notify you for the exact triggers and ZIP radius you pick. You can pause or turn them off in one tap.",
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
      `Visual board for saving and comparing ${vans.length} verified Class B vans and 4x4 rigs`,
      "1-tap saving for verified wheels (Method MR901/MR703), suspension kits (Agile Offroad, Van Compass), and 48V/12V lithium systems",
      "1-tap visual link saving from Facebook Marketplace, RVTrader, and parts websites",
      "1-tap native phone sharing for spouse or custom builder notes",
      "User-controlled, zero-spam local deal and build-slot alerts",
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

      <GarageBuildBoard heroImageSrc={HERO_IMG} heroImageAlt={HERO_ALT} />

      {/* Quiet, collapsed-by-default FAQ footer for quick answers & schema parity */}
      <section className="bg-stone text-ink border-t border-ink/12 py-10 px-4 sm:px-6 print:hidden">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-bold uppercase text-lg text-ink-muted tracking-wider mb-3">
            Quick App &amp; Privacy Questions
          </h2>
          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {GARAGE_APP_FAQS.map((faq) => (
              <details key={faq.question} className="group py-3.5">
                <summary className="font-sans font-semibold text-sm text-ink cursor-pointer list-none flex items-center justify-between gap-3">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-signal-ink text-base shrink-0"
                  >
                    +
                  </span>
                </summary>
                <p className="text-sm text-ink-muted leading-relaxed mt-2 pr-6">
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
