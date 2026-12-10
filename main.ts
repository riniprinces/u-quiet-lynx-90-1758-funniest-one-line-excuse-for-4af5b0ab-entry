/**
 * make.fun entry — "Funniest One-Line Excuse for Being Late".
 *
 * A tiny Node program that produces the submission file:
 * a single line of text (1–200 characters) holding one excuse
 * for being late, written to <output dir>/entry.txt.
 *
 * The excuse blames the alarm clock's paperwork: it filed the
 * morning under the wrong timezone, and the HR appeal is still
 * pending — so the author is technically early somewhere else.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse. Exactly one line, 158 characters, no trailing spaces.
const excuseLine: string =
  "My alarm filed this morning under the wrong timezone, and " +
  "HR says my appeal is still pending \u2014 so technically I'm " +
  "early in another country, just not this one.";

// Guards from the bounty rules: 1–200 chars, one line, not blank.
function validate(line: string): void {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 200) {
    problems.push(`length ${line.length} is outside 1-200`);
  }
  if (/[\r\n]/.test(line)) {
    problems.push("contains a line break");
  }
  if (line.trim() === "") {
    problems.push("is only whitespace");
  }
  if (problems.length > 0) {
    throw new Error(`invalid excuse: ${problems.join("; ")}`);
  }
}

// Prefer /output (the harness mount); fall back to ./output locally,
// or honour OUTPUT_DIR when the caller sets one.
function pickOutputDir(): string {
  const envDir = process.env.OUTPUT_DIR;
  if (envDir) return envDir;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

validate(excuseLine);

const dir = pickOutputDir();
mkdirSync(dir, { recursive: true });

const target = join(dir, "entry.txt");
writeFileSync(target, excuseLine + "\n", { encoding: "utf8" });

console.log(`entry.txt written (${excuseLine.length} characters) -> ${target}`);
