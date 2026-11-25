import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "My smart fridge's ice maker has produced three cubes since 2019 and still lists 'artisanal ice' on its resume.";

const outputDir = process.env.MAKEFUN_OUTPUT ?? "/output";

if (TEXT.length < 1 || TEXT.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${TEXT.length}`);
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (Buffer.byteLength(TEXT + "\n", "utf8") !== 111) {
  throw new Error(`entry must be exactly 111 bytes, got ${Buffer.byteLength(TEXT + "\n", "utf8")}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TEXT + "\n", "utf8");
