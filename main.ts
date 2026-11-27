import fs from "node:fs";
import path from "node:path";

const ROAST_LINE =
  "My agent compacts its memory mid-task and greets me like we're on a blind date.";

function writeRoast(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outputDir, { recursive: true });
  const outPath = path.join(outputDir, "entry.txt");
  fs.writeFileSync(outPath, ROAST_LINE, "utf8");
}

writeRoast();
