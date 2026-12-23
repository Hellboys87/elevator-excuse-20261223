import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I stopped between 6 and 7 because Derek in accounting mashed Close Door 14 times like it owed him money, so congratulations, you're all serving his timeout now.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}

if (line.length < 1 || line.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${line.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`Wrote ${line.length}-character entry to ${join(outputDir, "entry.txt")}`);
