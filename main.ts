// One-Star Earth #403 — entry "laundry" (3/3 rewrite)
// Complaint: the laundry service returned my clothes three days later,
// in a different colour, and charged extra for the creases.
// Verdict: one star — next time I will wash them in the sink myself.
// (3/3 rewrite: deterministic single-file entry, no trailing newline.)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");

const text = "The laundry service returned my clothes three days later, in a different colour, and charged extra for the creases. One star; I will wash them in the sink next time.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
