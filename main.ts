// late-again-funniest-excuse-01 — "Late Again: Funniest One-Line Excuse"
// Node 22 stdlib-only. Writes ONE original, funny one-line excuse for being
// late to work to /output/entry.txt (fallback: $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-159 characters, not only whitespace
//   - one single line, the excuse itself, spoken to a boss
//
// Judge brief (competition.yaml): pairwise, most important first —
//   1. reads as an excuse for being late, funny in one line, nothing after
//      it to explain it; 2. earns its laugh in the words themselves, no
//      setup; 3. keeps a straight face, like something a person would
//      actually say to a boss while stretching the truth; 4. a premise the
//      rest of the field will not use (not alarm, traffic or dog);
//      5. tight, nothing bolted on just to fill the line.
//
// Crowded premises avoided (from the brief + the field): traffic, alarm /
// snooze, lift, traffic lights, fingerprint / security badge, "five minutes
// away", coffee, sleep, fridge, shower, "I'll start Monday", dog — and the
// sibling entry late-again-excuse-01's parrot-mimics-the-alarm premise
// (a goose / bird premise was considered and rejected for being too close
// to it). The satnav premise is fresh on its own; the stapler twist is
// what no other entry does.
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 below).
//   "Sorry I'm late — my satnav took me to the office-supply shop with the
//    same name as our office, and I bought a stapler before I noticed."
//
// REVISED v2 — fixes real defects in the v1 draft:
//   (1) v1's setup, "with the same name as our office", is clunky and slow:
//       it spends ~35 characters explaining WHY the satnav went to the shop
//       before the joke starts, so the punch (the stapler) lands late and
//       the line fails judge criterion 2 (lands on the first read) and 5
//       (tight). v2 drops the name-coincidence clause entirely — "sent me
//       to an office-supply shop instead of the office" lets the reader
//       infer the mix-up from the contrast alone, and the punch arrives
//       sooner.
//   (2) v1 says "office" three times in one line (office-supply shop /
//       our office / ...), which dulls the read. v2 says it once, so the
//       stapler — the only other noun that matters — stands out.
//   (3) v1's "took me to" is flat; v2's "sent me to" puts the blame on the
//       satnav, which is the straight-faced excuse a boss actually hears
//       (judge criterion 3): the machine misdirected me, I only obeyed it
//       — and obeying it is what bought the stapler.
//
// REVISED v3 — fixes a real defect in the v2 line (revised in this session):
//   WEAKNESS: the punch is buried mid-sentence. v2 ends "...and I bought a
//   stapler before I noticed." — the laugh word, "stapler", lands 18
//   characters before the end, and the tail "before I noticed" then deflates
//   it: it explains the joke after telling it (judge criterion 2, lands on
//   the first read — the reader has already got it) and it is logically
//   shaky, since buying something at a till requires noticing it enough to
//   pay. The line also keeps walking after its own punchline, so the laugh
//   has nowhere to land (criterion 5, tight).
//   FIX: cut the tail entirely and end the line ON the punch — "...and I
//   walked out with a stapler." "Walked out with" is also more visual than
//   the flat "bought": it shows him drifting through the shop and leaving
//   with the evidence, which is the straight-faced image a boss actually
//   pictures (criterion 3). v3 is 8 characters shorter (115 vs 123), one
//   word fewer, and its last word is the punch itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my satnav sent me to an office-supply shop instead of the office, and I walked out with a stapler.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 159) {
    throw new Error(`entry is ${text.length} chars, over the 159-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain links");
  }
}

function main() {
  selfCheck(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
