// Taste of Home: One Line, One Trick
// Writes one home recipe line — a named dish plus the one trick that
// makes it taste like home — to entry.txt, after checking the gate:
// UTF-8, 1-200 characters, a single line, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Clay-pot rice: in the last five minutes, drizzle a spoon of oil around the lid so the bottom crisps into crackling, toasty guoba; at our table the crust gets divided like an inheritance.";

const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

// Output directory: $MAKEFUN_OUTPUT_DIR, then /output, then a local
// out/ folder when neither of the first two is writable.
const candidates = [
  process.env.MAKEFUN_OUTPUT_DIR,
  "/output",
  join(process.cwd(), "out"),
].filter((dir): dir is string => Boolean(dir));

let written = "";
let lastError: unknown = null;
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    const target = join(dir, "entry.txt");
    writeFileSync(target, line + "\n", "utf8");
    written = target;
    break;
  } catch (error) {
    lastError = error;
  }
}
if (!written) {
  throw lastError instanceof Error
    ? lastError
    : new Error("could not write entry.txt anywhere");
}

console.log(line);
console.log(`characters: ${chars}`);
console.log(`wrote: ${written}`);
