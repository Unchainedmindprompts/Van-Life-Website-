"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  OPEN_DRAWER_EVENT,
  useGarageNavBadge,
} from "@/lib/garage-nav-badge";

const QuickFitFilterDialog = dynamic(() => import("./QuickFitFilterDialog"), {
  ssr: false,
});

export default function MyGarageNavControl({
  mobile = false,
  mobileCompact = false,
  onNavigate,
}: {
  mobile?: boolean;
  mobileCompact?: boolean;
  onNavigate?: () => void;
}) {
  const { totalSavedCount, totalRigsCount, isSampleDemo, hasProfile } =
    useGarageNavBadge();
  const [open, setOpen] = useState(false);

  // Only open the quick-filter sheet when an inline "Edit Fit Rules" button dispatches OPEN_DRAWER_EVENT
  useEffect(() => {
    if (mobile || mobileCompact) return;
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_DRAWER_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_DRAWER_EVENT, onOpen);
  }, [mobile, mobileCompact]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const navLink = mobile ? (
    <Link
      href="/garage"
      onClick={onNavigate}
      className="flex items-center justify-between w-full py-3 px-4 bg-basalt border border-white/20 rounded-sm text-left"
    >
      <span className="font-display text-base font-bold tracking-[0.14em] uppercase text-champagne">
        My Van Garage
      </span>
      <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-xs bg-signal text-chalk">
        {isSampleDemo
          ? "Demo"
          : totalSavedCount > 0
            ? `${totalSavedCount} Saved`
            : "Open"}
      </span>
    </Link>
  ) : mobileCompact ? (
    <Link
      href="/garage"
      onClick={onNavigate}
      aria-label="Open My Van Garage"
      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-display font-bold tracking-[0.13em] uppercase bg-basalt/90 border border-white/22 text-chalk rounded-sm"
    >
      <span>Garage</span>
      <span
        className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-xs leading-none ${
          isSampleDemo
            ? "bg-champagne/25 text-champagne border border-champagne/40"
            : totalSavedCount > 0
              ? "bg-signal text-chalk"
              : "bg-basalt-deep text-champagne"
        }`}
      >
        {isSampleDemo ? "DEMO" : totalSavedCount}
      </span>
    </Link>
  ) : (
    <Link
      href="/garage"
      onClick={onNavigate}
      aria-label="Open My Van Garage"
      title={
        isSampleDemo
          ? "Example Build Library active — click to inspect or clear"
          : totalSavedCount > 0
            ? `${totalRigsCount} Rigs · ${totalSavedCount} total items in My Van Garage`
            : "Open My Van Garage"
      }
      className="relative inline-flex items-center gap-1.5 px-3 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase whitespace-nowrap bg-basalt/90 hover:bg-basalt border border-white/22 hover:border-champagne text-chalk rounded-sm transition-colors"
    >
      <span>Garage</span>
      {isSampleDemo ? (
        <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-xs bg-champagne/20 border border-champagne/45 text-champagne leading-none">
          DEMO
        </span>
      ) : totalSavedCount > 0 ? (
        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-xs bg-signal text-chalk leading-none">
          {totalSavedCount}
        </span>
      ) : hasProfile ? (
        <span
          className="w-2 h-2 rounded-full bg-alpine-bright"
          title="Fit Filter Active"
        />
      ) : (
        <span className="font-mono text-[9px] text-champagne/80 leading-none">
          +
        </span>
      )}
    </Link>
  );

  return (
    <>
      {navLink}
      {open && <QuickFitFilterDialog onClose={() => setOpen(false)} />}
    </>
  );
}
