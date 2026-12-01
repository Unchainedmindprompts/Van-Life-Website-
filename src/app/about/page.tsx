import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/about",
  image: "/DSC_0795.jpeg",
  imageAlt:
    "Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van at a coastal campsite",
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
      url: `${ORIGIN}/DSC_0795.jpeg`,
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
      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <nav className="flex items-center gap-2 text-xs text-sand-500 mb-8">
            <Link href="/" className="hover:text-earth-400 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-sand-300">About</span>
          </nav>

          <Image
            src="/images/logo-sv-lockup.png"
            alt="Starry Van logo: the SV monogram with two stars and a camper van"
            width={160}
            height={212}
            className="h-36 w-auto mb-10"
          />

          <p className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-4">
            About {BUSINESS.name}
          </p>
          <h1 className="font-display font-black text-3xl md:text-4xl text-sand-100 leading-tight mb-8">
            The guide is written by someone who sleeps in the product.
          </h1>

          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-charcoal-700 mb-10">
            <Image
              src="/DSC_0795.jpeg"
              alt="Mark Abplanalp's 2013 Mercedes-Benz Sprinter 170 EXT Sportsmobile camper van at a coastal campsite"
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-5 text-sand-300 leading-relaxed">
            <p>
              I&apos;m {BUSINESS.founder.name}. I live in{" "}
              {BUSINESS.address.display} with my wife Shirin and our rescue dog
              Roxy, and we travel the American West in a{" "}
              <strong className="text-sand-100">
                {BUSINESS.founder.vanOwned}
              </strong>
              . Starry Van exists because buying a Class B camper van was harder
              than it ever should have been: glossy brochures, contradictory
              dealer spec sheets, and surface-level roundups written by people
              who had never spent a cold night in the vehicle.
            </p>

            <h2 className="font-display font-bold text-2xl text-sand-100 pt-4">
              Why Starry Van exists
            </h2>
            <p>
              A decade ago I started looking for a van with zero experience in
              the RV world. I didn&apos;t grow up camping, and I didn&apos;t
              have an unlimited budget. My first van was a Ford Transit that
              doubled as my work van—I built a simple platform bed, added a
              Rixen heater, a 50 Ah lithium battery, and a portable toilet, and
              called it good.
            </p>
            <p>
              When my wife and I decided we wanted a dedicated camper with real
              standing height and travel space, two years of research followed.
              I&apos;d find a model I liked, dig into owner reports, and
              discover cabinets stapled together or water lines routed underneath
              the floor where the first mountain freeze would end the trip. In
              2019 we found our 2013 Mercedes-Benz Sprinter 170 EXT built by
              Sportsmobile with 54,000 miles on it, and it has delivered years
              of unforgettable weekend and multi-week trips ever since.
            </p>
            <p>
              We aren&apos;t full-time influencers selling a hashtag. We&apos;re
              real owners who built Starry Van to be the honest, verifiable
              reference I wished existed when we started shopping—whether you
              are comparing a factory Winnebago, Storyteller, Thor, Coachmen,
              Grech, or Airstream off the lot, pricing a custom Sportsmobile
              build, or inspecting a late-model used Class B.
            </p>

            <h2 className="font-display font-bold text-2xl text-sand-100 pt-6">
              Our Fact-Ledger &amp; Editorial Independence Rules
            </h2>
            <p>
              Every model page and comparison on Starry Van runs on four strict
              rules you can check yourself:
            </p>
            <ul className="space-y-3 bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 my-4">
              {BUSINESS.editorialRules.map((rule, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-sm text-sand-200 leading-relaxed"
                >
                  <span className="text-earth-400 font-bold shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            <p>
              Start with our{" "}
              <Link
                href="/find-my-van"
                className="text-earth-400 underline hover:text-earth-300"
              >
                8-question match quiz
              </Link>{" "}
              for a recommendation shaped by your actual budget and travel
              style, put two or three models into the{" "}
              <Link
                href="/compare"
                className="text-earth-400 underline hover:text-earth-300"
              >
                side-by-side spec engine
              </Link>
              , or{" "}
              <Link
                href="/contact"
                className="text-earth-400 underline hover:text-earth-300"
              >
                send me a note
              </Link>{" "}
              if you spot a manufacturer spec change we should verify next.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
