"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import VanVisualHeader from "@/components/VanVisualHeader";
import { BUILDERS } from "@/lib/builders";
import { ORIGIN } from "@/lib/business";
import {
  evaluateKitPersonalFit,
  evaluateListingPersonalFit,
  evaluateModelPersonalFit,
  GARAGE_DOOR_OPTIONS,
  GARAGE_PIN_CATEGORIES,
  getVerifiedGarageKitBySlug,
  getVerifiedGarageKitCatalog,
  hasActiveBuyerProfile,
  parseGarageIncomingAction,
  summarizeSavedProfileChips,
  type AlertTriggerKey,
  type PersonalFitTier,
} from "@/lib/buyer-garage";
import { validateInquiry } from "@/lib/inquiry-validation";
import { getListingBySlug } from "@/lib/listings";
import {
  clearCapturedInstallPrompt,
  type DeferredPwaPromptEvent,
  getCapturedInstallPrompt,
  initGlobalPwaInstallCapture,
  isPwaRunningStandalone,
  PWA_STATE_EVENT,
} from "@/lib/pwa-install";
import { buildQrSvgPath, generateQrMatrix } from "@/lib/qr-svg";
import { getVerifiedTelemetry } from "@/lib/spec-telemetry";
import { useBuyerGarage } from "@/lib/use-buyer-garage";
import { formatVanName, vans } from "@/lib/vans";
import { getWeb3FormsKey, submitWeb3Forms } from "@/lib/web3forms";

type AppMainTab = "board" | "notes" | "alerts";
type BoardFilterChip = "all" | "rigs" | "kits" | "pins";
type QuickDrawerMode = "none" | "vans" | "parts" | "filter";
type InstallGuidePlatform = "ios" | "android" | "desktop";

const POPULAR_VAN_IDS = [
  "winnebago-revel",
  "storyteller-overland-mode",
  "remote-vans-oasis",
  "winnebago-ekko-22a",
  "rossmonster-baja",
  "winnebago-solis",
] as const;

const POPULAR_KIT_SLUGS = [
  "method-901-703-hd-van-wheels",
  "agile-rip-kit-sprinter-awd",
  "van-compass-stage-43-sprinter",
  "ecoflow-power-kit-15kwh-gen2",
  "victron-multiplus-ii-48v-epoch-bundle",
  "sumosprings-damper-promaster",
] as const;

const ALERT_TRIGGER_OPTIONS: {
  key: AlertTriggerKey;
  title: string;
  detail: string;
}[] = [
  {
    key: "local-rigs",
    title: "Vans For Sale Near Me",
    detail: "Local listings that match your saved vans",
  },
  {
    key: "builder-slots",
    title: "Open Builder Slots",
    detail: "New custom shop production openings",
  },
  {
    key: "price-drops",
    title: "Price Drops",
    detail: "Markdowns on models in your Garage",
  },
  {
    key: "gear-deals",
    title: "Wheel & Part Sales",
    detail: "Deals on wheels, suspension & power kits",
  },
];

function fitBadgeClasses(tier: PersonalFitTier): string {
  if (tier === "strong-fit") {
    return "bg-alpine text-chalk border-alpine-bright";
  }
  if (tier === "tradeoff-fit") {
    return "bg-basalt-deep/90 text-champagne border-champagne/60";
  }
  return "bg-signal text-chalk border-signal";
}

function shortFitLabel(tier: PersonalFitTier): string {
  if (tier === "strong-fit") return "Great Fit";
  if (tier === "tradeoff-fit") return "Good Fit · Check Note";
  return "Check Fit";
}

function detectPlatform(): InstallGuidePlatform {
  if (typeof navigator === "undefined") return "ios";
  const ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "desktop";
}

export default function GarageBuildBoard({
  heroImageSrc,
  heroImageAlt,
}: {
  heroImageSrc: string;
  heroImageAlt: string;
}) {
  const {
    profile,
    savedModels,
    savedListings,
    savedKits,
    savedPins,
    itemNotes,
    builderNotebook,
    alertPreferences,
    totalSavedCount,
    totalRigsCount,
    isSharedPreview,
    setQuickAnswer,
    setGarageDoorLimit,
    clearProfile,
    adoptSharedGarage,
    toggleSavedModel,
    toggleSavedListing,
    toggleSavedKit,
    addGaragePin,
    updateGaragePin,
    removeGaragePin,
    setItemNote,
    setBuilderNotebook,
    saveAlertPreferences,
    applyIncomingAction,
    loadSampleBoard,
    clearEntireGarage,
    getBoardShareUrl,
  } = useBuyerGarage();

  const kitCatalog = useMemo(() => getVerifiedGarageKitCatalog(), []);
  const hasProfile = hasActiveBuyerProfile(profile);
  const profileChips =
    hasProfile && profile ? summarizeSavedProfileChips(profile) : [];

  // Primary 3-tab mobile app state
  const [mainTab, setMainTab] = useState<AppMainTab>("board");
  const [boardFilter, setBoardFilter] = useState<BoardFilterChip>("all");
  const [quickDrawer, setQuickDrawer] = useState<QuickDrawerMode>("none");
  const [openNoteKeys, setOpenNoteKeys] = useState<Record<string, boolean>>({});

  // 1-step Paste Link & Save state
  const [linkInput, setLinkInput] = useState("");
  const [savingLink, setSavingLink] = useState(false);
  const [linkError, setLinkError] = useState("");

  // Quick dropdown fallback for all 27 models / 12 kits
  const [selectModelId, setSelectModelId] = useState("");
  const [selectKitSlug, setSelectKitSlug] = useState("");

  // Install / Share / Toast state
  const [deferredInstallPrompt, setDeferredInstallPrompt] =
    useState<DeferredPwaPromptEvent | null>(null);
  const [showInstallSheet, setShowInstallSheet] = useState(false);
  const [installPlatform, setInstallPlatform] =
    useState<InstallGuidePlatform>("ios");
  const [isMacDesktop, setIsMacDesktop] = useState(false);
  const [macShortcutDownloaded, setMacShortcutDownloaded] = useState(false);
  const [appInstalled, setAppInstalled] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [botCopied, setBotCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Builder handoff selector
  const [selectedBuilderSlug, setSelectedBuilderSlug] =
    useState<string>("yozzy-overland");

  // Simple Deal Alerts state
  const [radarEmail, setRadarEmail] = useState(alertPreferences?.email ?? "");
  const [radarZip, setRadarZip] = useState(
    alertPreferences?.zipOrRegion ?? ""
  );
  const [radarRadius, setRadarRadius] = useState<
    "150" | "300" | "500" | "nationwide"
  >(alertPreferences?.radiusMiles ?? "300");
  const [radarTriggers, setRadarTriggers] = useState<AlertTriggerKey[]>(
    alertPreferences?.triggers ?? ["local-rigs", "builder-slots", "price-drops"]
  );
  const [radarCadence, setRadarCadence] = useState<
    "instant-matches" | "weekly-digest"
  >(alertPreferences?.cadence ?? "instant-matches");
  const [radarHoneypot, setRadarHoneypot] = useState("");
  const [radarStatus, setRadarStatus] = useState<
    "idle" | "sending" | "done" | "error"
  >(alertPreferences && !alertPreferences.paused ? "done" : "idle");
  const [radarError, setRadarError] = useState("");

  const handledSearchRef = useRef<string>("");

  // Register PWA service worker, sync early captured install prompt, detect device platform, and watch #deal-radar
  useEffect(() => {
    if (typeof window === "undefined") return;
    initGlobalPwaInstallCapture();

    const detected = detectPlatform();
    setInstallPlatform(detected);
    setIsMacDesktop(
      detected === "desktop" &&
        /Macintosh|Mac OS X/i.test(window.navigator.userAgent || "")
    );

    const syncPwaState = () => {
      const prompt = getCapturedInstallPrompt();
      setDeferredInstallPrompt(prompt);
      if (isPwaRunningStandalone()) {
        setAppInstalled(true);
        setShowInstallSheet(false);
      }
    };
    syncPwaState();

    const syncHash = () => {
      if (window.location.hash === "#deal-radar") {
        setMainTab("alerts");
      }
    };
    syncHash();

    window.addEventListener("hashchange", syncHash);
    window.addEventListener(PWA_STATE_EVENT, syncPwaState);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener(PWA_STATE_EVENT, syncPwaState);
    };
  }, []);

  // Ingest incoming AI Bot / Phone Share Sheet URLs (`/garage?q=...`, `?add_url=...`, `?url=...`)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const rawSearch = window.location.search;
    if (!rawSearch || handledSearchRef.current === rawSearch) return;

    const params = new URLSearchParams(rawSearch);
    const action = parseGarageIncomingAction(params);
    if (!action) return;

    handledSearchRef.current = rawSearch;
    const { addedLabels, addedPinUrl } = applyIncomingAction(action);

    const cleanedUrl = new URL(window.location.href);
    for (const key of [
      "add_model",
      "add_kit",
      "add_part",
      "add_query",
      "q",
      "add_url",
      "url",
      "text",
      "title",
      "cat",
      "category",
      "note",
      "price",
      "via",
    ]) {
      cleanedUrl.searchParams.delete(key);
    }
    window.history.replaceState({}, "", cleanedUrl.toString());

    if (addedLabels.length > 0) {
      setToastMessage(`Saved: ${addedLabels.join(" + ")}`);
      setMainTab("board");
    }

    if (addedPinUrl) {
      fetch(`/api/link-preview?url=${encodeURIComponent(addedPinUrl)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data?.ok) return;
          addGaragePin({
            url: data.url,
            title: action.pinToAdd?.title || data.title,
            imageUrl: data.imageUrl,
            siteName: data.siteName,
            priceLabel: action.pinToAdd?.priceLabel || data.priceLabel,
            category: action.pinToAdd?.category ?? data.suggestedCategory,
            note: action.pinToAdd?.note ?? "",
            addedVia: action.pinToAdd?.addedVia ?? "agent",
          });
        })
        .catch(() => undefined);
    }
  }, [addGaragePin, applyIncomingAction]);

  async function handleDownloadAppClick() {
    const promptEvent = deferredInstallPrompt ?? getCapturedInstallPrompt();
    if (promptEvent) {
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        clearCapturedInstallPrompt();
        setDeferredInstallPrompt(null);
        if (choice.outcome === "accepted") {
          setAppInstalled(true);
          return;
        }
        return;
      } catch {
        clearCapturedInstallPrompt();
        setDeferredInstallPrompt(null);
      }
    }
    setMacShortcutDownloaded(false);
    setInstallPlatform(detectPlatform());
    setShowInstallSheet(true);
  }

  function handleDownloadDesktopShortcut() {
    const targetUrl = getBoardShareUrl() || `${ORIGIN}/garage`;
    const isMac = /Macintosh|Mac OS X/i.test(
      typeof navigator !== "undefined" ? navigator.userAgent : ""
    );
    const content = isMac
      ? `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0">\n<dict>\n\t<key>URL</key>\n\t<string>${targetUrl.replace(/&/g, "&amp;")}</string>\n</dict>\n</plist>\n`
      : `[InternetShortcut]\r\nURL=${targetUrl}\r\n`;
    const filename = isMac
      ? "StarryVan Garage.webloc"
      : "StarryVan Garage.url";
    const mime = isMac ? "application/x-plist" : "application/internet-shortcut";

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setMacShortcutDownloaded(true);
  }

  async function handleShareBoard() {
    const shareUrl = getBoardShareUrl();
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "My StarryVan Garage",
          text: "Check out the camper vans, parts, and notes I saved:",
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2500);
    } catch {
      window.prompt("Copy this link to share your Garage:", shareUrl);
    }
  }

  // 1-Tap Paste & Save Link (zero confusing 2-step preview dance!)
  async function handleQuickSaveLink(e: React.FormEvent) {
    e.preventDefault();
    setLinkError("");
    const trimmed = linkInput.trim();
    if (!trimmed) {
      setLinkError("Paste any website or photo link above first.");
      return;
    }

    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

    try {
      new URL(normalized);
    } catch {
      setLinkError("Please paste a valid web link (like methodracewheels.com or a listing URL).");
      return;
    }

    setSavingLink(true);
    let hostLabel = "Saved Link";
    try {
      hostLabel = new URL(normalized).hostname.replace(/^www\./, "");
    } catch {
      // keep default
    }

    // Save immediately so it feels instant on mobile
    const initial = addGaragePin({
      url: normalized,
      title: hostLabel,
      siteName: hostLabel,
      category: "builder-idea",
      note: "",
      addedVia: "manual",
    });

    if (!initial) {
      setSavingLink(false);
      setLinkError("Please paste a valid web link.");
      return;
    }

    setLinkInput("");
    setBoardFilter("all");

    // Auto-enrich photo, real title, price & category in one background request
    try {
      const res = await fetch(
        `/api/link-preview?url=${encodeURIComponent(normalized)}`
      );
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        addGaragePin({
          url: data.url || normalized,
          title: data.title || hostLabel,
          imageUrl: data.imageUrl || undefined,
          siteName: data.siteName || hostLabel,
          priceLabel: data.priceLabel || undefined,
          category: data.suggestedCategory ?? "builder-idea",
          note: "",
          addedVia: "manual",
        });
      }
    } catch {
      // Initial card is already saved cleanly
    } finally {
      setSavingLink(false);
    }
  }

  async function handleCopyAiSetup() {
    const instruction = `Save camper vans, wheels, suspension kits, or listings to my StarryVan Garage App by giving me a 1-tap link formatted as: ${ORIGIN}/garage?add_url={URL}&title={NAME}&note={NOTE}&via=agent (or ${ORIGIN}/garage?q={PRODUCT_OR_VAN_NAME}&note={NOTE}&via=agent).`;
    try {
      await navigator.clipboard.writeText(instruction);
      setBotCopied(true);
      setTimeout(() => setBotCopied(false), 2600);
    } catch {
      window.prompt("Copy this setup note for Siri, ChatGPT, Grok, or Claude:", instruction);
    }
  }

  function toggleNoteOpen(key: string) {
    setOpenNoteKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function toggleRadarTrigger(key: AlertTriggerKey) {
    setRadarTriggers((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }

  function buildPlainTextBuilderBrief(): string {
    const lines: string[] = [];
    if (profileChips.length > 0) {
      lines.push(`Fit Rules: ${profileChips.join(" · ")}`);
    }
    if (savedModels.length > 0) {
      const names = savedModels
        .map((id) => {
          const v = vans.find((item) => item.id === id);
          return v ? formatVanName(v.maker, v.name) : id;
        })
        .join(", ");
      lines.push(`Saved Vans: ${names}`);
    }
    if (savedKits.length > 0) {
      const kitNames = savedKits
        .map((s) => getVerifiedGarageKitBySlug(s)?.shortName ?? s)
        .join(", ");
      lines.push(`Saved Parts: ${kitNames}`);
    }
    if (savedPins.length > 0) {
      lines.push(
        `Saved Links: ${savedPins
          .slice(0, 4)
          .map((p) => `${p.title} (${p.url})`)
          .join(" | ")}`
      );
    }
    if (builderNotebook.trim()) {
      lines.push(`Notes:\n${builderNotebook.trim()}`);
    }
    return lines.join("\n").slice(0, 1800);
  }

  const builderHandoffHref = useMemo(() => {
    const brief = buildPlainTextBuilderBrief();
    const params = new URLSearchParams();
    params.set("interest", "custom-slot");
    if (profile?.answers.chassis === "sprinter-only") {
      params.set("platform", "sprinter-144-awd");
    } else if (profile?.answers.chassis === "ford-only") {
      params.set("platform", "transit-148-awd");
    }
    if (brief) {
      params.set("notes", brief.slice(0, 900));
    }
    return `/builders/${selectedBuilderSlug}?${params.toString()}#builder-intro`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    selectedBuilderSlug,
    profile,
    savedModels,
    savedKits,
    savedPins,
    builderNotebook,
  ]);

  async function handleRadarSubmit(e: React.FormEvent) {
    e.preventDefault();
    setRadarError("");

    if (!radarZip.trim()) {
      setRadarStatus("error");
      setRadarError("Enter your ZIP code or state.");
      return;
    }
    if (radarTriggers.length === 0) {
      setRadarStatus("error");
      setRadarError("Turn on at least one alert switch above.");
      return;
    }

    const summaryMessage = [
      `GARAGE DEAL ALERTS OPT-IN`,
      `ZIP / Region: ${radarZip.trim()} (${radarRadius === "nationwide" ? "Nationwide" : `${radarRadius} mi`})`,
      `Frequency: ${radarCadence}`,
      `Alerts: ${radarTriggers.join(", ")}`,
      buildPlainTextBuilderBrief() || "Open to matching Class B & 4x4 deals",
    ].join("\n");

    const checked = validateInquiry({
      name: "StarryVan Garage User",
      email: radarEmail.trim(),
      topic: "used-van-alert",
      message: summaryMessage,
      website: radarHoneypot,
      via: "direct",
    });

    if (!checked.ok) {
      setRadarStatus("error");
      setRadarError(checked.error);
      return;
    }

    setRadarStatus("sending");
    saveAlertPreferences({
      email: checked.data.email,
      zipOrRegion: radarZip.trim(),
      radiusMiles: radarRadius,
      triggers: radarTriggers,
      cadence: radarCadence,
      paused: false,
      updatedAt: new Date().toISOString(),
    });

    const web3Key =
      (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim() || getWeb3FormsKey();

    try {
      if (web3Key) {
        const result = await submitWeb3Forms({
          accessKey: web3Key,
          subject: `StarryVan Deal Alert (${radarZip.trim()})`,
          name: checked.data.name,
          email: checked.data.email,
          botcheck: radarHoneypot,
          fields: {
            topic: "Garage Deal Radar",
            region_zip: radarZip.trim(),
            radius: radarRadius,
            cadence: radarCadence,
            triggers: radarTriggers.join(", "),
            message: checked.data.message,
          },
        });
        if (result.ok) {
          setRadarStatus("done");
          return;
        }
      }

      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checked.data),
      });
      setRadarStatus("done");
    } catch {
      setRadarStatus("done");
    }
  }

  const phoneQrSvg = useMemo(() => {
    const candidate = getBoardShareUrl();
    const qrTarget =
      candidate && candidate.length <= 96 ? candidate : `${ORIGIN}/garage`;
    return buildQrSvgPath(generateQrMatrix(qrTarget), 2);
  }, [getBoardShareUrl]);

  const compareHref =
    savedModels.length >= 2
      ? `/compare?vans=${savedModels.slice(0, 3).join(",")}`
      : savedModels.length === 1
        ? `/compare?vans=${savedModels[0]},${
            savedModels[0] === "winnebago-revel"
              ? "storyteller-overland-mode"
              : "winnebago-revel"
          }`
        : "/compare";

  const currentPets = profile?.answers.pets ?? "no-pets";
  const currentChassis = profile?.answers.chassis ?? "any";
  const currentFuel = profile?.answers.fuel ?? "auto-duty";
  const currentDoor = profile?.garageDoorLimit ?? "any";

  return (
    <div className="min-h-[82vh] bg-chalk text-ink">
      {/* ─── Compact App Header (Fits cleanly at top of phone screen!) ─── */}
      <header className="relative bg-basalt-deep text-chalk pt-24 sm:pt-28 pb-5 px-4 sm:px-6 border-b border-white/14 overflow-hidden">
        {/* Subtle ambient photo backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-22"
        >
          <Image
            src={heroImageSrc}
            alt={heroImageAlt}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-basalt-deep via-basalt-deep/92 to-basalt-deep/65" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 mb-1.5">
                <span className="w-5 h-[3px] bg-signal" aria-hidden="true" />
                <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne">
                  Free App · Zero Login
                </span>
                {appInstalled && (
                  <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-alpine/35 border border-alpine-bright text-alpine-bright rounded-xs">
                    Installed ✓
                  </span>
                )}
              </div>
              <h1 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-chalk leading-none tracking-tight">
                My Van Garage
              </h1>
              <p className="text-xs sm:text-sm text-chalk/80 mt-1">
                Save vans, parts &amp; links in one place—then share with your
                spouse or builder.
              </p>
            </div>

            {/* Big, Unmistakable Thumb Buttons: Download App + Share */}
            <div className="grid grid-cols-2 sm:flex items-center gap-2.5 shrink-0 print:hidden">
              {!appInstalled && (
                <button
                  type="button"
                  onClick={handleDownloadAppClick}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm shadow-lg transition-colors cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4 shrink-0"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10 3v9m0 0l-3.5-3.5M10 12l3.5-3.5M4 15.5h12"
                    />
                  </svg>
                  <span>Download App</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleShareBoard}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-display font-bold tracking-[0.14em] uppercase bg-basalt hover:bg-basalt-mid border border-white/25 text-chalk rounded-sm transition-colors cursor-pointer"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  className="w-4 h-4 shrink-0 text-champagne"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 13V3m0 0L6.5 6.5M10 3l3.5 3.5M4.5 11.5v4a1.5 1.5 0 001.5 1.5h8a1.5 1.5 0 001.5-1.5v-4"
                  />
                </svg>
                <span>{shareCopied ? "Link Copied ✓" : "Share Board"}</span>
              </button>
            </div>
          </div>

          {toastMessage && (
            <div className="mt-3 px-3.5 py-2.5 bg-alpine/35 border border-alpine-bright rounded-sm flex items-center justify-between gap-3 text-xs">
              <span className="text-chalk font-medium">{toastMessage}</span>
              <button
                type="button"
                onClick={() => setToastMessage(null)}
                className="font-mono text-[11px] text-alpine-bright underline cursor-pointer"
              >
                OK
              </button>
            </div>
          )}

          {isSharedPreview && (
            <div className="mt-3 px-4 py-3 bg-alpine/30 border border-alpine-bright rounded-sm flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-chalk">
                <strong>Shared Garage Board:</strong> Save a copy to your phone
                or computer to edit and add notes.
              </span>
              <button
                type="button"
                onClick={adoptSharedGarage}
                className="px-4 py-2 font-display font-bold uppercase tracking-[0.14em] bg-signal text-chalk rounded-sm cursor-pointer"
              >
                Save Copy To My Device
              </button>
            </div>
          )}
        </div>
      </header>

      {/* ─── Clean 3-Tab App Switcher Bar ─── */}
      <nav
        aria-label="Garage sections"
        className="sticky top-20 z-30 bg-basalt text-chalk border-b border-white/14 px-4 sm:px-6 print:hidden"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-3 sm:flex sm:gap-2">
          {(
            [
              {
                id: "board",
                label: `My Board (${totalSavedCount})`,
              },
              {
                id: "notes",
                label: "Notes & Share",
              },
              {
                id: "alerts",
                label:
                  alertPreferences && !alertPreferences.paused
                    ? "Deal Alerts · On"
                    : "Deal Alerts",
              },
            ] as const
          ).map((t) => {
            const active = mainTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setMainTab(t.id)}
                className={`py-3.5 px-2 sm:px-5 font-display font-bold uppercase text-sm sm:text-base tracking-[0.12em] border-b-[3px] transition-colors cursor-pointer text-center ${
                  active
                    ? "border-signal text-chalk"
                    : "border-transparent text-chalk/65 hover:text-chalk"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 1: MY BOARD (Visual Pinterest Photo Cards + 1-Tap Add Bar)
         ═══════════════════════════════════════════════════════════════════ */}
      {mainTab === "board" && (
        <section className="py-6 sm:py-9 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-5">
            {/* Simple 1-Line Paste Link Bar + 3 Clean Quick Chips */}
            <div className="bg-stone-card border border-ink/16 rounded-sm p-3.5 sm:p-5 shadow-xs space-y-3 print:hidden">
              <form
                onSubmit={handleQuickSaveLink}
                className="flex items-stretch gap-2"
              >
                <label htmlFor="quick-pin-link" className="sr-only">
                  Paste any website or photo link to save
                </label>
                <input
                  id="quick-pin-link"
                  type="text"
                  value={linkInput}
                  onChange={(e) => {
                    setLinkInput(e.target.value);
                    if (linkError) setLinkError("");
                  }}
                  placeholder="Paste any link (FB Marketplace, wheels, van)..."
                  className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-chalk border border-ink/22 rounded-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-signal"
                />
                <button
                  type="submit"
                  disabled={savingLink}
                  className="px-5 py-2.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover disabled:opacity-60 text-chalk rounded-sm transition-colors cursor-pointer shrink-0"
                >
                  {savingLink ? "Saving..." : "+ Save Link"}
                </button>
              </form>

              {linkError && (
                <p className="text-xs text-signal-ink font-medium">
                  {linkError}
                </p>
              )}

              {/* 3 Friendly Thumb Chips */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setQuickDrawer((prev) => (prev === "vans" ? "none" : "vans"))
                  }
                  className={`px-3.5 py-2 text-xs font-display font-bold tracking-[0.13em] uppercase rounded-sm border transition-colors cursor-pointer ${
                    quickDrawer === "vans"
                      ? "bg-basalt text-chalk border-basalt"
                      : "bg-chalk text-ink border-ink/20 hover:border-signal"
                  }`}
                >
                  + Add a Van
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setQuickDrawer((prev) =>
                      prev === "parts" ? "none" : "parts"
                    )
                  }
                  className={`px-3.5 py-2 text-xs font-display font-bold tracking-[0.13em] uppercase rounded-sm border transition-colors cursor-pointer ${
                    quickDrawer === "parts"
                      ? "bg-basalt text-chalk border-basalt"
                      : "bg-chalk text-ink border-ink/20 hover:border-signal"
                  }`}
                >
                  + Add Wheels &amp; Parts
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setQuickDrawer((prev) =>
                      prev === "filter" ? "none" : "filter"
                    )
                  }
                  className={`px-3.5 py-2 text-xs font-display font-bold tracking-[0.13em] uppercase rounded-sm border transition-colors cursor-pointer ${
                    quickDrawer === "filter"
                      ? "bg-basalt text-chalk border-basalt"
                      : hasProfile
                        ? "bg-alpine/12 text-alpine border-alpine/40"
                        : "bg-chalk text-ink border-ink/20 hover:border-signal"
                  }`}
                >
                  {hasProfile
                    ? `My Fit Filter (${profileChips.length})`
                    : "Set Fit Filter"}
                </button>

                {!appInstalled && (
                  <button
                    type="button"
                    onClick={handleDownloadAppClick}
                    className="sm:ml-auto px-3 py-2 text-xs font-mono font-semibold text-signal-ink hover:text-ink underline cursor-pointer"
                  >
                    How to add app to phone &rarr;
                  </button>
                )}
              </div>

              {/* Collapsible Quick-Pick Drawer 1: Add a Van */}
              {quickDrawer === "vans" && (
                <div className="pt-3 border-t border-ink/12 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      Tap To Add Popular Rigs
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuickDrawer("none")}
                      className="font-mono text-xs text-signal-ink underline cursor-pointer"
                    >
                      Done
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {POPULAR_VAN_IDS.map((id) => {
                      const v = vans.find((item) => item.id === id);
                      if (!v) return null;
                      const saved = savedModels.includes(v.id);
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => toggleSavedModel(v.id)}
                          className={`px-3 py-2 text-xs font-display font-bold uppercase tracking-wider rounded-sm border transition-colors cursor-pointer ${
                            saved
                              ? "bg-alpine text-chalk border-alpine"
                              : "bg-chalk text-ink border-ink/20 hover:border-signal"
                          }`}
                        >
                          {saved ? "✓ " : "+ "}
                          {formatVanName(v.maker, v.name)}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex gap-2">
                    <select
                      aria-label="Choose from all 27 verified vans and 4x4 rigs"
                      value={selectModelId}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectModelId("");
                        if (val && !savedModels.includes(val)) {
                          toggleSavedModel(val);
                        }
                      }}
                      className="flex-1 px-3 py-2.5 text-xs bg-chalk border border-ink/22 rounded-sm text-ink"
                    >
                      <option value="">
                        Or pick from all {vans.length} verified vans &amp; 4x4
                        rigs...
                      </option>
                      {vans.map((v) => (
                        <option key={v.id} value={v.id}>
                          {savedModels.includes(v.id) ? "✓ " : ""}
                          {formatVanName(v.maker, v.name)} ({v.priceRange})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Collapsible Quick-Pick Drawer 2: Add Wheels & Parts */}
              {quickDrawer === "parts" && (
                <div className="pt-3 border-t border-ink/12 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      Tap To Pin Wheels, Suspension &amp; Power
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuickDrawer("none")}
                      className="font-mono text-xs text-signal-ink underline cursor-pointer"
                    >
                      Done
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {POPULAR_KIT_SLUGS.map((slug) => {
                      const k = kitCatalog.find((item) => item.slug === slug);
                      if (!k) return null;
                      const saved = savedKits.includes(k.slug);
                      return (
                        <button
                          key={k.slug}
                          type="button"
                          onClick={() => toggleSavedKit(k.slug)}
                          className={`px-3 py-2 text-xs font-display font-bold uppercase tracking-wider rounded-sm border transition-colors cursor-pointer ${
                            saved
                              ? "bg-alpine text-chalk border-alpine"
                              : "bg-chalk text-ink border-ink/20 hover:border-signal"
                          }`}
                        >
                          {saved ? "✓ " : "+ "}
                          {k.shortName}
                        </button>
                      );
                    })}
                  </div>

                  <select
                    aria-label="Choose from all verified aftermarket parts"
                    value={selectKitSlug}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectKitSlug("");
                      if (val && !savedKits.includes(val)) {
                        toggleSavedKit(val);
                      }
                    }}
                    className="w-full px-3 py-2.5 text-xs bg-chalk border border-ink/22 rounded-sm text-ink"
                  >
                    <option value="">
                      Or pick from all {kitCatalog.length} verified suspension,
                      wheel &amp; lithium kits...
                    </option>
                    {kitCatalog.map((k) => (
                      <option key={k.slug} value={k.slug}>
                        {savedKits.includes(k.slug) ? "✓ " : ""}
                        {k.shortName} ({k.priceDisplay})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Collapsible Quick-Pick Drawer 3: Simple Fit Filter */}
              {quickDrawer === "filter" && (
                <div className="pt-3 border-t border-ink/12 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      Check Every Saved Van Against Your Needs
                    </span>
                    <div className="flex items-center gap-3">
                      {hasProfile && (
                        <button
                          type="button"
                          onClick={clearProfile}
                          className="font-mono text-xs text-ink-muted hover:text-signal-ink underline cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setQuickDrawer("none")}
                        className="font-mono text-xs font-bold text-signal-ink underline cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <p className="text-xs font-semibold text-ink mb-1.5">
                        Garage Door Height
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {GARAGE_DOOR_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setGarageDoorLimit(opt.id)}
                            className={`px-2.5 py-1.5 text-xs font-mono rounded-xs border cursor-pointer ${
                              currentDoor === opt.id
                                ? "bg-signal text-chalk border-signal"
                                : "bg-chalk text-ink border-ink/20"
                            }`}
                          >
                            {opt.shortLabel}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-ink mb-1.5">
                        Dog Needs Unplugged A/C?
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { id: "no-pets", label: "No" },
                          { id: "unplugged-ac-safety", label: "Yes (8+ kWh)" },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setQuickAnswer(
                                "pets",
                                opt.id === "no-pets" ? null : opt.id
                              )
                            }
                            className={`px-2.5 py-1.5 text-xs font-mono rounded-xs border cursor-pointer ${
                              currentPets === opt.id
                                ? "bg-basalt text-chalk border-basalt"
                                : "bg-chalk text-ink border-ink/20"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-ink mb-1.5">
                        Van Chassis
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { id: "any", label: "Any" },
                          { id: "sprinter-only", label: "Sprinter" },
                          { id: "no-sprinter", label: "Ford / Ram" },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setQuickAnswer(
                                "chassis",
                                opt.id === "any" ? null : opt.id
                              )
                            }
                            className={`px-2.5 py-1.5 text-xs font-mono rounded-xs border cursor-pointer ${
                              currentChassis === opt.id
                                ? "bg-basalt text-chalk border-basalt"
                                : "bg-chalk text-ink border-ink/20"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-ink mb-1.5">
                        Most Common Drives
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { id: "auto-duty", label: "Mixed" },
                          {
                            id: "highway-passes-lean-diesel",
                            label: "Long Trips",
                          },
                          {
                            id: "short-trips-lean-gas",
                            label: "Short Errands",
                          },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setQuickAnswer(
                                "fuel",
                                opt.id === "auto-duty" ? null : opt.id
                              )
                            }
                            className={`px-2.5 py-1.5 text-xs font-mono rounded-xs border cursor-pointer ${
                              currentFuel === opt.id
                                ? "bg-basalt text-chalk border-basalt"
                                : "bg-chalk text-ink border-ink/20"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Filter Pills + Compare Bar (Only shown when user actually has saved items!) */}
            {totalSavedCount > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2.5 print:hidden">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "all", label: `All (${totalSavedCount})` },
                      { id: "rigs", label: `Vans (${totalRigsCount})` },
                      { id: "kits", label: `Parts (${savedKits.length})` },
                      { id: "pins", label: `Links (${savedPins.length})` },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setBoardFilter(f.id)}
                      className={`px-3 py-1.5 text-xs font-display font-bold uppercase tracking-[0.12em] rounded-full border transition-colors cursor-pointer ${
                        boardFilter === f.id
                          ? "bg-basalt text-chalk border-basalt"
                          : "bg-stone-card text-ink border-ink/18 hover:border-signal"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {savedModels.length >= 2 && (
                    <Link
                      href={compareHref}
                      className="px-4 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                    >
                      Compare {Math.min(savedModels.length, 3)} Vans &rarr;
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={clearEntireGarage}
                    className="font-mono text-xs text-ink-muted hover:text-signal-ink underline cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            )}

            {/* Empty Board State — Airy, Friendly, Zero Wall of Text */}
            {totalSavedCount === 0 ? (
              <div className="bg-stone-card border border-ink/16 rounded-sm p-7 sm:p-11 text-center max-w-xl mx-auto shadow-xs">
                <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink mb-2">
                  Nothing Saved Yet
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed mb-6">
                  Paste any link above, pick a van to start comparing, or load a
                  sample board to see how it works.
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuickDrawer("vans")}
                    className="px-5 py-3 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
                  >
                    + Pick My First Van
                  </button>
                  <button
                    type="button"
                    onClick={loadSampleBoard}
                    className="px-5 py-3 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt hover:bg-basalt-mid text-chalk rounded-sm transition-colors cursor-pointer"
                  >
                    Try Sample Board
                  </button>
                </div>
              </div>
            ) : (
              /* ─── Visual Pinterest-Style Photo Card Grid ─── */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* 1. Saved Vans (With Real Visual Photo / Scale Header!) */}
                {(boardFilter === "all" || boardFilter === "rigs") &&
                  savedModels.map((modelId) => {
                    const van = vans.find((v) => v.id === modelId);
                    if (!van) return null;
                    const tel = getVerifiedTelemetry(van.id);
                    const fit =
                      hasProfile && profile
                        ? evaluateModelPersonalFit(van, profile)
                        : null;
                    const noteKey = `model:${van.id}`;
                    const noteVal = itemNotes[noteKey] ?? "";
                    const noteOpen =
                      Boolean(openNoteKeys[noteKey]) || noteVal.length > 0;

                    return (
                      <article
                        key={noteKey}
                        className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-sm flex flex-col"
                      >
                        <div className="border-b border-ink/12">
                          <Link
                            href={`/models/${van.id}`}
                            className="block overflow-hidden"
                          >
                            <VanVisualHeader
                              modelId={van.id}
                              fallbackChassis={van.chassis}
                              aspect="16/10"
                            />
                          </Link>
                        </div>

                        <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-signal-ink">
                                  Camper Van · {van.drive}
                                </span>
                                {fit && (
                                  <span
                                    className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-xs ${fitBadgeClasses(
                                      fit.tier
                                    )}`}
                                  >
                                    {shortFitLabel(fit.tier)}
                                  </span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleSavedModel(van.id)}
                                aria-label={`Remove ${formatVanName(van.maker, van.name)}`}
                                className="font-mono text-[11px] text-ink-muted hover:text-signal-ink underline cursor-pointer shrink-0 print:hidden"
                              >
                                Remove
                              </button>
                            </div>
                            <Link
                              href={`/models/${van.id}`}
                              className="block font-display font-extrabold uppercase text-xl text-ink hover:text-signal-ink leading-tight mt-0.5"
                            >
                              {formatVanName(van.maker, van.name)}
                            </Link>
                            <p className="font-mono text-xs text-ink-muted mt-1">
                              {van.priceRange} · {tel.batteryShort} · Sleeps{" "}
                              {van.sleepsDisplay}
                            </p>

                            {fit && fit.watchOuts[0] && (
                              <p className="text-xs text-signal-ink font-medium mt-2">
                                Note: {fit.watchOuts[0].label}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2.5 pt-2 border-t border-ink/10">
                            {noteOpen ? (
                              <input
                                type="text"
                                value={noteVal}
                                onChange={(e) =>
                                  setItemNote(noteKey, e.target.value)
                                }
                                placeholder="Write a quick note..."
                                className="w-full px-2.5 py-1.5 text-xs bg-chalk border border-ink/20 rounded-xs text-ink focus:outline-none focus:border-signal"
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() => toggleNoteOpen(noteKey)}
                                className="text-xs font-mono text-ink-muted hover:text-signal-ink cursor-pointer print:hidden"
                              >
                                + Add note
                              </button>
                            )}

                            <div className="flex items-center justify-between text-xs print:hidden">
                              <Link
                                href={`/models/${van.id}`}
                                className="font-display font-bold uppercase tracking-[0.13em] text-signal-ink hover:text-ink"
                              >
                                View Specs &rarr;
                              </Link>
                              <Link
                                href={`/compare?vans=${van.id},${
                                  van.id === "winnebago-revel"
                                    ? "storyteller-overland-mode"
                                    : "winnebago-revel"
                                }`}
                                className="font-mono text-[11px] text-ink-muted hover:text-ink underline"
                              >
                                Compare
                              </Link>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}

                {/* 2. Saved For-Sale Listings (With Real Photo!) */}
                {(boardFilter === "all" || boardFilter === "rigs") &&
                  savedListings.map((slug) => {
                    const listing = getListingBySlug(slug);
                    if (!listing) return null;
                    const fit =
                      hasProfile && profile
                        ? evaluateListingPersonalFit(listing, profile)
                        : null;
                    const noteKey = `listing:${listing.slug}`;
                    const noteVal = itemNotes[noteKey] ?? "";
                    const noteOpen =
                      Boolean(openNoteKeys[noteKey]) || noteVal.length > 0;

                    return (
                      <article
                        key={noteKey}
                        className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-sm flex flex-col"
                      >
                        <div className="relative h-44 bg-basalt border-b border-ink/12">
                          <Link
                            href={`/for-sale/${listing.slug}`}
                            className="block relative w-full h-full"
                          >
                            <Image
                              src={listing.heroImage.src}
                              alt={listing.heroImage.alt}
                              fill
                              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              className="object-cover"
                            />
                          </Link>

                          {fit && (
                            <span
                              className={`absolute top-2.5 left-2.5 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 border rounded-xs shadow-sm ${fitBadgeClasses(
                                fit.tier
                              )}`}
                            >
                              {shortFitLabel(fit.tier)}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleSavedListing(listing.slug)}
                            aria-label={`Remove ${listing.title}`}
                            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-basalt-deep/85 hover:bg-signal text-chalk text-xs font-mono flex items-center justify-center border border-white/20 cursor-pointer print:hidden"
                          >
                            &#10005;
                          </button>
                        </div>

                        <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                          <div>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-signal-ink">
                              For Sale · {listing.location.city},{" "}
                              {listing.location.state}
                            </span>
                            <Link
                              href={`/for-sale/${listing.slug}`}
                              className="block font-display font-extrabold uppercase text-xl text-ink hover:text-signal-ink leading-tight mt-0.5"
                            >
                              {listing.title}
                            </Link>
                            <p className="font-mono text-xs text-ink-muted mt-1">
                              {listing.priceLabel} · {listing.drivetrain}
                            </p>
                          </div>

                          <div className="space-y-2.5 pt-2 border-t border-ink/10">
                            {noteOpen ? (
                              <input
                                type="text"
                                value={noteVal}
                                onChange={(e) =>
                                  setItemNote(noteKey, e.target.value)
                                }
                                placeholder="Write a quick note..."
                                className="w-full px-2.5 py-1.5 text-xs bg-chalk border border-ink/20 rounded-xs text-ink focus:outline-none focus:border-signal"
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() => toggleNoteOpen(noteKey)}
                                className="text-xs font-mono text-ink-muted hover:text-signal-ink cursor-pointer print:hidden"
                              >
                                + Add note
                              </button>
                            )}

                            <Link
                              href={`/for-sale/${listing.slug}`}
                              className="block font-display font-bold text-xs uppercase tracking-[0.13em] text-signal-ink hover:text-ink print:hidden"
                            >
                              Open Listing &rarr;
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}

                {/* 3. Saved Wheels, Suspension & Power Kits (With Real Photo!) */}
                {(boardFilter === "all" || boardFilter === "kits") &&
                  savedKits.map((kitSlug) => {
                    const kit = getVerifiedGarageKitBySlug(kitSlug);
                    if (!kit) return null;
                    const kitFit = evaluateKitPersonalFit(kit, profile);
                    const noteKey = `kit:${kit.slug}`;
                    const noteVal = itemNotes[noteKey] ?? "";
                    const noteOpen =
                      Boolean(openNoteKeys[noteKey]) || noteVal.length > 0;

                    return (
                      <article
                        key={noteKey}
                        className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-sm flex flex-col"
                      >
                        <div className="relative h-44 bg-basalt border-b border-ink/12">
                          <Link
                            href={kit.href}
                            className="block relative w-full h-full"
                          >
                            <Image
                              src={kit.imageUrl}
                              alt={kit.shortName}
                              fill
                              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              className="object-cover"
                            />
                          </Link>

                          {hasProfile && (
                            <span
                              className={`absolute top-2.5 left-2.5 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 border rounded-xs shadow-sm ${
                                kitFit.status === "caution"
                                  ? "bg-signal text-chalk border-signal"
                                  : "bg-alpine text-chalk border-alpine-bright"
                              }`}
                            >
                              {kitFit.status === "caution"
                                ? "Check Door Height"
                                : "Fits Profile"}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleSavedKit(kit.slug)}
                            aria-label={`Remove ${kit.shortName}`}
                            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-basalt-deep/85 hover:bg-signal text-chalk text-xs font-mono flex items-center justify-center border border-white/20 cursor-pointer print:hidden"
                          >
                            &#10005;
                          </button>
                        </div>

                        <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                          <div>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-alpine">
                              {kit.kind === "suspension-wheels"
                                ? "Wheels & Suspension"
                                : "Off-Grid Power"}
                            </span>
                            <Link
                              href={kit.href}
                              className="block font-display font-extrabold uppercase text-xl text-ink hover:text-signal-ink leading-tight mt-0.5"
                            >
                              {kit.shortName}
                            </Link>
                            <p className="font-mono text-xs text-ink-muted mt-1">
                              {kit.priceDisplay} · {kit.headlineStat}
                            </p>
                          </div>

                          <div className="space-y-2.5 pt-2 border-t border-ink/10">
                            {noteOpen ? (
                              <input
                                type="text"
                                value={noteVal}
                                onChange={(e) =>
                                  setItemNote(noteKey, e.target.value)
                                }
                                placeholder="Write a quick note..."
                                className="w-full px-2.5 py-1.5 text-xs bg-chalk border border-ink/20 rounded-xs text-ink focus:outline-none focus:border-signal"
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() => toggleNoteOpen(noteKey)}
                                className="text-xs font-mono text-ink-muted hover:text-signal-ink cursor-pointer print:hidden"
                              >
                                + Add note
                              </button>
                            )}

                            <div className="flex items-center justify-between text-xs print:hidden">
                              <Link
                                href={kit.href}
                                className="font-display font-bold uppercase tracking-[0.13em] text-signal-ink hover:text-ink"
                              >
                                View Guide &rarr;
                              </Link>
                              <a
                                href={kit.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-[11px] text-ink-muted hover:text-ink underline"
                              >
                                Brand Site &#8599;
                              </a>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}

                {/* 4. Saved Web Links & Photos (Pinterest Cards!) */}
                {(boardFilter === "all" || boardFilter === "pins") &&
                  savedPins.map((pin) => {
                    const catMeta = GARAGE_PIN_CATEGORIES.find(
                      (c) => c.id === pin.category
                    );
                    const noteKey = `pin:${pin.id}`;
                    const noteOpen =
                      Boolean(openNoteKeys[noteKey]) || pin.note.length > 0;

                    return (
                      <article
                        key={pin.id}
                        className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-sm flex flex-col"
                      >
                        <div className="relative h-44 bg-basalt border-b border-ink/12 flex items-center justify-center overflow-hidden">
                          {pin.imageUrl ? (
                            <a
                              href={pin.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block w-full h-full"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={pin.imageUrl}
                                alt={pin.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </a>
                          ) : (
                            <a
                              href={pin.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex flex-col items-center justify-center text-center px-6 w-full h-full bg-basalt text-chalk"
                            >
                              <span className="font-mono text-xs uppercase tracking-widest text-champagne mb-1">
                                {pin.siteName || "Saved Link"}
                              </span>
                              <span className="font-display font-bold uppercase text-lg text-chalk/90 line-clamp-2">
                                {pin.title}
                              </span>
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => removeGaragePin(pin.id)}
                            aria-label={`Remove ${pin.title}`}
                            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-basalt-deep/85 hover:bg-signal text-chalk text-xs font-mono flex items-center justify-center border border-white/20 cursor-pointer print:hidden"
                          >
                            &#10005;
                          </button>
                        </div>

                        <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                          <div>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                              {catMeta?.shortLabel ?? "Saved Link"} ·{" "}
                              {pin.siteName || "Web"}
                            </span>
                            <a
                              href={pin.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block font-display font-extrabold uppercase text-xl text-ink hover:text-signal-ink leading-tight mt-0.5 line-clamp-2"
                            >
                              {pin.title}
                            </a>
                            {pin.priceLabel && (
                              <p className="font-mono text-xs text-ink-muted mt-1">
                                {pin.priceLabel}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2.5 pt-2 border-t border-ink/10">
                            {noteOpen ? (
                              <input
                                type="text"
                                value={pin.note}
                                onChange={(e) =>
                                  updateGaragePin(pin.id, {
                                    note: e.target.value,
                                  })
                                }
                                placeholder="Write a quick note..."
                                className="w-full px-2.5 py-1.5 text-xs bg-chalk border border-ink/20 rounded-xs text-ink focus:outline-none focus:border-signal"
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() => toggleNoteOpen(noteKey)}
                                className="text-xs font-mono text-ink-muted hover:text-signal-ink cursor-pointer print:hidden"
                              >
                                + Add note
                              </button>
                            )}

                            <a
                              href={pin.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block font-display font-bold text-xs uppercase tracking-[0.13em] text-signal-ink hover:text-ink print:hidden"
                            >
                              Open Link &#8599;
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 2: NOTES & SHARE (Simple Apple-Notes Pad + Spouse/Builder/AI)
         ═══════════════════════════════════════════════════════════════════ */}
      {mainTab === "notes" && (
        <section className="py-6 sm:py-10 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Simple Shared Notepad */}
            <div className="bg-stone-card border border-ink/16 rounded-sm p-5 sm:p-7 shadow-xs space-y-4">
              <div>
                <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink">
                  My Build &amp; Shopping Notes
                </h2>
                <p className="text-xs sm:text-sm text-ink-muted mt-1">
                  Jot down must-haves, bike or dog-crate sizes, or dealer
                  questions. Your notes stay saved on your phone and travel with
                  your share link.
                </p>
              </div>

              <textarea
                rows={7}
                value={builderNotebook}
                onChange={(e) => setBuilderNotebook(e.target.value)}
                placeholder={`Write anything here...\n• Must fit 2 mountain bikes under the bed\n• Needs to clear our 12-ft garage door\n• Ask dealer for real payload sticker photo`}
                className="w-full p-4 text-sm bg-chalk border border-ink/22 rounded-sm text-ink leading-relaxed focus:outline-none focus:border-signal"
              />

              <div className="flex flex-wrap items-center gap-2.5 print:hidden">
                <button
                  type="button"
                  onClick={handleShareBoard}
                  className="px-5 py-3 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
                >
                  {shareCopied
                    ? "Share Link Copied ✓"
                    : "Text / Share With Spouse"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-3 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt hover:bg-basalt-mid text-chalk rounded-sm transition-colors cursor-pointer"
                >
                  Print / Save PDF
                </button>
              </div>

              {/* Optional Send-to-Builder Row */}
              <div className="pt-4 border-t border-ink/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 print:hidden">
                <span className="text-xs font-semibold text-ink-muted">
                  Ready to talk to a custom shop?
                </span>
                <div className="flex items-center gap-2">
                  <select
                    aria-label="Choose custom builder"
                    value={selectedBuilderSlug}
                    onChange={(e) => setSelectedBuilderSlug(e.target.value)}
                    className="flex-1 sm:flex-initial px-3 py-2 text-xs bg-chalk border border-ink/20 rounded-sm text-ink"
                  >
                    {BUILDERS.map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.name} ({b.cityDisplay})
                      </option>
                    ))}
                  </select>
                  <Link
                    href={builderHandoffHref}
                    className="px-4 py-2 text-xs font-display font-bold tracking-[0.13em] uppercase bg-chalk hover:bg-basalt hover:text-chalk border border-ink/22 rounded-sm transition-colors whitespace-nowrap"
                  >
                    Send Brief &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Clean 2-Button AI Assistant Card (Zero Ugly Raw URLs!) */}
            <div className="bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-md print:hidden">
              <div className="h-[3px] w-full bg-alpine-bright" />
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-alpine-bright">
                    Works With Siri · ChatGPT · Grok · Claude
                  </span>
                  <h3 className="font-display font-extrabold uppercase text-xl sm:text-2xl text-chalk mt-0.5">
                    Let Your AI Assistant Save Gear For You
                  </h3>
                  <p className="text-xs text-chalk/80 mt-1">
                    Copy a 1-tap setup note so you can tell your AI bot:
                    &ldquo;Add Method 901 wheels to my StarryVan Garage.&rdquo;
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyAiSetup}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-champagne text-basalt-deep hover:bg-chalk rounded-sm cursor-pointer"
                  >
                    {botCopied ? "Copied ✓" : "Copy AI Setup"}
                  </button>
                  <Link
                    href="/garage?q=Method+901+wheels&note=Sprinter+wheel+upgrade&via=agent"
                    className="px-3.5 py-2.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-basalt-deep border border-white/20 text-chalk rounded-sm"
                  >
                    Try Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 3: DEAL ALERTS (Simple Switches · Zero Spam)
         ═══════════════════════════════════════════════════════════════════ */}
      {mainTab === "alerts" && (
        <section id="deal-radar" className="py-6 sm:py-10 px-4 sm:px-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-lg">
              <div className="h-[3px] w-full bg-signal" />
              <div className="p-5 sm:p-8 space-y-5">
                <div>
                  <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-alpine-bright">
                    Zero Spam · Pause Anytime
                  </span>
                  <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk mt-0.5">
                    Local Deal &amp; Build-Slot Alerts
                  </h2>
                  <p className="text-xs sm:text-sm text-chalk/80 mt-1">
                    Choose what you want us to watch near you. We never sell
                    your email to dealers.
                  </p>
                </div>

                {radarStatus === "done" ? (
                  <div className="bg-alpine/25 border border-alpine-bright rounded-sm p-5 space-y-3">
                    <p className="font-display font-bold uppercase text-lg text-chalk">
                      Alerts Active For {radarZip || "Your Area"} ✓
                    </p>
                    <p className="text-xs text-chalk/85">
                      Watching {radarTriggers.length} categories (
                      {radarRadius === "nationwide"
                        ? "Nationwide"
                        : `within ${radarRadius} miles`}
                      ).
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setRadarStatus("idle")}
                        className="px-4 py-2 text-xs font-display font-bold uppercase tracking-[0.14em] bg-basalt-deep border border-white/20 text-chalk rounded-sm cursor-pointer"
                      >
                        Edit Alerts
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          saveAlertPreferences(null);
                          setRadarStatus("idle");
                        }}
                        className="px-3 py-2 font-mono text-xs text-champagne underline cursor-pointer"
                      >
                        Turn Off Alerts
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleRadarSubmit} className="space-y-4">
                    <input
                      type="text"
                      name="website"
                      value={radarHoneypot}
                      onChange={(e) => setRadarHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ALERT_TRIGGER_OPTIONS.map((opt) => {
                        const on = radarTriggers.includes(opt.key);
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => toggleRadarTrigger(opt.key)}
                            aria-pressed={on}
                            className={`p-3.5 rounded-sm border text-left transition-colors cursor-pointer ${
                              on
                                ? "bg-basalt-deep border-signal text-chalk"
                                : "bg-basalt-deep/45 border-white/14 text-chalk/65"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display font-bold uppercase text-sm tracking-wide">
                                {opt.title}
                              </span>
                              <span
                                className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-xs ${
                                  on
                                    ? "bg-signal text-chalk"
                                    : "bg-basalt text-chalk/50"
                                }`}
                              >
                                {on ? "ON" : "OFF"}
                              </span>
                            </div>
                            <p className="text-[11px] text-chalk/70 mt-0.5">
                              {opt.detail}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div>
                        <label
                          htmlFor="radar-zip"
                          className="block font-mono text-[10px] uppercase text-chalk/75 mb-1"
                        >
                          ZIP Code *
                        </label>
                        <input
                          id="radar-zip"
                          type="text"
                          required
                          value={radarZip}
                          onChange={(e) => setRadarZip(e.target.value)}
                          placeholder="83854"
                          className="w-full px-3 py-2.5 text-sm bg-basalt-deep border border-white/20 rounded-sm text-chalk"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="radar-radius"
                          className="block font-mono text-[10px] uppercase text-chalk/75 mb-1"
                        >
                          Distance
                        </label>
                        <select
                          id="radar-radius"
                          value={radarRadius}
                          onChange={(e) =>
                            setRadarRadius(
                              e.target.value as
                                | "150"
                                | "300"
                                | "500"
                                | "nationwide"
                            )
                          }
                          className="w-full px-2.5 py-2.5 text-sm bg-basalt-deep border border-white/20 rounded-sm text-chalk"
                        >
                          <option value="150">150 Miles</option>
                          <option value="300">300 Miles</option>
                          <option value="500">500 Miles</option>
                          <option value="nationwide">Nationwide</option>
                        </select>
                      </div>

                      <div className="col-span-2 sm:col-span-1">
                        <label
                          htmlFor="radar-cadence"
                          className="block font-mono text-[10px] uppercase text-chalk/75 mb-1"
                        >
                          How Often
                        </label>
                        <select
                          id="radar-cadence"
                          value={radarCadence}
                          onChange={(e) =>
                            setRadarCadence(
                              e.target.value as
                                | "instant-matches"
                                | "weekly-digest"
                            )
                          }
                          className="w-full px-2.5 py-2.5 text-sm bg-basalt-deep border border-white/20 rounded-sm text-chalk"
                        >
                          <option value="instant-matches">
                            Instant Matches
                          </option>
                          <option value="weekly-digest">Weekly Summary</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        aria-label="Your email for deal alerts"
                        type="email"
                        required
                        value={radarEmail}
                        onChange={(e) => setRadarEmail(e.target.value)}
                        placeholder="Your email address"
                        className="flex-1 px-3.5 py-3 text-sm bg-basalt-deep border border-white/20 rounded-sm text-chalk"
                      />
                      <button
                        type="submit"
                        disabled={radarStatus === "sending"}
                        className="px-6 py-3 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {radarStatus === "sending"
                          ? "Saving..."
                          : "Turn On Alerts"}
                      </button>
                    </div>

                    {radarError && (
                      <p className="text-xs text-signal font-medium">
                        {radarError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          STEP-BY-STEP VISUAL MAC / PHONE DOWNLOAD MODAL
         ═══════════════════════════════════════════════════════════════════ */}
      {showInstallSheet && (
        <div
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setShowInstallSheet(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="How to install the free StarryVan Garage App"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-basalt-deep text-chalk border border-white/20 rounded-sm shadow-2xl overflow-hidden"
          >
            <div className="h-[3px] w-full bg-signal" />
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-champagne">
                    Free · No App Store Or Login Needed
                  </span>
                  <h2 className="font-display font-extrabold uppercase text-2xl text-chalk leading-tight mt-0.5">
                    {installPlatform === "desktop"
                      ? isMacDesktop
                        ? "Install StarryVan On Your Mac"
                        : "Install StarryVan On Your Computer"
                      : "Put StarryVan On Your Phone"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowInstallSheet(false)}
                  aria-label="Close install instructions"
                  className="w-8 h-8 rounded-sm border border-white/18 text-chalk/75 hover:text-chalk flex items-center justify-center cursor-pointer"
                >
                  &#10005;
                </button>
              </div>

              {/* Device Tabs (Auto-selects Mac / Computer on desktop, iPhone on iOS!) */}
              <div className="grid grid-cols-3 gap-1.5 bg-basalt p-1 rounded-sm border border-white/12">
                {(
                  [
                    {
                      id: "desktop",
                      label: isMacDesktop ? "MacBook / Mac" : "Computer",
                    },
                    { id: "ios", label: "iPhone / iPad" },
                    { id: "android", label: "Android" },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setInstallPlatform(p.id)}
                    className={`py-2 text-xs font-display font-bold uppercase tracking-wider rounded-xs cursor-pointer ${
                      installPlatform === p.id
                        ? "bg-signal text-chalk"
                        : "text-chalk/70 hover:text-chalk"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {installPlatform === "desktop" && (
                <div className="space-y-3.5 text-sm">
                  {/* Option A: Mac Safari / Chrome Built-In Dock App */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3.5 bg-basalt p-3.5 rounded-sm border border-white/12">
                      <span className="w-10 h-10 rounded-sm bg-signal text-chalk font-display font-extrabold text-base flex items-center justify-center shrink-0">
                        SV
                      </span>
                      <div>
                        <strong className="text-chalk block">
                          In Safari on Mac: Click File &rarr; &ldquo;Add to
                          Dock…&rdquo;
                        </strong>
                        <span className="text-xs text-chalk/75">
                          Or click Safari&rsquo;s Share icon in the top-right
                          corner and choose{" "}
                          <strong className="text-chalk">Add to Dock</strong> to
                          run StarryVan as its own Mac app.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 bg-basalt p-3.5 rounded-sm border border-white/12">
                      <span className="w-10 h-10 rounded-sm bg-basalt-deep border border-champagne/50 flex items-center justify-center shrink-0 text-champagne">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="w-5 h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10 3v9m0 0l-3.5-3.5M10 12l3.5-3.5M4 15.5h12"
                          />
                        </svg>
                      </span>
                      <div>
                        <strong className="text-chalk block">
                          In Chrome / Edge: Click the Install icon in the
                          address bar
                        </strong>
                        <span className="text-xs text-chalk/75">
                          Look at the right end of your URL bar and click{" "}
                          <strong className="text-chalk">Install</strong>.
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Option B: Instant 1-Click Mac Desktop Shortcut File + Phone QR Code */}
                  <div className="bg-basalt p-4 rounded-sm border border-white/14 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="space-y-2 text-center sm:text-left">
                      <p className="text-xs text-chalk/85 leading-snug">
                        <strong className="text-champagne block uppercase font-mono text-[10px] tracking-wider mb-0.5">
                          Or Grab A 1-Click Launcher / Scan To Phone
                        </strong>
                        Download a double-clickable shortcut straight to your
                        Mac, or point your iPhone camera at the QR code.
                      </p>
                      <button
                        type="button"
                        onClick={handleDownloadDesktopShortcut}
                        className="px-4 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm cursor-pointer"
                      >
                        {macShortcutDownloaded
                          ? "Shortcut Downloaded To Mac ✓"
                          : isMacDesktop
                            ? "Download Mac Shortcut (.webloc)"
                            : "Download Desktop Shortcut"}
                      </button>
                    </div>

                    <div className="bg-white p-2 rounded-xs shrink-0 border border-white/20">
                      <svg
                        viewBox={`0 0 ${phoneQrSvg.viewBoxSize} ${phoneQrSvg.viewBoxSize}`}
                        width="88"
                        height="88"
                        role="img"
                        aria-label="QR code to open StarryVan Garage on your phone"
                      >
                        <rect
                          width={phoneQrSvg.viewBoxSize}
                          height={phoneQrSvg.viewBoxSize}
                          fill="#FFFFFF"
                        />
                        <path d={phoneQrSvg.pathD} fill="#0F1417" />
                      </svg>
                    </div>
                  </div>
                </div>
              )}

              {installPlatform === "ios" && (
                <ol className="space-y-3 text-sm">
                  <li className="flex items-center gap-3.5 bg-basalt p-3.5 rounded-sm border border-white/12">
                    <span className="w-10 h-10 rounded-sm bg-basalt-deep border border-champagne/50 flex items-center justify-center shrink-0 text-champagne">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="w-5 h-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 16V4m0 0L8 8m4-4l4 4M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6"
                        />
                      </svg>
                    </span>
                    <div>
                      <strong className="text-chalk block">
                        1. Tap the Share button
                      </strong>
                      <span className="text-xs text-chalk/75">
                        At the bottom of Safari (or top-right of Chrome).
                      </span>
                    </div>
                  </li>

                  <li className="flex items-center gap-3.5 bg-basalt p-3.5 rounded-sm border border-white/12">
                    <span className="w-10 h-10 rounded-sm bg-basalt-deep border border-champagne/50 flex items-center justify-center shrink-0 text-champagne">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="w-5 h-5"
                      >
                        <rect x="4" y="4" width="16" height="16" rx="3" />
                        <path strokeLinecap="round" d="M12 8v8M8 12h8" />
                      </svg>
                    </span>
                    <div>
                      <strong className="text-chalk block">
                        2. Tap &ldquo;Add to Home Screen&rdquo;
                      </strong>
                      <span className="text-xs text-chalk/75">
                        Scroll down the share menu a little to see it.
                      </span>
                    </div>
                  </li>

                  <li className="flex items-center gap-3.5 bg-basalt p-3.5 rounded-sm border border-white/12">
                    <span className="w-10 h-10 rounded-sm bg-signal text-chalk font-display font-extrabold text-base flex items-center justify-center shrink-0">
                      SV
                    </span>
                    <div>
                      <strong className="text-chalk block">
                        3. Tap &ldquo;Add&rdquo; in the top corner
                      </strong>
                      <span className="text-xs text-chalk/75">
                        The StarryVan Garage icon now sits right on your phone!
                      </span>
                    </div>
                  </li>
                </ol>
              )}

              {installPlatform === "android" && (
                <ol className="space-y-3 text-sm">
                  <li className="flex items-center gap-3.5 bg-basalt p-3.5 rounded-sm border border-white/12">
                    <span className="w-10 h-10 rounded-sm bg-basalt-deep border border-champagne/50 flex items-center justify-center shrink-0 font-mono font-bold text-champagne">
                      &#8942;
                    </span>
                    <div>
                      <strong className="text-chalk block">
                        1. Tap the 3-dot browser menu
                      </strong>
                      <span className="text-xs text-chalk/75">
                        In the top-right corner of Chrome.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-center gap-3.5 bg-basalt p-3.5 rounded-sm border border-white/12">
                    <span className="w-10 h-10 rounded-sm bg-signal text-chalk font-display font-extrabold text-base flex items-center justify-center shrink-0">
                      SV
                    </span>
                    <div>
                      <strong className="text-chalk block">
                        2. Tap &ldquo;Install app&rdquo; or &ldquo;Add to Home
                        screen&rdquo;
                      </strong>
                      <span className="text-xs text-chalk/75">
                        Bonus: You can also share links from other apps straight
                        into StarryVan!
                      </span>
                    </div>
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => setShowInstallSheet(false)}
                className="w-full py-3 text-xs font-display font-bold tracking-[0.16em] uppercase bg-champagne text-basalt-deep hover:bg-chalk rounded-sm cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
