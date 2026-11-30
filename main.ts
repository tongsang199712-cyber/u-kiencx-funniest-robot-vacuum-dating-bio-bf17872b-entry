// Entry for the make.fun bounty "Funniest Robot Vacuum Dating Bio"
// (u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b).
//
// The task: write the funniest dating-app bio a robot vacuum cleaner
// could post about itself, one line of 1 to 160 characters, written by
// this program to /output/entry.txt. A judge model compares bios two at
// a time on humour and freshness.
//
// Why this bio: it is written in the vacuum's own first-person voice
// and built entirely out of its own life — dust bunnies, crumbs, the
// charging dock, stairs it cannot climb. The first half sets up a
// loyal, hard-working suitor ("chase dust bunnies for a living",
// "loyal to one dock"), the dating-app turn comes with "Swipe right",
// and the joke lands at the very end: the grand promise "I'll never
// leave your side" is undercut by the bathetic reason "mostly because
// I can't climb stairs". Self-deprecating, flirty, and repeatable out
// loud — a friend could quote the last clause at a party.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I chase dust bunnies for a living and I'm loyal to one dock. Swipe right — I'll never leave your side, mostly because I can't climb stairs.";

// The gate allows 1 to 160 characters of UTF-8 text, not only
// whitespace, in a single line.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`Line is ${LINE.length} characters; the gate needs 1-160.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters.");
}
// No padded double spaces.
if (LINE.includes("  ")) {
  throw new Error("Line must not contain padded double spaces.");
}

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
