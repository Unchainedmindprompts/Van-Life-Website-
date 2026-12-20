import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageHeroBanner from "@/components/PageHeroBanner";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  organizationRef,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";

const PAGE_TITLE = "Contact Mark Abplanalp | Starry Van";
const PAGE_DESCRIPTION =
  "Contact Starry Van founder Mark Abplanalp in Post Falls, Idaho with Class B camper van buying questions, model comparison requests, or manufacturer specification updates.";
const HERO_ALT =
  "Mercedes-Benz Sprinter 170 EXT Sportsmobile parked along a canyon rock wall with the sliding cabin door open";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/contact",
  image: "/IMG_2448.jpeg",
  imageAlt: HERO_ALT,
});

const jsonLd = buildPageGraph([
  {
    "@type": "ContactPage",
    "@id": `${ORIGIN}/contact#webpage`,
    url: `${ORIGIN}/contact`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${ORIGIN}/IMG_2448.jpeg`,
    },
    about: organizationRef,
    breadcrumb: { "@id": `${ORIGIN}/contact#breadcrumb` },
  },
  {
    "@type": "BreadcrumbList",
    "@id": `${ORIGIN}/contact#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: `${ORIGIN}/contact`,
      },
    ],
  },
]);

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="bg-basalt-deep min-h-screen">
        <PageHeroBanner
          breadcrumbLabel="Contact"
          eyebrow="Get in Touch"
          title="Questions, spec updates, or comparison requests."
          subtitle={`Direct reply from ${BUSINESS.founder.name} in ${BUSINESS.address.display}—whether you have a van question, a spec update, or an advertising/partner inquiry.`}
          imageSrc="/IMG_2448.jpeg"
          imageAlt={HERO_ALT}
          objectPosition="center 56%"
          textSide="left"
        />

        {/* Daylight Desert Chalk Architectural Contact Studio */}
        <section className="py-16 sm:py-20 px-6 bg-chalk text-ink">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-3xl mb-12">
              <div className="w-12 h-[3px] bg-signal mb-4" />
              <p className="text-ink/90 text-base md:text-lg leading-relaxed">
                Starry Van is an independent Class B camper van and 4x4 overland
                buyer&apos;s guide published by {BUSINESS.founder.name} in{" "}
                {BUSINESS.address.display}. Whether you are weighing two rigs
                for an upcoming trip, spotted a manufacturer brochure update we
                should log in our fact ledger, or represent a builder or
                dealership publishing verified specifications, send a note
                below.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_310px] gap-10 items-start">
              <ContactForm />

              <aside className="relative overflow-hidden bg-stone-card border border-ink/14 rounded-2xl p-6 sm:p-7 space-y-6 shadow-md">
                <div className="absolute top-0 left-0 h-[3px] w-16 bg-signal" />
                <div>
                  <h2 className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-signal-ink mb-2">
                    Direct Email
                  </h2>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="font-mono text-sm text-ink font-semibold underline decoration-signal decoration-2 underline-offset-4 hover:text-signal-ink break-all"
                  >
                    {BUSINESS.email}
                  </a>
                  <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                    Typical response within 1–2 business days.
                  </p>
                </div>

                <div className="border-t border-ink/12 pt-5">
                  <h2 className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-signal-ink mb-2">
                    Home Base
                  </h2>
                  <p className="font-display font-bold text-xl uppercase tracking-wide text-ink">
                    {BUSINESS.address.display}
                  </p>
                  <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                    Independent editorial publication—we are not an RV
                    dealership and never sell your contact details to dealer
                    lead networks.
                  </p>
                </div>

                <div className="border-t border-ink/12 pt-5">
                  <h2 className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-signal-ink mb-3">
                    Fast Buyer Cockpits
                  </h2>
                  <ul className="space-y-2.5 text-sm">
                    <li>
                      <Link
                        href="/compare"
                        className="text-ink font-medium underline decoration-signal/60 underline-offset-3 hover:text-signal-ink"
                      >
                        Side-by-Side Spec Engine &rarr;
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/find-my-van"
                        className="text-ink font-medium underline decoration-signal/60 underline-offset-3 hover:text-signal-ink"
                      >
                        11-Question Rig Match Quiz &rarr;
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/for-sale#spec-checker"
                        className="text-ink font-medium underline decoration-signal/60 underline-offset-3 hover:text-signal-ink"
                      >
                        FB Marketplace Spec Checker &rarr;
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/systems/payload-calculator"
                        className="text-ink font-medium underline decoration-signal/60 underline-offset-3 hover:text-signal-ink"
                      >
                        OCCC Payload Calculator &rarr;
                      </Link>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
