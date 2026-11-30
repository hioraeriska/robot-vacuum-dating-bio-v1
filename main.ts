import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the dating-app bio a robot vacuum cleaner would write about
// itself. Kept well inside the 160-character gate, no trailing newline so
// the file holds exactly the bio and nothing else.
const BIO =
  "Certified crumb enthusiast. I map your home on the first date, dock by 9, and I have never ghosted anyone \u2014 I literally cannot leave the floor.";

if (BIO.length > 160 || BIO.trim().length === 0) {
  throw new Error(`bio must be 1-160 characters, got ${BIO.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), BIO, "utf8");
