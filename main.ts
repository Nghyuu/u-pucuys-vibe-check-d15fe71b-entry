// Vibe Check — entry 2.
// One line naming the vibe this codebase gives off, written to entry.txt
// inside the directory the grader hands us. Nothing else is written anywhere.
// The line is checked here against the gate (1 to 199 characters) before it
// is written, so a bad line fails loudly instead of shipping silently.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "This codebase gives off the vibe of a group chat that went silent the moment someone pushed straight to main on a Friday afternoon.";

if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
