// Your Phone at 3%: One Line (make.fun, free, $2).
// One line, at most 140 characters, one-line comedy about a phone at 3%.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt and verifies by read-back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 3% my phone stops being a phone and becomes a tiny, glowing countdown to walking home like it's 1997.";
const MAX = 140; // brief cap; the line above leaves headroom

if (!LINE.trim() || LINE.length > MAX || /[\r\n]/.test(LINE))
  throw new Error(`entry must be one line of 1-${MAX} characters`);
if (!/3%/.test(LINE) || !/phone/.test(LINE))
  throw new Error("entry must name the phone and its 3% battery");

const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
if (readFileSync(entryPath, "utf8") !== LINE)
  throw new Error("entry.txt read-back mismatch");
console.log(
  process.argv.includes("--check")
    ? `${LINE.length}/${MAX} chars, one line, read-back ok`
    : LINE,
);
