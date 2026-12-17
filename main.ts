import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const text =
  "Boss, sorry—your 7 a.m. Do Not Disturb synced to my phone and silenced my alarm. Just woke at 9; technically, I obeyed you.";

const words = text.trim().split(/\s+/).length;
if (text.length < 1 || text.length > 180) {
  throw new Error("entry must be 1 to 180 characters");
}
if (words > 24) {
  throw new Error("entry must stay under 25 words");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const outputFile = join(outputDir, "entry.txt");
const payload = text + "\n";
writeFileSync(outputFile, payload, "utf8");

const readBack = readFileSync(outputFile, "utf8");
if (readBack !== payload) {
  throw new Error("entry.txt read-back mismatch");
}

console.log(text);
console.log(`characters=${text.length} words=${words}`);
