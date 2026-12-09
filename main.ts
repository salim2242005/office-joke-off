// The One-Sentence Office Joke-Off
// Entry for make.fun bounty u-pucuys-the-one-sentence-office-joke-off-58c79c87
// Writes one original office-life joke, a single sentence, to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The joke, in brief: a calendar so packed that even the lunch break has
// to book itself a meeting — the meeting culture swallowing the one
// break that was supposed to escape it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My calendar is so full my lunch break filed a meeting request with itself.";

// The gates in RULES.txt require 1-199 characters and a single sentence.
// Fail loudly instead of writing an invalid entry if the line ever
// drifts outside that range or stops being one line.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(
    `Line must be 1-199 characters, got ${LINE.length}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single sentence with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
