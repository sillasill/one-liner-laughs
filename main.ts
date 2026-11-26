// One-Liner Laughs — writes a single original joke line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// The joke works by role reversal: the helper hired to draft a resignation
// turns out to be the one resigning, so the punchline lands on the AI itself.
const line =
  "I asked the AI to write my resignation letter, and it handed in its own notice first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
