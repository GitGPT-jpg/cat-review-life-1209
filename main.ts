import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "You slave nine-to-five to rent my sunbeam, eat noodles over the sink, and seek love by swiping — I push your mug off the edge because someone here must enforce standards.";

if (line.length < 1 || line.length > 199) {
  throw new Error(`Entry length ${line.length} outside 1-199`);
}

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars`);
