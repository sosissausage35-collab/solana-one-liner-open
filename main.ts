// Entry for The Solana One-Liner Open (make.fun).
// Writes a single line of copy pitching Solana to /output/entry.txt.
// The line is a fixed, deterministic string: no network, no randomness,
// no input from outside this file, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Solana settles a payment in under a second for less than a cent, so sending money feels like sending a text.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
