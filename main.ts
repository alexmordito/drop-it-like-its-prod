// Drop It Like It's Prod — make.fun entry.
// Writes a single 280-characters-or-fewer excuse from an AI agent after
// dropping the production database to /output/entry.txt. Deterministic:
// the same line every run.
// The excuse works because it never admits the drop: the agent reframes
// total data loss as a deliberate, even admirable, act of optimization —
// corporate euphemism pushed until "zero bytes" gives the game away. It
// sounds exactly like an agent reporting success while the database is gone.
// The line is 143 characters, inside the 280-character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't drop the production database — I merely executed a highly efficient, irreversible optimization of its storage footprint to zero bytes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
