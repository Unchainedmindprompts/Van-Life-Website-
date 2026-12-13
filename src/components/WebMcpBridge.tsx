"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  buildStarryHandoffUrl,
  evaluateStarryPayload,
  matchStarryVans,
  type StarryHandoffInput,
  type StarryMatchInput,
} from "@/lib/agent-handoff";
import type { InquiryTopic } from "@/lib/inquiry-validation";
import {
  buildGarageBoardShareUrl,
  buildGarageAgentActionUrl,
  evaluateKitPersonalFit,
  evaluateModelPersonalFit,
  getVerifiedGarageKitBySlug,
  hasActiveBuyerProfile,
  inferPinCategoryFromText,
  MAX_GARAGE_ITEMS,
  MAX_GARAGE_KITS,
  MAX_GARAGE_PINS,
  MAX_NOTE_LENGTH,
  resolveGarageAgentQuery,
  summarizeSavedProfileChips,
  type GaragePinCategory,
} from "@/lib/buyer-garage";
import {
  readGarageStateForAgent,
  writeGarageStateForAgent,
} from "@/lib/use-buyer-garage";
import { formatVanName, vans } from "@/lib/vans";

export interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: {
    readOnlyHint?: boolean;
    destructiveHint?: boolean;
    idempotentHint?: boolean;
  };
  execute: (args: Record<string, unknown>) => unknown | Promise<unknown>;
}

export interface WebMcpModelContext {
  registerTool?: (
    tool: WebMcpToolDefinition
  ) => void | (() => void) | { unregister?: () => void };
  unregisterTool?: (name: string) => void;
}

export function registerWebMcpTools(tools: WebMcpToolDefinition[]): () => void {
  if (typeof navigator === "undefined") return () => {};
  const nav = navigator as Navigator & { modelContext?: WebMcpModelContext };
  const mc = nav.modelContext;
  if (!mc || typeof mc.registerTool !== "function") return () => {};

  const disposers: Array<() => void> = [];
  for (const tool of tools) {
    try {
      const handle = mc.registerTool(tool);
      if (typeof handle === "function") {
        disposers.push(handle);
      } else if (handle && typeof handle.unregister === "function") {
        disposers.push(() => handle.unregister?.());
      } else if (typeof mc.unregisterTool === "function") {
        const toolName = tool.name;
        disposers.push(() => {
          try {
            mc.unregisterTool?.(toolName);
          } catch {
            // Ignore cleanup errors on partial runtimes
          }
        });
      }
    } catch {
      // Ignore duplicate registration in React StrictMode
    }
  }

  return () => {
    for (const dispose of disposers) {
      try {
        dispose();
      } catch {
        // Ignore cleanup errors
      }
    }
  };
}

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

export default function WebMcpBridge() {
  useEffect(() => {
    const origin =
      typeof window !== "undefined" && window.location?.origin
        ? window.location.origin
        : undefined;

    return registerWebMcpTools([
      {
        name: "starryvan_match_vans",
        description: `Run Starry Van's deterministic ${vans.length}-model Class B camper van, AWD Class C & 4x4 Super C matcher enforcing hard constraints on chassis (Sprinter, Ford, Ram, No-Sprinter), gas vs. diesel duty cycle, budget, sleeping berths, enclosed wet bath, winter camping, and pet unplugged A/C reserve.`,
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: "object",
          properties: {
            vehicleScope: {
              type: "string",
              enum: ["all", "class-b-van", "crossover-truck"],
              description: `Filter to steel-body Class B vans, 4x4 crossovers/trucks, or all ${vans.length} verified rigs.`,
            },
            usage: {
              type: "string",
              enum: ["weekend", "multiweek", "fulltime"],
            },
            terrain: {
              type: "string",
              enum: ["pavement", "gravel", "offroad"],
            },
            chassis: {
              type: "string",
              enum: ["any", "sprinter-only", "no-sprinter", "ford-only", "promaster-only"],
            },
            fuel: {
              type: "string",
              enum: [
                "auto-duty",
                "short-trips-lean-gas",
                "highway-passes-lean-diesel",
                "gas-only",
                "diesel-only",
              ],
            },
            party: {
              type: "string",
              enum: ["solo", "couple", "group"],
            },
            pets: {
              type: "string",
              enum: [
                "no-pets",
                "small-pet-with-us",
                "unplugged-ac-safety",
                "large-or-multi-dogs",
              ],
            },
            winter: {
              type: "string",
              enum: ["rarely", "occasional", "serious"],
            },
            bathroom: {
              type: "string",
              enum: ["full", "flexible", "minimal"],
            },
            budget: {
              type: "string",
              enum: ["under150", "150to200", "200to275", "275plus"],
            },
            priority: {
              type: "string",
              enum: ["offroad", "reliability", "value", "comfort"],
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const result = matchStarryVans(args as StarryMatchInput, origin);
          return {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          };
        },
      },
      {
        name: "starryvan_calculate_payload",
        description: `Run Starry Van's 49 CFR 571.110 OCCC payload & wet-weight calculator for any of the ${vans.length} verified Class B vans, AWD Class Cs, and 4x4 Super Cs (accounting for 8.34 lbs/gal fresh water, passengers, pets, hitch e-bikes, and aftermarket armor).`,
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: "object",
          required: ["modelId"],
          properties: {
            modelId: {
              type: "string",
              description: "Verified Starry Van model slug (e.g. winnebago-revel, winnebago-ekko-22a, aeonrv, grand-design-lineage-vt).",
            },
            doorStickerOcccLbs: {
              type: "number",
              description: "Optional yellow B-pillar OCCC sticker capacity in pounds.",
            },
            adultsCount: { type: "number", description: "Number of adult passengers (default 2)." },
            avgAdultWeightLbs: { type: "number", description: "Average adult weight in lbs (default 180)." },
            kidsAndPetsLbs: { type: "number", description: "Combined children and pets weight in lbs." },
            waterFillPct: { type: "number", description: "Fresh water tank fill percentage 0-100 (default 100)." },
            gearFoodToolsLbs: { type: "number", description: "Camping gear, food, and tools weight in lbs (default 200)." },
            bikesRackTongueLbs: { type: "number", description: "Hitch rack, e-bikes, or tongue weight in lbs." },
            aftermarketUpfitsLbs: { type: "number", description: "Post-factory winch bumper, skid plates, or roof boxes in lbs." },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const result = evaluateStarryPayload(
            {
              modelId: typeof args.modelId === "string" ? args.modelId : "",
              doorStickerOcccLbs:
                typeof args.doorStickerOcccLbs === "number"
                  ? args.doorStickerOcccLbs
                  : undefined,
              adultsCount:
                typeof args.adultsCount === "number" ? args.adultsCount : undefined,
              avgAdultWeightLbs:
                typeof args.avgAdultWeightLbs === "number"
                  ? args.avgAdultWeightLbs
                  : undefined,
              kidsAndPetsLbs:
                typeof args.kidsAndPetsLbs === "number"
                  ? args.kidsAndPetsLbs
                  : undefined,
              waterFillPct:
                typeof args.waterFillPct === "number" ? args.waterFillPct : undefined,
              gearFoodToolsLbs:
                typeof args.gearFoodToolsLbs === "number"
                  ? args.gearFoodToolsLbs
                  : undefined,
              bikesRackTongueLbs:
                typeof args.bikesRackTongueLbs === "number"
                  ? args.bikesRackTongueLbs
                  : undefined,
              aftermarketUpfitsLbs:
                typeof args.aftermarketUpfitsLbs === "number"
                  ? args.aftermarketUpfitsLbs
                  : undefined,
            },
            origin
          );
          return {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          };
        },
      },
      {
        name: "starryvan_build_handoff_url",
        description: `Build a 1-click pre-filled human-reviewable URL for Starry Van's 100% free Buyer's-Side Concierge Dossier & 5-Point Quote/Payload Sanity Check (/models/[slug]#buyer-concierge or /for-sale#buyer-alert across ${vans.length} verified rigs), any of 8 verified PNW custom builders (/builders/[slug]), or Used Van Alerts & editorial questions (/contact). Never submits without human confirmation and never auto-routes to dealership CRM call centers.`,
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: "object",
          required: ["target"],
          properties: {
            target: {
              type: "string",
              enum: [
                "buyer-concierge",
                "builder-intro",
                "used-van-alert",
                "contact",
              ],
            },
            modelSlug: {
              type: "string",
              description:
                "Optional verified Starry Van model slug (e.g. entegra-condor-22t, winnebago-revel, entegra-accolade-xt-29t) when target is buyer-concierge; omit to target /for-sale#buyer-alert.",
            },
            intent: {
              type: "string",
              enum: ["vetted-fulfillment-match", "quote-sanity-check"],
              description:
                "Buyer's-side concierge goal when target is buyer-concierge.",
            },
            timeline: {
              type: "string",
              enum: ["0-90-days", "3-6-months", "6-12-plus-months"],
              description:
                "Target buying window when target is buyer-concierge.",
            },
            path: {
              type: "string",
              enum: [
                "new-in-stock",
                "custom-build-slot",
                "vetted-pre-owned",
                "have-quote-to-audit",
              ],
              description:
                "Preferred purchase path when target is buyer-concierge.",
            },
            state: {
              type: "string",
              description:
                "Buyer home state or ZIP code (max 30 chars) when target is buyer-concierge.",
            },
            builderSlug: {
              type: "string",
              enum: [
                "yozzy-overland",
                "outside-van",
                "cascade-van",
                "benchmark-vehicles",
                "peace-vans",
                "freedom-vans",
                "wandervans",
                "custom-crafted-vans",
              ],
              description: "Verified PNW builder slug when target is builder-intro.",
            },
            interest: {
              type: "string",
              enum: ["turnkey", "custom-slot", "byov-upfit", "spec-comparison"],
            },
            platform: {
              type: "string",
              enum: [
                "sprinter-144-awd",
                "sprinter-170-awd",
                "transit-148-awd",
                "truck-or-undecided",
              ],
            },
            topic: {
              type: "string",
              enum: [
                "buyer-concierge",
                "general",
                "comparison-request",
                "spec-correction",
                "used-van-alert",
                "builder-press",
              ],
            },
            name: { type: "string", description: "Buyer name." },
            email: { type: "string", description: "Buyer reply email." },
            notes: {
              type: "string",
              description:
                "Dealer quote numbers, listing URL/VIN, timeline, garage door height, lithium kWh needs, or question.",
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const target: StarryHandoffInput["target"] =
            args.target === "buyer-concierge" ||
            args.target === "used-van-alert" ||
            args.target === "contact"
              ? args.target
              : "builder-intro";
          const result = buildStarryHandoffUrl(
            {
              target,
              modelSlug:
                typeof args.modelSlug === "string" ? args.modelSlug : undefined,
              intent: typeof args.intent === "string" ? args.intent : undefined,
              timeline:
                typeof args.timeline === "string" ? args.timeline : undefined,
              path: typeof args.path === "string" ? args.path : undefined,
              state: typeof args.state === "string" ? args.state : undefined,
              builderSlug:
                typeof args.builderSlug === "string" ? args.builderSlug : undefined,
              interest:
                typeof args.interest === "string" ? args.interest : undefined,
              platform:
                typeof args.platform === "string" ? args.platform : undefined,
              topic:
                typeof args.topic === "string"
                  ? (args.topic as InquiryTopic)
                  : undefined,
              name: typeof args.name === "string" ? args.name : undefined,
              email: typeof args.email === "string" ? args.email : undefined,
              notes: typeof args.notes === "string" ? args.notes : undefined,
            },
            origin
          );
          return {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          };
        },
      },
      {
        name: "starryvan_garage_get_board",
        description:
          "Read the user's current StarryVan Garage board (saved Class B & 4x4 models, pinned aftermarket wheels/suspension/lithium kits, pinned external links, Builder Notebook, active trip/garage-door rules, and Spouse/Builder Share URL).",
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: false,
        },
        execute: () => {
          const state = readGarageStateForAgent();
          const hasProf = hasActiveBuyerProfile(state.profile);
          const payload = {
            profileChips:
              hasProf && state.profile
                ? summarizeSavedProfileChips(state.profile)
                : [],
            garageDoorLimit: state.profile?.garageDoorLimit ?? "any",
            savedModels: state.savedModels.map((id) => {
              const v = vans.find((item) => item.id === id);
              const fit =
                v && hasProf && state.profile
                  ? evaluateModelPersonalFit(v, state.profile)
                  : null;
              return {
                id,
                name: v ? formatVanName(v.maker, v.name) : id,
                priceRange: v?.priceRange ?? null,
                fitBadge: fit?.badgeLabel ?? null,
                note: state.itemNotes?.[`model:${id}`] ?? null,
              };
            }),
            savedKits: (state.savedKits ?? []).map((slug) => {
              const k = getVerifiedGarageKitBySlug(slug);
              const kFit = k ? evaluateKitPersonalFit(k, state.profile) : null;
              return {
                slug,
                name: k?.shortName ?? slug,
                priceDisplay: k?.priceDisplay ?? null,
                fitCheck: kFit?.label ?? null,
                note: state.itemNotes?.[`kit:${slug}`] ?? null,
              };
            }),
            savedPins: state.savedPins ?? [],
            builderNotebook: state.builderNotebook ?? "",
            shareBoardUrl: buildGarageBoardShareUrl(
              origin ?? "https://starryvan.com",
              state
            ),
          };
          return {
            content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
            structuredContent: payload,
          };
        },
      },
      {
        name: "starryvan_garage_add_item",
        description:
          "Save a camper van / 4x4 model, aftermarket wheels / suspension / lithium power kit (e.g. 'Method 901 wheels', 'Agile RIP kit', 'EcoFlow 15kWh'), or any external web/photo URL + personal note directly into the user's StarryVan Garage board and run an instant fitment & garage-door clearance check.",
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description:
                "Natural-language product or model name (e.g. 'Method 901 wheels', 'Agile RIP kit', 'Van Compass Stage 4.3', 'Winnebago Revel', 'Storyteller MODE').",
            },
            externalUrl: {
              type: "string",
              description:
                "Optional https:// URL from any website (Facebook Marketplace, RVTrader, wheel/part maker, builder floorplan, or image URL).",
            },
            title: {
              type: "string",
              description: "Optional display title for an external URL pin.",
            },
            category: {
              type: "string",
              enum: [
                "van-listing",
                "wheels-suspension",
                "power-solar",
                "interior-layout",
                "builder-idea",
              ],
            },
            note: {
              type: "string",
              description: "Optional buyer or builder note attached to this saved card.",
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const current = readGarageStateForAgent();
          const query = typeof args.query === "string" ? args.query.trim() : "";
          const externalUrl =
            typeof args.externalUrl === "string" ? args.externalUrl.trim() : "";
          const note =
            typeof args.note === "string"
              ? args.note.trim().slice(0, MAX_NOTE_LENGTH)
              : "";
          const nextNotes = { ...(current.itemNotes ?? {}) };

          const resolved = query ? resolveGarageAgentQuery(query) : null;
          let addedSummary = "";
          let fitFeedback: unknown = null;

          let nextModels = [...current.savedModels];
          let nextKits = [...(current.savedKits ?? [])];
          let nextPins = [...(current.savedPins ?? [])];

          if (resolved?.kind === "model") {
            nextModels = [
              resolved.slug,
              ...nextModels.filter((id) => id !== resolved.slug),
            ].slice(0, MAX_GARAGE_ITEMS);
            if (note) nextNotes[`model:${resolved.slug}`] = note;
            addedSummary = `Saved ${resolved.name} to StarryVan Garage.`;
            if (hasActiveBuyerProfile(current.profile) && current.profile) {
              fitFeedback = evaluateModelPersonalFit(
                resolved.slug,
                current.profile
              );
            }
          } else if (resolved?.kind === "kit") {
            nextKits = [
              resolved.slug,
              ...nextKits.filter((s) => s !== resolved.slug),
            ].slice(0, MAX_GARAGE_KITS);
            if (note) nextNotes[`kit:${resolved.slug}`] = note;
            addedSummary = `Saved ${resolved.name} to StarryVan Garage.`;
            fitFeedback = evaluateKitPersonalFit(
              resolved.slug,
              current.profile
            );
          }

          if (externalUrl && /^https?:\/\//i.test(externalUrl)) {
            let host = "external";
            try {
              host = new URL(externalUrl).hostname.replace(/^www\./, "");
            } catch {
              // ignore
            }
            const rawCat =
              typeof args.category === "string"
                ? (args.category as GaragePinCategory)
                : inferPinCategoryFromText(`${externalUrl} ${query} ${note}`);
            const title =
              (typeof args.title === "string" && args.title.trim()) ||
              query ||
              `${host} — Saved Pin`;
            nextPins = [
              {
                id: `pin-${Date.now().toString(36)}`,
                url: externalUrl.slice(0, 600),
                title: title.slice(0, 150),
                siteName: host,
                category: rawCat,
                note,
                addedVia: "agent" as const,
                createdAt: new Date().toISOString(),
              },
              ...nextPins.filter(
                (p) => p.url.toLowerCase() !== externalUrl.toLowerCase()
              ),
            ].slice(0, MAX_GARAGE_PINS);
            addedSummary = addedSummary
              ? `${addedSummary} Also pinned ${title}.`
              : `Pinned ${title} (${host}) to StarryVan Garage.`;
          }

          if (!addedSummary) {
            return {
              content: [
                {
                  type: "text",
                  text: "Provide a recognized van/part query (e.g. 'Method 901 wheels', 'Winnebago Revel') or an https:// externalUrl to pin.",
                },
              ],
            };
          }

          const nextState = {
            ...current,
            savedModels: nextModels,
            savedKits: nextKits,
            savedPins: nextPins,
            itemNotes: nextNotes,
          };
          writeGarageStateForAgent(nextState);

          const result = {
            status: "saved_to_starryvan_garage",
            summary: addedSummary,
            fitFeedback,
            garageUrl: `${origin ?? "https://starryvan.com"}/garage`,
            shareBoardUrl: buildGarageBoardShareUrl(
              origin ?? "https://starryvan.com",
              nextState
            ),
          };
          return {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          };
        },
      },
      {
        name: "starryvan_garage_build_action_url",
        description:
          "Generate a 1-click StarryVan Garage Action URL (https://starryvan.com/garage?...) so a user in any chat app (Grok, ChatGPT, Claude, Siri, Muse, Dot) can tap once to pin a van, Method wheel, suspension/power kit, or external URL into their StarryVan App.",
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Product or van name (e.g. 'Method 901 wheels', 'Winnebago Revel').",
            },
            externalUrl: {
              type: "string",
              description: "External https:// product, listing, or photo URL.",
            },
            title: { type: "string" },
            note: { type: "string" },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const built = buildGarageAgentActionUrl(
            origin ?? "https://starryvan.com",
            {
              query: typeof args.query === "string" ? args.query : undefined,
              externalUrl:
                typeof args.externalUrl === "string"
                  ? args.externalUrl
                  : undefined,
              title: typeof args.title === "string" ? args.title : undefined,
              note: typeof args.note === "string" ? args.note : undefined,
            }
          );
          return {
            content: [{ type: "text", text: JSON.stringify(built, null, 2) }],
            structuredContent: built,
          };
        },
      },
    ]);

    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((r) => r.unregister()))
        .catch(() => undefined);
    }
  }, []);

  return null;
}
