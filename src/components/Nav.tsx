"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import MyGarageNavControl from "@/components/garage/MyGarageNavControl";

const NAV_LINKS: { href: string; label: string; xlOnly?: boolean }[] = [
  { href: "/compare", label: "Compare" },
  { href: "/4x4-class-c-rvs", label: "4x4 Class C" },
  { href: "/market", label: "All Rigs" },
  { href: "/systems", label: "Systems" },
  { href: "/builders", label: "Builders" },
  { href: "/blog", label: "Articles", xlOnly: true },
  { href: "/for-sale", label: "Market Watch", xlOnly: true },
];

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrolledSnapshot() {
  return window.scrollY > 10;
}

function getServerScrolledSnapshot() {
  return false;
}

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isScrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolledSnapshot,
    getServerScrolledSnapshot
  );

  // All primary and secondary routes start with a full-bleed photo curtain or Basalt crown behind the header
  const isTransparent = Boolean(pathname) && !isScrolled && !menuOpen;

  const headerSurfaceCls = isTransparent
    ? "bg-gradient-to-b from-basalt-deep/85 via-basalt-deep/42 to-transparent border-b border-white/12"
    : "bg-basalt-deep border-b border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.48)]";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${headerSurfaceCls}`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Logo Lockup */}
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
            className="h-11 lg:h-12 w-auto shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg lg:text-2xl tracking-[0.18em] text-chalk uppercase leading-none whitespace-nowrap group-hover:text-champagne transition-colors">
              STARRY VAN
            </span>
            <span className="hidden sm:block font-mono text-[9px] tracking-[0.22em] text-champagne/85 uppercase mt-1 leading-none">
              Class B &amp; 4x4 Class C Ledger
            </span>
          </div>
        </Link>

        {/* Desktop Navigation (switches to drawer below 1024px so tablet viewports never clip Find My Rig) */}
        <div className="hidden lg:flex items-center gap-3.5 xl:gap-5 shrink-0">
          {NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${
                  item.xlOnly ? "hidden xl:inline-flex " : "inline-flex "
                }relative py-1.5 text-xs xl:text-sm font-display font-semibold tracking-[0.14em] uppercase whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-chalk after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[3px] after:bg-signal"
                    : "text-chalk/85 hover:text-champagne"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <MyGarageNavControl />
          <Link
            href="/find-my-van"
            className="px-4 xl:px-5 py-2.5 text-xs xl:text-sm font-display font-bold tracking-[0.16em] uppercase whitespace-nowrap bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors shadow-sm shadow-black/40"
          >
            Find My Rig
          </Link>
        </div>

        {/* Mobile & Tablet Garage Pill + Menu Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <MyGarageNavControl mobileCompact />
          <button
            type="button"
            className="text-chalk hover:text-champagne transition-colors p-2 -mr-2"
            onClick={() => setMenuOpen((prev) => !prev)}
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
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-basalt-deep border-t border-white/14 px-6 py-6 flex flex-col gap-4 shadow-2xl">
          <div className="w-10 h-[3px] bg-signal mb-1" aria-hidden="true" />
          <MyGarageNavControl mobile onNavigate={() => setMenuOpen(false)} />
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-base font-semibold tracking-[0.14em] text-chalk/90 hover:text-champagne uppercase transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item.label === "Compare"
                ? "Compare Class B & 4x4 Rigs"
                : item.label === "4x4 Class C"
                  ? "4x4 Class C & Super C Showroom"
                  : item.label === "All Rigs"
                    ? "All Rigs — Full Market Index"
                    : item.label === "Systems"
                      ? "Systems & Calculators"
                      : item.label === "Market Watch"
                        ? "Market Watch & Spec Checker"
                        : item.label === "Builders"
                          ? "Custom Overland Builders"
                          : item.label}
            </Link>
          ))}
          <Link
            href="/about"
            className="font-display text-base font-semibold tracking-[0.14em] text-chalk/90 hover:text-champagne uppercase transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="font-display text-base font-semibold tracking-[0.14em] text-chalk/90 hover:text-champagne uppercase transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
          <Link
            href="/sell"
            className="font-display text-base font-semibold tracking-[0.14em] text-champagne hover:text-chalk uppercase transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            List a Van / Build Slot
          </Link>
          <Link
            href="/find-my-van"
            className="inline-block w-fit mt-2 px-6 py-3 text-sm font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Take 11-Question Match Quiz &rarr;
          </Link>
        </div>
      )}
    </header>
  );
}
