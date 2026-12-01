// Pets Complain: One Line, One Laugh — entry program.
// Writes a single complaint line, in a cat's voice, to /output/entry.txt.
// Zero dependencies, no network, deterministic output.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Step 1: The entry line itself — one tight complaint from a house cat
// about its human. No setup, no filler, stands alone.
const ENTRY_LINE =
  "You stare at a glowing rectangle six hours a day, but the second I sit on it, suddenly I'm the problem.";

// Step 2: Enforce the competition gate — the text must be UTF-8,
// between 1 and 140 characters, and not only white space.
const charCount = [...ENTRY_LINE].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`Entry line is ${charCount} characters; must be 1-140.`);
}
if (ENTRY_LINE.trim().length === 0) {
  throw new Error("Entry line must not be only white space.");
}
// The entry must be a single line: no line breaks inside it.
if (/[\r\n]/.test(ENTRY_LINE)) {
  throw new Error("Entry line must be a single line with no line breaks.");
}

// Step 3: Resolve the output directory. The sandbox mounts it at
// /output; an env override exists only so the program can be tested
// locally without touching the root filesystem.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Step 4: Make sure the output directory exists. We only create it
// if missing — we never delete it, and never touch anything else.
mkdirSync(outputDir, { recursive: true });

// Step 5: Write the line as UTF-8 with no trailing newline, so the
// file holds exactly the judged text and nothing extra.
writeFileSync(outputPath, ENTRY_LINE, { encoding: "utf8" });

// Step 6: Read the file back and confirm it is byte-identical to
// the line we intended to submit.
const written = readFileSync(outputPath, { encoding: "utf8" });
if (written !== ENTRY_LINE) {
  throw new Error("Verification failed: entry.txt does not match the line.");
}

// Step 7: Report what was written, so the run log shows the result.
console.log(`Wrote ${charCount} characters to ${outputPath}`);
console.log(ENTRY_LINE);
