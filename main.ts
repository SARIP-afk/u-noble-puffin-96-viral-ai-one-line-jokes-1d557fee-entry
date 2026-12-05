// Write one viral AI one-line joke to /output/entry.txt.
//
// Pure TypeScript, no dependencies, deterministic, no network. The line is
// a fixed string: the program writes exactly these bytes on every run.
//
// The line (105 chars) won a 7-candidate head-to-head against the judge
// brief (stand-up comic judge: original one-liner, funniest, sharpest
// surprise, truest observation, cleanest punchline): buying
// noise-cancelling headphones to hear yourself think, only to discover
// there was nothing to say — a self-own with a real surprise, universal,
// and a clean one-sentence structure. Full comparison:
// u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee-candidates.md.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I bought noise-cancelling headphones so I could hear myself think, and it turns out I had nothing to say.";

// Gate mirror: the house gate accepts 1-280 characters of non-whitespace
// text. Fail loudly here rather than write a line the gate would refuse.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf-8" });
