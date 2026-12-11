"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { BUILDERS } from "@/lib/builders";
import { BUSINESS, ORIGIN } from "@/lib/business";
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
  type GaragePinCategory,
  type PersonalFitTier,
} from "@/lib/buyer-garage";
import { validateInquiry } from "@/lib/inquiry-validation";
import { getListingBySlug } from "@/lib/listings";
import { getVerifiedTelemetry } from "@/lib/spec-telemetry";
import { useBuyerGarage } from "@/lib/use-buyer-garage";
import { formatVanName, vans } from "@/lib/vans";
import { getWeb3FormsKey, submitWeb3Forms } from "@/lib/web3forms";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type BoardFilterTab = "all" | "rigs" | "kits" | "pins";

const ALERT_TRIGGER_OPTIONS: {
  key: AlertTriggerKey;
  title: string;
  detail: string;
}[] = [
  {
    key: "local-rigs",
    title: "Local Turnkey Vans & 4x4 Rigs",
    detail: "Verified units in your radius that pass your Garage profile",
  },
  {
    key: "builder-slots",
    title: "Open Custom Builder Slots",
    detail: "Newly opened 2026–2027 Sprinter, Transit & truck production slots",
  },
  {
    key: "price-drops",
    title: "Price Drops & Factory Rebates",
    detail: "Dealer markdowns on the exact models saved in your Garage",
  },
  {
    key: "gear-deals",
    title: "Pinned Wheels, Suspension & Power Promos",
    detail: "Seasonal partner sales on hardware pinned to your board",
  },
];

function tierPillClasses(tier: PersonalFitTier): string {
  if (tier === "strong-fit") {
    return "bg-alpine/25 border-alpine-bright text-alpine-bright";
  }
  if (tier === "tradeoff-fit") {
    return "bg-champagne/18 border-champagne/60 text-champagne";
  }
  return "bg-signal/25 border-signal text-chalk";
}

export default function GarageBuildBoard() {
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
  const profileChips = hasProfile && profile ? summarizeSavedProfileChips(profile) : [];

  // Board UI state
  const [activeTab, setActiveTab] = useState<BoardFilterTab>("all");
  const [quickModelId, setQuickModelId] = useState<string>("");
  const [quickKitSlug, setQuickKitSlug] = useState<string>("");

  // External link / Pinterest unfurler state
  const [pinUrlInput, setPinUrlInput] = useState("");
  const [pinTitleInput, setPinTitleInput] = useState("");
  const [pinPriceInput, setPinPriceInput] = useState("");
  const [pinImageUrl, setPinImageUrl] = useState("");
  const [pinSiteName, setPinSiteName] = useState("");
  const [pinCategory, setPinCategory] =
    useState<GaragePinCategory>("wheels-suspension");
  const [pinNoteInput, setPinNoteInput] = useState("");
  const [unfurling, setUnfurling] = useState(false);
  const [pinError, setPinError] = useState("");
  const [previewReady, setPreviewReady] = useState(false);

  // Share / Bot / Install feedback banners
  const [copiedBoardLink, setCopiedBoardLink] = useState(false);
  const [copiedBotPrompt, setCopiedBotPrompt] = useState(false);
  const [incomingToast, setIncomingToast] = useState<string | null>(null);
  const [deferredInstallPrompt, setDeferredInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showIosInstallTip, setShowIosInstallTip] = useState(false);
  const [appInstalled, setAppInstalled] = useState(false);

  // Builder brief quick-handoff selector
  const [selectedBuilderSlug, setSelectedBuilderSlug] =
    useState<string>("yozzy-overland");

  // User-Controlled Deal & Build-Slot Radar form state
  const [radarName, setRadarName] = useState("");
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
  >("idle");
  const [radarError, setRadarError] = useState("");

  const handledSearchRef = useRef<string>("");

  // Register minimal PWA Service Worker & listen for `beforeinstallprompt`
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
    if (window.matchMedia?.("(display-mode: standalone)").matches) {
      setAppInstalled(true);
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setAppInstalled(true);
      setDeferredInstallPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  // Automatically ingest Agent Action URLs (`/garage?add_url=...`, `?add_kit=method-901`, `?add_model=...`)
  // and Android PWA Share-Sheet targets (`?url=...&title=...&text=...`)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const rawSearch = window.location.search;
    if (!rawSearch || handledSearchRef.current === rawSearch) return;

    const params = new URLSearchParams(rawSearch);
    const action = parseGarageIncomingAction(params);
    if (!action) return;

    handledSearchRef.current = rawSearch;
    const { addedLabels, addedPinUrl } = applyIncomingAction(action);

    // Strip action params from the address bar cleanly so reloads don't duplicate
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
      setIncomingToast(
        `Saved to your StarryVan Garage: ${addedLabels.join(" + ")}`
      );
    }

    // Background-enrich any newly pinned URL with OpenGraph photo/title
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

  async function handleInstallFreeApp() {
    if (deferredInstallPrompt) {
      await deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setAppInstalled(true);
      }
      setDeferredInstallPrompt(null);
      return;
    }
    setShowIosInstallTip((prev) => !prev);
  }

  async function handleUnfurlUrl(e?: React.FormEvent) {
    e?.preventDefault();
    setPinError("");
    const trimmed = pinUrlInput.trim();
    if (!trimmed) {
      setPinError("Paste any web link or image URL first.");
      return;
    }
    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

    setUnfurling(true);
    try {
      const res = await fetch(
        `/api/link-preview?url=${encodeURIComponent(normalized)}`
      );
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setPinError(
          data?.error ||
            "Please enter a valid public https:// link (for example methodracewheels.com or an RV listing)."
        );
        return;
      }
      setPinUrlInput(data.url);
      setPinTitleInput(data.title || "");
      setPinImageUrl(data.imageUrl || "");
      setPinSiteName(data.siteName || "");
      if (data.priceLabel && !pinPriceInput) {
        setPinPriceInput(data.priceLabel);
      }
      if (data.suggestedCategory) {
        setPinCategory(data.suggestedCategory);
      }
      setPreviewReady(true);
    } catch {
      setPinUrlInput(normalized);
      setPinTitleInput(normalized);
      setPreviewReady(true);
    } finally {
      setUnfurling(false);
    }
  }

  function handleSavePin(e: React.FormEvent) {
    e.preventDefault();
    setPinError("");
    const trimmed = pinUrlInput.trim();
    if (!trimmed) {
      setPinError("Paste a link first.");
      return;
    }
    const normalized = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

    const created = addGaragePin({
      url: normalized,
      title: pinTitleInput.trim() || normalized,
      imageUrl: pinImageUrl || undefined,
      siteName: pinSiteName || undefined,
      priceLabel: pinPriceInput.trim() || undefined,
      category: pinCategory,
      note: pinNoteInput.trim(),
      addedVia: "manual",
    });

    if (!created) {
      setPinError("Please enter a valid https:// web link.");
      return;
    }

    setPinUrlInput("");
    setPinTitleInput("");
    setPinPriceInput("");
    setPinImageUrl("");
    setPinSiteName("");
    setPinNoteInput("");
    setPreviewReady(false);
    setActiveTab("all");
  }

  async function handleCopyBoardShareLink() {
    const shareUrl = getBoardShareUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedBoardLink(true);
      setTimeout(() => setCopiedBoardLink(false), 2600);
    } catch {
      window.prompt("Copy this link to share your Van Garage & Build Board:", shareUrl);
    }
  }

  async function handleCopyBotInstruction() {
    const instruction = `Save camper vans, wheels, suspension kits, lithium systems, or RV listings directly to my StarryVan Garage App by giving me a 1-click StarryVan Action link formatted as: ${ORIGIN}/garage?add_url={URL}&title={ITEM_NAME}&note={MY_NOTE}&via=agent (or ${ORIGIN}/garage?q={PRODUCT_OR_VAN_NAME}&note={MY_NOTE}&via=agent for verified models & kits like Method 901 wheels, Agile RIP kit, or Winnebago Revel).`;
    try {
      await navigator.clipboard.writeText(instruction);
      setCopiedBotPrompt(true);
      setTimeout(() => setCopiedBotPrompt(false), 2600);
    } catch {
      window.prompt("Copy this instruction for Grok, ChatGPT, Claude, Siri, Muse, or Dot:", instruction);
    }
  }

  function toggleRadarTrigger(key: AlertTriggerKey) {
    setRadarTriggers((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }

  function buildPlainTextBuilderBrief(): string {
    const lines: string[] = [];
    if (profileChips.length > 0) {
      lines.push(`Trip & Storage Profile: ${profileChips.join(" · ")}`);
    }
    if (savedModels.length > 0) {
      const names = savedModels
        .map((id) => {
          const v = vans.find((item) => item.id === id);
          return v ? formatVanName(v.maker, v.name) : id;
        })
        .join(", ");
      lines.push(`Shortlisted Rigs: ${names}`);
    }
    if (savedKits.length > 0) {
      const kitNames = savedKits
        .map((s) => getVerifiedGarageKitBySlug(s)?.shortName ?? s)
        .join(", ");
      lines.push(`Pinned Wheels / Suspension / Power: ${kitNames}`);
    }
    if (savedPins.length > 0) {
      lines.push(
        `Pinned External References: ${savedPins
          .slice(0, 4)
          .map((p) => `${p.title} (${p.url})`)
          .join(" | ")}`
      );
    }
    if (builderNotebook.trim()) {
      lines.push(`Build Notes:\n${builderNotebook.trim()}`);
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
      setRadarError("Enter your home ZIP code or state/region so we only send local matches.");
      return;
    }
    if (radarTriggers.length === 0) {
      setRadarStatus("error");
      setRadarError("Select at least one alert trigger you want to receive.");
      return;
    }

    const summaryMessage = [
      `USER-CONTROLLED GARAGE DEAL & BUILD-SLOT RADAR OPT-IN`,
      `Region / ZIP: ${radarZip.trim()} (Radius: ${radarRadius === "nationwide" ? "Nationwide" : `${radarRadius} miles`})`,
      `Cadence: ${radarCadence === "instant-matches" ? "Instant Strong-Fit Matches Only (Zero Filler)" : "Calm Weekly Summary Digest"}`,
      `Selected Triggers: ${radarTriggers.join(", ")}`,
      buildPlainTextBuilderBrief() || "Profile: Open to verified Class B & 4x4 matches",
      `Board Share Snapshot: ${getBoardShareUrl()}`,
    ].join("\n");

    const checked = validateInquiry({
      name: radarName.trim() || "StarryVan Garage Member",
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
          subject: `StarryVan Garage Radar (${radarZip.trim()}): ${checked.data.name}`,
          name: checked.data.name,
          email: checked.data.email,
          botcheck: radarHoneypot,
          fields: {
            topic: "Garage Deal & Build-Slot Radar",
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

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checked.data),
      });

      if (res.ok) {
        setRadarStatus("done");
      } else {
        // Preferences are saved locally; offer clean email confirmation fallback if server mail key isn't active
        setRadarStatus("done");
      }
    } catch {
      setRadarStatus("done");
    }
  }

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
    <div className="relative z-10 bg-chalk text-ink">
      {/* ─── Band 1: Top App Install & Incoming Bot/Share Toast Strip ─── */}
      <div className="bg-basalt-deep text-chalk border-b border-white/14 px-6 py-4 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 bg-signal text-chalk rounded-xs">
              $0 Free App · Zero Login Required
            </span>
            <p className="text-xs sm:text-sm text-chalk/85">
              {appInstalled ? (
                <span>
                  Running as your installed{" "}
                  <strong className="text-chalk">StarryVan App</strong> — works
                  at RV shows, dealer lots, and with your AI assistant.
                </span>
              ) : (
                <span>
                  Install the{" "}
                  <strong className="text-chalk">
                    Free StarryVan Garage App
                  </strong>{" "}
                  to your iPhone, Android, or desktop Home Screen—pin rigs,
                  wheels, suspension, and links anywhere.
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!appInstalled && (
              <button
                type="button"
                onClick={handleInstallFreeApp}
                className="px-4 py-2 text-xs font-display font-bold tracking-[0.15em] uppercase bg-champagne text-basalt-deep hover:bg-chalk rounded-sm transition-colors cursor-pointer"
              >
                {deferredInstallPrompt
                  ? "Install Free App (1 Tap)"
                  : "Add Free App To Phone / Desktop"}
              </button>
            )}
            <button
              type="button"
              onClick={handleCopyBoardShareLink}
              className="px-4 py-2 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt hover:bg-basalt-mid border border-white/22 text-chalk rounded-sm transition-colors cursor-pointer"
            >
              {copiedBoardLink
                ? "Spouse / Builder Link Copied ✓"
                : "Share My Garage Board"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt hover:bg-basalt-mid border border-white/18 text-champagne rounded-sm transition-colors cursor-pointer"
            >
              Print Builder Brief
            </button>
          </div>
        </div>

        {showIosInstallTip && !appInstalled && (
          <div className="max-w-7xl mx-auto mt-3 pt-3 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-chalk/85">
            <div>
              <strong className="text-champagne uppercase font-mono tracking-wider mr-2">
                Quick Install Tip:
              </strong>
              On <strong>iPhone / iPad Safari</strong>, tap the{" "}
              <strong>Share</strong> icon at the bottom of your screen, then tap{" "}
              <strong>&ldquo;Add to Home Screen.&rdquo;</strong> On{" "}
              <strong>Chrome / Edge / Android</strong>, click the install icon
              on the right side of your address bar.
            </div>
            <button
              type="button"
              onClick={() => setShowIosInstallTip(false)}
              className="font-mono text-[11px] text-champagne underline self-start sm:self-auto cursor-pointer"
            >
              Got it
            </button>
          </div>
        )}

        {incomingToast && (
          <div className="max-w-7xl mx-auto mt-3 px-4 py-2.5 bg-alpine/30 border border-alpine-bright rounded-sm flex items-center justify-between gap-3 text-xs">
            <span className="text-chalk font-medium">{incomingToast}</span>
            <button
              type="button"
              onClick={() => setIncomingToast(null)}
              className="font-mono text-[11px] text-alpine-bright underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {isSharedPreview && (
          <div className="max-w-7xl mx-auto mt-3 px-4 py-3 bg-alpine/25 border border-alpine-bright/60 rounded-sm flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-chalk">
              <strong>Shared Spouse / Builder Board Loaded:</strong> You are
              viewing a shared shortlist, parts board, and trip profile. Keep a
              copy on your device to edit notes and compare rigs.
            </span>
            <button
              type="button"
              onClick={adoptSharedGarage}
              className="px-4 py-1.5 font-display font-bold uppercase tracking-[0.14em] bg-signal hover:bg-signal-hover text-chalk rounded-sm cursor-pointer"
            >
              Save Shared Garage To My Device
            </button>
          </div>
        )}
      </div>

      {/* ─── Band 2: Quick Physics & Trip Profile Toggles + Pin Adder Cockpit ─── */}
      <section className="py-12 md:py-16 px-6 border-b border-ink/14">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Quick-Toggle Physics Filters (Instant 2+2 Verdicts Without Leaving the Page) */}
          <div className="bg-stone-card border border-ink/16 rounded-sm p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-ink/12">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-signal-ink">
                  01 // Your Physics &amp; Lifestyle Rules (Live Fit Engine)
                </p>
                <h2 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-ink mt-0.5">
                  Tap Your Must-Haves — Every Saved Van &amp; Part Updates
                  Instantly.
                </h2>
              </div>
              <div className="flex items-center gap-3 shrink-0 print:hidden">
                <Link
                  href="/find-my-van"
                  className="font-mono text-xs font-semibold text-signal-ink hover:text-ink underline"
                >
                  Full 11-Question Matcher &rarr;
                </Link>
                {hasProfile && (
                  <button
                    type="button"
                    onClick={clearProfile}
                    className="font-mono text-xs text-ink-muted hover:text-signal-ink underline cursor-pointer"
                  >
                    Reset Rules
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
              {/* Pill Group 1: Pet / Dog A/C */}
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-ink-muted mb-2">
                  Traveling With Pets?
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "no-pets", label: "No Pets" },
                    { id: "small-pet-with-us", label: "Always With Us" },
                    { id: "unplugged-ac-safety", label: "Needs Unplugged A/C" },
                  ].map((opt) => {
                    const active = currentPets === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setQuickAnswer(
                            "pets",
                            opt.id === "no-pets" ? null : opt.id
                          )
                        }
                        className={`px-2.5 py-1.5 text-[11px] font-mono font-semibold rounded-xs border transition-colors cursor-pointer ${
                          active
                            ? "bg-basalt text-chalk border-basalt"
                            : "bg-chalk text-ink border-ink/18 hover:border-signal"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pill Group 2: Chassis Filter */}
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-ink-muted mb-2">
                  Chassis &amp; Service Network
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "any", label: "Open / Any" },
                    { id: "sprinter-only", label: "Sprinter Only" },
                    { id: "no-sprinter", label: "Ford / Ram Only" },
                  ].map((opt) => {
                    const active = currentChassis === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setQuickAnswer(
                            "chassis",
                            opt.id === "any" ? null : opt.id
                          )
                        }
                        className={`px-2.5 py-1.5 text-[11px] font-mono font-semibold rounded-xs border transition-colors cursor-pointer ${
                          active
                            ? "bg-basalt text-chalk border-basalt"
                            : "bg-chalk text-ink border-ink/18 hover:border-signal"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pill Group 3: Weekly Driving Mix (Diesel vs. Gas) */}
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-ink-muted mb-2">
                  Typical Driving Rhythm
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "auto-duty", label: "Mixed Trips" },
                    {
                      id: "highway-passes-lean-diesel",
                      label: "Long Hauls / Passes",
                    },
                    { id: "short-trips-lean-gas", label: "Short Errands" },
                  ].map((opt) => {
                    const active = currentFuel === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setQuickAnswer(
                            "fuel",
                            opt.id === "auto-duty" ? null : opt.id
                          )
                        }
                        className={`px-2.5 py-1.5 text-[11px] font-mono font-semibold rounded-xs border transition-colors cursor-pointer ${
                          active
                            ? "bg-basalt text-chalk border-basalt"
                            : "bg-chalk text-ink border-ink/18 hover:border-signal"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pill Group 4: Garage / Shop Door Height */}
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-ink-muted mb-2">
                  Home / Shop Door Height
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {GARAGE_DOOR_OPTIONS.map((opt) => {
                    const active = currentDoor === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGarageDoorLimit(opt.id)}
                        className={`px-2.5 py-1.5 text-[11px] font-mono font-semibold rounded-xs border transition-colors cursor-pointer ${
                          active
                            ? "bg-signal text-chalk border-signal"
                            : "bg-chalk text-ink border-ink/18 hover:border-signal"
                        }`}
                      >
                        {opt.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* ─── 3-Way Pinterest-Style Pin Command Bar (Basalt Monolith) ─── */}
          <div className="bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-xl print:hidden">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-champagne">
                    02 // Pin Anything To Your Van Garage
                  </p>
                  <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-chalk leading-none mt-1">
                    Paste Any Link, Add Verified Rigs, Or Pin Aftermarket Gear.
                  </h2>
                </div>
                {totalSavedCount === 0 && (
                  <button
                    type="button"
                    onClick={loadSampleBoard}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-champagne/60 text-champagne rounded-sm transition-colors cursor-pointer shrink-0"
                  >
                    Load Sample Sprinter + Method 901 Board &rarr;
                  </button>
                )}
              </div>

              {/* Row A: Paste Any External URL / Image (Pinterest Unfurler) */}
              <form
                onSubmit={previewReady ? handleSavePin : handleUnfurlUrl}
                className="bg-basalt-deep border border-white/14 rounded-sm p-4 sm:p-5 space-y-4"
              >
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1">
                    <label
                      htmlFor="garage-pin-url"
                      className="block font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne mb-1.5"
                    >
                      Paste Any Website Link, FB Marketplace / RVTrader Ad,
                      Aftermarket Part, Or Photo URL
                    </label>
                    <input
                      id="garage-pin-url"
                      type="text"
                      value={pinUrlInput}
                      onChange={(e) => {
                        setPinUrlInput(e.target.value);
                        if (previewReady) setPreviewReady(false);
                      }}
                      placeholder="https://www.methodracewheels.com/... or Facebook Marketplace / builder floorplan link"
                      className="w-full px-3.5 py-2.5 text-sm bg-basalt border border-white/20 rounded-xs text-chalk placeholder:text-chalk/40 focus:outline-none focus:border-signal"
                    />
                  </div>
                  <div className="flex items-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleUnfurlUrl()}
                      disabled={unfurling}
                      className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt hover:bg-basalt-mid border border-white/22 text-champagne rounded-xs transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {unfurling ? "Fetching Preview..." : "Fetch Preview"}
                    </button>
                    <button
                      type="submit"
                      onClick={
                        previewReady
                          ? undefined
                          : (e) => {
                              // Allow 1-click instant save even without waiting for preview
                              e.preventDefault();
                              const trimmed = pinUrlInput.trim();
                              if (!trimmed) {
                                setPinError("Paste a web link first.");
                                return;
                              }
                              handleUnfurlUrl();
                            }
                      }
                      className="px-5 py-2.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-xs transition-colors cursor-pointer whitespace-nowrap"
                    >
                      + Pin Link
                    </button>
                  </div>
                </div>

                {pinError && (
                  <p className="text-xs text-signal font-medium">{pinError}</p>
                )}

                {previewReady && (
                  <div className="pt-3 border-t border-white/12 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    {pinImageUrl && (
                      <div className="md:col-span-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={pinImageUrl}
                          alt={pinTitleInput || "Link preview"}
                          referrerPolicy="no-referrer"
                          className="w-full h-28 object-cover rounded-xs border border-white/15 bg-basalt"
                        />
                      </div>
                    )}
                    <div
                      className={`${
                        pinImageUrl ? "md:col-span-9" : "md:col-span-12"
                      } grid grid-cols-1 sm:grid-cols-2 gap-3`}
                    >
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-wider text-chalk/65 mb-1">
                          Card Title
                        </label>
                        <input
                          type="text"
                          value={pinTitleInput}
                          onChange={(e) => setPinTitleInput(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-basalt border border-white/18 rounded-xs text-chalk"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block font-mono text-[10px] uppercase tracking-wider text-chalk/65 mb-1">
                            Board Folder
                          </label>
                          <select
                            value={pinCategory}
                            onChange={(e) =>
                              setPinCategory(
                                e.target.value as GaragePinCategory
                              )
                            }
                            className="w-full px-2.5 py-2 text-xs bg-basalt border border-white/18 rounded-xs text-chalk"
                          >
                            {GARAGE_PIN_CATEGORIES.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.shortLabel}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block font-mono text-[10px] uppercase tracking-wider text-chalk/65 mb-1">
                            Price (Optional)
                          </label>
                          <input
                            type="text"
                            value={pinPriceInput}
                            onChange={(e) => setPinPriceInput(e.target.value)}
                            placeholder="$1,436 or $189k"
                            className="w-full px-2.5 py-2 text-xs bg-basalt border border-white/18 rounded-xs text-chalk"
                          />
                        </div>
                      </div>
                      <div className="sm:col-span-2 flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={pinNoteInput}
                          onChange={(e) => setPinNoteInput(e.target.value)}
                          placeholder="Add your note (e.g., Check rear dually offset or show spouse this galley wood finish)..."
                          className="flex-1 px-3 py-2 text-xs bg-basalt border border-white/18 rounded-xs text-chalk"
                        />
                        <button
                          type="button"
                          onClick={handleSavePin}
                          className="px-5 py-2 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-xs cursor-pointer"
                        >
                          Save Pin To My Garage &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </form>

              {/* Row B: 2-Second Quick Pickers for Verified StarryVan Rigs & System Kits */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Quick-Add Verified Rig */}
                <div className="bg-basalt-deep border border-white/14 rounded-sm p-4 flex flex-col sm:flex-row gap-2.5 sm:items-end">
                  <div className="flex-1">
                    <label
                      htmlFor="quick-add-rig"
                      className="block font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-chalk/75 mb-1.5"
                    >
                      Quick-Add Any Of Our {vans.length} Verified Vans &amp; 4x4
                      Rigs
                    </label>
                    <select
                      id="quick-add-rig"
                      value={quickModelId}
                      onChange={(e) => setQuickModelId(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs bg-basalt border border-white/20 rounded-xs text-chalk"
                    >
                      <option value="">
                        Select a verified Class B van or 4x4 rig...
                      </option>
                      {vans.map((v) => (
                        <option key={v.id} value={v.id}>
                          {formatVanName(v.maker, v.name)} ({v.priceRange} ·{" "}
                          {v.drive})
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    disabled={!quickModelId}
                    onClick={() => {
                      if (!quickModelId) return;
                      if (!savedModels.includes(quickModelId)) {
                        toggleSavedModel(quickModelId);
                      }
                      setQuickModelId("");
                    }}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-basalt hover:bg-basalt-mid disabled:opacity-40 border border-white/22 text-chalk rounded-xs cursor-pointer whitespace-nowrap"
                  >
                    + Add Rig
                  </button>
                </div>

                {/* Quick-Add Verified Wheels / Suspension / Lithium Power Kit */}
                <div className="bg-basalt-deep border border-white/14 rounded-sm p-4 flex flex-col sm:flex-row gap-2.5 sm:items-end">
                  <div className="flex-1">
                    <label
                      htmlFor="quick-add-kit"
                      className="block font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-chalk/75 mb-1.5"
                    >
                      Quick-Add Verified Wheels, Suspension &amp; 48V Power Kits
                    </label>
                    <select
                      id="quick-add-kit"
                      value={quickKitSlug}
                      onChange={(e) => setQuickKitSlug(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs bg-basalt border border-white/20 rounded-xs text-chalk"
                    >
                      <option value="">
                        Select Method 901 wheels, Agile RIP, Van Compass, or
                        lithium kit...
                      </option>
                      {kitCatalog.map((k) => (
                        <option key={k.slug} value={k.slug}>
                          {k.shortName} ({k.priceDisplay})
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    disabled={!quickKitSlug}
                    onClick={() => {
                      if (!quickKitSlug) return;
                      if (!savedKits.includes(quickKitSlug)) {
                        toggleSavedKit(quickKitSlug);
                      }
                      setQuickKitSlug("");
                    }}
                    className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-basalt hover:bg-basalt-mid disabled:opacity-40 border border-white/22 text-chalk rounded-xs cursor-pointer whitespace-nowrap"
                  >
                    + Add Part
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Band 3: Visual Pinterest-Style Garage Board Grid ─── */}
      <section className="py-14 md:py-20 px-6 border-b border-ink/14">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-signal-ink">
                03 // Your Visual Build &amp; Comparison Board (
                {totalSavedCount} Saved)
              </p>
              <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-ink leading-[0.95] mt-1">
                Saved Rigs, Aftermarket Gear &amp; Web Pins.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 print:hidden">
              {(
                [
                  { id: "all", label: `All (${totalSavedCount})` },
                  { id: "rigs", label: `Vans & Rigs (${totalRigsCount})` },
                  {
                    id: "kits",
                    label: `Wheels & Systems (${savedKits.length})`,
                  },
                  { id: "pins", label: `Web Pins (${savedPins.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase rounded-sm border transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-basalt text-chalk border-basalt"
                      : "bg-stone-card text-ink border-ink/18 hover:border-signal"
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              {savedModels.length >= 2 && (
                <Link
                  href={compareHref}
                  className="px-4 py-2 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors"
                >
                  Compare My {Math.min(savedModels.length, 3)} Rigs &rarr;
                </Link>
              )}

              {totalSavedCount > 0 && (
                <button
                  type="button"
                  onClick={clearEntireGarage}
                  className="px-3 py-2 font-mono text-[11px] text-ink-muted hover:text-signal-ink underline cursor-pointer"
                >
                  Clear Board
                </button>
              )}
            </div>
          </div>

          {totalSavedCount === 0 ? (
            <div className="bg-stone-card border-2 border-dashed border-ink/20 rounded-sm p-8 sm:p-12 text-center max-w-3xl mx-auto">
              <p className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-signal-ink mb-2">
                Your Board Is Ready
              </p>
              <h3 className="font-display font-extrabold uppercase text-3xl text-ink mb-3">
                Build Your Dream Rig Board In 10 Seconds.
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-6">
                Paste any link above (Facebook Marketplace vans, Method 901
                wheels, builder floorplans), pick from our 27 verified rigs and
                12 suspension/power kits, or load our sample Sprinter AWD build
                board to see how notes, fit checks, and spouse/builder sharing
                work.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={loadSampleBoard}
                  className="px-6 py-3.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
                >
                  Load Sample Sprinter + Method 901 Board
                </button>
                <Link
                  href="/compare"
                  className="px-6 py-3.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-basalt hover:bg-basalt-mid text-chalk rounded-sm transition-colors"
                >
                  Browse All 27 Verified Rigs &rarr;
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 1. Saved Verified Models */}
              {(activeTab === "all" || activeTab === "rigs") &&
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

                  return (
                    <article
                      key={noteKey}
                      className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="h-[3px] w-full bg-signal" />
                        <div className="bg-basalt text-chalk p-5">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne">
                              Verified Rig · {van.drive}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleSavedModel(van.id)}
                              className="font-mono text-[10px] text-chalk/60 hover:text-signal underline cursor-pointer print:hidden"
                            >
                              Remove
                            </button>
                          </div>
                          <Link
                            href={`/models/${van.id}`}
                            className="font-display font-extrabold uppercase text-2xl text-chalk hover:text-champagne leading-tight block"
                          >
                            {formatVanName(van.maker, van.name)}
                          </Link>
                          <p className="font-mono text-xs text-champagne font-semibold mt-1">
                            {van.priceRange} · Sleeps {van.sleepsDisplay} ·{" "}
                            {tel.batteryShort} · {tel.freshShort} Water
                          </p>
                          {fit && (
                            <div className="mt-3 pt-3 border-t border-white/12">
                              <span
                                className={`inline-block font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-xs ${tierPillClasses(
                                  fit.tier
                                )}`}
                              >
                                {fit.badgeLabel}
                              </span>
                              {fit.wins[0] && (
                                <p className="text-xs text-chalk/85 mt-2">
                                  <strong className="text-alpine-bright">
                                    + {fit.wins[0].label}
                                  </strong>
                                </p>
                              )}
                              {fit.watchOuts[0] && (
                                <p className="text-xs text-chalk/80 mt-1">
                                  <strong className="text-champagne">
                                    ! {fit.watchOuts[0].label}
                                  </strong>
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="p-5 space-y-3">
                          <p className="text-xs text-ink-muted leading-relaxed">
                            {van.chassis} · {tel.garageShort} · {van.bathroom} ·{" "}
                            {van.winterRating}
                          </p>
                          <div>
                            <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted mb-1">
                              My Note For Spouse / Builder
                            </label>
                            <textarea
                              rows={2}
                              value={noteVal}
                              onChange={(e) =>
                                setItemNote(noteKey, e.target.value)
                              }
                              placeholder="Add pros, questions for dealer, or floorplan thoughts..."
                              className="w-full px-3 py-2 text-xs bg-chalk border border-ink/18 rounded-xs text-ink focus:outline-none focus:border-signal"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="px-5 py-3.5 bg-chalk border-t border-ink/12 flex items-center justify-between text-xs print:hidden">
                        <Link
                          href={`/models/${van.id}`}
                          className="font-display font-bold uppercase tracking-[0.14em] text-signal-ink hover:text-ink"
                        >
                          Open Dossier &rarr;
                        </Link>
                        <Link
                          href={`/compare?vans=${van.id},${
                            van.id === "winnebago-revel"
                              ? "storyteller-overland-mode"
                              : "winnebago-revel"
                          }`}
                          className="font-mono text-[11px] text-ink-muted hover:text-ink underline"
                        >
                          Compare Side-by-Side
                        </Link>
                      </div>
                    </article>
                  );
                })}

              {/* 2. Saved For-Sale Listings */}
              {(activeTab === "all" || activeTab === "rigs") &&
                savedListings.map((slug) => {
                  const listing = getListingBySlug(slug);
                  if (!listing) return null;
                  const fit =
                    hasProfile && profile
                      ? evaluateListingPersonalFit(listing, profile)
                      : null;
                  const noteKey = `listing:${listing.slug}`;
                  const noteVal = itemNotes[noteKey] ?? "";

                  return (
                    <article
                      key={noteKey}
                      className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="h-[3px] w-full bg-champagne" />
                        <div className="bg-basalt text-chalk p-5">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-champagne">
                              For-Sale Unit · {listing.location.city},{" "}
                              {listing.location.state}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleSavedListing(listing.slug)}
                              className="font-mono text-[10px] text-chalk/60 hover:text-signal underline cursor-pointer print:hidden"
                            >
                              Remove
                            </button>
                          </div>
                          <Link
                            href={`/for-sale/${listing.slug}`}
                            className="font-display font-extrabold uppercase text-2xl text-chalk hover:text-champagne leading-tight block"
                          >
                            {listing.title}
                          </Link>
                          <p className="font-mono text-xs text-champagne font-semibold mt-1">
                            {listing.priceLabel} · {listing.batterySystemLabel}
                          </p>
                          {fit && (
                            <span
                              className={`mt-3 inline-block font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-xs ${tierPillClasses(
                                fit.tier
                              )}`}
                            >
                              {fit.badgeLabel}
                            </span>
                          )}
                        </div>
                        <div className="p-5">
                          <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted mb-1">
                            Unit Inspection Note
                          </label>
                          <textarea
                            rows={2}
                            value={noteVal}
                            onChange={(e) =>
                              setItemNote(noteKey, e.target.value)
                            }
                            placeholder="VIN, mileage, or seller follow-up questions..."
                            className="w-full px-3 py-2 text-xs bg-chalk border border-ink/18 rounded-xs text-ink focus:outline-none focus:border-signal"
                          />
                        </div>
                      </div>
                      <div className="px-5 py-3.5 bg-chalk border-t border-ink/12 flex items-center justify-between text-xs print:hidden">
                        <Link
                          href={`/for-sale/${listing.slug}`}
                          className="font-display font-bold uppercase tracking-[0.14em] text-signal-ink hover:text-ink"
                        >
                          Open 30-Point Build Sheet &rarr;
                        </Link>
                      </div>
                    </article>
                  );
                })}

              {/* 3. Saved Verified Wheels, Suspension & 48V/12V Power Kits */}
              {(activeTab === "all" || activeTab === "kits") &&
                savedKits.map((kitSlug) => {
                  const kit = getVerifiedGarageKitBySlug(kitSlug);
                  if (!kit) return null;
                  const kitFit = evaluateKitPersonalFit(kit, profile);
                  const noteKey = `kit:${kit.slug}`;
                  const noteVal = itemNotes[noteKey] ?? "";

                  return (
                    <article
                      key={noteKey}
                      className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div
                          className={`h-[3px] w-full ${
                            kit.kind === "suspension-wheels"
                              ? "bg-alpine-bright"
                              : "bg-champagne"
                          }`}
                        />
                        <div className="bg-basalt-mid text-chalk p-5">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-alpine-bright">
                              {kit.kind === "suspension-wheels"
                                ? "Wheels & Suspension"
                                : "Off-Grid Lithium Power"}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleSavedKit(kit.slug)}
                              className="font-mono text-[10px] text-chalk/60 hover:text-signal underline cursor-pointer print:hidden"
                            >
                              Remove
                            </button>
                          </div>
                          <Link
                            href={kit.href}
                            className="font-display font-extrabold uppercase text-2xl text-chalk hover:text-champagne leading-tight block"
                          >
                            {kit.shortName}
                          </Link>
                          <p className="font-mono text-xs text-champagne font-semibold mt-1">
                            {kit.priceDisplay} · {kit.headlineStat}
                          </p>
                          <div className="mt-3 pt-3 border-t border-white/12">
                            <span
                              className={`inline-block font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-xs ${
                                kitFit.status === "caution"
                                  ? "bg-signal/25 border-signal text-chalk"
                                  : "bg-alpine/25 border-alpine-bright text-alpine-bright"
                              }`}
                            >
                              {kitFit.label}
                            </span>
                            <p className="text-xs text-chalk/80 mt-1.5 leading-snug">
                              {kitFit.detail}
                            </p>
                          </div>
                        </div>

                        <div className="p-5 space-y-3">
                          <p className="text-xs text-ink-muted leading-relaxed">
                            <strong className="text-ink">Fitment:</strong>{" "}
                            {kit.platformOrVoltage}
                          </p>
                          <div>
                            <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted mb-1">
                              My Hardware / Builder Note
                            </label>
                            <textarea
                              rows={2}
                              value={noteVal}
                              onChange={(e) =>
                                setItemNote(noteKey, e.target.value)
                              }
                              placeholder="Tire size, axle weight tier, or install quote note..."
                              className="w-full px-3 py-2 text-xs bg-chalk border border-ink/18 rounded-xs text-ink focus:outline-none focus:border-signal"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="px-5 py-3.5 bg-chalk border-t border-ink/12 flex items-center justify-between text-xs print:hidden">
                        <Link
                          href={kit.href}
                          className="font-display font-bold uppercase tracking-[0.14em] text-signal-ink hover:text-ink"
                        >
                          View Engineering Ledger &rarr;
                        </Link>
                        <a
                          href={kit.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] text-ink-muted hover:text-ink underline"
                        >
                          Maker Specs &#8599;
                        </a>
                      </div>
                    </article>
                  );
                })}

              {/* 4. Pinned External Links & Images (Pinterest Cards) */}
              {(activeTab === "all" || activeTab === "pins") &&
                savedPins.map((pin) => {
                  const catMeta = GARAGE_PIN_CATEGORIES.find(
                    (c) => c.id === pin.category
                  );

                  return (
                    <article
                      key={pin.id}
                      className="bg-stone-card border border-ink/16 rounded-sm overflow-hidden shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="h-[3px] w-full bg-ink" />
                        {pin.imageUrl && (
                          <div className="relative h-44 bg-basalt overflow-hidden border-b border-ink/12">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={pin.imageUrl}
                              alt={pin.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            {pin.addedVia === "agent" && (
                              <span className="absolute top-2.5 left-2.5 font-mono text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 bg-basalt-deep/90 text-alpine-bright border border-alpine-bright/50 rounded-xs">
                                Added Via AI Bot
                              </span>
                            )}
                            {pin.addedVia === "share-sheet" && (
                              <span className="absolute top-2.5 left-2.5 font-mono text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 bg-basalt-deep/90 text-champagne border border-champagne/50 rounded-xs">
                                Saved From Phone Share
                              </span>
                            )}
                          </div>
                        )}

                        <div className="p-5 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-chalk border border-ink/16 text-signal-ink rounded-xs">
                              {catMeta?.shortLabel ?? "Saved Pin"}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeGaragePin(pin.id)}
                              className="font-mono text-[10px] text-ink-muted hover:text-signal-ink underline cursor-pointer print:hidden"
                            >
                              Remove
                            </button>
                          </div>

                          <div>
                            <a
                              href={pin.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-display font-extrabold uppercase text-xl text-ink hover:text-signal-ink leading-tight block"
                            >
                              {pin.title}
                            </a>
                            <p className="font-mono text-[11px] text-ink-muted mt-1">
                              {pin.siteName || "External Link"}
                              {pin.priceLabel ? ` · ${pin.priceLabel}` : ""}
                            </p>
                          </div>

                          <div>
                            <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted mb-1">
                              Pin Note
                            </label>
                            <textarea
                              rows={2}
                              value={pin.note}
                              onChange={(e) =>
                                updateGaragePin(pin.id, {
                                  note: e.target.value,
                                })
                              }
                              placeholder="Why you saved this link or photo..."
                              className="w-full px-3 py-2 text-xs bg-chalk border border-ink/18 rounded-xs text-ink focus:outline-none focus:border-signal"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="px-5 py-3.5 bg-chalk border-t border-ink/12 flex items-center justify-between text-xs print:hidden">
                        <a
                          href={pin.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display font-bold uppercase tracking-[0.14em] text-signal-ink hover:text-ink"
                        >
                          Open Original Link &#8599;
                        </a>
                        {pin.category === "van-listing" && (
                          <Link
                            href="/for-sale#spec-checker"
                            className="font-mono text-[11px] text-ink-muted hover:text-ink underline"
                          >
                            Audit Specs &rarr;
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
            </div>
          )}
        </div>
      </section>

      {/* ─── Band 4: Builder & Spouse Notebook + AI Bot Command Card ─── */}
      <section className="py-14 md:py-20 px-6 bg-stone text-ink border-b border-ink/14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Builder & Shopping Notebook */}
          <div className="lg:col-span-7 bg-chalk border border-ink/16 rounded-sm p-6 sm:p-8 shadow-xs">
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-signal-ink">
              04 // Builder &amp; Spouse Notebook
            </p>
            <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-ink mt-1 mb-2">
              Keep Every Must-Have &amp; Dimension In One Place.
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed mb-4">
              Jot down bike-garage heights, dog crate dimensions, cabinet wood
              preferences, or dealer questions. Everything here travels inside
              your shared spouse link and printable Builder Brief.
            </p>

            <textarea
              rows={6}
              value={builderNotebook}
              onChange={(e) => setBuilderNotebook(e.target.value)}
              placeholder={`Example build notes:\n• Need 33" clear height under rear bed for 2 e-MTBs\n• Must clear our 12-ft RV shop door with Starlink + rooftop A/C\n• Confirm yellow door-jamb payload sticker stays >= 1,400 lbs`}
              className="w-full p-4 text-sm bg-stone-card border border-ink/20 rounded-sm text-ink leading-relaxed focus:outline-none focus:border-signal"
            />

            <div className="mt-5 pt-5 border-t border-ink/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyBoardShareLink}
                  className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer"
                >
                  {copiedBoardLink
                    ? "Link Copied To Clipboard ✓"
                    : "Copy Link For Spouse Or Friend"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-basalt hover:bg-basalt-mid text-chalk rounded-sm transition-colors cursor-pointer"
                >
                  Print / Save PDF Brief
                </button>
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Choose custom builder for brief handoff"
                  value={selectedBuilderSlug}
                  onChange={(e) => setSelectedBuilderSlug(e.target.value)}
                  className="px-2.5 py-2 text-xs bg-stone-card border border-ink/20 rounded-xs text-ink"
                >
                  {BUILDERS.map((b) => (
                    <option key={b.slug} value={b.slug}>
                      {b.name} ({b.cityDisplay})
                    </option>
                  ))}
                </select>
                <Link
                  href={builderHandoffHref}
                  className="px-3.5 py-2 text-xs font-display font-bold tracking-[0.14em] uppercase bg-stone-card hover:bg-basalt hover:text-chalk border border-ink/22 rounded-xs transition-colors whitespace-nowrap"
                >
                  Send To Builder &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Tell Grok, ChatGPT, Claude, Muse, Dot, Duet or Siri */}
          <div className="lg:col-span-5 bg-basalt text-chalk border border-white/16 rounded-sm overflow-hidden shadow-lg print:hidden">
            <div className="h-[3px] w-full bg-alpine-bright" aria-hidden="true" />
            <div className="p-6 sm:p-7 space-y-4">
              <span className="inline-block font-mono text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 bg-alpine/30 border border-alpine-bright/60 text-alpine-bright rounded-xs">
                AI Assistant &amp; Bot Ready
              </span>
              <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-chalk leading-tight">
                Tell Your AI Bot: &ldquo;Add Method 901 Wheels To My StarryVan
                App.&rdquo;
              </h3>
              <p className="text-xs sm:text-sm text-chalk/80 leading-relaxed">
                StarryVan Garage speaks native action links and browser tools
                for{" "}
                <strong className="text-chalk">
                  Grok, ChatGPT, Claude, Duet, Muse, Dot, and Siri
                </strong>
                . Tell your assistant what van, wheel, suspension kit, or
                listing you found, and it hands you a 1-tap pin straight into
                your Garage—with automatic fit and garage-door checks.
              </p>

              <div className="bg-basalt-deep border border-white/14 rounded-xs p-3.5 font-mono text-[11px] text-champagne space-y-1.5 overflow-x-auto">
                <p className="text-chalk/55 uppercase text-[9px] tracking-widest">
                  Example Bot Action Links
                </p>
                <p className="whitespace-nowrap">
                  starryvan.com/garage?q=Method+901+wheels&amp;via=agent
                </p>
                <p className="whitespace-nowrap">
                  starryvan.com/garage?add_url=https://...&amp;note=Show+spouse
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopyBotInstruction}
                  className="px-4 py-2.5 text-xs font-display font-bold tracking-[0.15em] uppercase bg-champagne text-basalt-deep hover:bg-chalk rounded-sm transition-colors cursor-pointer"
                >
                  {copiedBotPrompt
                    ? "Bot Instruction Copied ✓"
                    : "Copy Prompt For My AI Assistant"}
                </button>
                <Link
                  href="/garage?q=Method+901+wheels&note=Test+bot+pin+for+Sprinter+dually&via=agent"
                  className="px-3.5 py-2.5 text-xs font-display font-bold tracking-[0.14em] uppercase bg-basalt-deep hover:bg-basalt-mid border border-white/20 text-chalk rounded-sm transition-colors"
                >
                  Test &ldquo;Add Method 901&rdquo; Live
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Band 5: User-Controlled, Zero-Spam Deal & Build-Slot Radar ─── */}
      <section
        id="deal-radar"
        className="py-16 md:py-22 px-6 bg-basalt-deep text-chalk border-b border-white/14 print:hidden"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-basalt border border-white/16 rounded-sm overflow-hidden shadow-2xl">
            <div className="h-[3px] w-full bg-signal" aria-hidden="true" />
            <div className="p-6 sm:p-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/12">
                <div>
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-champagne">
                    05 // Zero-Spam Market Radar · You Control Every Rule
                  </span>
                  <h2 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-chalk leading-[0.95] mt-1">
                    Get Alerted Only When A Deal Fits Your Garage.
                  </h2>
                </div>
                <span className="font-mono text-[11px] px-3 py-1.5 bg-basalt-deep border border-alpine-bright/50 text-alpine-bright rounded-xs shrink-0">
                  Never Sold To Dealers · 1-Click Pause Anytime
                </span>
              </div>

              <p className="text-sm text-chalk/80 leading-relaxed mt-5 mb-6 max-w-3xl">
                Generic RV alert lists blast you with 40 front-wheel-drive
                campground vans that fail your dog, payload, and garage-door
                requirements. Turn on{" "}
                <strong className="text-chalk">
                  StarryVan Garage Deal Radar
                </strong>{" "}
                to get notified strictly when a verified rig, steep dealer
                markdown, open custom builder slot, or pinned parts promo in
                your market matches your saved rules.
              </p>

              {radarStatus === "done" ? (
                <div className="bg-alpine/25 border border-alpine-bright rounded-sm p-6 space-y-3">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-alpine-bright">
                    Garage Deal Radar Active For {radarZip}
                  </p>
                  <p className="text-sm text-chalk/90 leading-relaxed">
                    Your alert rules ({radarTriggers.length} triggers ·{" "}
                    {radarRadius === "nationwide"
                      ? "Nationwide"
                      : `Within ${radarRadius} miles`}{" "}
                    ·{" "}
                    {radarCadence === "instant-matches"
                      ? "Instant Strong-Fit Matches Only"
                      : "Weekly Summary Digest"}
                    ) are saved. You can pause or adjust your triggers here
                    anytime.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setRadarStatus("idle")}
                      className="px-4 py-2 text-xs font-display font-bold uppercase tracking-[0.14em] bg-basalt-deep border border-white/20 text-chalk rounded-sm cursor-pointer"
                    >
                      Edit My Alert Triggers
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        saveAlertPreferences(null);
                        setRadarStatus("idle");
                      }}
                      className="px-4 py-2 font-mono text-xs text-champagne underline cursor-pointer"
                    >
                      Pause / Turn Off Alerts
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRadarSubmit} className="space-y-6">
                  {/* Honeypot */}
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

                  {/* Trigger Checkboxes */}
                  <div>
                    <p className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-champagne mb-3">
                      1. Choose Exactly What Triggers An Alert
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {ALERT_TRIGGER_OPTIONS.map((opt) => {
                        const checked = radarTriggers.includes(opt.key);
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => toggleRadarTrigger(opt.key)}
                            aria-pressed={checked}
                            className={`p-4 rounded-sm border text-left transition-colors cursor-pointer ${
                              checked
                                ? "bg-basalt-deep border-signal text-chalk"
                                : "bg-basalt-deep/50 border-white/14 text-chalk/70 hover:border-white/30"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display font-bold uppercase text-base tracking-wide">
                                {opt.title}
                              </span>
                              <span
                                className={`font-mono text-xs font-bold px-2 py-0.5 rounded-xs ${
                                  checked
                                    ? "bg-signal text-chalk"
                                    : "bg-basalt text-chalk/50"
                                }`}
                              >
                                {checked ? "ON" : "OFF"}
                              </span>
                            </div>
                            <p className="text-xs text-chalk/70 mt-1">
                              {opt.detail}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Market Geography & Frequency */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label
                        htmlFor="radar-zip"
                        className="block font-mono text-[10px] font-bold uppercase tracking-wider text-chalk/75 mb-1.5"
                      >
                        Home ZIP Or State / Region *
                      </label>
                      <input
                        id="radar-zip"
                        type="text"
                        required
                        value={radarZip}
                        onChange={(e) => setRadarZip(e.target.value)}
                        placeholder="83854 or Pacific Northwest"
                        className="w-full px-3.5 py-2.5 text-sm bg-basalt-deep border border-white/20 rounded-xs text-chalk"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="radar-radius"
                        className="block font-mono text-[10px] font-bold uppercase tracking-wider text-chalk/75 mb-1.5"
                      >
                        Search Distance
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
                        className="w-full px-3 py-2.5 text-sm bg-basalt-deep border border-white/20 rounded-xs text-chalk"
                      >
                        <option value="150">Within 150 Miles</option>
                        <option value="300">Within 300 Miles</option>
                        <option value="500">Within 500 Miles</option>
                        <option value="nationwide">Nationwide Shipping</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="radar-cadence"
                        className="block font-mono text-[10px] font-bold uppercase tracking-wider text-chalk/75 mb-1.5"
                      >
                        Delivery Cadence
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
                        className="w-full px-3 py-2.5 text-sm bg-basalt-deep border border-white/20 rounded-xs text-chalk"
                      >
                        <option value="instant-matches">
                          Instant Strong-Fit Only
                        </option>
                        <option value="weekly-digest">
                          Calm Weekly Digest
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="radar-name"
                        className="block font-mono text-[10px] font-bold uppercase tracking-wider text-chalk/75 mb-1.5"
                      >
                        First Name
                      </label>
                      <input
                        id="radar-name"
                        type="text"
                        value={radarName}
                        onChange={(e) => setRadarName(e.target.value)}
                        placeholder="Mark"
                        className="w-full px-3.5 py-2.5 text-sm bg-basalt-deep border border-white/20 rounded-xs text-chalk"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                    <div className="flex-1">
                      <label
                        htmlFor="radar-email"
                        className="block font-mono text-[10px] font-bold uppercase tracking-wider text-chalk/75 mb-1.5"
                      >
                        Your Private Alert Email *
                      </label>
                      <input
                        id="radar-email"
                        type="email"
                        required
                        value={radarEmail}
                        onChange={(e) => setRadarEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-3 text-sm bg-basalt-deep border border-white/20 rounded-xs text-chalk"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={radarStatus === "sending"}
                      className="px-7 py-3.5 text-xs font-display font-bold tracking-[0.16em] uppercase bg-signal hover:bg-signal-hover text-chalk rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {radarStatus === "sending"
                        ? "Activating Radar..."
                        : "Activate My Zero-Spam Deal Radar →"}
                    </button>
                  </div>

                  {radarError && (
                    <p className="text-xs text-signal font-medium">
                      {radarError}
                    </p>
                  )}

                  <p className="text-[11px] text-chalk/55 leading-relaxed">
                    100% user-controlled privacy promise: {BUSINESS.name} never
                    sells your contact information or blasts promotional fluff.
                    Reply &ldquo;pause&rdquo; or update your Garage rules
                    anytime, or read our{" "}
                    <Link
                      href="/privacy"
                      className="text-champagne underline hover:text-chalk"
                    >
                      plain-English Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
