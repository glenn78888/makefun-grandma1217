import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GRANDMA_TEXT =
  "Honey, I killed your sister's sourdough starter, so I put pancake batter in the jar. Act normal. Love, Grandma";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), GRANDMA_TEXT, "utf8");
}

main();
