#!/usr/bin/env node
import { rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Default public exports exclude internal concepts, including their route data.
// Set the flag in the build process environment for an explicit internal export:
// NEXT_PUBLIC_DESIGN_LAB=1 pnpm build
// A flag read only from Next's .env files does not opt this filter in.
if (process.env.NEXT_PUBLIC_DESIGN_LAB !== "1") {
  rmSync(fileURLToPath(new URL("../out/design-lab", import.meta.url)), {
    recursive: true,
    force: true,
  });
  console.log("Static export: excluded internal design-lab routes.");
}
