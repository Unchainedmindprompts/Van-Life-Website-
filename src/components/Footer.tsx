import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";

const NAVIGATE_LINKS = [
  { href: "/for-sale", label: "Vans For Sale & Builder Slots" },
  { href: "/sell", label: "List a Van / Builder Slot" },
  { href: "/compare", label: "Compare Class B Vans" },
  { href: "/systems", label: "Van Systems & Hardware" },
  { href: "/systems/off-grid-power-kits", label: "48V Power Kits & A/C Sizer" },
  { href: "/systems/van-suspension", label: "Van Suspension & Anti-Sway" },
  { href: "/builders", label: "PNW Custom Builders (ID/WA/OR)" },
  { href: "/market", label: "All Vans (82-Model Index)" },
  { href: "/find-my-van", label: "Find My Van Quiz" },
  { href: "/blog", label: "Guides & Reviews" },
  { href: "/about", label: "About Mark & Verification" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
] as const;

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 border-t border-charcoal-700 py-14 mt-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-4 group"
            >
              <Image
                src="/images/logo-sv-header.png"
                alt=""
                width={56}
                height={53}
                className="h-12 w-auto"
              />
              <span className="font-display font-bold text-lg tracking-widest text-sand-200 uppercase group-hover:text-earth-300 transition-colors">
                {BUSINESS.name.toUpperCase()}
              </span>
            </Link>
            <p className="text-sand-400 text-sm leading-relaxed mb-3">
              Independent Class B camper and adventure van guidance built on
              manufacturer-verified specifications—written by{" "}
              {BUSINESS.founder.name} in {BUSINESS.address.display} from real
              ownership of a {BUSINESS.founder.vanOwned}.
            </p>
            <p className="text-xs text-sand-500">
              Questions or spec updates?{" "}
              <Link
                href="/contact"
                className="text-earth-400 underline hover:text-earth-300"
              >
                Send a note
              </Link>{" "}
              or email{" "}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-earth-400 underline hover:text-earth-300"
              >
                {BUSINESS.email}
              </a>
              .
            </p>
          </div>

          {/* Navigate */}
          <div>
            <h3 className="font-display font-bold text-xs tracking-widest uppercase text-earth-400 mb-4">
              Navigate
            </h3>
            <ul className="space-y-2">
              {NAVIGATE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sand-300 hover:text-earth-300 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Topics — real filtered /blog?category=... links */}
          <div>
            <h3 className="font-display font-bold text-xs tracking-widest uppercase text-earth-400 mb-4">
              Topics
            </h3>
            <ul className="space-y-2">
              {BUSINESS.footerTopics.map((topic) => (
                <li key={topic.href}>
                  <Link
                    href={topic.href}
                    className="text-sand-300 hover:text-earth-300 text-sm transition-colors"
                  >
                    {topic.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-charcoal-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sand-400 text-xs tracking-wide">
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights
            reserved.
          </p>
          <p className="text-sand-400 text-xs">
            Manufacturer-verified specs · Zero sponsored rankings.
          </p>
          <p className="text-sand-400 text-xs">
            {BUSINESS.credit.prefix}{" "}
            <a
              href={BUSINESS.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-sand-200"
            >
              {BUSINESS.credit.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
