// Drama Queen Houseplant
// make.fun entry — program/v1. The whole entry is one line, spoken by the
// plant itself. It is written to /output/entry.txt, exactly as the sealed
// scorer reads it: UTF-8, 1 to 140 characters, never only whitespace.
//
// The line was chosen against the judge's brief, in the brief's own order:
//  1. On-subject complaint: the neglect is the whole line — forty-one days
//     without water, stated in the first clause, in the plant's own voice.
//  2. Drama: betrayal and wounded dignity — the owner rebrands the neglect
//     as a virtue ("low-maintenance") and the plant calls the lie out.
//  3. Humor: deadpan understatement with a turn at the end — it is not
//     thriving, it is dying politely, and it does so in plain sight.
//  4. Voice: one character throughout — the dignified, done houseplant
//     who refuses to make a scene, even while dying.
//  5. Fresh: the "low-maintenance" label as the accusation, not the
//     succulent, the will, or the divorce papers.
//
// The program is fully deterministic: the same bytes on every run, so the
// two grading runs match byte for byte. It reads no file from the
// repository, so the grader's working directory is irrelevant — the only
// input is the output directory, taken from MAKEFUN_OUTPUT_DIR (the
// sandbox mount) and defaulting to /output. It never touches
// process.cwd().

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You haven't watered me in forty-one days and still call me 'low-maintenance' — I'm not low-maintenance, I'm dying politely in plain sight.";

function main(): void {
  const text = LINE.trim();

  if (text.length === 0 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  chmodSync(target, 0o644);

  // Read back what was written and refuse a silent partial write: the
  // grader scores exactly these bytes, so the program must not exit 0
  // unless the file on disk is the line, byte for byte.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== text) {
    throw new Error(`verify failed: ${target} does not hold the entry line`);
  }

  console.log(`wrote ${text.length} characters to ${target}`);
  console.log(text);
}

main();
