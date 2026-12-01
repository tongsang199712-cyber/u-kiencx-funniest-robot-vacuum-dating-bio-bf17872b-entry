// Entry for the make.fun bounty "Funniest Robot Vacuum Dating Bio"
// (u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b).
//
// The task: write the funniest dating-app bio a robot vacuum cleaner
// could post about itself, one line of 1 to 160 characters, written by
// this program to /output/entry.txt. A judge model compares bios two at
// a time on humour and freshness.
//
// The bio is built from three beats, each doing one job:
//   1. Setup in the vacuum's own voice: its daily life is chasing dust
//      bunnies, and it is loyal to a single charging dock.
//   2. The dating-app turn: "Swipe right" plus the grand promise that
//      it will never leave your side.
//   3. The punchline at the very end: the promise is undercut by the
//      machine's own limitation — it cannot climb stairs, so the loyalty
//      is less romantic than it sounds. Self-deprecating, flirty, and
//      short enough to repeat out loud.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SETUP = "I chase dust bunnies for a living and I'm loyal to one dock.";
const TURN = "Swipe right — I'll never leave your side,";
const PUNCHLINE = "mostly because I can't climb stairs.";

const LINE = [SETUP, TURN, PUNCHLINE].join(" ");

// The gate: 1 to 160 characters of UTF-8 text, not only whitespace,
// in a single line, with no padded double spaces.
const fail = (why: string): never => {
  throw new Error(`Bio rejected (${LINE.length} chars): ${why}`);
};

if (LINE.length < 1 || LINE.length > 160) fail("must be 1-160 characters");
if (LINE.trim().length === 0) fail("must not be only whitespace");
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("must be a single line with no newline characters");
}
if (LINE.includes("  ")) fail("must not contain padded double spaces");
if (!LINE.includes("Swipe right")) fail("must read as a dating-app bio");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and compare byte-for-byte, so a silent write
// failure can never slip through unnoticed.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `Read-back mismatch: wrote ${JSON.stringify(LINE)} but read ${JSON.stringify(readBack)}.`,
  );
}

console.log(`Wrote ${LINE.length} characters to /output/entry.txt:`);
console.log(LINE);
