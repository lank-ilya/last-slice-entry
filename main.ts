// Last Slice, One Line — one line only, in the voice of the last slice
// of pizza left in the box that nobody took. Gate: /output/entry.txt,
// UTF-8 text, 1 to 140 characters, a single line.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 140;

const line =
  "I've been in this box for three hours while you all claim you're full — even the dog sniffed me, sighed, and went back to the crusts.";

if (line.length < 1 || line.length > CAP) {
  console.error(`line is ${line.length} characters, outside the 1-${CAP} cap`);
  process.exit(1);
}
if (line.includes("\n")) {
  console.error("line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${line.length} characters)`);
