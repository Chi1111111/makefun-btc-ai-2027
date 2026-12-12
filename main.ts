// An honest, checkable 2027 prediction: no moon promises, no job apocalypse.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "By the end of 2027, Bitcoin will still be the asset everyone argues about, and AI agents will write more code than most juniors — but neither will have replaced a single job outright.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${prediction}\n`, "utf8");

// Read the prediction back from disk; a forecast you cannot verify is just vibes.
const readBack = readFileSync(outputPath, "utf8").trim();
if (readBack !== prediction) {
  throw new Error("Read-back mismatch: entry.txt does not match the prediction.");
}

console.log(readBack);
console.log(`Verified ${readBack.length} characters written to ${outputPath}`);
