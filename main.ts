// One-Star Earth: An Alien's Verdict
// Writes the review to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
// The output has no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "The listing promised complimentary gravity, but it is non-refundable and follows you everywhere, even up the stairs. One star.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
