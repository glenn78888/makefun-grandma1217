import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GRANDMA_TEXT =
  "Honey, Grandpa won't admit he needs glasses, so I shrink his phone font one notch every Sunday. Love, Grandma";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), GRANDMA_TEXT, "utf8");
}

main();
