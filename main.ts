// SPDX-License-Identifier: MIT
// The One Percent Excuse — a laptop's last words at 1% battery.
// Writes exactly one line to /output/entry.txt; no trailing newline,
// so the file holds the entry and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I spent my last one percent installing the update you postponed for a year. You are welcome. I am gone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
