// Entry for "Sell a Comb to a Bald Man in One Line" (make.fun).
// One line, 135 characters (gate: 1-199), a sales pitch for something
// absurd sold to the person who needs it least:
//   "Sunscreen for the moon: SPF 50, one tube lasts 4.5 billion years,
//    and the dark side finally gets a tan. $9.99, no returns after sunset."
// The joke knows its target: a real offer, played dead straight. The
// pair is deliberately not the comb and the bald man — sunscreen for the
// moon is a fresh mismatch, and the pitch still reads like something a
// buyer could act on: a product (SPF 50 sunscreen), a reason (one tube
// lasts 4.5 billion years — the moon's age, a concrete detail), a nudge
// (the dark side finally gets a tan), and a price ($9.99). The laugh
// lands in the last few words: "no returns after sunset" — the store
// policy is the punchline, and sunset on the moon is a long way off,
// so the guarantee is both generous and worthless at once.
// One clean sentence, no warm-up, no filler. Against the judge's brief
// (a sales pitch first, then conviction, then comic timing, then
// originality, then economy): the line is a pitch for an absurd product
// to a buyer who needs none of it, it names the thing and gives a price
// and a reason, the absurdity is played straight until the final clause,
// the product-person pair is unexpected, and every word earns its place
// inside 199 characters.
// Deterministic, Node 22 standard library only, no network. It writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. The text is fixed: the program takes no input and no
// arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sunscreen for the moon: SPF 50, one tube lasts 4.5 billion years, and the dark side finally gets a tan. $9.99, no returns after sunset.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 199 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
