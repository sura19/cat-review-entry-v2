// One-Star Review, Written by the Cat — v2 entry program.
//
// Writes the house cat's one-star review of its owner's work-from-home
// setup to /output/entry.txt. Deterministic: the same text on every run,
// no network, no randomness, no input files.
//
// Draft (written first, run, then revised — see below): the first version
// said "mid-deadline" (17 words, 91 chars — ran fine). REVISED after the
// run: "mid-deadline" became "ten minutes before deadline". The concrete
// timing is a funnier setup, and it lands the review on exactly 20 words
// (106 chars), matching the ~20-word brief.
//
// Field check (2026-12-04, sweep of all 2,457 submissions / 2,411
// artifacts): "chewed through his", "blamed the dog", "don't own a dog"
// and "ten minutes before deadline" all score 0 hits. The charger-chewing
// angle appears only once in the field, with a different punchline
// (blamed for the Wi-Fi); the phantom-dog twist is new.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. I chewed through his charger ten minutes before deadline. He blamed the dog. We don't own a dog.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
