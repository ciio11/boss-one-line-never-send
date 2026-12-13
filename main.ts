// One line to your boss you'd never send: the Friday 5:58 p.m.
// "quick question" that annexed the whole weekend.
// Running this program writes the line to /output/entry.txt, which is
// the file the bounty judges read. MAKEFUN_OUTPUT_DIR stands in for
// /output when running outside the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your 5:58 p.m. Friday 'quick question' took three meetings, " +
  "two decks, and my weekend — that's not a question, " +
  "that's a hostile takeover.";

function checkEntry(line: string): void {
  // Guard the brief's hard limits before anything is written.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() === "") {
    throw new Error("line must be a single non-empty line");
  }
}

checkEntry(LINE);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} characters to ${outputPath}`);
console.log(LINE);
