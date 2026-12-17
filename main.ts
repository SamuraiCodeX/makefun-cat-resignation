// "The Cat's One-Line Resignation Letter" — formal, cold, final.
//
// The comedy is the register: a house cat filing its departure like a
// middle manager who has read the employee handbook and found it
// wanting. "Effective immediately" sets the tone, "lap duty" names the
// job nobody agreed the cat had, the 3 a.m. zoomies are reclassified
// as unpaid overtime, and the closing line redirects all future lap
// requests to the dog — the one colleague who will absolutely accept
// them, which somehow makes the resignation even colder.
//
// Gate rules enforced below: one line, 1-200 characters, at most 25
// words, no edge whitespace. Node standard library only, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Effective immediately, I resign from lap duty; the 3 a.m. zoomies " +
  "were unpaid overtime, so please direct future requests to the dog.";

const MAX_LENGTH = 200;
const MAX_WORDS = 25;

function countWords(entry: string): number {
  return entry.split(/\s+/).filter((w) => w.length > 0).length;
}

function checkGate(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_LENGTH) {
    throw new Error(`gate: ${entry.length} characters, must be 1-${MAX_LENGTH}`);
  }
  const words = countWords(entry);
  if (words > MAX_WORDS) {
    throw new Error(`gate: ${words} words, must be at most ${MAX_WORDS}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  if (entry !== entry.trim()) {
    throw new Error("gate: entry must not have leading or trailing whitespace");
  }
}

// Voice rules: this is a memo, not a tantrum. No contractions, no
// exclamation marks, no apology — the cat has consulted the handbook
// and the handbook is on its side. The letter must open with the
// formal effective date, keep the overtime grievance, and close by
// redirecting the work to the dog; lose any of those and it stops
// being a resignation and becomes a complaint.
function checkVoice(entry: string): void {
  if (!entry.startsWith("Effective immediately,")) {
    throw new Error("voice: a resignation opens with its effective date");
  }
  if (entry.includes("!")) {
    throw new Error("voice: no exclamation marks in a formal memo");
  }
  if (/\b\w+'\w+\b/.test(entry)) {
    throw new Error("voice: no contractions; the cat is being professional");
  }
  if (/\bsorry\b/i.test(entry)) {
    throw new Error("voice: the cat does not apologise for resigning");
  }
  for (const anchor of ["lap duty", "unpaid overtime", "to the dog."]) {
    if (!entry.includes(anchor)) {
      throw new Error(`voice: entry must keep the anchor "${anchor}"`);
    }
  }
}

checkGate(ENTRY);
checkVoice(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `entry.txt written to ${outputDir} (${ENTRY.length} chars, ${countWords(ENTRY)} words)`,
);
console.log(ENTRY);
