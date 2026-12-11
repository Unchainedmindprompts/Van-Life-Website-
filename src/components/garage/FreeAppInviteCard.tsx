"use client";

import Link from "next/link";
import { useBuyerGarage } from "@/lib/use-buyer-garage";

export default function FreeAppInviteCard({
  eyebrow = "My Van Garage · Built Right Into StarryVan · Zero Login",
  heading = "Save Your Favorite Vans, Parts & Links In One Place.",
  description = "Bookmark vans, wheels, suspension kits, and links from any site—then text or email your board link to yourself, your spouse, or a builder.",
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
}) {
  const { totalSavedCount } = useBuyerGarage();

  return (
    <aside
      aria-label="My Van Garage"
      className="bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-xl"
    >
      <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
      <div className="p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="max-w-xl">
          <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne block mb-1">
            {eyebrow}
          </span>
          <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk leading-tight">
            {heading}
          </h3>
          <p className="text-xs sm:text-sm text-chalk/80 leading-relaxed mt-1.5">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/garage"
            className="px-5 py-3 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors whitespace-nowrap"
          >
            {totalSavedCount > 0
              ? `Open My Garage (${totalSavedCount}) →`
              : "Open My Van Garage →"}
          </Link>
        </div>
      </div>
    </aside>
  );
}
