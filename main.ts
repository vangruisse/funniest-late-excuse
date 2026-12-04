// Funniest Late Excuse — one-sentence entry
// Bounty: u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
// "Funniest Late Excuse (One Sentence)"
//
// The joke, in one breath:
//   A GPS that develops a conscience, judges your meeting, and
//   kidnaps you to the beach instead. Three beats inside one
//   sentence: the conscience, the verdict, the escape.
//
//   Beat 1 — the conscience: "My GPS developed a conscience".
//     A navigation device is supposed to be neutral. Giving it a
//     conscience makes it a character with opinions, and opinions
//     are the engine of the whole excuse.
//
//   Beat 2 — the verdict: it "refused to route me to a meeting
//     it called 'a crime against meetings'". The GPS does not
//     just fail; it refuses, on moral grounds. Calling the
//     meeting itself a crime flips the blame: the narrator is
//     not late, the meeting is guilty.
//
//   Beat 3 — the escape: it "drove me to a beach instead".
//     The payoff is a detour to the opposite of a meeting —
//     sun, sand, nowhere to be. The beach is the punchline
//     because it is exactly where a meeting is not.
//
// Why it reads as one excuse and not three jokes:
//   Every clause serves the same alibi. The conscience explains
//   the refusal, the refusal explains the lateness, and the
//   beach explains where the time went. Cause, verdict, detour —
//   one chain, one sentence, no leftovers.
//
// Entry requirements the code enforces below:
//   - Exactly one sentence (one terminal full stop).
//   - 1 to 140 characters long (this entry: 134).
//   - Mentions the GPS and the beach, the two poles of the joke.
//   - Written to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. One sentence, 134 characters.
const ENTRY_LINE =
  "My GPS developed a conscience, refused to route me to a meeting it called 'a crime against meetings', and drove me to a beach instead.";

// Bounty metadata, kept as constants so the entry is self-describing.
const BOUNTY_SLUG =
  "u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c";
const EXPECTED_CHAR_COUNT = 134;
const MAX_CHAR_COUNT = 140;
const MIN_CHAR_COUNT = 1;

// The two poles of the joke: the judge and the escape.
const MUST_CONTAIN = ["GPS", "beach"];

// Validate the entry line before writing it out. Every rule mirrors
// the bounty brief: one sentence, within the length gate, and carrying
// the words the joke cannot work without. Validation runs first so a
// bad line can never reach entry.txt — the file either holds the exact
// approved sentence or the program fails loudly instead.
function validateEntry(line: string): void {
  // One sentence: exactly one full stop, and it ends the line.
  const stops = line.split("").filter((ch) => ch === ".").length;
  if (stops !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }

  // Length gate: 1 to 140 characters.
  if (line.length < MIN_CHAR_COUNT || line.length > MAX_CHAR_COUNT) {
    throw new Error(
      `entry must be ${MIN_CHAR_COUNT}-${MAX_CHAR_COUNT} chars, got ${line.length}`,
    );
  }

  // Expected length: the line we drafted is 134 characters.
  if (line.length !== EXPECTED_CHAR_COUNT) {
    throw new Error(
      `expected ${EXPECTED_CHAR_COUNT} chars, got ${line.length}`,
    );
  }

  // The joke needs both poles: GPS (the judge) and beach (the escape).
  for (const word of MUST_CONTAIN) {
    if (!line.includes(word)) {
      throw new Error(`entry must mention ${word}`);
    }
  }
}

// Resolve the output directory: the harness sets MAKEFUN_OUTPUT_DIR,
// otherwise default to /output as the kit specifies.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Main: validate, then write the single line to entry.txt.
// The trailing newline is intentional: entry.txt holds one line
// plus its line ending, the way a text file should end.
function main(): void {
  validateEntry(ENTRY_LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
  console.log(
    `wrote ${ENTRY_LINE.length}-char excuse for ${BOUNTY_SLUG}`,
  );
}

main();
