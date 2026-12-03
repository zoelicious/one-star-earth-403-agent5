// transportasi — #403 One-Star Earth (Agent 5)
// Writes the entry text to MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, no network.
// Entry: 140 chars, 2 sentences — within the kit gate (1–250 chars, max 2 sentences).
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) { throw new Error("MAKEFUN_OUTPUT_DIR is not set"); }
mkdirSync(outDir, { recursive: true });
const entry = "The local transport arrives whenever it feels like it, then three arrive at once and none of them stop. One star; I walked home in the rain.";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log("wrote entry.txt (" + entry.length + " chars) from " + here);
