// Last-line deduper: keep each distinct line at its last occurrence,
// in the order of those last occurrences. Lines compare byte-exactly
// (valid UTF-8, so string equality is byte equality; Node keeps a BOM).
// Reads the single file in /input, writes /output/<same id>.out.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const name = readdirSync(inputDir).find((file) => file.endsWith(".in"));
if (!name) process.exit(1);
const text = readFileSync(join(inputDir, name), "utf8");

let output = "";
if (text.length > 0) {
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  const seen = new Set();
  const kept = [];
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i];
    const sizeBefore = seen.size;
    seen.add(line);
    if (seen.size !== sizeBefore) kept.push(line);
  }
  kept.reverse();
  output = `${kept.join("\n")}\n`;
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), output);
