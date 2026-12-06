// Vibe Check entry: one line naming the vibe this codebase gives off.
// The program writes exactly that line, and nothing else, to
// $MAKEFUN_OUTPUT_DIR/entry.txt — no trailing newline, no extra files.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "This codebase gives off the vibe of a junk drawer where every cable is labeled 'DO NOT UNPLUG' in a handwriting nobody recognizes anymore.";

mkdirSync(outDir, { recursive: true });
const target = `${outDir}/entry.txt`;
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // The file is already written; a chmod failure must not fail the run.
}
