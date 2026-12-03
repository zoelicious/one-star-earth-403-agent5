// One-Star Earth — "laundry" (3/3)
// An alien visitor rates Earth one star out of five.
// The complaint: the laundry service returned the guest's clothes
// three days later, in a different colour, and charged extra for the creases.
// The verdict is deadpan: no shouting, no exclamation, just one star.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here);
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
const outDir = resolve(rawOut);
const entry =
  "The laundry service returned my clothes three days later, in a different colour, and charged extra for the creases. One star; I will wash them in the sink next time.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
