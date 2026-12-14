import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeroBanner from "@/components/PageHeroBanner";
import ClippedScrollWindow from "@/components/kinetic/ClippedScrollWindow";
import { vans } from "@/lib/vans";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  founderRef,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";

const PAGE_TITLE =
  "About Mark Abplanalp & Our Verification Standard | Starry Van";
const PAGE_DESCRIPTION =
  "Mark Abplanalp is a Class B camper van owner in Post Falls, Idaho (2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile) writing Starry Van on strict manufacturer-verified specification rules.";
const HERO_ALT =
  "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile with both rear barn doors and passenger sliding door wide open in a sunny mountain pine meadow";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/about",
  image: "/images/heroes/sprinter-open-doors-meadow-hero-og-1200x630.jpg",
  imageAlt: HERO_ALT,
  type: "profile",
});

const jsonLd = buildPageGraph([
  {
    "@type": ["AboutPage", "ProfilePage"],
    "@id": `${ORIGIN}/about#webpage`,
    url: `${ORIGIN}/about`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}/images/heroes/sprinter-open-doors-meadow-hero-og-1200x630.jpg`,
    },
    mainEntity: founderRef,
    breadcrumb: { "@id": `${ORIGIN}/about#breadcrumb` },
  },
  {
    "@type": "BreadcrumbList",
    "@id": `${ORIGIN}/about#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "About",
        item: `${ORIGIN}/about`,
      },
    ],
  },
]);

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="bg-basalt-deep min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="About"
          eyebrow={`About ${BUSINESS.name}`}
          title="The guide is written by someone who sleeps in the product."
          subtitle={`Independent Class B camper van and 4x4 overland verification from ${BUSINESS.address.display}—grounded in real ownership of a ${BUSINESS.founder.vanOwned} and primary manufacturer spec sheets.`}
          imageSrc="/images/heroes/sprinter-open-doors-meadow-hero.webp"
          imageAlt={HERO_ALT}
          objectPosition="center 50%"
          textSide="left"
        />

        {/* Daylight Desert Chalk Human Story & Credential Strip */}
        <section className="py-16 sm:py-20 px-6 bg-chalk text-ink border-b border-ink/12">
          <div className="max-w-5xl mx-auto">
            {/* 4-Cell Basalt Credential Monolith Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
              {[
                {
                  label: "Owner Rig",
                  value: "2013 Sprinter",
                  sub: "170 EXT Sportsmobile 3500",
                },
                {
                  label: "Home Base",
                  value: "Post Falls, ID",
                  sub: "4-Season North Idaho Testing",
                },
                {
                  label: "Audited Fleet",
                  value: `${vans.length} Dossiers`,
                  sub: `${vans.filter((v) => v.vehicleType === "class-b-van").length} Class B + ${vans.filter((v) => v.vehicleType === "crossover-truck").length} 4x4 Rigs`,
                },
                {
                  label: "Sponsored Bias",
                  value: "0%",
                  sub: "Zero Paid Rankings or Fluff",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="relative overflow-hidden rounded-xl bg-basalt text-chalk border border-white/14 p-5 shadow-md"
                >
                  <div className="absolute top-0 left-0 h-[3px] w-12 bg-signal" />
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne">
                    {stat.label}
                  </p>
                  <p className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-chalk leading-none mt-1.5">
                    {stat.value}
                  </p>
                  <p className="font-mono text-[11px] text-chalk/65 mt-1">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>

            <div className="max-w-3xl mx-auto space-y-6 text-ink/90 text-base sm:text-[17px] leading-[1.78]">
              <p className="text-lg sm:text-xl text-ink font-medium leading-[1.72] border-l-4 border-signal pl-5">
                I&apos;m {BUSINESS.founder.name}. I live in{" "}
                {BUSINESS.address.display} with my wife Shirin and our rescue
                dog Roxy, and we travel the American West in a{" "}
                <strong className="text-ink">
                  {BUSINESS.founder.vanOwned}
                </strong>
                . Starry Van exists because buying a Class B camper van was
                harder than it ever should have been: glossy brochures,
                contradictory dealer spec sheets, and surface-level roundups
                written by people who had never spent a cold night in the
                vehicle.
              </p>

              <figure className="my-10 rounded-2xl overflow-hidden border border-ink/15 bg-stone-card shadow-lg">
                <div className="relative w-full aspect-[16/9] bg-basalt-deep">
                  <Image
                    src="/images/sportsmobile-interior-door.jpg"
                    alt="Inside Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile showing the sliding-door galley, opposing lounge bench, and rear sleeping cabin"
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="text-xs text-ink-muted px-5 py-3.5 border-t border-ink/10 leading-relaxed">
                  Inside our 2013 Mercedes-Benz Sprinter 170 EXT built by
                  Sportsmobile: galley by the sliding door, opposing lounge
                  bench, and rear sleeping space.
                </figcaption>
              </figure>

              <div className="pt-2">
                <div className="w-10 h-[3px] bg-signal mb-3" />
                <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-ink leading-none">
                  Why Starry Van Exists
                </h2>
              </div>

              <p>
                A decade ago I started looking for a van with zero experience in
                the RV world. I didn&apos;t grow up camping, and I didn&apos;t
                have an unlimited budget. My first van was a Ford Transit that
                doubled as my work van—I built a simple platform bed, added a
                Rixen heater, a 50 Ah lithium battery, and a portable toilet,
                and called it good.
              </p>
              <p>
                When my wife and I decided we wanted a dedicated camper with
                real standing height and travel space, two years of research
                followed. I&apos;d find a model I liked, dig into owner reports,
                and discover cabinets stapled together or water lines routed
                underneath the floor where the first mountain freeze would end
                the trip. In 2019 we found our 2013 Mercedes-Benz Sprinter 170
                EXT built by Sportsmobile with 54,000 miles on it, and it has
                delivered years of unforgettable weekend and multi-week trips
                ever since.
              </p>
              <p>
                We aren&apos;t full-time influencers selling a hashtag.
                We&apos;re real owners who built Starry Van to be the honest,
                verifiable reference I wished existed when we started
                shopping—whether you are comparing a factory Winnebago,
                Storyteller, Thor, Coachmen, Grech, or Airstream off the lot,
                cross-shopping a 4x4 composite crossover like AEONrv or EKKO,
                pricing a custom Sportsmobile or Field Van build, or inspecting
                a late-model used Class B.
              </p>
            </div>
          </div>
        </section>

        {/* Mid-Page Clipped Panoramic Coastal Sprinter Break */}
        <ClippedScrollWindow
          imageSrc="/DSC_0795.jpeg"
          imageAlt="Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile camped along the Pacific coast with hitch mountain bikes and sliding cabin door open"
          objectPosition="center 52%"
          minHeightClassName="min-h-[420px] md:min-h-[500px]"
        >
          <div className="max-w-2xl">
            <div className="w-13 h-[3px] bg-signal mb-4" />
            <p className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-champagne mb-2">
              Real Miles · Firsthand Ownership Verification
            </p>
            <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-chalk leading-none mb-4">
              Every Spec Checked Against What Actually Matters at Camp.
            </h2>
            <p className="text-sm sm:text-base text-chalk/85 leading-relaxed">
              From 12-foot RV garage door clearances and Agile/Fox dually
              suspension upgrades to real 48V A/C battery draw and wet-weight
              OCCC math—we verify the numbers brochures leave in fine print.
            </p>
          </div>
        </ClippedScrollWindow>

        {/* Daylight Alpine Stone Verification Rules & Next Steps */}
        <section className="py-20 px-6 bg-stone-card text-ink">
          <div className="max-w-3xl mx-auto">
            <div className="w-10 h-[3px] bg-signal mb-3" />
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-ink leading-none mb-4">
              Our Fact-Ledger &amp; Editorial Independence Rules
            </h2>
            <p className="text-ink-muted text-base leading-relaxed mb-6">
              Every model page and comparison on Starry Van runs on four strict
              rules you can check yourself:
            </p>

            <ul className="relative overflow-hidden space-y-4 bg-basalt text-chalk border border-white/15 rounded-2xl p-6 sm:p-8 mb-8 shadow-xl">
              <div className="absolute top-0 inset-x-0 h-[3px] bg-signal" />
              {BUSINESS.editorialRules.map((rule, idx) => (
                <li
                  key={idx}
                  className="flex gap-3.5 text-sm sm:text-[15px] text-chalk/90 leading-relaxed"
                >
                  <span className="font-mono font-bold text-signal shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            <p className="text-ink/90 text-base leading-relaxed">
              Start with our{" "}
              <Link
                href="/find-my-van"
                className="text-signal-ink font-medium underline decoration-signal decoration-2 underline-offset-3 hover:text-signal"
              >
                11-question match quiz
              </Link>{" "}
              for a recommendation shaped by your actual budget and travel
              style, put two or three models into the{" "}
              <Link
                href="/compare"
                className="text-signal-ink font-medium underline decoration-signal decoration-2 underline-offset-3 hover:text-signal"
              >
                side-by-side spec engine
              </Link>
              , or{" "}
              <Link
                href="/contact"
                className="text-signal-ink font-medium underline decoration-signal decoration-2 underline-offset-3 hover:text-signal"
              >
                send me a note
              </Link>{" "}
              if you spot a manufacturer spec change we should verify next.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
