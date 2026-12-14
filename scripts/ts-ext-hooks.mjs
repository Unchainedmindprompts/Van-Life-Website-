import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/**
 * Test & script module loader hooks for Node 22 `--experimental-strip-types`:
 *  - `@/...` workspace path aliases -> `<repo>/src/...(.ts|.tsx)`
 *  - extensionless relative `./foo` / `../foo` -> `.ts`
 *  - `.json` imports with or without `with { type: "json" }`
 */
export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const sub = specifier.slice(2);
    const candidates = [
      join(REPO_ROOT, "src", sub),
      join(REPO_ROOT, "src", `${sub}.ts`),
      join(REPO_ROOT, "src", `${sub}.tsx`),
    ];
    for (const c of candidates) {
      if (existsSync(c) && statSync(c).isFile()) {
        return { url: pathToFileURL(c).href, shortCircuit: true };
      }
    }
  }

  if (
    context.parentURL &&
    (specifier.startsWith("./") || specifier.startsWith("../")) &&
    !/\.[cm]?[jt]sx?$/.test(specifier) &&
    !specifier.endsWith(".json")
  ) {
    const ts = new URL(`${specifier}.ts`, context.parentURL);
    const tsPath = fileURLToPath(ts);
    if (existsSync(tsPath) && statSync(tsPath).isFile()) {
      return { url: ts.href, shortCircuit: true };
    }
  }

  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (url.endsWith(".json")) {
    const raw = readFileSync(fileURLToPath(url), "utf8");
    return {
      format: "json",
      source: raw,
      shortCircuit: true,
    };
  }
  return nextLoad(url, context);
}
