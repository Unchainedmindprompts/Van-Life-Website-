import type { Metadata } from "next";
import PageHeroBanner from "@/components/PageHeroBanner";
import Quiz from "@/components/quiz/Quiz";
import { ORIGIN } from "@/lib/business";
import { steps } from "@/lib/quiz";
import { vans } from "@/lib/vans";
import {
  buildPageGraph,
  buildPageMetadata,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";

const CLASS_B_COUNT = vans.filter((v) => v.vehicleType === "class-b-van").length;
const CROSSOVER_COUNT = vans.filter(
  (v) => v.vehicleType === "crossover-truck"
).length;

const PAGE_TITLE = `Find My Van | ${steps.length}-Question Class B & 4x4 Crossover Match Quiz | Starry Van`;
const PAGE_DESCRIPTION = `Answer eleven plain-English questions about your roads, Sprinter vs. Ford/Ram dealership preference, Gas vs. Diesel driving habits, sleeping berths, pets & furry friends, winter camping, and budget ceiling to get matched across ${vans.length} manufacturer-verified Class B camper vans and 4x4 crossovers & expedition trucks.`;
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
    name: "Find Your Perfect Class B Camper Van or 4x4 Rig",
    description: `Eleven-question consultative matcher covering usage, terrain, Sprinter vs. domestic Ford/Ram dealership preference, Gas vs. Diesel driving habits, sleeping capacity, pet travel & unplugged A/C safety, winter camping, bathroom requirements, budget ceiling, timeline, and priorities across ${vans.length} manufacturer-verified Class B and 4x4 models.`,
    about: {
      "@type": "Thing",
      name: "Class B camper vans and 4x4 overland RVs",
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
      <PageHeroBanner
        breadcrumbLabel="Find My Van"
        eyebrow={`01 / ${steps.length} Questions · Chassis, Diesel/Gas & Pet-Safe`}
        title="Configure Your Class B Or 4x4 Expedition Match."
        subtitle={`Filter ${vans.length} manufacturer-verified rigs (${CLASS_B_COUNT} Class B vans + ${CROSSOVER_COUNT} zero-slide 4x4 crossovers & expedition trucks) by chassis, Gas vs. Diesel driving habits, terrain, sleeping berths, furry companions, winter plumbing, and real budget ceilings.`}
        imageSrc="/images/heroes/sprinter-twilight-horizon-hero.webp"
        imageAlt={HERO_ALT}
        objectPosition="left 55%"
        textSide="right"
        size="compact"
      />
      <Quiz />
    </>
  );
}
