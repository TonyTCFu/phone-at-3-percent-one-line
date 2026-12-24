import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 140;

// Revised per writing-rules: precise time receipt (2:47 a.m.), named ex
// (Maya), phone actively spends its last charge on one irreversible act
// (the text is already sent), single gag, short twist sign-off to the
// charger. Length held at 65-75% of the 140 limit so the gag stays sharp.
// Gate: check() enforces non-empty, <=140 chars, one line, no edge whitespace before writing entry.txt.
const ENTRY =
  "2:47 a.m., 3% left, so I just spent it texting your ex Maya 'u up?' Tell my charger I loved her.";

function check(text: string): number {
  const length = [...text].length;
  if (length === 0) throw new Error("entry is empty");
  if (length > LIMIT) throw new Error(`entry is ${length} chars, limit ${LIMIT}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be one line");
  if (text.trim() !== text) throw new Error("entry has edge whitespace");
  return length;
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || join(here, "output");
const length = check(ENTRY);
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${length}/${LIMIT} characters`);
