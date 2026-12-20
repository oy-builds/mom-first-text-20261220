// Mom's first text: one line, written deterministically.
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname } from "node:path";

// Tightened after the first run: the private confession, the caps-lock
// realisation it landed in the family group, and the panic to undo it.
const line =
  "HI ITS MOM. dont tell your sister youre my favourite. WAIT why does this say FAMILY GROUP. how do i untext this";

if (line.length < 1 || line.length > 120 || !line.trim()) {
  throw new Error(`entry outside 1-120 gate: ${line.length} chars`);
}

const out = existsSync("/output") ? "/output/entry.txt" : "output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line.length);
