"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  buildGarageBoardShareUrl,
  buildPartnerGarageShareUrl,
  decodeGarageShareToken,
  EMPTY_GARAGE_STATE,
  GARAGE_PIN_CATEGORIES,
  getVerifiedGarageKitCatalog,
  isSampleGarageBoard,
  MAX_GARAGE_ITEMS,
  MAX_GARAGE_KITS,
  MAX_GARAGE_PINS,
  MAX_NOTE_LENGTH,
  MAX_NOTEBOOK_LENGTH,
  SAMPLE_GARAGE_BUILD_BOARD,
  type BuyerGarageState,
  type GarageDoorLimit,
  type GaragePin,
  type GaragePinCategory,
  type ParsedGarageIncomingAction,
  type SavedAlertPreferences,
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

function sanitizePins(rawPins: unknown): GaragePin[] {
  if (!Array.isArray(rawPins)) return [];
  const validCategories = new Set(GARAGE_PIN_CATEGORIES.map((c) => c.id));
  const out: GaragePin[] = [];
  const seenUrls = new Set<string>();

  for (const item of rawPins) {
    if (!item || typeof item !== "object") continue;
    const p = item as Partial<GaragePin>;
    if (typeof p.url !== "string" || !/^https?:\/\//i.test(p.url.trim())) {
      continue;
    }
    const cleanUrl = p.url.trim().slice(0, 600);
    if (seenUrls.has(cleanUrl)) continue;
    seenUrls.add(cleanUrl);

    const category: GaragePinCategory =
      typeof p.category === "string" &&
      validCategories.has(p.category as GaragePinCategory)
        ? (p.category as GaragePinCategory)
        : "builder-idea";

    out.push({
      id:
        typeof p.id === "string" && p.id.length > 0
          ? p.id.slice(0, 80)
          : `pin-${out.length + 1}`,
      url: cleanUrl,
      title:
        typeof p.title === "string" && p.title.trim().length > 0
          ? p.title.trim().slice(0, 160)
          : cleanUrl,
      ...(typeof p.imageUrl === "string" && p.imageUrl.trim()
        ? { imageUrl: p.imageUrl.trim().slice(0, 600) }
        : {}),
      ...(typeof p.siteName === "string" && p.siteName.trim()
        ? { siteName: p.siteName.trim().slice(0, 80) }
        : {}),
      ...(typeof p.priceLabel === "string" && p.priceLabel.trim()
        ? { priceLabel: p.priceLabel.trim().slice(0, 48) }
        : {}),
      category,
      note:
        typeof p.note === "string" ? p.note.slice(0, MAX_NOTE_LENGTH) : "",
      ...(p.addedVia === "agent" ||
      p.addedVia === "share-sheet" ||
      p.addedVia === "sample" ||
      p.addedVia === "manual"
        ? { addedVia: p.addedVia }
        : {}),
      createdAt:
        typeof p.createdAt === "string"
          ? p.createdAt
          : new Date().toISOString(),
    });
    if (out.length >= MAX_GARAGE_PINS) break;
  }

  return out;
}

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

  const validKitSet = new Set(
    getVerifiedGarageKitCatalog().map((item) => item.slug)
  );
  const savedKits = Array.isArray(obj.savedKits)
    ? Array.from(
        new Set(
          obj.savedKits.filter(
            (slug): slug is string =>
              typeof slug === "string" && validKitSet.has(slug)
          )
        )
      ).slice(0, MAX_GARAGE_KITS)
    : [];

  const savedPins = sanitizePins(obj.savedPins);

  const itemNotes: Record<string, string> = {};
  if (obj.itemNotes && typeof obj.itemNotes === "object") {
    for (const [k, v] of Object.entries(obj.itemNotes)) {
      if (typeof v === "string" && v.trim().length > 0) {
        itemNotes[k.slice(0, 80)] = v.slice(0, MAX_NOTE_LENGTH);
      }
    }
  }

  const builderNotebook =
    typeof obj.builderNotebook === "string"
      ? obj.builderNotebook.slice(0, MAX_NOTEBOOK_LENGTH)
      : "";

  let alertPreferences: SavedAlertPreferences | null = null;
  if (obj.alertPreferences && typeof obj.alertPreferences === "object") {
    const rawAlert = obj.alertPreferences as Partial<SavedAlertPreferences>;
    if (typeof rawAlert.zipOrRegion === "string" && rawAlert.zipOrRegion.trim()) {
      alertPreferences = {
        ...(typeof rawAlert.email === "string" && rawAlert.email.trim()
          ? { email: rawAlert.email.trim().slice(0, 180) }
          : {}),
        zipOrRegion: rawAlert.zipOrRegion.trim().slice(0, 80),
        radiusMiles:
          rawAlert.radiusMiles === "150" ||
          rawAlert.radiusMiles === "300" ||
          rawAlert.radiusMiles === "500" ||
          rawAlert.radiusMiles === "nationwide"
            ? rawAlert.radiusMiles
            : "300",
        triggers: Array.isArray(rawAlert.triggers)
          ? rawAlert.triggers.filter(
              (t): t is SavedAlertPreferences["triggers"][number] =>
                t === "local-rigs" ||
                t === "builder-slots" ||
                t === "price-drops" ||
                t === "gear-deals"
            )
          : ["local-rigs", "builder-slots"],
        cadence:
          rawAlert.cadence === "weekly-digest"
            ? "weekly-digest"
            : "instant-matches",
        paused: Boolean(rawAlert.paused),
        updatedAt:
          typeof rawAlert.updatedAt === "string"
            ? rawAlert.updatedAt
            : new Date().toISOString(),
      };
    }
  }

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

  return {
    profile,
    savedModels,
    savedListings,
    savedKits,
    savedPins,
    itemNotes,
    builderNotebook,
    alertPreferences,
  };
}

function readLocalStateRaw(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function readGarageStateForAgent(): BuyerGarageState {
  if (typeof window === "undefined") return EMPTY_GARAGE_STATE;
  const raw = readLocalStateRaw();
  if (!raw) return EMPTY_GARAGE_STATE;
  try {
    return sanitizeStoredState(JSON.parse(raw));
  } catch {
    return EMPTY_GARAGE_STATE;
  }
}

function readLocalState(): BuyerGarageState {
  return readGarageStateForAgent();
}

export function writeGarageStateForAgent(next: BuyerGarageState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore private-browsing quota errors gracefully
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function writeLocalState(next: BuyerGarageState) {
  writeGarageStateForAgent(next);
}

function mergePinLists(primary: GaragePin[], secondary: GaragePin[]): GaragePin[] {
  const out: GaragePin[] = [];
  const seen = new Set<string>();
  for (const p of [...primary, ...secondary]) {
    const key = p.url.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(p);
    if (out.length >= MAX_GARAGE_PINS) break;
  }
  return out;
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
    const mergedModels = Array.from(
      new Set([...sharedState.savedModels, ...localState.savedModels])
    ).slice(0, MAX_GARAGE_ITEMS);
    const mergedListings = Array.from(
      new Set([...sharedState.savedListings, ...localState.savedListings])
    ).slice(0, MAX_GARAGE_ITEMS);
    const mergedKits = Array.from(
      new Set([
        ...(sharedState.savedKits ?? []),
        ...(localState.savedKits ?? []),
      ])
    ).slice(0, MAX_GARAGE_KITS);
    const mergedPins = mergePinLists(
      sharedState.savedPins ?? [],
      localState.savedPins ?? []
    );

    cachedSnapshot = {
      state: {
        profile: sharedState.profile ?? localState.profile,
        savedModels: mergedModels,
        savedListings: mergedListings,
        savedKits: mergedKits,
        savedPins: mergedPins,
        itemNotes: {
          ...(localState.itemNotes ?? {}),
          ...(sharedState.itemNotes ?? {}),
        },
        builderNotebook:
          sharedState.builderNotebook || localState.builderNotebook || "",
        alertPreferences: localState.alertPreferences ?? null,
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

  const savedKits = state.savedKits ?? [];
  const savedPins = state.savedPins ?? [];
  const itemNotes = state.itemNotes ?? {};
  const builderNotebook = state.builderNotebook ?? "";
  const alertPreferences = state.alertPreferences ?? null;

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

  const setQuickAnswer = useCallback(
    (questionKey: string, optionValue: string | null) => {
      const current = readLocalState();
      const baseAnswers = {
        ...(current.profile?.answers ?? state.profile?.answers ?? {}),
      };
      if (!optionValue || optionValue === "any" || optionValue === "none") {
        delete baseAnswers[questionKey];
      } else {
        baseAnswers[questionKey] = optionValue;
      }
      const baseScope =
        current.profile?.vehicleScope ?? state.profile?.vehicleScope ?? "all";
      const baseDoor =
        current.profile?.garageDoorLimit ??
        state.profile?.garageDoorLimit ??
        "any";

      writeLocalState({
        ...current,
        profile:
          Object.keys(baseAnswers).length === 0 && baseDoor === "any"
            ? null
            : {
                answers: baseAnswers,
                vehicleScope: baseScope,
                garageDoorLimit: baseDoor,
                updatedAt: new Date().toISOString(),
              },
      });
    },
    [state.profile]
  );

  const setGarageDoorLimit = useCallback(
    (limit: GarageDoorLimit) => {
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
    },
    [state.profile, state.savedModels]
  );

  const clearProfile = useCallback(() => {
    const current = readLocalState();
    writeLocalState({
      ...current,
      profile: null,
    });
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
      savedKits: state.savedKits ?? [],
      savedPins: state.savedPins ?? [],
      itemNotes: state.itemNotes ?? {},
      builderNotebook: state.builderNotebook ?? "",
      alertPreferences: state.alertPreferences ?? null,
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
        ...current,
        profile: current.profile ?? state.profile,
        savedModels: nextModels,
      });
    },
    [isSharedPreview, state.profile, state.savedModels]
  );

  const toggleSavedListing = useCallback((slug: string) => {
    const current = readLocalState();
    const exists = current.savedListings.includes(slug);
    const nextListings = exists
      ? current.savedListings.filter((s) => s !== slug)
      : [slug, ...current.savedListings].slice(0, MAX_GARAGE_ITEMS);
    writeLocalState({
      ...current,
      savedListings: nextListings,
    });
  }, []);

  const toggleSavedKit = useCallback((kitSlug: string) => {
    const current = readLocalState();
    const curKits = current.savedKits ?? [];
    const exists = curKits.includes(kitSlug);
    const nextKits = exists
      ? curKits.filter((s) => s !== kitSlug)
      : [kitSlug, ...curKits].slice(0, MAX_GARAGE_KITS);
    writeLocalState({
      ...current,
      savedKits: nextKits,
    });
  }, []);

  const addGaragePin = useCallback(
    (pinInput: {
      url: string;
      title: string;
      imageUrl?: string;
      siteName?: string;
      priceLabel?: string;
      category: GaragePinCategory;
      note?: string;
      addedVia?: GaragePin["addedVia"];
    }): GaragePin | null => {
      const cleanUrl = pinInput.url.trim();
      if (!/^https?:\/\//i.test(cleanUrl)) return null;
      const current = readLocalState();
      const curPins = current.savedPins ?? [];
      const existingIdx = curPins.findIndex(
        (p) => p.url.toLowerCase() === cleanUrl.toLowerCase()
      );

      const newPin: GaragePin = {
        id:
          existingIdx >= 0
            ? curPins[existingIdx].id
            : `pin-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        url: cleanUrl.slice(0, 600),
        title: (pinInput.title.trim() || cleanUrl).slice(0, 160),
        ...(pinInput.imageUrl ? { imageUrl: pinInput.imageUrl.slice(0, 600) } : {}),
        ...(pinInput.siteName ? { siteName: pinInput.siteName.slice(0, 80) } : {}),
        ...(pinInput.priceLabel
          ? { priceLabel: pinInput.priceLabel.slice(0, 48) }
          : {}),
        category: pinInput.category,
        note: (pinInput.note ?? "").slice(0, MAX_NOTE_LENGTH),
        addedVia: pinInput.addedVia ?? "manual",
        createdAt: new Date().toISOString(),
      };

      const nextPins =
        existingIdx >= 0
          ? [
              newPin,
              ...curPins.filter((_, idx) => idx !== existingIdx),
            ].slice(0, MAX_GARAGE_PINS)
          : [newPin, ...curPins].slice(0, MAX_GARAGE_PINS);

      writeLocalState({
        ...current,
        savedPins: nextPins,
      });
      return newPin;
    },
    []
  );

  const updateGaragePin = useCallback(
    (
      pinId: string,
      patch: Partial<Pick<GaragePin, "title" | "note" | "category" | "priceLabel" | "imageUrl" | "siteName">>
    ) => {
      const current = readLocalState();
      const curPins = current.savedPins ?? [];
      const nextPins = curPins.map((p) =>
        p.id === pinId
          ? {
              ...p,
              ...(typeof patch.title === "string"
                ? { title: patch.title.slice(0, 160) }
                : {}),
              ...(typeof patch.note === "string"
                ? { note: patch.note.slice(0, MAX_NOTE_LENGTH) }
                : {}),
              ...(patch.category ? { category: patch.category } : {}),
              ...(typeof patch.priceLabel === "string"
                ? { priceLabel: patch.priceLabel.slice(0, 48) }
                : {}),
              ...(typeof patch.imageUrl === "string"
                ? { imageUrl: patch.imageUrl.slice(0, 600) }
                : {}),
              ...(typeof patch.siteName === "string"
                ? { siteName: patch.siteName.slice(0, 80) }
                : {}),
            }
          : p
      );
      writeLocalState({
        ...current,
        savedPins: nextPins,
      });
    },
    []
  );

  const removeGaragePin = useCallback((pinId: string) => {
    const current = readLocalState();
    writeLocalState({
      ...current,
      savedPins: (current.savedPins ?? []).filter((p) => p.id !== pinId),
    });
  }, []);

  const setItemNote = useCallback((itemKey: string, noteText: string) => {
    const current = readLocalState();
    const nextNotes = { ...(current.itemNotes ?? {}) };
    const trimmed = noteText.slice(0, MAX_NOTE_LENGTH);
    if (!trimmed.trim()) {
      delete nextNotes[itemKey];
    } else {
      nextNotes[itemKey] = trimmed;
    }
    writeLocalState({
      ...current,
      itemNotes: nextNotes,
    });
  }, []);

  const setBuilderNotebook = useCallback((text: string) => {
    const current = readLocalState();
    writeLocalState({
      ...current,
      builderNotebook: text.slice(0, MAX_NOTEBOOK_LENGTH),
    });
  }, []);

  const saveAlertPreferences = useCallback(
    (prefs: SavedAlertPreferences | null) => {
      const current = readLocalState();
      writeLocalState({
        ...current,
        alertPreferences: prefs,
      });
    },
    []
  );

  const applyIncomingAction = useCallback(
    (action: ParsedGarageIncomingAction): { addedLabels: string[]; addedPinUrl?: string } => {
      const current = readLocalState();
      const addedLabels: string[] = [];

      const nextModels = [...current.savedModels];
      for (const mId of action.modelsToAdd) {
        if (!nextModels.includes(mId)) {
          nextModels.unshift(mId);
        }
        const v = vans.find((item) => item.id === mId);
        if (v) addedLabels.push(`${v.maker} ${v.name}`);
      }

      const nextKits = [...(current.savedKits ?? [])];
      const kitCatalog = getVerifiedGarageKitCatalog();
      for (const kSlug of action.kitsToAdd) {
        if (!nextKits.includes(kSlug)) {
          nextKits.unshift(kSlug);
        }
        const k = kitCatalog.find((item) => item.slug === kSlug);
        if (k) addedLabels.push(k.shortName);
      }

      const nextNotes = { ...(current.itemNotes ?? {}) };
      if (action.noteForAddedItem) {
        if (action.modelsToAdd[0]) {
          nextNotes[`model:${action.modelsToAdd[0]}`] =
            action.noteForAddedItem;
        } else if (action.kitsToAdd[0]) {
          nextNotes[`kit:${action.kitsToAdd[0]}`] = action.noteForAddedItem;
        }
      }

      let nextPins = [...(current.savedPins ?? [])];
      let addedPinUrl: string | undefined;
      if (action.pinToAdd) {
        const cleanUrl = action.pinToAdd.url;
        addedPinUrl = cleanUrl;
        let host = cleanUrl;
        try {
          host = new URL(cleanUrl).hostname.replace(/^www\./, "");
        } catch {
          // fallback
        }
        const newPin: GaragePin = {
          id: `pin-${Date.now().toString(36)}`,
          url: cleanUrl,
          title: action.pinToAdd.title || `${host} — Saved Pin`,
          siteName: host,
          category: action.pinToAdd.category,
          note: action.pinToAdd.note,
          ...(action.pinToAdd.priceLabel
            ? { priceLabel: action.pinToAdd.priceLabel }
            : {}),
          addedVia: action.pinToAdd.addedVia,
          createdAt: new Date().toISOString(),
        };
        nextPins = [
          newPin,
          ...nextPins.filter(
            (p) => p.url.toLowerCase() !== cleanUrl.toLowerCase()
          ),
        ].slice(0, MAX_GARAGE_PINS);
        addedLabels.push(newPin.title);
      }

      writeLocalState({
        ...current,
        savedModels: nextModels.slice(0, MAX_GARAGE_ITEMS),
        savedKits: nextKits.slice(0, MAX_GARAGE_KITS),
        savedPins: nextPins,
        itemNotes: nextNotes,
      });

      return { addedLabels, ...(addedPinUrl ? { addedPinUrl } : {}) };
    },
    []
  );

  const loadSampleBoard = useCallback(() => {
    writeLocalState({
      ...SAMPLE_GARAGE_BUILD_BOARD,
      profile: SAMPLE_GARAGE_BUILD_BOARD.profile
        ? {
            ...SAMPLE_GARAGE_BUILD_BOARD.profile,
            updatedAt: new Date().toISOString(),
          }
        : null,
    });
  }, []);

  const clearSavedRigs = useCallback(() => {
    const current = readLocalState();
    writeLocalState({
      ...current,
      savedModels: [],
      savedListings: [],
    });
  }, []);

  const clearEntireGarage = useCallback(() => {
    writeLocalState(EMPTY_GARAGE_STATE);
    if (typeof window !== "undefined" && window.location.search.includes("g=")) {
      const url = new URL(window.location.href);
      url.searchParams.delete("g");
      window.history.replaceState({}, "", url.toString());
      window.dispatchEvent(new Event(CHANGE_EVENT));
    }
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

  const getBoardShareUrl = useCallback(() => {
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://starryvan.com";
    return buildGarageBoardShareUrl(origin, state);
  }, [state]);

  const totalRigsCount = state.savedModels.length + state.savedListings.length;
  const totalBoardCount =
    totalRigsCount + savedKits.length + savedPins.length;
  const isSampleDemo = isSampleGarageBoard(state);

  return {
    state,
    profile: state.profile,
    savedModels: state.savedModels,
    savedListings: state.savedListings,
    savedKits,
    savedPins,
    itemNotes,
    builderNotebook,
    alertPreferences,
    totalSavedCount: totalBoardCount,
    totalRigsCount,
    isSampleDemo,
    isSharedPreview,
    isModelSaved: (id: string) => state.savedModels.includes(id),
    isListingSaved: (slug: string) => state.savedListings.includes(slug),
    isKitSaved: (slug: string) => savedKits.includes(slug),
    saveQuizProfile,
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
    clearSavedRigs,
    clearEntireGarage,
    getShareUrl,
    getBoardShareUrl,
  };
}
