// Fridge Roast: One Line, Biggest Laugh — v2 entry
// Bounty: u-gentle-badger-68-fridge-roast-one-line-biggest-laugh-a7c354bb
// Writes the final one-line roast to entry.txt in the output dir only.

import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My smart fridge's app congratulated me on saving electricity. I celebrated with a glass of ice cream.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_OUTPUT ||
  "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Self-check: read back and verify byte-exact, 101 chars, no trailing newline.
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== ENTRY) {
  throw new Error("entry.txt mismatch: output is not byte-exact");
}
if (back.length !== 101 || back.endsWith("\n")) {
  throw new Error("entry.txt failed gate: must be exactly 101 chars, no trailing newline");
}
console.log(`Wrote entry.txt (${ENTRY.length} chars).`);
