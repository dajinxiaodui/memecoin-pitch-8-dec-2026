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

function main(): void {
  const chars = [...PITCH].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (PITCH.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PITCH, "utf8");
  console.log(`Wrote ${chars} characters to ${OUTPUT_PATH}`);
}

main();
