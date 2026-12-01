import type { Metadata } from "next";
import Quiz from "@/components/quiz/Quiz";
import { ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";

const PAGE_TITLE = "Find My Van | 8-Question Class B Match Quiz | Starry Van";
const PAGE_DESCRIPTION =
  "Answer eight questions about how you travel, sleep, camp in winter, and set your budget to get matched with the right Class B camper van—using manufacturer-verified prices and specs.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/find-my-van",
  image: "/DSC_0795.jpeg",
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
      url: `${ORIGIN}/DSC_0795.jpeg`,
    },
    breadcrumb: { "@id": `${ORIGIN}/find-my-van#breadcrumb` },
    mainEntity: { "@id": `${ORIGIN}/find-my-van#quiz` },
  },
  {
    "@type": "Quiz",
    "@id": `${ORIGIN}/find-my-van#quiz`,
    name: "Find Your Perfect Class B Camper Van",
    description:
      "Eight-question consultative matcher covering usage, terrain, sleeping capacity, winter camping, bathroom requirements, budget ceiling, timeline, and priorities across 12 manufacturer-verified Class B models.",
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
      <Quiz />
    </>
  );
}
