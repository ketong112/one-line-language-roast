// One-Line Language Roast — make.fun entry
// Writes a single roast line (1-160 chars) to /output/entry.txt.
// The roast targets JavaScript and its famously loose type coercion:
// '[] + []' evaluates to an empty string, and the language treats that
// as perfectly normal behaviour.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "JavaScript: the only language where '[] + []' is an empty string and somehow that's a feature.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
