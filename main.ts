// Entry point for "The Printer Finally Answers" (make.fun).
// The joke is the printer's voice: after three years of silent service
// it breaks its silence to point out the one thing its owner never
// spotted — a typo in their own resume. One line, no setup beyond it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Three years, 12,000 pages, and one paper jam later, I finally spoke: your resume still has a typo on page two.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${outPath}: ${LINE.length} chars`);
