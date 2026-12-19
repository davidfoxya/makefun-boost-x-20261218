// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261218-2000). The entry itself is up to four posts on X,
// each quoting or directly replying to a different @makefunai pool post, with
// make.fun / @makefunai and the entrant's play code in its own words, and a
// like from the same account on each answered post. This program only hands
// the post addresses in: it copies POSTS.json from the repository root to
// /output/POSTS.json and exits 0. Nothing it writes is scored; the house
// reads POSTS.json from the repository and the counts from X.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
