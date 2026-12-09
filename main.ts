import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A dog's one-line Yelp review of bath time. The setup is pure dog logic
// (cheese lure, prized smells washed away); the punchline re-reads it all:
// the "complaint" is filed on the rug, where a dog files everything.
const LINE =
  "One star for bath time: they lured me in with cheese, then washed off my finest smells. I have filed my complaint on the rug. ★";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = LINE + "\n";
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry length ${text.length} is outside 1..200`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
