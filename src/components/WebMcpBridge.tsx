"use client";

import { useEffect } from "react";
export { useUrlSearch } from "@/lib/url-search";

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
  if (typeof navigator === "undefined" || !("modelContext" in navigator)) {
    return () => {};
  }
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

export default function WebMcpBridge() {
  useEffect(() => {
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((r) => r.unregister()))
        .catch(() => undefined);
    }

    if (typeof navigator === "undefined" || !("modelContext" in navigator)) {
      return;
    }
    const nav = navigator as Navigator & { modelContext?: WebMcpModelContext };
    if (!nav.modelContext || typeof nav.modelContext.registerTool !== "function") {
      return;
    }

    let cancelled = false;
    let dispose: (() => void) | null = null;
    const origin =
      typeof window !== "undefined" && window.location?.origin
        ? window.location.origin
        : undefined;

    import("@/lib/webmcp-global-tools")
      .then(({ buildGlobalWebMcpTools }) => {
        if (cancelled) return;
        dispose = registerWebMcpTools(buildGlobalWebMcpTools(origin));
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return null;
}
