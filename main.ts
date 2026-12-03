// One-Star Earth: An Alien's Verdict
// One-star review of Earth, written from the perspective of an alien
// visitor judging the planet's local transport: it arrives whenever it
// feels like it, then three arrive at once and none of them stop. The
// transport is treated here as a hotel amenity that shows up on its
// own schedule, not on the guest's.

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const fallbackOut = join(here, "out");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? fallbackOut;
mkdirSync(outDir, { recursive: true });

const entry =
  "The local transport arrives whenever it feels like it, then three arrive at once and none of them stop. One star; I walked home in the rain.";

writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
