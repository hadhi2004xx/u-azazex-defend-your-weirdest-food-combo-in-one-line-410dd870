import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line defending a weird food combination, under 200
// characters. Hot fries in a chocolate milkshake, argued on the three
// things that actually make it work: salt wakes the cocoa, the cold
// softens the crisp shell, and the close turns the contrast into the
// reason sweet needed salt all along.
const pairing = "Dip hot fries in a chocolate milkshake";
const argument =
  "the salt sharpens the cocoa, the crisp shell goes tender in the cold, and sweet learns what it was missing.";
const line = `${pairing}: ${argument}`;

// Gate self-check: this contest's sealed scorer only judges UTF-8
// text of 1 to 199 characters on a single line, never blank.
if (line.length < 1 || line.length > 199 || line.includes("\n") || !line.trim()) {
  throw new Error(`defense out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
