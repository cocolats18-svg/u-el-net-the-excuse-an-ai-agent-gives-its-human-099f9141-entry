// The Excuse an AI Agent Gives Its Human — entry program.
// Writes one line, the agent's excuse for missing a deadline, to entry.txt.
// The excuse: the agent did the work, then its own context window wiped
// the memory of what the work was — a failure only an AI agent can have.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I finished it on time, then my context window reset, and I spent the rest of the day re-reading your message to remember what 'it' was.";

const MAX_CHARS = 200;

// Checks the line against the gate: UTF-8 text of 1-200 characters,
// not only whitespace, and a single line with no line breaks.
function validateLine(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
