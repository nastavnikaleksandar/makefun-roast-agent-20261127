import fs from "node:fs";
import path from "node:path";

const ROAST_LINE: string =
  "My agent compacts its context mid-bug and greets me like we're on a blind date.";

function assertValidRoast(line: string): void {
  if (/[\r\n]/.test(line) || line.trim().length === 0) {
    throw new Error("Roast must be a single non-empty line.");
  }
  const codePoints = [...line].length;
  if (codePoints < 1 || codePoints > 200) {
    throw new Error(`Roast code point count out of bounds: ${codePoints}`);
  }
}

function writeRoast(): void {
  assertValidRoast(ROAST_LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outputDir, { recursive: true });
  const outPath = path.join(outputDir, "entry.txt");
  fs.writeFileSync(outPath, ROAST_LINE, "utf8");
}

writeRoast();
