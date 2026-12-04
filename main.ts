// news-image-20261204 — "The World Today", Friday 4 December 2026.
//
// The entry is a single image, entry.png, held beside this file. The program
// copies it byte-for-byte to the output directory on every run, so both runs
// of the grader write identical bytes. Node 22+, standard library only, no
// network, no arguments.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const source = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the output directory when it does not exist yet. The directory
// itself is never removed; only the entry file inside it is written.
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
