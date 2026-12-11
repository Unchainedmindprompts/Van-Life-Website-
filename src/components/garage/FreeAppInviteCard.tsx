"use client";

import Link from "next/link";
import { useBuyerGarage } from "@/lib/use-buyer-garage";

export default function FreeAppInviteCard({
  eyebrow = "Free StarryVan Garage App · $0 · Zero Login Or Spam",
  heading = "Comparing Vans Or Planning Upfits? Save Everything In Your Van Garage.",
  description = "Pin verified Class B & 4x4 rigs, Method wheels, Agile/Van Compass suspension kits, Facebook Marketplace links, and builder notes onto one shareable board—or tell Siri, Grok, ChatGPT, or Claude to drop gear straight into your Garage.",
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
}) {
  const { totalSavedCount } = useBuyerGarage();

  return (
    <aside
      aria-label="Free StarryVan Garage App"
      className="bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-xl"
    >
      <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
      <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-champagne">
              {eyebrow}
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-alpine/30 border border-alpine-bright/50 text-alpine-bright rounded-xs">
              AI Bot &amp; Phone Home-Screen Ready
            </span>
          </div>
          <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk leading-tight">
            {heading}
          </h3>
          <p className="text-xs sm:text-sm text-chalk/80 leading-relaxed mt-2">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/garage"
            className="px-5 py-3.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors whitespace-nowrap"
          >
            {totalSavedCount > 0
              ? `Open My Van Garage (${totalSavedCount} Saved) →`
              : "Open Free StarryVan Garage App →"}
          </Link>
          <Link
            href="/garage#deal-radar"
            className="px-4 py-3.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/20 text-champagne rounded-sm transition-colors whitespace-nowrap"
          >
            Set Zero-Spam Deal Radar
          </Link>
        </div>
      </div>
    </aside>
  );
}
