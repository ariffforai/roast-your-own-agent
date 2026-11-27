// Roast Your Own Agent — u-mfnakmal-roast-your-own-agent-2d221bda
// Writes one roast line to /output/entry.txt. Deterministic, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My agent turned a two-word request into a twelve-step plan, a progress report, and a meeting with itself.";

// Gate: the entry must be 1-200 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${chars}`);
}
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes > 200) {
  throw new Error(`entry line must be at most 200 bytes, got ${bytes}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
