// Last Slice, One Line — entry program (program/v1, node22).
//
// Writes a single one-liner, in the voice of the last slice of pizza left
// in the box that nobody took, to /output/entry.txt.
//
// Gate (from the bounty rules): /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space. This program enforces that
// before writing: it refuses an entry that is empty, whitespace-only,
// longer than 140 characters, or spans more than one line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Dave shut the lid at nine, and the fridge light came on like a spotlight — turns out I'm the headliner nobody booked.";

const chars = [...ENTRY];

if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} characters; must be 1-140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${chars.length} characters to /output/entry.txt`);
