"use client";

import { useSyncExternalStore } from "react";

export const GARAGE_STORAGE_KEY = "starryvan.garage.v1";
export const GARAGE_CHANGE_EVENT = "starryvan:garage-change";
export const OPEN_DRAWER_EVENT = "starryvan:open-garage-drawer";

export interface GarageNavBadgeSnapshot {
  totalSavedCount: number;
  totalRigsCount: number;
  isSampleDemo: boolean;
  hasProfile: boolean;
}

const SERVER_BADGE: GarageNavBadgeSnapshot = {
  totalSavedCount: 0,
  totalRigsCount: 0,
  isSampleDemo: false,
  hasProfile: false,
};

let cachedRaw = "__uninitialized__";
let cachedBadge: GarageNavBadgeSnapshot = SERVER_BADGE;

function parseBadgeSnapshot(raw: string | null): GarageNavBadgeSnapshot {
  if (!raw) return SERVER_BADGE;
  try {
    const obj = JSON.parse(raw) as {
      savedModels?: unknown[];
      savedListings?: unknown[];
      savedKits?: unknown[];
      savedPins?: unknown[];
      isSampleBoard?: boolean;
      profile?: {
        answers?: Record<string, unknown>;
        garageDoorLimit?: string;
        vehicleScope?: string;
      } | null;
    };
    if (!obj || typeof obj !== "object") return SERVER_BADGE;
    const models = Array.isArray(obj.savedModels) ? obj.savedModels.length : 0;
    const listings = Array.isArray(obj.savedListings)
      ? obj.savedListings.length
      : 0;
    const kits = Array.isArray(obj.savedKits) ? obj.savedKits.length : 0;
    const pins = Array.isArray(obj.savedPins) ? obj.savedPins.length : 0;
    const totalRigsCount = models + listings;
    const totalSavedCount = totalRigsCount + kits + pins;
    const isSampleDemo = Boolean(obj.isSampleBoard) && totalSavedCount > 0;
    const prof = obj.profile;
    const answerKeys =
      prof?.answers && typeof prof.answers === "object"
        ? Object.keys(prof.answers).length
        : 0;
    const hasProfile = Boolean(
      prof &&
        (answerKeys > 0 ||
          (prof.garageDoorLimit && prof.garageDoorLimit !== "any") ||
          (prof.vehicleScope && prof.vehicleScope !== "all"))
    );
    return {
      totalSavedCount,
      totalRigsCount,
      isSampleDemo,
      hasProfile,
    };
  } catch {
    return SERVER_BADGE;
  }
}

function getClientSnapshot(): GarageNavBadgeSnapshot {
  if (typeof window === "undefined") return SERVER_BADGE;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(GARAGE_STORAGE_KEY);
  } catch {
    return SERVER_BADGE;
  }
  const key = raw ?? "";
  if (key === cachedRaw) return cachedBadge;
  cachedRaw = key;
  cachedBadge = parseBadgeSnapshot(raw);
  return cachedBadge;
}

function subscribeGarageBadge(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(GARAGE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(GARAGE_CHANGE_EVENT, callback);
  };
}

export function useGarageNavBadge(): GarageNavBadgeSnapshot {
  return useSyncExternalStore(
    subscribeGarageBadge,
    getClientSnapshot,
    () => SERVER_BADGE
  );
}
