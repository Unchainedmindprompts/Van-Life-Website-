import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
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

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/contact",
  image: "/DSC_0795.jpeg",
});

const jsonLd = buildPageGraph([
  {
    "@type": "ContactPage",
    "@id": `${ORIGIN}/contact#webpage`,
    url: `${ORIGIN}/contact`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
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
      <div className="pt-20 bg-charcoal-900 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <nav className="flex items-center gap-2 text-xs text-sand-500 mb-8">
            <Link href="/" className="hover:text-earth-400 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-sand-300">Contact</span>
          </nav>

          <p className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-4">
            Get in Touch
          </p>
          <h1 className="font-display font-black text-3xl md:text-5xl text-sand-100 leading-tight mb-5">
            Questions, spec updates, or comparison requests.
          </h1>
          <p className="text-sand-300 text-lg leading-relaxed max-w-2xl mb-12">
            Starry Van is an independent Class B camper van buyer&apos;s guide
            published by {BUSINESS.founder.name} in {BUSINESS.address.display}.
            Whether you are weighing two vans for an upcoming trip, spotted a
            manufacturer brochure update we should log in our fact ledger, or
            represent a Class B builder publishing verified specifications, send
            a note below.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 items-start">
            <ContactForm />

            <aside className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 space-y-6">
              <div>
                <h2 className="font-display text-xs font-bold tracking-widest uppercase text-earth-400 mb-2">
                  Direct Email
                </h2>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-sand-100 font-medium underline decoration-earth-600 underline-offset-4 hover:text-earth-300 break-all"
                >
                  {BUSINESS.email}
                </a>
                <p className="text-xs text-sand-400 mt-1.5 leading-relaxed">
                  Typical response within 1–2 business days.
                </p>
              </div>

              <div className="border-t border-charcoal-700 pt-5">
                <h2 className="font-display text-xs font-bold tracking-widest uppercase text-earth-400 mb-2">
                  Home Base
                </h2>
                <p className="text-sm text-sand-200 font-medium">
                  {BUSINESS.address.display}
                </p>
                <p className="text-xs text-sand-400 mt-1 leading-relaxed">
                  Independent editorial publication—we are not an RV dealership
                  and never sell your contact details to dealer lead networks.
                </p>
              </div>

              <div className="border-t border-charcoal-700 pt-5">
                <h2 className="font-display text-xs font-bold tracking-widest uppercase text-earth-400 mb-2">
                  Fast Buyer Tools
                </h2>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link
                      href="/compare"
                      className="text-earth-400 underline hover:text-earth-300"
                    >
                      Side-by-Side Spec Engine
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/find-my-van"
                      className="text-earth-400 underline hover:text-earth-300"
                    >
                      8-Question Van Match Quiz
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/market"
                      className="text-earth-400 underline hover:text-earth-300"
                    >
                      81-Model Market Index
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
