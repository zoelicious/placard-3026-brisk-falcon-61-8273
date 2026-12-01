import { writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Electric kettle, 2026: a jug that boiled water, switched itself off with a click, and gathered a pale crust of limescale at its base from years of tap water.";

if (TEXT.length < 1 || TEXT.length > 280) {
  throw new Error(`entry text length ${TEXT.length} is outside 1-280 characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, TEXT, "utf8");
