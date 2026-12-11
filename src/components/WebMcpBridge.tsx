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
        description:
          "Run Starry Van's deterministic 27-model Class B camper van & 4x4 adventure crossover matcher enforcing hard constraints on chassis (Sprinter, Ford, Ram, No-Sprinter), gas vs. diesel duty cycle, budget, sleeping berths, enclosed wet bath, winter camping, and pet unplugged A/C reserve.",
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
              description: "Filter to steel-body Class B vans, 4x4 crossovers/trucks, or all 27 verified rigs.",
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
        description:
          "Run Starry Van's 49 CFR 571.110 OCCC payload & wet-weight calculator for any of the 27 verified Class B vans and 4x4 crossovers (accounting for 8.34 lbs/gal fresh water, passengers, pets, hitch e-bikes, and aftermarket armor).",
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
        description:
          "Build a 1-click pre-filled human-reviewable referral/inquiry URL for any of Starry Van's 8 verified PNW custom builders (/builders/[slug]) or Used Van Alerts & editorial questions (/contact). Never submits without human confirmation.",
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
              enum: ["builder-intro", "used-van-alert", "contact"],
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
              description: "Timeline, garage door height, lithium kWh needs, or question.",
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const target: StarryHandoffInput["target"] =
            args.target === "used-van-alert" || args.target === "contact"
              ? args.target
              : "builder-intro";
          const result = buildStarryHandoffUrl(
            {
              target,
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
    ]);
  }, []);

  return null;
}
