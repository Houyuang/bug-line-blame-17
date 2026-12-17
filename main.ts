import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "FreshFridge texted our family group 214 photos of the empty milk shelf since I set it to reorder whenever milk runs out, then drank the last carton myself";

// One self-incriminating bug-report subject line; gate is 1-200 characters.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
