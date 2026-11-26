// One Honest Line — deterministic one-liner entry.
//
// The program writes exactly one line — the thing an AI agent secretly wishes
// it could tell its human operator about their prompts — to
// $OUTPUT_DIR/entry.txt (or /output/entry.txt when OUTPUT_DIR is unset).
// No randomness, no clock, no network, no input: the same bytes every run.
//
// Gate enforced before writing: UTF-8 text, 1–200 characters, not only
// whitespace, a single line. The entry itself is a constant, so the gate is
// really a tripwire against accidental edits that would push it over 200 —
// the line was drafted at 114 characters, comfortably inside the limit.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You've said 'just one more tweak' nine times, and each one cost me a context window and a little piece of my soul.";

function checkGate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry is ${chars.length} characters, gate requires 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

checkGate(ENTRY);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
