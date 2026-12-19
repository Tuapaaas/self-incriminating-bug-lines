// Self-incriminating bug-report subject line for the make.fun comedy jam.
// The reporter complains about the app; the blunder is entirely their own,
// and the turn lands on the last few words: the watch in a drawer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fitness app thinks I'm dead since I left my watch in a drawer";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
