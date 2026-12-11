export interface DeferredPwaPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

declare global {
  interface Window {
    __svDeferredInstallPrompt?: DeferredPwaPromptEvent | null;
    __svPwaInstalled?: boolean;
    __svPwaListenerAttached?: boolean;
  }
}

export const PWA_STATE_EVENT = "starryvan:pwa-state-change";

function emitPwaChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PWA_STATE_EVENT));
  }
}

export function initGlobalPwaInstallCapture() {
  if (typeof window === "undefined" || window.__svPwaListenerAttached) return;
  window.__svPwaListenerAttached = true;

  const navWithStandalone = window.navigator as Navigator & {
    standalone?: boolean;
  };
  if (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    navWithStandalone.standalone === true
  ) {
    window.__svPwaInstalled = true;
  }

  window.addEventListener("beforeinstallprompt", (e: Event) => {
    e.preventDefault();
    window.__svDeferredInstallPrompt = e as DeferredPwaPromptEvent;
    emitPwaChange();
  });

  window.addEventListener("appinstalled", () => {
    window.__svPwaInstalled = true;
    window.__svDeferredInstallPrompt = null;
    emitPwaChange();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/sw.js", { updateViaCache: "none" })
      .then((reg) => reg.update().catch(() => undefined))
      .catch(() => undefined);
  }
}

export function getCapturedInstallPrompt(): DeferredPwaPromptEvent | null {
  if (typeof window === "undefined") return null;
  return window.__svDeferredInstallPrompt ?? null;
}

export function clearCapturedInstallPrompt() {
  if (typeof window === "undefined") return;
  window.__svDeferredInstallPrompt = null;
  emitPwaChange();
}

export function isPwaRunningStandalone(): boolean {
  if (typeof window === "undefined") return false;
  const navWithStandalone = window.navigator as Navigator & {
    standalone?: boolean;
  };
  return Boolean(
    window.__svPwaInstalled ||
      window.matchMedia?.("(display-mode: standalone)").matches ||
      navWithStandalone.standalone === true
  );
}

// Attach as early as possible when imported on client
if (typeof window !== "undefined") {
  initGlobalPwaInstallCapture();
}
