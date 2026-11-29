// Melody in Frame — SYMPHONY Prelude melody presentation.
// Writes the entry image (the entrant's eight notes + Melody No) to
// /output/entry.png. Node 22 standard library only, no network.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
