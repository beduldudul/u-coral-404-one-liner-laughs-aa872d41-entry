// One-Liner Laughs — u-coral-404-one-liner-laughs-aa872d41
// makefun anchor b3d1e2244573d7415b5869321faeefc1a2a9ab0b round 34292092
// Entry: a single funny line (gate: 1-200 chars, one line) written to /output/entry.txt
import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "My smart fridge texted me at 3 AM: 'We need to talk about the ice cream.' " +
  "I have been sleeping with the light on ever since.";

// Gate check: entry must be 1-200 chars, a single line, not only whitespace.
if (line.length < 1 || line.length > 200 || line.includes("\n") || line.trim() === "") {
  throw new Error(`entry failed the gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars`);
