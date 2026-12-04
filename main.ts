// news-image-20261204 — "The World Today", Friday 4 December 2026.
//
// The entry is a single image, entry.png, held beside this file. The program
// copies it byte-for-byte to the output directory on every run, so both runs
// of the grader write identical bytes. Node 22+, standard library only, no
// network, no arguments.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const source = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Pre-flight check: fail fast with a clear message when the entry image
// is missing, instead of a raw ENOENT from the copy below.
if (!existsSync(source)) {
  throw new Error(`entry.png not found next to main.ts: ${source}`);
}

// Create the output directory when it does not exist yet. The directory
// itself is never removed; only the entry file inside it is written.
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));

// Guard the byte-for-byte promise: the copied file must be exactly the
// source, so a partial or failed copy is caught here instead of silently
// shipping a corrupt entry.
const { size: sourceSize } = statSync(source);
const { size: outSize } = statSync(join(outDir, "entry.png"));
if (outSize !== sourceSize) {
  throw new Error(
    `entry.png copy mismatch: wrote ${outSize} bytes, source is ${sourceSize}`,
  );
}
