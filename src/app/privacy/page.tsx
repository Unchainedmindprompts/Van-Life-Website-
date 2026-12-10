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
      <div className="bg-stone-card text-ink min-h-screen">
        {/* Full-Bleed Basalt Legal Crown */}
        <header className="bg-basalt-deep text-chalk border-b border-white/14 pt-28 md:pt-36 pb-12 px-6">
          <div className="max-w-3xl mx-auto">
            <nav className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-chalk/60 mb-6">
              <Link href="/" className="hover:text-champagne transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-chalk/85">Privacy Policy</span>
            </nav>

            <div className="w-13 h-[3px] bg-signal mb-4" />
            <p className="font-mono font-semibold text-xs tracking-[0.24em] uppercase text-champagne mb-3">
              Privacy &amp; Data Practices
            </p>
            <h1 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-chalk leading-none mb-4">
              Privacy Policy
            </h1>
            <p className="font-mono text-xs text-chalk/70">
              Last updated December 1, 2026 · Operated by {BUSINESS.name} (
              {BUSINESS.founder.name}, {BUSINESS.address.display})
            </p>
          </div>
        </header>

        {/* Daylight Reading Canvas */}
        <div className="max-w-3xl mx-auto px-6 py-14 sm:py-16">
          <div className="space-y-6 text-ink/90 text-base leading-[1.78]">
            <p className="text-lg text-ink font-medium leading-[1.72] border-l-4 border-signal pl-5">
              Starry Van ({ORIGIN}) is an independent Class B camper and
              adventure van buyer&apos;s guide. Every model guide, side-by-side
              comparison, and match quiz result on this site can be read without
              creating an account or entering an email address. When you choose
              to contact us or request an optional alert, this page explains in
              plain English what we collect, how we use it, and what we never
              do.
            </p>

            <div className="pt-4">
              <div className="w-10 h-[3px] bg-signal mb-3" />
              <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ink">
                1. Information You Voluntarily Provide
              </h2>
            </div>
            <p>
              We collect personal information only when you explicitly submit
              one of our optional inquiry or alert forms on Starry Van:
            </p>
            <ul className="space-y-3 rounded-2xl bg-chalk border border-ink/12 p-6 text-sm text-ink/90">
              <li>
                <strong className="text-ink">Contact Inquiries</strong> (
                <Link
                  href="/contact"
                  className="text-signal-ink font-medium underline decoration-signal underline-offset-3"
                >
                  /contact
                </Link>
                ): Your name, reply email address, selected inquiry topic, and
                message so {BUSINESS.founder.name} can reply to your question or
                review a specification update.
              </li>
              <li>
                <strong className="text-ink">
                  Match Breakdown &amp; Used Class B Van Alerts
                </strong>{" "}
                (
                <Link
                  href="/find-my-van"
                  className="text-signal-ink font-medium underline decoration-signal underline-offset-3"
                >
                  /find-my-van
                </Link>
                ): Your email address, your eleven quiz answers (such as chassis
                preference, diesel vs. gas duty cycle, budget band, sleeping requirement, pet travel, terrain, and winter preference),
                matched Class B models, and whether you opted in to Used Class B
                Van Alerts.
              </li>
              <li>
                <strong className="text-ink">
                  Fact-Ledger Comparison Queue &amp; Marketplace Requests
                </strong>{" "}
                (
                <Link
                  href="/market"
                  className="text-signal-ink font-medium underline decoration-signal underline-offset-3"
                >
                  /market
                </Link>
                ,{" "}
                <Link
                  href="/for-sale"
                  className="text-signal-ink font-medium underline decoration-signal underline-offset-3"
                >
                  /for-sale
                </Link>
                ,{" "}
                <Link
                  href="/builders"
                  className="text-signal-ink font-medium underline decoration-signal underline-offset-3"
                >
                  /builders
                </Link>
                ): Your email address and requested models or builder inquiry so
                we can follow up personally.
              </li>
            </ul>

            <div className="pt-4">
              <div className="w-10 h-[3px] bg-signal mb-3" />
              <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ink">
                2. Zero Sale of Buyer Leads or Personal Data
              </h2>
            </div>
            <p>
              We <strong className="text-ink">never</strong> sell, rent, or
              broker visitor email addresses or quiz answers to third-party data
              brokers or automated RV dealer lead-distribution lists. Any
              connection to a private seller or custom builder occurs strictly
              when you explicitly request it.
            </p>

            <div className="pt-4">
              <div className="w-10 h-[3px] bg-signal mb-3" />
              <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ink">
                3. Service Providers &amp; Hosting Infrastructure
              </h2>
            </div>
            <p>
              Starry Van is hosted on{" "}
              <strong className="text-ink">Vercel</strong> (United States),
              which logs standard HTTP request metadata (IP address, user agent,
              and requested URL) for security, DDoS protection, and content
              delivery. Optional form submissions and alert requests are
              processed through <strong className="text-ink">Web3Forms</strong>{" "}
              and/or <strong className="text-ink">Resend</strong> solely to
              deliver messages you requested and manage unsubscribe preferences.
            </p>

            <div className="pt-4">
              <div className="w-10 h-[3px] bg-signal mb-3" />
              <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ink">
                4. External Manufacturer Links
              </h2>
            </div>
            <p>
              Because every specification on Starry Van links directly to
              primary manufacturer pages and brochures (such as Winnebago,
              Storyteller Overland, Thor Motor Coach, Coachmen, Grech RV,
              Airstream, Remote Vans, AEONrv, Field Van, and Sportsmobile),
              clicking an external source link takes you to that
              manufacturer&apos;s website under its own privacy policy.
            </p>

            <div className="pt-4">
              <div className="w-10 h-[3px] bg-signal mb-3" />
              <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-ink">
                5. Access, Unsubscribe &amp; Data Deletion
              </h2>
            </div>
            <p>
              You can opt out of alerts or request access to, correction of, or
              complete deletion of any personal information we hold at any time
              by emailing{" "}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-signal-ink font-medium underline decoration-signal underline-offset-3 hover:text-signal"
              >
                {BUSINESS.email}
              </a>{" "}
              or submitting a request through our{" "}
              <Link
                href="/contact"
                className="text-signal-ink font-medium underline decoration-signal underline-offset-3 hover:text-signal"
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
