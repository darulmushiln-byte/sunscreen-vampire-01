import { mkdirSync, writeFileSync } from "node:fs";

// One-line sales pitch: sunscreen sold to a vampire.
// Deterministic: writes the exact same bytes on every run.
const ENTRY =
  "The sun's been trying to kill you for 400 years. SPF 50, two coats, and it's just weather.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
