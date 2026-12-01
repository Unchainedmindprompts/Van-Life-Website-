import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, ORIGIN } from "@/lib/business";
import {
  buildPageGraph,
  buildPageMetadata,
  organizationRef,
  serializeJsonLd,
  websiteRef,
} from "@/lib/schema";

const PAGE_TITLE = "Privacy Policy | Starry Van";
const PAGE_DESCRIPTION =
  "Plain-English privacy policy explaining how Starry Van handles optional quiz match reports, Used Class B Van Alerts, comparison requests, and contact messages.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/privacy",
  image: "/DSC_0795.jpeg",
});

const jsonLd = buildPageGraph([
  {
    "@type": "WebPage",
    "@id": `${ORIGIN}/privacy#webpage`,
    url: `${ORIGIN}/privacy`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: websiteRef,
    about: organizationRef,
    breadcrumb: { "@id": `${ORIGIN}/privacy#breadcrumb` },
  },
  {
    "@type": "BreadcrumbList",
    "@id": `${ORIGIN}/privacy#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: ORIGIN },
      {
        "@type": "ListItem",
        position: 2,
        name: "Privacy Policy",
        item: `${ORIGIN}/privacy`,
      },
    ],
  },
]);

export default function PrivacyPage() {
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
            <span className="text-sand-300">Privacy Policy</span>
          </nav>

          <p className="font-display font-bold text-xs tracking-[0.3em] uppercase text-earth-400 mb-4">
            Privacy &amp; Data Practices
          </p>
          <h1 className="font-display font-black text-3xl md:text-4xl text-sand-100 leading-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-sand-400 mb-10">
            Last updated December 1, 2026 · Operated by {BUSINESS.name} (
            {BUSINESS.founder.name}, {BUSINESS.address.display})
          </p>

          <div className="space-y-6 text-sand-300 leading-relaxed">
            <p>
              Starry Van ({ORIGIN}) is an independent Class B camper and
              adventure van buyer&apos;s guide. Every model guide, side-by-side
              comparison, and match quiz result on this site can be read without
              creating an account or entering an email address. When you choose
              to contact us or request an optional alert, this page explains in
              plain English what we collect, how we use it, and what we never
              do.
            </p>

            <h2 className="font-display font-bold text-2xl text-sand-100 pt-2">
              1. Information You Voluntarily Provide
            </h2>
            <p>
              We collect personal information only when you explicitly submit
              one of three optional forms on Starry Van:
            </p>
            <ul className="space-y-2.5 list-disc pl-5 text-sm text-sand-300">
              <li>
                <strong className="text-sand-100">Contact Inquiries</strong> (
                <Link href="/contact" className="text-earth-400 underline">
                  /contact
                </Link>
                ): Your name, reply email address, selected inquiry topic, and
                message so {BUSINESS.founder.name} can reply to your question or
                review a specification update.
              </li>
              <li>
                <strong className="text-sand-100">
                  Match Breakdown &amp; Used Class B Van Alerts
                </strong>{" "}
                (
                <Link href="/find-my-van" className="text-earth-400 underline">
                  /find-my-van
                </Link>
                ): Your email address, your eight quiz answers (such as budget
                band, sleeping requirement, terrain, and winter preference),
                matched Class B models, and whether you opted in to Used Class B
                Van Alerts.
              </li>
              <li>
                <strong className="text-sand-100">
                  Fact-Ledger Comparison Queue Requests
                </strong>{" "}
                (
                <Link href="/market" className="text-earth-400 underline">
                  /market
                </Link>
                ): Your email address and the two Class B models you requested
                so we can notify you once their manufacturer-verified comparison
                is published.
              </li>
            </ul>

            <h2 className="font-display font-bold text-2xl text-sand-100 pt-2">
              2. Zero Sale of Buyer Leads or Personal Data
            </h2>
            <p>
              We <strong className="text-sand-100">never</strong> sell, rent, or
              broker visitor email addresses or quiz answers to third-party data
              brokers or automated RV dealer lead-distribution lists. If Starry
              Van introduces curated Used Class B Van Alerts or optional builder
              introductions in the future, any connection to a seller or builder
              occurs only when you explicitly request it.
            </p>

            <h2 className="font-display font-bold text-2xl text-sand-100 pt-2">
              3. Service Providers &amp; Hosting Infrastructure
            </h2>
            <p>
              Starry Van is hosted on{" "}
              <strong className="text-sand-100">Vercel</strong> (United States),
              which logs standard HTTP request metadata (IP address, user agent,
              and requested URL) for security, DDoS protection, and content
              delivery. Optional form submissions and alert requests are
              processed through{" "}
              <strong className="text-sand-100">Web3Forms</strong> and/or{" "}
              <strong className="text-sand-100">Resend</strong> solely to
              deliver messages you requested and manage unsubscribe preferences.
            </p>

            <h2 className="font-display font-bold text-2xl text-sand-100 pt-2">
              4. External Manufacturer Links
            </h2>
            <p>
              Because every specification on Starry Van links directly to
              primary manufacturer pages and brochures (such as Winnebago,
              Storyteller Overland, Thor Motor Coach, Coachmen, Grech RV,
              Airstream, Remote Vans, and Sportsmobile), clicking an external
              source link takes you to that manufacturer&apos;s website under
              its own privacy policy.
            </p>

            <h2 className="font-display font-bold text-2xl text-sand-100 pt-2">
              5. Access, Unsubscribe &amp; Data Deletion
            </h2>
            <p>
              You can opt out of alerts or request access to, correction of, or
              complete deletion of any personal information we hold at any time
              by emailing{" "}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-earth-400 underline hover:text-earth-300"
              >
                {BUSINESS.email}
              </a>{" "}
              or submitting a request through our{" "}
              <Link
                href="/contact"
                className="text-earth-400 underline hover:text-earth-300"
              >
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
