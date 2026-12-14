"use client";

import Link from "next/link";
import { useGarageNavBadge } from "@/lib/garage-nav-badge";

export default function FreeAppInviteCard({
  eyebrow = "My Van Garage · Your Personal Rig, Accessory & Idea Library",
  heading = "Drowning In Open Browser Tabs? Collect Every Rig, Upgrade & Idea Photo In One Place.",
  description = "Copy and paste links from any website—Facebook Marketplace & RVTrader rigs, wheel & rack brands, or interior layout photos—save StarryVan models and suspension kits with personal notes, and share one clean link with your spouse or custom builder.",
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
}) {
  const { totalSavedCount } = useGarageNavBadge();

  return (
    <aside
      aria-label="My Van Garage"
      className="bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-xl"
    >
      <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
      <div className="p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="max-w-2xl">
          <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne block mb-1">
            {eyebrow}
          </span>
          <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk leading-tight">
            {heading}
          </h3>
          <p className="text-xs sm:text-sm text-chalk/85 leading-relaxed mt-2">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/garage"
            className="px-5 py-3.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors whitespace-nowrap"
          >
            {totalSavedCount > 0
              ? `Open My Van Garage (${totalSavedCount} Saved) →`
              : "Start My Van Garage (Free) →"}
          </Link>
        </div>
      </div>
    </aside>
  );
}
