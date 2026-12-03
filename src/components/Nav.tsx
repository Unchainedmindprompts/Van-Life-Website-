"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS: { href: string; label: string; xlOnly?: boolean }[] = [
  { href: "/for-sale", label: "For Sale" },
  { href: "/compare", label: "Compare" },
  { href: "/systems", label: "Systems" },
  { href: "/builders", label: "Builders" },
  { href: "/market", label: "All Vans" },
  { href: "/blog", label: "Articles" },
  { href: "/about", label: "About", xlOnly: true },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal-950/92 backdrop-blur-md border-b border-charcoal-700">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Starry Van Home"
        >
          <Image
            src="/images/logo-sv-header.png"
            alt=""
            width={64}
            height={60}
            className="h-11 lg:h-13 w-auto shrink-0"
          />
          <span className="font-display font-bold text-base lg:text-xl tracking-[0.16em] lg:tracking-widest text-sand-200 uppercase whitespace-nowrap group-hover:text-earth-300 transition-colors">
            STARRY VAN
          </span>
        </Link>

        {/* Desktop & Tablet links — non-wrapping across 768px–1440px+ */}
        <div className="hidden md:flex items-center gap-2.5 lg:gap-5 xl:gap-6 shrink-0">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${
                item.xlOnly ? "hidden xl:inline-block " : ""
              }text-[11px] lg:text-sm font-medium tracking-wide lg:tracking-wider text-sand-300 hover:text-earth-300 uppercase whitespace-nowrap transition-colors`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/find-my-van"
            className="px-3 lg:px-5 py-2 text-[11px] lg:text-sm font-display font-bold tracking-wide lg:tracking-wider uppercase whitespace-nowrap bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
          >
            Find My Van
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden text-sand-200 hover:text-earth-300 transition-colors p-2 -mr-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-charcoal-950 border-t border-charcoal-700 px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wider text-sand-300 hover:text-earth-300 uppercase transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item.label === "Compare"
                ? "Compare Vans"
                : item.label === "Systems"
                  ? "Van Systems & Power Kits"
                  : item.label === "For Sale"
                    ? "Vans For Sale"
                    : item.label === "Builders"
                      ? "PNW Custom Builders"
                      : item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="text-sm font-medium tracking-wider text-sand-300 hover:text-earth-300 uppercase transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
          <Link
            href="/sell"
            className="text-sm font-medium tracking-wider text-earth-300 hover:text-earth-200 uppercase transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            List a Van / Build Slot
          </Link>
          <Link
            href="/find-my-van"
            className="inline-block w-fit px-5 py-2.5 text-sm font-display font-bold tracking-wider uppercase bg-earth-600 hover:bg-earth-500 text-sand-100 rounded transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Find My Van
          </Link>
        </div>
      )}
    </header>
  );
}
