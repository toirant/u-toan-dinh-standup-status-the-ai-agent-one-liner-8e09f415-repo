// Standup Status: The AI Agent One-Liner — u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415
// Writes one funny, fresh status update an AI agent would give at the daily
// standup to <output>/entry.txt (default /output, the directory the grader
// mounts). Gate: UTF-8 text, 1 to 160 characters, single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STATUS =
  "Shipped 214 tests, merged my own PR at 3 a.m. while the humans slept. Now: refactoring the refactor. Blocked: past me — left a TODO, no comment, no regrets.";

function main(): void {
  // Output dir: first CLI arg, then OUTPUT_DIR, then the grader's mount.
  const outputDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
  // Never delete the output directory: the grader mounts it and runs
  // unprivileged, so removing it fails. Only create it if missing.
  mkdirSync(outputDir, { recursive: true });
  const text = STATUS.trim();
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  // Single line only: no line breaks, and not whitespace-only, so the
  // update reads out loud in one breath at standup.
  if (/[\n\r]/.test(text) || text.trim().length === 0) {
    throw new Error("entry must be a single non-empty line");
  }
  writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
  console.log(`Wrote ${text.length} characters to ${join(outputDir, "entry.txt")}`);
}

main();
