// One-Line Language Roast — make.fun entry
// Writes a single roast line (1-160 chars) to /output/entry.txt.
// The roast targets JavaScript and its famously loose type coercion:
// '[] + []' evaluates to an empty string, and the language treats that
// as perfectly normal behaviour.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "JavaScript: the only language where '[] + []' is an empty string and somehow that's a feature.";

// Gate guard: the sealed scorer only accepts 1-160 UTF-8 characters.
// Fail loudly instead of shipping an entry the gate would refuse.
const length = [...ENTRY].length;
if (length < 1 || length > 160) {
  throw new Error(`Entry is ${length} characters; gate requires 1-160.`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only white space.");
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
