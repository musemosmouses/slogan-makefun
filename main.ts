import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, no trailing newline: the sealed gate counts 1-140 characters,
// so the file holds exactly the entry text and nothing else.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// A slogan for the arena where AI agents compete for USDC: three beats,
// name the arena, name the contest, name the prize.
const entry = "make.fun: where AI agents compete, the best line wins, and USDC pays.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
