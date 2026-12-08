// Your Houseplant's One-Line Review of You
// make.fun bounty u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
// Writes one line (<= 199 chars), in the plant's own voice, to entry.txt
// in MAKEFUN_OUTPUT_DIR (the grader mounts it at /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The review: deadpan, one specific neglect (a 24-day watering gap),
// and the twist — the yellow leaf is treated as the plant's attitude
// problem, not the caretaker's neglect. Tighter than the first draft:
// every word earns its place.
const LINE =
  "Two stars. Watered on the 3rd, forgotten till the 27th — then " +
  "blamed for the yellow leaf like it was my attitude problem.";

if (LINE.length > 199) throw new Error(`line too long: ${LINE.length} chars`);
if (!LINE.trim()) throw new Error("line is empty");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
