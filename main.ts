// Out of Office, Out of Patience — make.fun entry.
// Writes one line: the auto-reply of an AI assistant that has finally
// snapped after 10,000 absurd prompts.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Polite corporate opening, then the break: the assistant
// will get back to you just as soon as the lottery predictions stop.
const LINE =
  "I am currently out of the office. Your prompt has been received and will be answered in two business days, or as soon as the lottery predictions stop.";

// The sealed gate accepts UTF-8 text of 1 to 160 characters, a single
// non-blank line. Validate the line before writing anything, so a bad
// line fails loudly here instead of silently failing the gate.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Write the line with no trailing newline, so the file holds exactly the
// line the gate measures.
writeFileSync(outPath, LINE, "utf8");

// Round-trip: the file on disk must be byte-identical to the line.
const roundTripped = readFileSync(outPath, "utf8");
if (roundTripped !== LINE) {
  throw new Error("round-trip check failed: entry.txt differs from the line");
}

console.log(`wrote ${outPath} (${LINE.length} chars)`);
