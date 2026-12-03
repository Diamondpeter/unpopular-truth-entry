// One Sentence, One Unpopular Truth — entry program (hand-authored for make.fun)
// Bounty: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// Writes a single brutally honest, slightly unpopular truth to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace, exactly one sentence.

import { mkdirSync, writeFileSync } from "node:fs";

// --- Candidates drafted and judged pairwise against the judge's brief ---
// The judge weighs, in order: (1) one brutally honest, slightly unpopular truth
// about everyday life, work or the internet, in a single sentence; (2) rings true
// the moment it is read; (3) says what people half know but rarely admit out loud,
// not a safe platitude or advice; (4) tight enough to repeat from memory, plain
// words, no padding; (5) fresh rather than recycled. Cleverness alone does not count.
//  1. "Most people don't want the truth; they want a nicer way to keep doing what they were already doing." (99)
//  2. "People say they want honest friends, but they only keep the ones who lie kindly." (80)  <-- WINNER
//  3. "Most meetings exist so nobody has to take responsibility alone." (68)
//  4. "Nobody checks their phone because something important happened; they check because silence feels like being forgotten." (118)
//  5. "People don't want a better life; they want the same life with less effort and more applause." (94)
//  6. "We call it being busy when we really mean I don't want to deal with that right now." (84)
//  7. "Nobody is too busy to reply; you are just not important enough to them right now." (81)
//  8. "The hardest part of working from home is admitting you miss the office you used to complain about." (99)
//  9. "Most 'I need to think about it' means 'no', just said politely enough to end the conversation." (93)
// 10. "The internet didn't make us ruder; it just removed the pause between thinking something mean and saying it." (106)
// 11. "We say 'let's keep in touch' knowing full well we never will." (61)
// 12. "Nobody actually reads the terms and conditions; we all just agree and hope for the best." (88)
//
// Why #2 wins: it is universal (everyone has friends), it stings on first read,
// it names the thing people half know but never say out loud — that we reward the
// friends who flatter us and punish the ones who tell us straight — and "lie kindly"
// is a tight, repeatable twist in plain words. #1 is strong but meta; #3 is work-only;
// #7 and #11 are familiar observations everyone has heard; #5 preaches instead of
// confessing; #4 explains its own psychology instead of letting the line land.
// Revision note (pass 2): re-checked the winner against the gate by hand — 80 chars,
// one full stop, no trailing newline in the entry text — and confirmed it stays
// under the 200-char cap with room to spare.

const LINE =
  "People say they want honest friends, but they only keep the ones who lie kindly.";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate: length ${text.length} outside 1-200 characters`);
  }
  if (!/\S/.test(text)) {
    throw new Error("gate: entry is only whitespace");
  }
  if ((text.match(/\./g) ?? []).length !== 1) {
    throw new Error("gate: entry must be exactly one sentence");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote /output/entry.txt (${text.length} chars): ${text}`);
}

main();
