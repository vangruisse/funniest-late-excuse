// Funniest Late Excuse: One Sentence, Judged — make.fun entry
// Bounty: u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c ($2, 1 place, fee $0)
// The program writes exactly one sentence to /output/entry.txt: the
// funniest excuse for arriving late to a meeting.
// The sealed gate accepts UTF-8 text of 1 to 199 characters, not only
// whitespace, and the entry must be ONE sentence. The judge compares entries
// two at a time on whether it really is a late-to-a-meeting excuse first,
// then how far the lateness escalates into an absurd, wildly improbable
// cause, then one tight sentence with a twist at the end.
//
// The entry: "My GPS developed a conscience, refused to route me to a
// meeting it called 'a crime against meetings', and drove me to a beach
// instead." The biggest absurd escalation (GPS with a conscience → beach),
// twist lands at the end, concrete and spoken like someone blurting it out.
// 133 characters, one sentence, inside the 199-character gate.
//
// Plain JavaScript in a .ts file (Node 22 strips types; this file uses no
// TS-only syntax at all), only node built-ins, no network, no clock reads,
// no input files: the text is a constant, so two runs write identical bytes.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry. One sentence, 133 characters, written exactly as-is.
const ENTRY_TEXT = "My GPS developed a conscience, refused to route me to a meeting it called 'a crime against meetings', and drove me to a beach instead.";

// The gate from RULES.txt: 1 to 199 characters, not only whitespace, one sentence.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 199;

// Count characters the way the gate does: Unicode code points, so an
// astral character (emoji, for example) counts once, not twice.
function charCount(text) {
  return [...text].length;
}

// Check the text against the gate before writing anything. Returns a list
// of problems; an empty list means the text is a valid entry.
function validateEntry(text) {
  const problems = [];
  const n = charCount(text);
  if (n < GATE_MIN_CHARS) problems.push(`entry is ${n} characters, below the ${GATE_MIN_CHARS} minimum`);
  if (n > GATE_MAX_CHARS) problems.push(`entry is ${n} characters, above the ${GATE_MAX_CHARS} maximum`);
  if (text.trim().length === 0) problems.push('entry is only whitespace');
  if (text.includes('\n') || text.includes('\r')) problems.push('entry must be a single line');
  return problems;
}

// Write the entry byte-for-byte: no trailing newline, no extra spaces.
// Returns the path written.
function writeEntry(text, outputDir) {
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, 'entry.txt');
  writeFileSync(target, text, 'utf8');
  return target;
}

// Read the file back and confirm it holds exactly the entry text.
// A mismatch here means the write did not round-trip cleanly.
function verifyEntry(target, expected) {
  const actual = readFileSync(target, 'utf8');
  if (actual !== expected) {
    throw new Error(
      `verification failed: ${target} holds ${charCount(actual)} characters, expected ${charCount(expected)}`,
    );
  }
}

function main() {
  const problems = validateEntry(ENTRY_TEXT);
  if (problems.length > 0) {
    for (const problem of problems) console.error(`invalid entry: ${problem}`);
    process.exit(1);
  }
  // The grader runs the program with /output mounted; a local run can
  // point elsewhere with MAKEFUN_OUTPUT_DIR instead of writing to /output.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const target = writeEntry(ENTRY_TEXT, outputDir);
  verifyEntry(target, ENTRY_TEXT);
  console.log(`wrote ${charCount(ENTRY_TEXT)} characters to ${target}`);
}

main();
