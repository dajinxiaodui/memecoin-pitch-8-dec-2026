// One-Line Memecoin Pitch — make.fun entry (program/v1).
//
// Invents a memecoin that does not exist and pitches it in one sentence,
// with a completely straight face. The program writes that single sentence
// to /output/entry.txt. Standard library only: no network, no secrets,
// no input files, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const COIN_NAME = "NotFinancialAdvice";
export const TICKER = "NFA";

// The entry: one sentence, 147 characters, inside the 1-160 gate.
// The joke is the coin taking itself seriously: its whitepaper's
// legally-flavoured disclaimer is presented, deadpan, as its edge.
export const PITCH =
  "NotFinancialAdvice ($NFA) is the only coin whose whitepaper tells you not to buy it — and that disclaimer has outperformed every roadmap in crypto.";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function validatePitch(pitch: string): void {
  const chars = [...pitch].length;
  if (pitch.trim().length === 0) {
    throw new Error("entry must not be blank or only whitespace");
  }
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (pitch.includes("\n") || pitch.includes("\r")) {
    throw new Error("entry must be a single line, no line breaks allowed");
  }
  if (!pitch.endsWith(".")) {
    throw new Error("entry must be one sentence ending with a period");
  }
  const terminators = pitch.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    throw new Error(
      `entry must be exactly one sentence, found ${terminators.length} sentence terminators`,
    );
  }
}

function main(): void {
  validatePitch(PITCH);
  const chars = [...PITCH].length;
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PITCH, "utf8");
  console.log(`Wrote ${chars} characters to ${OUTPUT_PATH}`);
}

main();
