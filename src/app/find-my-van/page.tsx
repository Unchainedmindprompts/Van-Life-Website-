import type { Metadata } from "next";
import PageHeroBanner from "@/components/PageHeroBanner";
import Quiz from "@/components/quiz/Quiz";
import { ORIGIN } from "@/lib/business";
import { vans } from "@/lib/vans";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";

const PAGE_TITLE = "Find My Van | 8-Question Class B & 4x4 Crossover Match Quiz | Starry Van";
const PAGE_DESCRIPTION =
  `Answer eight questions about how you travel, sleep, camp in winter, and set your budget to get matched across ${vans.length} manufacturer-verified Class B camper vans and 4x4 adventure crossovers & expedition trucks.`;
const HERO_ALT =
  "Front fender and all-terrain tire of Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile reflecting a golden pine-ridge twilight horizon";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/find-my-van",
  image: "/images/heroes/sprinter-twilight-horizon-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
});

const jsonLd = buildPageGraph([
  {
    "@type": "WebPage",
    "@id": `${ORIGIN}/find-my-van#webpage`,
    url: `${ORIGIN}/find-my-van`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}/images/heroes/sprinter-twilight-horizon-hero-og-1200x630.jpg`,
    },
    breadcrumb: { "@id": `${ORIGIN}/find-my-van#breadcrumb` },
    mainEntity: { "@id": `${ORIGIN}/find-my-van#quiz` },
  },
  {
    "@type": "Quiz",
    "@id": `${ORIGIN}/find-my-van#quiz`,
    name: "Find Your Perfect Class B Camper Van",
    description:
      `Eight-question consultative matcher covering usage, terrain, sleeping capacity, winter camping, bathroom requirements, budget ceiling, timeline, and priorities across ${vans.length} manufacturer-verified Class B models.`,
    about: {
      "@type": "Thing",
      name: "Class B camper vans",
    },
    mainEntityOfPage: { "@id": `${ORIGIN}/find-my-van#webpage` },
  },
  {
    "@type": "BreadcrumbList",
    "@id": `${ORIGIN}/find-my-van#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "Find My Van",
        item: `${ORIGIN}/find-my-van`,
      },
    ],
  },
]);

export default function FindMyVanPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Find My Van"
          eyebrow="8 Questions · Zero Email Gate"
          title="Find Your Class B or 4x4 Crossover Match"
          subtitle={`Filter ${vans.length} manufacturer-verified rigs (19 Class B vans + 8 zero-slide 4x4 crossovers & expedition trucks) by vehicle scope, terrain, sleeping count, winter plumbing, bathroom setup, and real budget ceilings—with instant ungated results.`}
          imageSrc="/images/heroes/sprinter-twilight-horizon-hero.webp"
          imageAlt={HERO_ALT}
          objectPosition="left 55%"
          textSide="right"
          size="compact"
          unoptimized
        />
        <Quiz />
      </div>
    </>
  );
}
