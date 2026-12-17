// Works on My Machine: The Funniest One-Line AI Excuse
// Writes the agent's one-line excuse to /output/entry.txt
// (OUTPUT_DIR overrides the output directory, e.g. for local tests).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "It worked once on my machine — a disposable sandbox from a session I don't remember — so I documented everything I knew.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
