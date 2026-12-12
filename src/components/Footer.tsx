import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { MODEL_COUNT } from "@/lib/market";

const NAVIGATE_LINKS = [
  { href: "/garage", label: "My Van Garage & Saved Rigs" },
  { href: "/4x4-class-c-rvs", label: "4x4 Class C & Super C Showroom" },
  { href: "/compare", label: "Compare Class B & 4x4 Rigs" },
  { href: "/market", label: `All Rigs (${MODEL_COUNT}-Model Index)` },
  { href: "/for-sale", label: "Market Watch & Builder Slots" },
  { href: "/sell", label: "List a Van / Builder Slot" },
  { href: "/systems", label: "Van Systems & Hardware" },
  { href: "/systems/payload-calculator", label: "Real OCCC Payload Calculator" },
  { href: "/systems/off-grid-power-kits", label: "48V Power Kits & A/C Sizer" },
  { href: "/systems/van-suspension", label: "Van Suspension & Anti-Sway" },
  { href: "/builders", label: "PNW Custom Builders (ID/WA/OR)" },
  { href: "/find-my-van", label: "Find My Van Quiz" },
  { href: "/blog", label: "Guides & Reviews" },
  { href: "/about", label: "About Mark & Verification" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
] as const;

export default function Footer() {
  return (
    <footer className="relative z-10 bg-basalt-deep border-t border-white/14 pt-16 pb-12 text-chalk">
      <div className="max-w-7xl mx-auto px-6">
        <div className="w-14 h-[3px] bg-signal mb-10" aria-hidden="true" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 mb-5 group"
            >
              <Image
                src="/images/logo-sv-header.png"
                alt=""
                width={56}
                height={53}
                className="h-12 w-auto"
              />
              <div>
                <span className="block font-display font-bold text-2xl tracking-[0.18em] text-chalk uppercase group-hover:text-champagne transition-colors leading-none">
                  {BUSINESS.name.toUpperCase()}
                </span>
                <span className="block font-mono text-[10px] tracking-[0.2em] text-champagne uppercase mt-1">
                  Class B Vans · AWD Class C · 4x4 Super C
                </span>
              </div>
            </Link>
            <p className="text-chalk/75 text-sm leading-relaxed mb-4 max-w-md">
              Independent Class B camper van and compact 4x4 expedition guidance
              built on manufacturer-verified specifications—written by{" "}
              {BUSINESS.founder.name} in {BUSINESS.address.display} from real
              ownership of a {BUSINESS.founder.vanOwned}.
            </p>
            <p className="text-xs text-chalk/60">
              Questions or spec updates?{" "}
              <Link
                href="/contact"
                className="text-champagne underline underline-offset-2 hover:text-chalk"
              >
                Send a note
              </Link>{" "}
              or email{" "}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-champagne underline underline-offset-2 hover:text-chalk"
              >
                {BUSINESS.email}
              </a>
              .
            </p>
          </div>

          {/* Navigate */}
          <div className="md:col-span-4">
            <h3 className="font-mono font-semibold text-[11px] tracking-[0.22em] uppercase text-champagne mb-4">
              01 // Navigate
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2">
              {NAVIGATE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-chalk/80 hover:text-champagne text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Topics — real filtered /blog?category=... links */}
          <div className="md:col-span-3">
            <h3 className="font-mono font-semibold text-[11px] tracking-[0.22em] uppercase text-champagne mb-4">
              02 // Field Topics
            </h3>
            <ul className="space-y-2">
              {BUSINESS.footerTopics.map((topic) => (
                <li key={topic.href}>
                  <Link
                    href={topic.href}
                    className="text-chalk/80 hover:text-champagne text-sm transition-colors"
                  >
                    {topic.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/14 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-chalk/60 text-xs tracking-wide">
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights
            reserved.
          </p>
          <p className="font-mono text-chalk/60 text-xs uppercase tracking-wider">
            Manufacturer-verified specs · Zero sponsored rankings
          </p>
          <p className="text-chalk/65 text-xs">
            {BUSINESS.credit.prefix}{" "}
            <a
              href={BUSINESS.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-champagne underline underline-offset-2 hover:text-chalk"
            >
              {BUSINESS.credit.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
