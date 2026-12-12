import type { Metadata } from "next";
import GarageBuildBoard from "@/components/garage/GarageBuildBoard";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";
import { vans } from "@/lib/vans";

const PAGE_TITLE =
  "My Van Garage | Save Camper Vans, Accessories, Links & Idea Photos";
const PAGE_DESCRIPTION = `Copy and paste links to your favorite camper vans, Facebook Marketplace ads, wheels, accessories, and interior idea photos into one visual library—compare ${vans.length} verified Class B & 4x4 rigs, organize build notes, and share one clean link with your spouse or custom builder.`;
const HERO_IMG =
  "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test.webp";
const HERO_OG =
  "/images/garage-fit-test/sprinter-170-ext-12ft-rv-garage-door-fit-test-og-1200x630.jpg";
const HERO_ALT =
  "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile backed up to a 12-foot residential RV shop garage door";

export const GARAGE_FAQS = [
  {
    question: "How do I find my saved Van Garage again or open it on another device?",
    answer:
      "Your saved vans, parts, and notes stay saved right in your browser whenever you visit StarryVan.com—just tap Garage in the top bar. To open the same board on another phone or computer (or share it with your spouse), tap Share / Copy Link or Email Link To Myself at the top of the page.",
  },
  {
    question: "Can I save links and photos from Facebook Marketplace, RVTrader, or parts sites?",
    answer:
      "Yes. Copy and paste any website or photo link into the top bar—such as Facebook Marketplace or RVTrader listings, wheels, roof racks, accessories, or interior layout photos—choose a folder, and click Save To Library. StarryVan Garage automatically pulls a visual photo card where you can write personal notes alongside your saved vans and suspension kits.",
  },
  {
    question: "Can Siri, ChatGPT, Grok, or Claude add items to my Garage?",
    answer:
      "Yes. Open the Notes & Share tab and tap Copy AI Setup to give your assistant StarryVan's 1-tap Action link format so it can save vans, Method wheels, suspension kits, or web links directly to your board.",
  },
  {
    question: "Will Deal Alerts spam me or share my email with dealers?",
    answer:
      "Never. Deal Alerts are off by default, never sold to dealers, and only notify you for the exact triggers and ZIP radius you pick. You can turn them off in one tap anytime.",
  },
] as const;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/garage",
  image: HERO_OG,
  imageAlt: HERO_ALT,
  keywords: [
    "my van garage",
    "save camper vans to compare",
    "camper van build board",
    "Class B RV shortlist",
    "Sprinter van parts organizer",
    "custom van builder notebook",
    "StarryVan Garage",
  ],
});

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
  },
  {
    "@type": "BreadcrumbList",
    "@id": `${ORIGIN}/garage#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "My Van Garage",
        item: `${ORIGIN}/garage`,
      },
    ],
  },
  {
    "@type": "FAQPage",
    "@id": `${ORIGIN}/garage#faq`,
    mainEntity: GARAGE_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  },
]);

export default function GaragePage() {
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
            Quick Garage &amp; Privacy Questions
          </h2>
          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {GARAGE_FAQS.map((faq) => (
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
