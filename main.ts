// One-Star Earth: An Alien's Verdict
// One-star review of Earth, written from the perspective of an alien
// visitor judging the planet's advertised sunset view: the promised view
// turns out to be a brick wall, and the only sunset in the room is a
// postcard taped to that wall. The sunset is treated here as a hotel
// amenity that was mis-sold, and the postcard is the deadpan punchline
// that closes the review, exactly as a one-star verdict should.

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const fallbackOut = join(here, "out");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? fallbackOut;
mkdirSync(outDir, { recursive: true });

const entry =
  "The advertised sunset view is a brick wall, and the wall has a postcard of a sunset taped to it. One star; the postcard was the best part of the stay.";

writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
