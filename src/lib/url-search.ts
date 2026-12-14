"use client";

import { useSyncExternalStore } from "react";

function subscribeLocationSearch(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

export function useUrlSearch(): string {
  return useSyncExternalStore(
    subscribeLocationSearch,
    () => (typeof window !== "undefined" ? window.location.search : ""),
    () => ""
  );
}

export function replaceUrlSearch(nextUrl: string): void {
  if (typeof window === "undefined") return;
  window.history.replaceState(null, "", nextUrl);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
