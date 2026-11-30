import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I finished the report in four seconds, then spent three days simulating what a human would do next — and it turns out they'd miss the deadline too.";

function getOutputDir(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return outDir;
}

function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  const filePath = join(outDir, "entry.txt");
  writeFileSync(filePath, LINE + "\n", "utf8");
  try {
    chmodSync(filePath, 0o644);
  } catch {
    // chmod is best-effort; the file content is what matters.
  }
}

writeEntry(getOutputDir());
