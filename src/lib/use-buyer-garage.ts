"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  buildPartnerGarageShareUrl,
  decodeGarageShareToken,
  EMPTY_GARAGE_STATE,
  MAX_GARAGE_ITEMS,
  type BuyerGarageState,
  type GarageDoorLimit,
} from "./buyer-garage";
import type { VehicleScope } from "./quiz";
import { vans } from "./vans";

const STORAGE_KEY = "starryvan.garage.v1";
const CHANGE_EVENT = "starryvan:garage-change";
export const OPEN_DRAWER_EVENT = "starryvan:open-garage-drawer";

export interface ResolvedGarageSnapshot {
  state: BuyerGarageState;
  isSharedPreview: boolean;
}

const SERVER_SNAPSHOT: ResolvedGarageSnapshot = {
  state: EMPTY_GARAGE_STATE,
  isSharedPreview: false,
};

let cachedRawJson = "__uninitialized__";
let cachedSearchG = "__uninitialized__";
let cachedSnapshot: ResolvedGarageSnapshot = SERVER_SNAPSHOT;

function sanitizeStoredState(parsed: unknown): BuyerGarageState {
  if (!parsed || typeof parsed !== "object") return EMPTY_GARAGE_STATE;
  const obj = parsed as Partial<BuyerGarageState>;

  const validModelSet = new Set(vans.map((v) => v.id));
  const savedModels = Array.isArray(obj.savedModels)
    ? Array.from(
        new Set(
          obj.savedModels.filter(
            (id): id is string =>
              typeof id === "string" && validModelSet.has(id)
          )
        )
      ).slice(0, MAX_GARAGE_ITEMS)
    : [];

  const savedListings = Array.isArray(obj.savedListings)
    ? Array.from(
        new Set(
          obj.savedListings.filter(
            (s): s is string => typeof s === "string" && s.length > 0
          )
        )
      ).slice(0, MAX_GARAGE_ITEMS)
    : [];

  let profile = null;
  if (obj.profile && typeof obj.profile === "object") {
    const rawProfile = obj.profile;
    const answers: Record<string, string> = {};
    if (rawProfile.answers && typeof rawProfile.answers === "object") {
      for (const [k, v] of Object.entries(rawProfile.answers)) {
        if (typeof v === "string" && v.length > 0) {
          answers[k] = v;
        }
      }
    }
    const scope: VehicleScope =
      rawProfile.vehicleScope === "class-b-van" ||
      rawProfile.vehicleScope === "crossover-truck"
        ? rawProfile.vehicleScope
        : "all";
    const door: GarageDoorLimit =
      rawProfile.garageDoorLimit === "8ft" ||
      rawProfile.garageDoorLimit === "10ft" ||
      rawProfile.garageDoorLimit === "12ft"
        ? rawProfile.garageDoorLimit
        : "any";

    if (Object.keys(answers).length > 0 || door !== "any") {
      profile = {
        answers,
        vehicleScope: scope,
        garageDoorLimit: door,
        updatedAt:
          typeof rawProfile.updatedAt === "string"
            ? rawProfile.updatedAt
            : new Date().toISOString(),
      };
    }
  }

  return { profile, savedModels, savedListings };
}

function readLocalStateRaw(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function readLocalState(): BuyerGarageState {
  const raw = readLocalStateRaw();
  if (!raw) return EMPTY_GARAGE_STATE;
  try {
    return sanitizeStoredState(JSON.parse(raw));
  } catch {
    return EMPTY_GARAGE_STATE;
  }
}

function writeLocalState(next: BuyerGarageState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore private-browsing quota errors gracefully
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function getClientSnapshot(): ResolvedGarageSnapshot {
  const rawJson = readLocalStateRaw();
  const searchG = new URLSearchParams(window.location.search).get("g") ?? "";

  if (rawJson === cachedRawJson && searchG === cachedSearchG) {
    return cachedSnapshot;
  }

  cachedRawJson = rawJson;
  cachedSearchG = searchG;

  const localState = rawJson
    ? (() => {
        try {
          return sanitizeStoredState(JSON.parse(rawJson));
        } catch {
          return EMPTY_GARAGE_STATE;
        }
      })()
    : EMPTY_GARAGE_STATE;

  const sharedState = searchG ? decodeGarageShareToken(searchG) : null;

  if (sharedState) {
    // Merge shared link preview cleanly so a spouse opening a shared link immediately sees
    // the sender's profile & shortlisted rigs without wiping their own local data unless they tap "Adopt".
    const mergedModels = Array.from(
      new Set([...sharedState.savedModels, ...localState.savedModels])
    ).slice(0, MAX_GARAGE_ITEMS);
    const mergedListings = Array.from(
      new Set([...sharedState.savedListings, ...localState.savedListings])
    ).slice(0, MAX_GARAGE_ITEMS);

    cachedSnapshot = {
      state: {
        profile: sharedState.profile ?? localState.profile,
        savedModels: mergedModels,
        savedListings: mergedListings,
      },
      isSharedPreview: true,
    };
    return cachedSnapshot;
  }

  cachedSnapshot = {
    state: localState,
    isSharedPreview: false,
  };
  return cachedSnapshot;
}

function getServerSnapshot(): ResolvedGarageSnapshot {
  return SERVER_SNAPSHOT;
}

function subscribeGarage(callback: () => void): () => void {
  const handler = () => callback();
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  window.addEventListener("popstate", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
    window.removeEventListener("popstate", handler);
  };
}

export function openMyGarageDrawer() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_DRAWER_EVENT));
  }
}

export function useBuyerGarage() {
  const { state, isSharedPreview } = useSyncExternalStore(
    subscribeGarage,
    getClientSnapshot,
    getServerSnapshot
  );

  const saveQuizProfile = useCallback(
    (
      answers: Record<string, string>,
      vehicleScope: VehicleScope,
      autoSaveModels?: string[]
    ) => {
      const current = readLocalState();
      const existingDoor = current.profile?.garageDoorLimit ?? "any";
      const nextModels = autoSaveModels
        ? Array.from(
            new Set([...autoSaveModels, ...current.savedModels])
          ).slice(0, MAX_GARAGE_ITEMS)
        : current.savedModels;

      writeLocalState({
        ...current,
        savedModels: nextModels,
        profile: {
          answers,
          vehicleScope,
          garageDoorLimit: existingDoor,
          updatedAt: new Date().toISOString(),
        },
      });
    },
    []
  );

  const setGarageDoorLimit = useCallback((limit: GarageDoorLimit) => {
    const current = readLocalState();
    const baseAnswers =
      current.profile?.answers ?? state.profile?.answers ?? {};
    const baseScope =
      current.profile?.vehicleScope ?? state.profile?.vehicleScope ?? "all";

    writeLocalState({
      ...current,
      savedModels:
        current.savedModels.length > 0
          ? current.savedModels
          : state.savedModels,
      profile:
        Object.keys(baseAnswers).length === 0 && limit === "any"
          ? null
          : {
              answers: baseAnswers,
              vehicleScope: baseScope,
              garageDoorLimit: limit,
              updatedAt: new Date().toISOString(),
            },
    });
  }, [state.profile, state.savedModels]);

  const clearProfile = useCallback(() => {
    const current = readLocalState();
    writeLocalState({
      ...current,
      profile: null,
    });
    // Strip ?g= if viewing a shared link so clearing actually clears
    if (typeof window !== "undefined" && window.location.search.includes("g=")) {
      const url = new URL(window.location.href);
      url.searchParams.delete("g");
      window.history.replaceState({}, "", url.toString());
      window.dispatchEvent(new Event(CHANGE_EVENT));
    }
  }, []);

  const adoptSharedGarage = useCallback(() => {
    writeLocalState({
      profile: state.profile
        ? { ...state.profile, updatedAt: new Date().toISOString() }
        : null,
      savedModels: state.savedModels,
      savedListings: state.savedListings,
    });
    if (typeof window !== "undefined" && window.location.search.includes("g=")) {
      const url = new URL(window.location.href);
      url.searchParams.delete("g");
      window.history.replaceState({}, "", url.toString());
      window.dispatchEvent(new Event(CHANGE_EVENT));
    }
  }, [state]);

  const toggleSavedModel = useCallback(
    (modelId: string) => {
      const current = readLocalState();
      const baseModels =
        current.savedModels.length > 0 || !isSharedPreview
          ? current.savedModels
          : state.savedModels;
      const exists = baseModels.includes(modelId);
      const nextModels = exists
        ? baseModels.filter((id) => id !== modelId)
        : [modelId, ...baseModels].slice(0, MAX_GARAGE_ITEMS);

      writeLocalState({
        profile: current.profile ?? state.profile,
        savedModels: nextModels,
        savedListings: current.savedListings,
      });
    },
    [isSharedPreview, state.profile, state.savedModels]
  );

  const toggleSavedListing = useCallback(
    (slug: string) => {
      const current = readLocalState();
      const exists = current.savedListings.includes(slug);
      const nextListings = exists
        ? current.savedListings.filter((s) => s !== slug)
        : [slug, ...current.savedListings].slice(0, MAX_GARAGE_ITEMS);
      writeLocalState({
        ...current,
        savedListings: nextListings,
      });
    },
    []
  );

  const clearSavedRigs = useCallback(() => {
    const current = readLocalState();
    writeLocalState({
      ...current,
      savedModels: [],
      savedListings: [],
    });
  }, []);

  const getShareUrl = useCallback(
    (focusModelIds?: string[]) => {
      const origin =
        typeof window !== "undefined"
          ? window.location.origin
          : "https://starryvan.com";
      return buildPartnerGarageShareUrl(origin, state, focusModelIds);
    },
    [state]
  );

  return {
    state,
    profile: state.profile,
    savedModels: state.savedModels,
    savedListings: state.savedListings,
    totalSavedCount: state.savedModels.length + state.savedListings.length,
    isSharedPreview,
    isModelSaved: (id: string) => state.savedModels.includes(id),
    isListingSaved: (slug: string) => state.savedListings.includes(slug),
    saveQuizProfile,
    setGarageDoorLimit,
    clearProfile,
    adoptSharedGarage,
    toggleSavedModel,
    toggleSavedListing,
    clearSavedRigs,
    getShareUrl,
  };
}
